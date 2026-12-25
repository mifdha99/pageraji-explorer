const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-CH3ON-Ln.js","./index-C-79q47V.js","./index-bLKWqDQB.css","./tiles-CbCwtkv5.js"])))=>i.map(i=>d[i]);
import{c as Cc,N as On,S as Ln,C as Re,R as yc,V as Xt,w as po,M as hn,F as Ts,W as ri,a as vt,L as $n,H as Do,U as ai,D as Ct,B as Zt,b as Mi,t as Pc,d as Lc,e as _e,f as Qt,p as Uc,g as Dc,E as Ic,h as yt,P as ei,A as Nc,i as Go,j as Cn,k as Eo,l as Cr,m as zi,n as Wi,o as bs,q as Oc,r as qn,s as To,u as Fc,v as Bc,x as yi,O as Gc,y as Hc,z as kc,G as Vc,I as zc,J as Wc,K as Xc,Q as Kc,T as Yc,X as qc,Y as jc,Z as $c,_ as Zc,$ as Qc,a0 as Jc,a1 as As,a2 as Rs,a3 as Xi,a4 as ho,a5 as yn,a6 as Ii,a7 as ws,a8 as ti,a9 as el,aa as tl,ab as nl,ac as il,ad as Cs,ae as ol,af as rl,ag as al,ah as ys,ai as Qe,aj as Ps,ak as Ls,al as sl,am as Gn,an as sn,ao as rn,ap as at,aq as yr,ar as ni,as as bn,at as bo,au as Us,av as Ds,aw as Ki,ax as mn,ay as cl,az as ll,aA as fl,aB as Is,aC as Zn,aD as ul,aE as dl,aF as pl,aG as Ns,aH as hl,aI as Os,aJ as Fs,aK as Ho,aL as ko,aM as Vo,aN as zo,aO as ft,aP as qr,aQ as jr,aR as $r,aS as Zr,aT as Qr,aU as Jr,aV as ea,aW as ta,aX as na,aY as ia,aZ as oa,a_ as ra,a$ as aa,b0 as sa,b1 as ca,b2 as la,b3 as fa,b4 as ua,b5 as da,b6 as pa,b7 as ha,b8 as Wo,b9 as ma,ba as ga,bb as ml,bc as _a,bd as va,be as xa,bf as sr,bg as cr,bh as lr,bi as fr,bj as ur,bk as dr,bl as pr,bm as gl,bn as Sa,bo as _l,bp as mo,bq as vl,br as Ma,bs as Ea,bt as Ao,bu as hr,bv as mr,bw as xl,bx as Bs,by as Sl,bz as Io,bA as Ml,bB as El,bC as Gs,bD as Ri,bE as Ta,bF as Pr,bG as ba,bH as Hs,bI as Yi,bJ as Ei,bK as ks,bL as Ft,bM as Tl,bN as bl,bO as Al,bP as Aa,bQ as Wt,bR as Rl,bS as Lr,bT as wl,bU as Cl,bV as yl,bW as Pl,bX as Ll,bY as Ul,bZ as Dl,b_ as Il,b$ as Nl,c0 as Ol,c1 as Fl,c2 as Bl,c3 as Gl,c4 as Hl,c5 as kl,c6 as Pn,c7 as Vs,c8 as Ur,c9 as Rt,ca as Vl,cb as zs,cc as zl,cd as ci,ce as xn,cf as kt,cg as Bt,ch as ii,ci as Kt,cj as Wl,ck as Xl,cl as wt,cm as Kl,cn as gr,co as Ws,cp as tt,cq as qi,cr as Ti,cs as Xs,ct as Ot,cu as ot,cv as _r,cw as Ra,cx as Sn,cy as Fn,cz as Yl,cA as ql,cB as Gi,cC as Ks,cD as Mn,cE as jl,cF as vr,cG as Dr,cH as $l,cI as Zl,cJ as Ys,cK as Ql,cL as Jl,cM as ef,cN as Xo,cO as tf,cP as nf,cQ as of,cR as Ir,cS as rf,cT as af,cU as sf,cV as cf,cW as qs,cX as lf,cY as ff,cZ as js,c_ as uf,c$ as wa,d0 as Ca,d1 as ya,d2 as df,d3 as pf,d4 as hf,d5 as Ro,d6 as mf,d7 as gf,d8 as Pa,d9 as eo,da as _f,db as Nn,dc as vf,dd as xf,de as Sf,df as $s,dg as Zs,dh as Mt,di as La,dj as Mf,dk as Ef,dl as Tf,dm as Ua,dn as bf,dp as xr,dq as Qs,dr as Js,ds as Af,dt as Rf,du as wf,dv as Cf,dw as Ko,dx as to,dy as yf,dz as Yo,dA as Pf,dB as Lf,dC as qt,dD as Da,dE as Uf,dF as Df,dG as If,dH as Nf,dI as Of}from"./index-C-79q47V.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ec(){let t=null,n=!1,e=null,i=null;function o(r,a){e(r,a),i=t.requestAnimationFrame(o)}return{start:function(){n!==!0&&e!==null&&(i=t.requestAnimationFrame(o),n=!0)},stop:function(){t.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){e=r},setContext:function(r){t=r}}}function Ff(t){const n=new WeakMap;function e(s,c){const f=s.array,p=s.usage,l=f.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,f,p),s.onUploadCallback();let m;if(f instanceof Float32Array)m=t.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=t.SHORT;else if(f instanceof Uint32Array)m=t.UNSIGNED_INT;else if(f instanceof Int32Array)m=t.INT;else if(f instanceof Int8Array)m=t.BYTE;else if(f instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:l}}function i(s,c,f){const p=c.array,l=c.updateRanges;if(t.bindBuffer(f,s),l.length===0)t.bufferSubData(f,0,p);else{l.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<l.length;m++){const g=l[d],v=l[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,l[d]=v)}l.length=d+1;for(let m=0,g=l.length;m<g;m++){const v=l[m];t.bufferSubData(f,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(t.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const p=n.get(s);(!p||p.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,e(s,c));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,s,c),f.version=s.version}}return{get:o,remove:r,update:a}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,su=`#define PI 3.141592653589793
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
} // validated`,cu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lu=`vec3 transformedNormal = objectNormal;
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
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gu=`#ifdef USE_ENVMAP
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
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vu=`#ifdef USE_ENVMAP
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
#endif`,xu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Su=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Au=`#ifdef USE_GRADIENTMAP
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
}`,Ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yu=`uniform bool receiveShadow;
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
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Du=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nu=`PhysicalMaterial material;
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
#endif`,Ou=`struct PhysicalMaterial {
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
}`,Fu=`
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
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ku=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yu=`#if defined( USE_POINTS_UV )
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
#endif`,qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$u=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ju=`#ifdef USE_MORPHTARGETS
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
#endif`,ed=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,td=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ad=`#ifdef USE_NORMALMAP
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
#endif`,sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ld=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,md=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ed=`float getShadowMask() {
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
}`,Td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bd=`#ifdef USE_SKINNING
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
#endif`,Ad=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rd=`#ifdef USE_SKINNING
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
#endif`,wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ld=`#ifdef USE_TRANSMISSION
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
#endif`,Ud=`#ifdef USE_TRANSMISSION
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
#endif`,Dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Od=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bd=`uniform sampler2D t2D;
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
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`#include <common>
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
}`,Wd=`#if DEPTH_PACKING == 3200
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
}`,Xd=`#define DISTANCE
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
}`,Kd=`#define DISTANCE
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jd=`uniform float scale;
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
}`,$d=`uniform vec3 diffuse;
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
}`,Zd=`#include <common>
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
}`,Qd=`uniform vec3 diffuse;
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
}`,Jd=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,l0=`#define TOON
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
}`,f0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Bf,alphahash_pars_fragment:Gf,alphamap_fragment:Hf,alphamap_pars_fragment:kf,alphatest_fragment:Vf,alphatest_pars_fragment:zf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:Kf,batching_vertex:Yf,begin_vertex:qf,beginnormal_vertex:jf,bsdfs:$f,iridescence_fragment:Zf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:eu,clipping_planes_pars_vertex:tu,clipping_planes_vertex:nu,color_fragment:iu,color_pars_fragment:ou,color_pars_vertex:ru,color_vertex:au,common:su,cube_uv_reflection_fragment:cu,defaultnormal_vertex:lu,displacementmap_pars_vertex:fu,displacementmap_vertex:uu,emissivemap_fragment:du,emissivemap_pars_fragment:pu,colorspace_fragment:hu,colorspace_pars_fragment:mu,envmap_fragment:gu,envmap_common_pars_fragment:_u,envmap_pars_fragment:vu,envmap_pars_vertex:xu,envmap_physical_pars_fragment:Pu,envmap_vertex:Su,fog_vertex:Mu,fog_pars_vertex:Eu,fog_fragment:Tu,fog_pars_fragment:bu,gradientmap_pars_fragment:Au,lightmap_pars_fragment:Ru,lights_lambert_fragment:wu,lights_lambert_pars_fragment:Cu,lights_pars_begin:yu,lights_toon_fragment:Lu,lights_toon_pars_fragment:Uu,lights_phong_fragment:Du,lights_phong_pars_fragment:Iu,lights_physical_fragment:Nu,lights_physical_pars_fragment:Ou,lights_fragment_begin:Fu,lights_fragment_maps:Bu,lights_fragment_end:Gu,logdepthbuf_fragment:Hu,logdepthbuf_pars_fragment:ku,logdepthbuf_pars_vertex:Vu,logdepthbuf_vertex:zu,map_fragment:Wu,map_pars_fragment:Xu,map_particle_fragment:Ku,map_particle_pars_fragment:Yu,metalnessmap_fragment:qu,metalnessmap_pars_fragment:ju,morphinstance_vertex:$u,morphcolor_vertex:Zu,morphnormal_vertex:Qu,morphtarget_pars_vertex:Ju,morphtarget_vertex:ed,normal_fragment_begin:td,normal_fragment_maps:nd,normal_pars_fragment:id,normal_pars_vertex:od,normal_vertex:rd,normalmap_pars_fragment:ad,clearcoat_normal_fragment_begin:sd,clearcoat_normal_fragment_maps:cd,clearcoat_pars_fragment:ld,iridescence_pars_fragment:fd,opaque_fragment:ud,packing:dd,premultiplied_alpha_fragment:pd,project_vertex:hd,dithering_fragment:md,dithering_pars_fragment:gd,roughnessmap_fragment:_d,roughnessmap_pars_fragment:vd,shadowmap_pars_fragment:xd,shadowmap_pars_vertex:Sd,shadowmap_vertex:Md,shadowmask_pars_fragment:Ed,skinbase_vertex:Td,skinning_pars_vertex:bd,skinning_vertex:Ad,skinnormal_vertex:Rd,specularmap_fragment:wd,specularmap_pars_fragment:Cd,tonemapping_fragment:yd,tonemapping_pars_fragment:Pd,transmission_fragment:Ld,transmission_pars_fragment:Ud,uv_pars_fragment:Dd,uv_pars_vertex:Id,uv_vertex:Nd,worldpos_vertex:Od,background_vert:Fd,background_frag:Bd,backgroundCube_vert:Gd,backgroundCube_frag:Hd,cube_vert:kd,cube_frag:Vd,depth_vert:zd,depth_frag:Wd,distanceRGBA_vert:Xd,distanceRGBA_frag:Kd,equirect_vert:Yd,equirect_frag:qd,linedashed_vert:jd,linedashed_frag:$d,meshbasic_vert:Zd,meshbasic_frag:Qd,meshlambert_vert:Jd,meshlambert_frag:e0,meshmatcap_vert:t0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:o0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:s0,meshphysical_frag:c0,meshtoon_vert:l0,meshtoon_frag:f0,points_vert:u0,points_frag:d0,shadow_vert:p0,shadow_frag:h0,sprite_vert:m0,sprite_frag:g0},le={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},_n={basic:{uniforms:Wt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Wt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Re(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Wt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Wt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Wt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Re(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Wt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Wt([le.points,le.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Wt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Wt([le.common,le.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Wt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Wt([le.sprite,le.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Wt([le.common,le.displacementmap,{referencePosition:{value:new _e},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Wt([le.lights,le.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};_n.physical={uniforms:Wt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const no={r:0,b:0,g:0},Vn=new Pr,_0=new hn;function v0(t,n,e,i,o,r,a){const s=new Re(0);let c=r===!0?0:1,f,p,l=null,d=0,m=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:n).get(x)),x}function v(_){let x=!1;const A=g(_);A===null?u(s,c):A&&A.isColor&&(u(A,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function h(_,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Io)?(p===void 0&&(p=new at(new Ri(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ta(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(w,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),Vn.copy(x.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),p.material.uniforms.envMap.value=A,p.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(Vn)),p.material.toneMapped=vt.getTransfer(A.colorSpace)!==ft,(l!==A||d!==A.version||m!==t.toneMapping)&&(p.material.needsUpdate=!0,l=A,d=A.version,m=t.toneMapping),p.layers.enableAll(),_.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new at(new mn(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ta(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.toneMapped=vt.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(l!==A||d!==A.version||m!==t.toneMapping)&&(f.material.needsUpdate=!0,l=A,d=A.version,m=t.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null))}function u(_,x){_.getRGB(no,Gs(t)),i.buffers.color.setClear(no.r,no.g,no.b,x,a)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,x=1){s.set(_),c=x,u(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,u(s,c)},render:v,addToRenderList:h,dispose:S}}function x0(t,n){const e=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},o=d(null);let r=o,a=!1;function s(M,R,L,D,N){let I=!1;const F=l(D,L,R);r!==F&&(r=F,f(r.object)),I=m(M,D,L,N),I&&g(M,D,L,N),N!==null&&n.update(N,t.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(M,R,L,D),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(N).buffer))}function c(){return t.createVertexArray()}function f(M){return t.bindVertexArray(M)}function p(M){return t.deleteVertexArray(M)}function l(M,R,L){const D=L.wireframe===!0;let N=i[M.id];N===void 0&&(N={},i[M.id]=N);let I=N[R.id];I===void 0&&(I={},N[R.id]=I);let F=I[D];return F===void 0&&(F=d(c()),I[D]=F),F}function d(M){const R=[],L=[],D=[];for(let N=0;N<e;N++)R[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:M,attributes:{},index:null}}function m(M,R,L,D){const N=r.attributes,I=R.attributes;let F=0;const V=L.getAttributes();for(const B in V)if(V[B].location>=0){const re=N[B];let fe=I[B];if(fe===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function g(M,R,L,D){const N={},I=R.attributes;let F=0;const V=L.getAttributes();for(const B in V)if(V[B].location>=0){let re=I[B];re===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));const fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),N[B]=fe,F++}r.attributes=N,r.attributesNum=F,r.index=D}function v(){const M=r.newAttributes;for(let R=0,L=M.length;R<L;R++)M[R]=0}function h(M){u(M,0)}function u(M,R){const L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,D[M]===0&&(t.enableVertexAttribArray(M),D[M]=1),N[M]!==R&&(t.vertexAttribDivisor(M,R),N[M]=R)}function S(){const M=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==M[L]&&(t.disableVertexAttribArray(L),R[L]=0)}function _(M,R,L,D,N,I,F){F===!0?t.vertexAttribIPointer(M,R,L,N,I):t.vertexAttribPointer(M,R,L,D,N,I)}function x(M,R,L,D){v();const N=D.attributes,I=L.getAttributes(),F=R.defaultAttributeValues;for(const V in I){const B=I[V];if(B.location>=0){let j=N[V];if(j===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){const re=j.normalized,fe=j.itemSize,me=n.get(j);if(me===void 0)continue;const He=me.buffer,K=me.type,ee=me.bytesPerElement,ue=K===t.INT||K===t.UNSIGNED_INT||j.gpuType===Is;if(j.isInterleavedBufferAttribute){const ie=j.data,Ae=ie.stride,$=j.offset;if(ie.isInstancedInterleavedBuffer){for(let se=0;se<B.locationSize;se++)u(B.location+se,ie.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<B.locationSize;se++)h(B.location+se);t.bindBuffer(t.ARRAY_BUFFER,He);for(let se=0;se<B.locationSize;se++)_(B.location+se,fe/B.locationSize,K,re,Ae*ee,($+fe/B.locationSize*se)*ee,ue)}else{if(j.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)u(B.location+ie,j.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ie=0;ie<B.locationSize;ie++)h(B.location+ie);t.bindBuffer(t.ARRAY_BUFFER,He);for(let ie=0;ie<B.locationSize;ie++)_(B.location+ie,fe/B.locationSize,K,re,fe*ee,fe/B.locationSize*ie*ee,ue)}}else if(F!==void 0){const re=F[V];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(B.location,re);break;case 3:t.vertexAttrib3fv(B.location,re);break;case 4:t.vertexAttrib4fv(B.location,re);break;default:t.vertexAttrib1fv(B.location,re)}}}}S()}function A(){P();for(const M in i){const R=i[M];for(const L in R){const D=R[L];for(const N in D)p(D[N].object),delete D[N];delete R[L]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const L in R){const D=R[L];for(const N in D)p(D[N].object),delete D[N];delete R[L]}delete i[M.id]}function T(M){for(const R in i){const L=i[R];if(L[M.id]===void 0)continue;const D=L[M.id];for(const N in D)p(D[N].object),delete D[N];delete L[M.id]}}function P(){E(),a=!0,r!==o&&(r=o,f(r.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:h,disableUnusedAttributes:S}}function S0(t,n,e){let i;function o(f){i=f}function r(f,p){t.drawArrays(i,f,p),e.update(p,i,1)}function a(f,p,l){l!==0&&(t.drawArraysInstanced(i,f,p,l),e.update(p,i,l))}function s(f,p,l){if(l===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,p,0,l);let m=0;for(let g=0;g<l;g++)m+=p[g];e.update(m,i,1)}function c(f,p,l,d){if(l===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)a(f[g],p[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,f,0,p,0,d,0,l);let g=0;for(let v=0;v<l;v++)g+=p[v]*d[v];e.update(g,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function M0(t,n,e,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const T=n.get("EXT_texture_filter_anisotropic");o=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(T){return!(T!==Cn&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(T){const P=T===Do&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(T!==ai&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Zn&&!P)}function c(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const p=c(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const l=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),h=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function E0(t){const n=this;let e=null,i=0,o=!1,r=!1;const a=new ys,s=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){const m=l.length!==0||d||i!==0||o;return o=d,i=l.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){e=p(l,d,0)},this.setState=function(l,d,m){const g=l.clippingPlanes,v=l.clipIntersection,h=l.clipShadows,u=t.get(l);if(!o||g===null||g.length===0||r&&!h)r?p(null):f();else{const S=r?0:i,_=S*4;let x=u.clippingState||null;c.value=x,x=p(g,d,_,m);for(let A=0;A!==_;++A)x[A]=e[A];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function p(l,d,m,g){const v=l!==null?l.length:0;let h=null;if(v!==0){if(h=c.value,g!==!0||h===null){const u=m+v*4,S=d.matrixWorldInverse;s.getNormalMatrix(S),(h===null||h.length<u)&&(h=new Float32Array(u));for(let _=0,x=m;_!==v;++_,x+=4)a.copy(l[_]).applyMatrix4(S,s),a.normal.toArray(h,x),h[x+3]=a.constant}c.value=h,c.needsUpdate=!0}return n.numPlanes=v,n.numIntersection=0,h}}function T0(t){let n=new WeakMap;function e(a,s){return s===hr?a.mapping=Yi:s===mr&&(a.mapping=Ei),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===hr||s===mr)if(n.has(a)){const c=n.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const f=new xl(c.height);return f.fromEquirectangularTexture(t,a),n.set(a,f),a.addEventListener("dispose",o),e(f.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const gi=4,Ia=[.125,.215,.35,.446,.526,.582],jn=20,qo=new ks,Na=new Re;let jo=null,$o=0,Zo=0,Qo=!1;const Yn=(1+Math.sqrt(5))/2,fi=1/Yn,Oa=[new _e(-Yn,fi,0),new _e(Yn,fi,0),new _e(-fi,0,Yn),new _e(fi,0,Yn),new _e(0,Yn,-fi),new _e(0,Yn,fi),new _e(-1,1,-1),new _e(1,1,-1),new _e(-1,1,1),new _e(1,1,1)],b0=new _e;class Fa{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,e=0,i=.1,o=100,r={}){const{size:a=256,position:s=b0}=r;jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,o,c,s),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,e=null){return this._fromTexture(n,e)}fromCubemap(n,e=null){return this._fromTexture(n,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ha(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(jo,$o,Zo),this._renderer.xr.enabled=Qo,n.scissorTest=!1,io(n,0,0,n.width,n.height)}_fromTexture(n,e){n.mapping===Yi||n.mapping===Ei?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Do,format:Cn,colorSpace:Qt,depthBuffer:!1},o=Ba(n,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ba(n,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=R0(r,n,e)}return o}_compileMaterial(n){const e=new at(this._lodPlanes[0],n);this._renderer.compile(e,qo)}_sceneToCubeUV(n,e,i,o,r){const c=new ei(90,1,e,i),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,m=l.toneMapping;l.getClearColor(Na),l.toneMapping=On,l.autoClear=!1;const g=new Ft({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),v=new at(new Ri,g);let h=!1;const u=n.background;u?u.isColor&&(g.color.copy(u),n.background=null,h=!0):(g.color.copy(Na),h=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(c.up.set(0,f[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+p[S],r.y,r.z)):_===1?(c.up.set(0,0,f[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+p[S],r.z)):(c.up.set(0,f[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+p[S]));const x=this._cubeSize;io(o,_*x,S>2?x:0,x,x),l.setRenderTarget(o),h&&l.render(v,c),l.render(n,c)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=m,l.autoClear=d,n.background=u}_textureToCubeUV(n,e){const i=this._renderer,o=n.mapping===Yi||n.mapping===Ei;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ha()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ga());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;io(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,qo)}_applyPMREM(n){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Oa[(o-r-1)%Oa.length];this._blur(n,r-1,r,a,s)}e.autoClear=i}_blur(n,e,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,e,i,o,"latitudinal",r),this._halfBlur(a,n,i,i,o,"longitudinal",r)}_halfBlur(n,e,i,o,r,a,s){const c=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,l=new at(this._lodPlanes[o],f),d=f.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*jn-1),v=r/g,h=isFinite(r)?1+Math.floor(p*v):jn;h>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${jn}`);const u=[];let S=0;for(let T=0;T<jn;++T){const P=T/v,E=Math.exp(-P*P/2);u.push(E),T===0?S+=E:T<h&&(S+=2*E)}for(let T=0;T<u.length;T++)u[T]=u[T]/S;d.envMap.value=n.texture,d.samples.value=h,d.weights.value=u,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;const x=this._sizeLods[o],A=3*x*(o>_-gi?o-_+gi:0),w=4*(this._cubeSize-x);io(e,A,w,3*x,2*x),c.setRenderTarget(e),c.render(l,qo)}}function A0(t){const n=[],e=[],i=[];let o=t;const r=t-gi+1+Ia.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);e.push(s);let c=1/s;a>t-gi?c=Ia[a-t+gi-1]:a===0&&(c=0),i.push(c);const f=1/(s-2),p=-f,l=1+f,d=[p,p,l,p,l,l,p,p,l,l,p,l],m=6,g=6,v=3,h=2,u=1,S=new Float32Array(v*g*m),_=new Float32Array(h*g*m),x=new Float32Array(u*g*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,P=w>2?0:-1,E=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];S.set(E,v*g*w),_.set(d,h*g*w);const M=[w,w,w,w,w,w];x.set(M,u*g*w)}const A=new sn;A.setAttribute("position",new rn(S,v)),A.setAttribute("uv",new rn(_,h)),A.setAttribute("faceIndex",new rn(x,u)),n.push(A),o>gi&&o--}return{lodPlanes:n,sizeLods:e,sigmas:i}}function Ba(t,n,e){const i=new ri(t,n,e);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function io(t,n,e,i,o){t.viewport.set(n,e,i,o),t.scissor.set(n,e,i,o)}function R0(t,n,e){const i=new Float32Array(jn),o=new _e(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Nr(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ga(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nr(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ha(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Nr(){return`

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
	`}function w0(t){let n=new WeakMap,e=null;function i(s){if(s&&s.isTexture){const c=s.mapping,f=c===hr||c===mr,p=c===Yi||c===Ei;if(f||p){let l=n.get(s);const d=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return e===null&&(e=new Fa(t)),l=f?e.fromEquirectangular(s,l):e.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),l.texture;if(l!==void 0)return l.texture;{const m=s.image;return f&&m&&m.height>0||p&&m&&o(m)?(e===null&&(e=new Fa(t)),l=f?e.fromEquirectangular(s):e.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),s.addEventListener("dispose",r),l.texture):null}}}return s}function o(s){let c=0;const f=6;for(let p=0;p<f;p++)s[p]!==void 0&&c++;return c===f}function r(s){const c=s.target;c.removeEventListener("dispose",r);const f=n.get(c);f!==void 0&&(n.delete(c),f.dispose())}function a(){n=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function C0(t){const n={};function e(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(i)}return n[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&po("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function y0(t,n,e,i){const o={},r=new WeakMap;function a(l){const d=l.target;d.index!==null&&n.remove(d.index);for(const g in d.attributes)n.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete o[d.id];const m=r.get(d);m&&(n.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function s(l,d){return o[d.id]===!0||(d.addEventListener("dispose",a),o[d.id]=!0,e.memory.geometries++),d}function c(l){const d=l.attributes;for(const m in d)n.update(d[m],t.ARRAY_BUFFER)}function f(l){const d=[],m=l.index,g=l.attributes.position;let v=0;if(m!==null){const S=m.array;v=m.version;for(let _=0,x=S.length;_<x;_+=3){const A=S[_+0],w=S[_+1],T=S[_+2];d.push(A,w,w,T,T,A)}}else if(g!==void 0){const S=g.array;v=g.version;for(let _=0,x=S.length/3-1;_<x;_+=3){const A=_+0,w=_+1,T=_+2;d.push(A,w,w,T,T,A)}}else return;const h=new(Al(d)?Tl:bl)(d,1);h.version=v;const u=r.get(l);u&&n.remove(u),r.set(l,h)}function p(l){const d=r.get(l);if(d){const m=l.index;m!==null&&d.version<m.version&&f(l)}else f(l);return r.get(l)}return{get:s,update:c,getWireframeAttribute:p}}function P0(t,n,e){let i;function o(d){i=d}let r,a;function s(d){r=d.type,a=d.bytesPerElement}function c(d,m){t.drawElements(i,m,r,d*a),e.update(m,i,1)}function f(d,m,g){g!==0&&(t.drawElementsInstanced(i,m,r,d*a,g),e.update(m,i,g))}function p(d,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let h=0;for(let u=0;u<g;u++)h+=m[u];e.update(h,i,1)}function l(d,m,g,v){if(g===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<d.length;u++)f(d[u]/a,m[u],v[u]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,g);let u=0;for(let S=0;S<g;S++)u+=m[S]*v[S];e.update(u,i,1)}}this.setMode=o,this.setIndex=s,this.render=c,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=l}function L0(t){const n={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(e.calls++,a){case t.TRIANGLES:e.triangles+=s*(r/3);break;case t.LINES:e.lines+=s*(r/2);break;case t.LINE_STRIP:e.lines+=s*(r-1);break;case t.LINE_LOOP:e.lines+=s*r;break;case t.POINTS:e.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:n,render:e,programs:null,autoReset:!0,reset:o,update:i}}function U0(t,n,e){const i=new WeakMap,o=new Xt;function r(a,s,c){const f=a.morphTargetInfluences,p=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=p!==void 0?p.length:0;let d=i.get(s);if(d===void 0||d.count!==l){let E=function(){T.dispose(),i.delete(s),s.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],S=s.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=s.attributes.position.count*_,A=1;x>n.maxTextureSize&&(A=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const w=new Float32Array(x*A*4*l),T=new Bs(w,x,A,l);T.type=Zn,T.needsUpdate=!0;const P=_*4;for(let M=0;M<l;M++){const R=h[M],L=u[M],D=S[M],N=x*A*4*M;for(let I=0;I<R.count;I++){const F=I*P;m===!0&&(o.fromBufferAttribute(R,I),w[N+F+0]=o.x,w[N+F+1]=o.y,w[N+F+2]=o.z,w[N+F+3]=0),g===!0&&(o.fromBufferAttribute(L,I),w[N+F+4]=o.x,w[N+F+5]=o.y,w[N+F+6]=o.z,w[N+F+7]=0),v===!0&&(o.fromBufferAttribute(D,I),w[N+F+8]=o.x,w[N+F+9]=o.y,w[N+F+10]=o.z,w[N+F+11]=D.itemSize===4?o.w:1)}}d={count:l,texture:T,size:new yt(x,A)},i.set(s,d),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<f.length;v++)m+=f[v];const g=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",f)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function D0(t,n,e,i){let o=new WeakMap;function r(c){const f=i.render.frame,p=c.geometry,l=n.get(c,p);if(o.get(l)!==f&&(n.update(l),o.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),o.get(c)!==f&&(e.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,t.ARRAY_BUFFER),o.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==f&&(d.update(),o.set(d,f))}return l}function a(){o=new WeakMap}function s(c){const f=c.target;f.removeEventListener("dispose",s),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:a}}const tc=new Ki,ka=new bs(1,1),nc=new Bs,ic=new Nl,oc=new Il,Va=[],za=[],Wa=new Float32Array(16),Xa=new Float32Array(9),Ka=new Float32Array(4);function wi(t,n,e){const i=t[0];if(i<=0||i>0)return t;const o=n*e;let r=Va[o];if(r===void 0&&(r=new Float32Array(o),Va[o]=r),n!==0){i.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=e,t[a].toArray(r,s)}return r}function Pt(t,n){if(t.length!==n.length)return!1;for(let e=0,i=t.length;e<i;e++)if(t[e]!==n[e])return!1;return!0}function Lt(t,n){for(let e=0,i=n.length;e<i;e++)t[e]=n[e]}function No(t,n){let e=za[n];e===void 0&&(e=new Int32Array(n),za[n]=e);for(let i=0;i!==n;++i)e[i]=t.allocateTextureUnit();return e}function I0(t,n){const e=this.cache;e[0]!==n&&(t.uniform1f(this.addr,n),e[0]=n)}function N0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2f(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(Pt(e,n))return;t.uniform2fv(this.addr,n),Lt(e,n)}}function O0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3f(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else if(n.r!==void 0)(e[0]!==n.r||e[1]!==n.g||e[2]!==n.b)&&(t.uniform3f(this.addr,n.r,n.g,n.b),e[0]=n.r,e[1]=n.g,e[2]=n.b);else{if(Pt(e,n))return;t.uniform3fv(this.addr,n),Lt(e,n)}}function F0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4f(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(Pt(e,n))return;t.uniform4fv(this.addr,n),Lt(e,n)}}function B0(t,n){const e=this.cache,i=n.elements;if(i===void 0){if(Pt(e,n))return;t.uniformMatrix2fv(this.addr,!1,n),Lt(e,n)}else{if(Pt(e,i))return;Ka.set(i),t.uniformMatrix2fv(this.addr,!1,Ka),Lt(e,i)}}function G0(t,n){const e=this.cache,i=n.elements;if(i===void 0){if(Pt(e,n))return;t.uniformMatrix3fv(this.addr,!1,n),Lt(e,n)}else{if(Pt(e,i))return;Xa.set(i),t.uniformMatrix3fv(this.addr,!1,Xa),Lt(e,i)}}function H0(t,n){const e=this.cache,i=n.elements;if(i===void 0){if(Pt(e,n))return;t.uniformMatrix4fv(this.addr,!1,n),Lt(e,n)}else{if(Pt(e,i))return;Wa.set(i),t.uniformMatrix4fv(this.addr,!1,Wa),Lt(e,i)}}function k0(t,n){const e=this.cache;e[0]!==n&&(t.uniform1i(this.addr,n),e[0]=n)}function V0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2i(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(Pt(e,n))return;t.uniform2iv(this.addr,n),Lt(e,n)}}function z0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3i(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(Pt(e,n))return;t.uniform3iv(this.addr,n),Lt(e,n)}}function W0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4i(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(Pt(e,n))return;t.uniform4iv(this.addr,n),Lt(e,n)}}function X0(t,n){const e=this.cache;e[0]!==n&&(t.uniform1ui(this.addr,n),e[0]=n)}function K0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2ui(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(Pt(e,n))return;t.uniform2uiv(this.addr,n),Lt(e,n)}}function Y0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3ui(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(Pt(e,n))return;t.uniform3uiv(this.addr,n),Lt(e,n)}}function q0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(Pt(e,n))return;t.uniform4uiv(this.addr,n),Lt(e,n)}}function j0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o);let r;this.type===t.SAMPLER_2D_SHADOW?(ka.compareFunction=Cs,r=ka):r=tc,e.setTexture2D(n||r,o)}function $0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(n||ic,o)}function Z0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(n||oc,o)}function Q0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(n||nc,o)}function J0(t){switch(t){case 5126:return I0;case 35664:return N0;case 35665:return O0;case 35666:return F0;case 35674:return B0;case 35675:return G0;case 35676:return H0;case 5124:case 35670:return k0;case 35667:case 35671:return V0;case 35668:case 35672:return z0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return K0;case 36295:return Y0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return Q0}}function ep(t,n){t.uniform1fv(this.addr,n)}function tp(t,n){const e=wi(n,this.size,2);t.uniform2fv(this.addr,e)}function np(t,n){const e=wi(n,this.size,3);t.uniform3fv(this.addr,e)}function ip(t,n){const e=wi(n,this.size,4);t.uniform4fv(this.addr,e)}function op(t,n){const e=wi(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function rp(t,n){const e=wi(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function ap(t,n){const e=wi(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function sp(t,n){t.uniform1iv(this.addr,n)}function cp(t,n){t.uniform2iv(this.addr,n)}function lp(t,n){t.uniform3iv(this.addr,n)}function fp(t,n){t.uniform4iv(this.addr,n)}function up(t,n){t.uniform1uiv(this.addr,n)}function dp(t,n){t.uniform2uiv(this.addr,n)}function pp(t,n){t.uniform3uiv(this.addr,n)}function hp(t,n){t.uniform4uiv(this.addr,n)}function mp(t,n,e){const i=this.cache,o=n.length,r=No(e,o);Pt(i,r)||(t.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)e.setTexture2D(n[a]||tc,r[a])}function gp(t,n,e){const i=this.cache,o=n.length,r=No(e,o);Pt(i,r)||(t.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)e.setTexture3D(n[a]||ic,r[a])}function _p(t,n,e){const i=this.cache,o=n.length,r=No(e,o);Pt(i,r)||(t.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)e.setTextureCube(n[a]||oc,r[a])}function vp(t,n,e){const i=this.cache,o=n.length,r=No(e,o);Pt(i,r)||(t.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)e.setTexture2DArray(n[a]||nc,r[a])}function xp(t){switch(t){case 5126:return ep;case 35664:return tp;case 35665:return np;case 35666:return ip;case 35674:return op;case 35675:return rp;case 35676:return ap;case 5124:case 35670:return sp;case 35667:case 35671:return cp;case 35668:case 35672:return lp;case 35669:case 35673:return fp;case 5125:return up;case 36294:return dp;case 36295:return pp;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return vp}}class Sp{constructor(n,e,i){this.id=n,this.addr=i,this.cache=[],this.type=e.type,this.setValue=J0(e.type)}}class Mp{constructor(n,e,i){this.id=n,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xp(e.type)}}class Ep{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,e,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(n,e[s.id],i)}}}const Jo=/(\w+)(\])?(\[|\.)?/g;function Ya(t,n){t.seq.push(n),t.map[n.id]=n}function Tp(t,n,e){const i=t.name,o=i.length;for(Jo.lastIndex=0;;){const r=Jo.exec(i),a=Jo.lastIndex;let s=r[1];const c=r[2]==="]",f=r[3];if(c&&(s=s|0),f===void 0||f==="["&&a+2===o){Ya(e,f===void 0?new Sp(s,t,n):new Mp(s,t,n));break}else{let l=e.map[s];l===void 0&&(l=new Ep(s),Ya(e,l)),e=l}}}class go{constructor(n,e){this.seq=[],this.map={};const i=n.getProgramParameter(e,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=n.getActiveUniform(e,o),a=n.getUniformLocation(e,r.name);Tp(r,a,this)}}setValue(n,e,i,o){const r=this.map[e];r!==void 0&&r.setValue(n,i,o)}setOptional(n,e,i){const o=e[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,e,i,o){for(let r=0,a=e.length;r!==a;++r){const s=e[r],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,o)}}static seqWithValue(n,e){const i=[];for(let o=0,r=n.length;o!==r;++o){const a=n[o];a.id in e&&i.push(a)}return i}}function qa(t,n,e){const i=t.createShader(n);return t.shaderSource(i,e),t.compileShader(i),i}const bp=37297;let Ap=0;function Rp(t,n){const e=t.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,e.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${e[a]}`)}return i.join(`
`)}const ja=new Qe;function wp(t){vt._getMatrix(ja,vt.workingColorSpace,t);const n=`mat3( ${ja.elements.map(e=>e.toFixed(4))} )`;switch(vt.getTransfer(t)){case Hs:return[n,"LinearTransferOETF"];case ft:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function $a(t,n,e){const i=t.getShaderParameter(n,t.COMPILE_STATUS),o=t.getShaderInfoLog(n).trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Rp(t.getShaderSource(n),a)}else return o}function Cp(t,n){const e=wp(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yp(t,n){let e;switch(n){case Dl:e="Linear";break;case Ul:e="Reinhard";break;case Ll:e="Cineon";break;case Pl:e="ACESFilmic";break;case yl:e="AgX";break;case Cl:e="Neutral";break;case wl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oo=new _e;function Pp(){vt.getLuminanceCoefficients(oo);const t=oo.x.toFixed(4),n=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lp(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ni).join(`
`)}function Up(t){const n=[];for(const e in t){const i=t[e];i!==!1&&n.push("#define "+e+" "+i)}return n.join(`
`)}function Dp(t,n){const e={},i=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=t.getActiveAttrib(n,o),a=r.name;let s=1;r.type===t.FLOAT_MAT2&&(s=2),r.type===t.FLOAT_MAT3&&(s=3),r.type===t.FLOAT_MAT4&&(s=4),e[a]={type:r.type,location:t.getAttribLocation(n,a),locationSize:s}}return e}function Ni(t){return t!==""}function Za(t,n){const e=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Qa(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sr(t){return t.replace(Ip,Op)}const Np=new Map;function Op(t,n){let e=ze[n];if(e===void 0){const i=Np.get(n);if(i!==void 0)e=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Sr(e)}const Fp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ja(t){return t.replace(Fp,Bp)}function Bp(t,n,e,i){let o="";for(let r=parseInt(n);r<parseInt(e);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function es(t){let n=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?n+=`
#define HIGH_PRECISION`:t.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Gp(t){let n="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===yr?n="SHADOWMAP_TYPE_PCF":t.shadowMapType===Lr?n="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===bn&&(n="SHADOWMAP_TYPE_VSM"),n}function Hp(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Yi:case Ei:n="ENVMAP_TYPE_CUBE";break;case Io:n="ENVMAP_TYPE_CUBE_UV";break}return n}function kp(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ei:n="ENVMAP_MODE_REFRACTION";break}return n}function Vp(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Gl:n="ENVMAP_BLENDING_MULTIPLY";break;case Bl:n="ENVMAP_BLENDING_MIX";break;case Fl:n="ENVMAP_BLENDING_ADD";break}return n}function zp(t){const n=t.envMapCubeUVHeight;if(n===null)return null;const e=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Wp(t,n,e,i){const o=t.getContext(),r=e.defines;let a=e.vertexShader,s=e.fragmentShader;const c=Gp(e),f=Hp(e),p=kp(e),l=Vp(e),d=zp(e),m=Lp(e),g=Up(r),v=o.createProgram();let h,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ni).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ni).join(`
`),u.length>0&&(u+=`
`)):(h=[es(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ni).join(`
`),u=[es(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?ze.tonemapping_pars_fragment:"",e.toneMapping!==On?yp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Cp("linearToOutputTexel",e.outputColorSpace),Pp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ni).join(`
`)),a=Sr(a),a=Za(a,e),a=Qa(a,e),s=Sr(s),s=Za(s,e),s=Qa(s,e),a=Ja(a),s=Ja(s),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",e.glslVersion===Aa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Aa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=S+h+a,x=S+u+s,A=qa(o,o.VERTEX_SHADER,_),w=qa(o,o.FRAGMENT_SHADER,x);o.attachShader(v,A),o.attachShader(v,w),e.index0AttributeName!==void 0?o.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function T(R){if(t.debug.checkShaderErrors){const L=o.getProgramInfoLog(v).trim(),D=o.getShaderInfoLog(A).trim(),N=o.getShaderInfoLog(w).trim();let I=!0,F=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(I=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(o,v,A,w);else{const V=$a(o,A,"vertex"),B=$a(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+V+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(F=!1);F&&(R.diagnostics={runnable:I,programLog:L,vertexShader:{log:D,prefix:h},fragmentShader:{log:N,prefix:u}})}o.deleteShader(A),o.deleteShader(w),P=new go(o,v),E=Dp(o,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(v,bp)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ap++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let Xp=0;class Kp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const e=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const e=this.materialCache.get(n);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const e=this.materialCache;let i=e.get(n);return i===void 0&&(i=new Set,e.set(n,i)),i}_getShaderStage(n){const e=this.shaderCache;let i=e.get(n);return i===void 0&&(i=new Yp(n),e.set(n,i)),i}}class Yp{constructor(n){this.id=Xp++,this.code=n,this.usedTimes=0}}function qp(t,n,e,i,o,r,a){const s=new Rl,c=new Kp,f=new Set,p=[],l=o.logarithmicDepthBuffer,d=o.vertexTextures;let m=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return f.add(E),E===0?"uv":`uv${E}`}function h(E,M,R,L,D){const N=L.fog,I=D.geometry,F=E.isMeshStandardMaterial?L.environment:null,V=(E.isMeshStandardMaterial?e:n).get(E.envMap||F),B=V&&V.mapping===Io?V.image.height:null,j=g[E.type];E.precision!==null&&(m=o.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const re=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,fe=re!==void 0?re.length:0;let me=0;I.morphAttributes.position!==void 0&&(me=1),I.morphAttributes.normal!==void 0&&(me=2),I.morphAttributes.color!==void 0&&(me=3);let He,K,ee,ue;if(j){const nt=_n[j];He=nt.vertexShader,K=nt.fragmentShader}else He=E.vertexShader,K=E.fragmentShader,c.update(E),ee=c.getVertexShaderID(E),ue=c.getFragmentShaderID(E);const ie=t.getRenderTarget(),Ae=t.state.buffers.depth.getReversed(),$=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,Be=!!E.map,Ge=!!E.matcap,Te=!!V,U=!!E.aoMap,qe=!!E.lightMap,Pe=!!E.bumpMap,De=!!E.normalMap,Y=!!E.displacementMap,be=!!E.emissiveMap,ae=!!E.metalnessMap,y=!!E.roughnessMap,b=E.anisotropy>0,z=E.clearcoat>0,Z=E.dispersion>0,te=E.iridescence>0,Q=E.sheen>0,Ee=E.transmission>0,ce=b&&!!E.anisotropyMap,Ce=z&&!!E.clearcoatMap,Le=z&&!!E.clearcoatNormalMap,ne=z&&!!E.clearcoatRoughnessMap,ve=te&&!!E.iridescenceMap,Ue=te&&!!E.iridescenceThicknessMap,Oe=Q&&!!E.sheenColorMap,Se=Q&&!!E.sheenRoughnessMap,Ye=!!E.specularMap,We=!!E.specularColorMap,ct=!!E.specularIntensityMap,O=Ee&&!!E.transmissionMap,pe=Ee&&!!E.thicknessMap,q=!!E.gradientMap,J=!!E.alphaMap,ge=E.alphaTest>0,he=!!E.alphaHash,Ve=!!E.extensions;let mt=On;E.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(mt=t.toneMapping);const Nt={shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:He,fragmentShader:K,defines:E.defines,customVertexShaderID:ee,customFragmentShaderID:ue,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:$,instancingColor:$&&D.instanceColor!==null,instancingMorph:$&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qt,alphaToCoverage:!!E.alphaToCoverage,map:Be,matcap:Ge,envMap:Te,envMapMode:Te&&V.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:qe,bumpMap:Pe,normalMap:De,displacementMap:d&&Y,emissiveMap:be,normalMapObjectSpace:De&&E.normalMapType===El,normalMapTangentSpace:De&&E.normalMapType===Ml,metalnessMap:ae,roughnessMap:y,anisotropy:b,anisotropyMap:ce,clearcoat:z,clearcoatMap:Ce,clearcoatNormalMap:Le,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:te,iridescenceMap:ve,iridescenceThicknessMap:Ue,sheen:Q,sheenColorMap:Oe,sheenRoughnessMap:Se,specularMap:Ye,specularColorMap:We,specularIntensityMap:ct,transmission:Ee,transmissionMap:O,thicknessMap:pe,gradientMap:q,opaque:E.transparent===!1&&E.blending===mo&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:ge,alphaHash:he,combine:E.combine,mapUv:Be&&v(E.map.channel),aoMapUv:U&&v(E.aoMap.channel),lightMapUv:qe&&v(E.lightMap.channel),bumpMapUv:Pe&&v(E.bumpMap.channel),normalMapUv:De&&v(E.normalMap.channel),displacementMapUv:Y&&v(E.displacementMap.channel),emissiveMapUv:be&&v(E.emissiveMap.channel),metalnessMapUv:ae&&v(E.metalnessMap.channel),roughnessMapUv:y&&v(E.roughnessMap.channel),anisotropyMapUv:ce&&v(E.anisotropyMap.channel),clearcoatMapUv:Ce&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Le&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(E.sheenRoughnessMap.channel),specularMapUv:Ye&&v(E.specularMap.channel),specularColorMapUv:We&&v(E.specularColorMap.channel),specularIntensityMapUv:ct&&v(E.specularIntensityMap.channel),transmissionMapUv:O&&v(E.transmissionMap.channel),thicknessMapUv:pe&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(De||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Be||J),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:Ae,skinning:D.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:mt,decodeVideoTexture:Be&&E.map.isVideoTexture===!0&&vt.getTransfer(E.map.colorSpace)===ft,decodeVideoTextureEmissive:be&&E.emissiveMap.isVideoTexture===!0&&vt.getTransfer(E.emissiveMap.colorSpace)===ft,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ct,flipSided:E.side===Zt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ve&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&E.extensions.multiDraw===!0||se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Nt.vertexUv1s=f.has(1),Nt.vertexUv2s=f.has(2),Nt.vertexUv3s=f.has(3),f.clear(),Nt}function u(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)M.push(R),M.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(S(M,E),_(M,E),M.push(t.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function S(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),E.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reverseDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),E.push(s.mask)}function x(E){const M=g[E.type];let R;if(M){const L=_n[M];R=Sl.clone(L.uniforms)}else R=E.uniforms;return R}function A(E,M){let R;for(let L=0,D=p.length;L<D;L++){const N=p[L];if(N.cacheKey===M){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Wp(t,M,E,r),p.push(R)),R}function w(E){if(--E.usedTimes===0){const M=p.indexOf(E);p[M]=p[p.length-1],p.pop(),E.destroy()}}function T(E){c.remove(E)}function P(){c.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:p,dispose:P}}function jp(){let t=new WeakMap;function n(a){return t.has(a)}function e(a){let s=t.get(a);return s===void 0&&(s={},t.set(a,s)),s}function i(a){t.delete(a)}function o(a,s,c){t.get(a)[s]=c}function r(){t=new WeakMap}return{has:n,get:e,remove:i,update:o,dispose:r}}function $p(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.material.id!==n.material.id?t.material.id-n.material.id:t.z!==n.z?t.z-n.z:t.id-n.id}function ts(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.z!==n.z?n.z-t.z:t.id-n.id}function ns(){const t=[];let n=0;const e=[],i=[],o=[];function r(){n=0,e.length=0,i.length=0,o.length=0}function a(l,d,m,g,v,h){let u=t[n];return u===void 0?(u={id:l.id,object:l,geometry:d,material:m,groupOrder:g,renderOrder:l.renderOrder,z:v,group:h},t[n]=u):(u.id=l.id,u.object=l,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=l.renderOrder,u.z=v,u.group=h),n++,u}function s(l,d,m,g,v,h){const u=a(l,d,m,g,v,h);m.transmission>0?i.push(u):m.transparent===!0?o.push(u):e.push(u)}function c(l,d,m,g,v,h){const u=a(l,d,m,g,v,h);m.transmission>0?i.unshift(u):m.transparent===!0?o.unshift(u):e.unshift(u)}function f(l,d){e.length>1&&e.sort(l||$p),i.length>1&&i.sort(d||ts),o.length>1&&o.sort(d||ts)}function p(){for(let l=n,d=t.length;l<d;l++){const m=t[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:o,init:r,push:s,unshift:c,finish:p,sort:f}}function Zp(){let t=new WeakMap;function n(i,o){const r=t.get(i);let a;return r===void 0?(a=new ns,t.set(i,[a])):o>=r.length?(a=new ns,r.push(a)):a=r[o],a}function e(){t=new WeakMap}return{get:n,dispose:e}}function Qp(){const t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let e;switch(n.type){case"DirectionalLight":e={direction:new _e,color:new Re};break;case"SpotLight":e={position:new _e,direction:new _e,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new _e,color:new Re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new _e,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":e={color:new Re,position:new _e,halfWidth:new _e,halfHeight:new _e};break}return t[n.id]=e,e}}}function Jp(){const t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let e;switch(n.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[n.id]=e,e}}}let eh=0;function th(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function nh(t){const n=new Qp,e=Jp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new _e);const o=new _e,r=new hn,a=new hn;function s(f){let p=0,l=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,v=0,h=0,u=0,S=0,_=0,x=0,A=0,w=0,T=0;f.sort(th);for(let E=0,M=f.length;E<M;E++){const R=f[E],L=R.color,D=R.intensity,N=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)p+=L.r*D,l+=L.g*D,d+=L.b*D;else if(R.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(R.sh.coefficients[F],D);T++}else if(R.isDirectionalLight){const F=n.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,B=e.get(R);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=R.shadow.matrix,S++}i.directional[m]=F,m++}else if(R.isSpotLight){const F=n.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(L).multiplyScalar(D),F.distance=N,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,i.spot[v]=F;const V=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,V.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=V.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=I,x++}v++}else if(R.isRectAreaLight){const F=n.get(R);F.color.copy(L).multiplyScalar(D),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),i.rectArea[h]=F,h++}else if(R.isPointLight){const F=n.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){const V=R.shadow,B=e.get(R);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=F,g++}else if(R.isHemisphereLight){const F=n.get(R);F.skyColor.copy(R.color).multiplyScalar(D),F.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[u]=F,u++}}h>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=l,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==h||P.hemiLength!==u||P.numDirectionalShadows!==S||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=h,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=h,P.hemiLength=u,P.numDirectionalShadows=S,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=T,i.version=eh++)}function c(f,p){let l=0,d=0,m=0,g=0,v=0;const h=p.matrixWorldInverse;for(let u=0,S=f.length;u<S;u++){const _=f[u];if(_.isDirectionalLight){const x=i.directional[l];x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),l++}else if(_.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),m++}else if(_.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),a.identity(),r.copy(_.matrixWorld),r.premultiply(h),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),d++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(h),v++}}}return{setup:s,setupView:c,state:i}}function is(t){const n=new nh(t),e=[],i=[];function o(p){f.camera=p,e.length=0,i.length=0}function r(p){e.push(p)}function a(p){i.push(p)}function s(){n.setup(e)}function c(p){n.setupView(e,p)}const f={lightsArray:e,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function ih(t){let n=new WeakMap;function e(o,r=0){const a=n.get(o);let s;return a===void 0?(s=new is(t),n.set(o,[s])):r>=a.length?(s=new is(t),a.push(s)):s=a[r],s}function i(){n=new WeakMap}return{get:e,dispose:i}}const oh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rh=`uniform sampler2D shadow_pass;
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
}`;function ah(t,n,e){let i=new Ts;const o=new yt,r=new yt,a=new Xt,s=new Ps({depthPacking:Ls}),c=new sl,f={},p=e.maxTextureSize,l={[Mi]:Zt,[Zt]:Mi,[Ct]:Ct},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:oh,fragmentShader:rh}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new at(g,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let u=this.type;this.render=function(w,T,P){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;const E=t.getRenderTarget(),M=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),L=t.state;L.setBlending(ni),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=u!==bn&&this.type===bn,N=u===bn&&this.type!==bn;for(let I=0,F=w.length;I<F;I++){const V=w[I],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const j=B.getFrameExtents();if(o.multiply(j),r.copy(B.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(r.x=Math.floor(p/j.x),o.x=r.x*j.x,B.mapSize.x=r.x),o.y>p&&(r.y=Math.floor(p/j.y),o.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||D===!0||N===!0){const fe=this.type!==bn?{minFilter:ti,magFilter:ti}:{};B.map!==null&&B.map.dispose(),B.map=new ri(o.x,o.y,fe),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}t.setRenderTarget(B.map),t.clear();const re=B.getViewportCount();for(let fe=0;fe<re;fe++){const me=B.getViewport(fe);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),L.viewport(a),B.updateMatrices(V,fe),i=B.getFrustum(),x(T,P,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===bn&&S(B,P),B.needsUpdate=!1}u=this.type,h.needsUpdate=!1,t.setRenderTarget(E,M,R)};function S(w,T){const P=n.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ri(o.x,o.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(T,null,P,d,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(T,null,P,m,v,null)}function _(w,T,P,E){let M=null;const R=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?c:s,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=M.uuid,D=T.uuid;let N=f[L];N===void 0&&(N={},f[L]=N);let I=N[D];I===void 0&&(I=M.clone(),N[D]=I,T.addEventListener("dispose",A)),M=I}if(M.visible=T.visible,M.wireframe=T.wireframe,E===bn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:l[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=t.properties.get(M);L.light=P}return M}function x(w,T,P,E,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===bn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const D=n.update(w),N=w.material;if(Array.isArray(N)){const I=D.groups;for(let F=0,V=I.length;F<V;F++){const B=I[F],j=N[B.materialIndex];if(j&&j.visible){const re=_(w,j,E,M);w.onBeforeShadow(t,w,T,P,D,re,B),t.renderBufferDirect(P,null,D,re,w,B),w.onAfterShadow(t,w,T,P,D,re,B)}}}else if(N.visible){const I=_(w,N,E,M);w.onBeforeShadow(t,w,T,P,D,I,null),t.renderBufferDirect(P,null,D,I,w,null),w.onAfterShadow(t,w,T,P,D,I,null)}}const L=w.children;for(let D=0,N=L.length;D<N;D++)x(L[D],T,P,E,M)}function A(w){w.target.removeEventListener("dispose",A);for(const P in f){const E=f[P],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const sh={[pr]:dr,[ur]:cr,[fr]:sr,[To]:lr,[dr]:pr,[cr]:ur,[sr]:fr,[lr]:To};function ch(t,n){function e(){let O=!1;const pe=new Xt;let q=null;const J=new Xt(0,0,0,0);return{setMask:function(ge){q!==ge&&!O&&(t.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){O=ge},setClear:function(ge,he,Ve,mt,Nt){Nt===!0&&(ge*=mt,he*=mt,Ve*=mt),pe.set(ge,he,Ve,mt),J.equals(pe)===!1&&(t.clearColor(ge,he,Ve,mt),J.copy(pe))},reset:function(){O=!1,q=null,J.set(-1,0,0,0)}}}function i(){let O=!1,pe=!1,q=null,J=null,ge=null;return{setReversed:function(he){if(pe!==he){const Ve=n.get("EXT_clip_control");he?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),pe=he;const mt=ge;ge=null,this.setClear(mt)}},getReversed:function(){return pe},setTest:function(he){he?ie(t.DEPTH_TEST):Ae(t.DEPTH_TEST)},setMask:function(he){q!==he&&!O&&(t.depthMask(he),q=he)},setFunc:function(he){if(pe&&(he=sh[he]),J!==he){switch(he){case pr:t.depthFunc(t.NEVER);break;case dr:t.depthFunc(t.ALWAYS);break;case ur:t.depthFunc(t.LESS);break;case To:t.depthFunc(t.LEQUAL);break;case fr:t.depthFunc(t.EQUAL);break;case lr:t.depthFunc(t.GEQUAL);break;case cr:t.depthFunc(t.GREATER);break;case sr:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}J=he}},setLocked:function(he){O=he},setClear:function(he){ge!==he&&(pe&&(he=1-he),t.clearDepth(he),ge=he)},reset:function(){O=!1,q=null,J=null,ge=null,pe=!1}}}function o(){let O=!1,pe=null,q=null,J=null,ge=null,he=null,Ve=null,mt=null,Nt=null;return{setTest:function(nt){O||(nt?ie(t.STENCIL_TEST):Ae(t.STENCIL_TEST))},setMask:function(nt){pe!==nt&&!O&&(t.stencilMask(nt),pe=nt)},setFunc:function(nt,cn,En){(q!==nt||J!==cn||ge!==En)&&(t.stencilFunc(nt,cn,En),q=nt,J=cn,ge=En)},setOp:function(nt,cn,En){(he!==nt||Ve!==cn||mt!==En)&&(t.stencilOp(nt,cn,En),he=nt,Ve=cn,mt=En)},setLocked:function(nt){O=nt},setClear:function(nt){Nt!==nt&&(t.clearStencil(nt),Nt=nt)},reset:function(){O=!1,pe=null,q=null,J=null,ge=null,he=null,Ve=null,mt=null,Nt=null}}}const r=new e,a=new i,s=new o,c=new WeakMap,f=new WeakMap;let p={},l={},d=new WeakMap,m=[],g=null,v=!1,h=null,u=null,S=null,_=null,x=null,A=null,w=null,T=new Re(0,0,0),P=0,E=!1,M=null,R=null,L=null,D=null,N=null;const I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,V=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=V>=2);let j=null,re={};const fe=t.getParameter(t.SCISSOR_BOX),me=t.getParameter(t.VIEWPORT),He=new Xt().fromArray(fe),K=new Xt().fromArray(me);function ee(O,pe,q,J){const ge=new Uint8Array(4),he=t.createTexture();t.bindTexture(O,he),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ve=0;Ve<q;Ve++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(pe,0,t.RGBA,1,1,J,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(pe+Ve,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return he}const ue={};ue[t.TEXTURE_2D]=ee(t.TEXTURE_2D,t.TEXTURE_2D,1),ue[t.TEXTURE_CUBE_MAP]=ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[t.TEXTURE_2D_ARRAY]=ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ue[t.TEXTURE_3D]=ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ie(t.DEPTH_TEST),a.setFunc(To),Pe(!1),De(Sa),ie(t.CULL_FACE),U(ni);function ie(O){p[O]!==!0&&(t.enable(O),p[O]=!0)}function Ae(O){p[O]!==!1&&(t.disable(O),p[O]=!1)}function $(O,pe){return l[O]!==pe?(t.bindFramebuffer(O,pe),l[O]=pe,O===t.DRAW_FRAMEBUFFER&&(l[t.FRAMEBUFFER]=pe),O===t.FRAMEBUFFER&&(l[t.DRAW_FRAMEBUFFER]=pe),!0):!1}function se(O,pe){let q=m,J=!1;if(O){q=d.get(pe),q===void 0&&(q=[],d.set(pe,q));const ge=O.textures;if(q.length!==ge.length||q[0]!==t.COLOR_ATTACHMENT0){for(let he=0,Ve=ge.length;he<Ve;he++)q[he]=t.COLOR_ATTACHMENT0+he;q.length=ge.length,J=!0}}else q[0]!==t.BACK&&(q[0]=t.BACK,J=!0);J&&t.drawBuffers(q)}function Be(O){return g!==O?(t.useProgram(O),g=O,!0):!1}const Ge={[yi]:t.FUNC_ADD,[Bc]:t.FUNC_SUBTRACT,[Fc]:t.FUNC_REVERSE_SUBTRACT};Ge[Hl]=t.MIN,Ge[kl]=t.MAX;const Te={[Jc]:t.ZERO,[Qc]:t.ONE,[Zc]:t.SRC_COLOR,[$c]:t.SRC_ALPHA,[jc]:t.SRC_ALPHA_SATURATE,[qc]:t.DST_COLOR,[Yc]:t.DST_ALPHA,[Kc]:t.ONE_MINUS_SRC_COLOR,[Xc]:t.ONE_MINUS_SRC_ALPHA,[Wc]:t.ONE_MINUS_DST_COLOR,[zc]:t.ONE_MINUS_DST_ALPHA,[Vc]:t.CONSTANT_COLOR,[kc]:t.ONE_MINUS_CONSTANT_COLOR,[Hc]:t.CONSTANT_ALPHA,[Gc]:t.ONE_MINUS_CONSTANT_ALPHA};function U(O,pe,q,J,ge,he,Ve,mt,Nt,nt){if(O===ni){v===!0&&(Ae(t.BLEND),v=!1);return}if(v===!1&&(ie(t.BLEND),v=!0),O!==vl){if(O!==h||nt!==E){if((u!==yi||x!==yi)&&(t.blendEquation(t.FUNC_ADD),u=yi,x=yi),nt)switch(O){case mo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ao:t.blendFunc(t.ONE,t.ONE);break;case Ea:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ma:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case mo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ao:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Ea:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ma:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,_=null,A=null,w=null,T.set(0,0,0),P=0,h=O,E=nt}return}ge=ge||pe,he=he||q,Ve=Ve||J,(pe!==u||ge!==x)&&(t.blendEquationSeparate(Ge[pe],Ge[ge]),u=pe,x=ge),(q!==S||J!==_||he!==A||Ve!==w)&&(t.blendFuncSeparate(Te[q],Te[J],Te[he],Te[Ve]),S=q,_=J,A=he,w=Ve),(mt.equals(T)===!1||Nt!==P)&&(t.blendColor(mt.r,mt.g,mt.b,Nt),T.copy(mt),P=Nt),h=O,E=!1}function qe(O,pe){O.side===Ct?Ae(t.CULL_FACE):ie(t.CULL_FACE);let q=O.side===Zt;pe&&(q=!q),Pe(q),O.blending===mo&&O.transparent===!1?U(ni):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const J=O.stencilWrite;s.setTest(J),J&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),be(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):Ae(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(O){M!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),M=O)}function De(O){O!==gl?(ie(t.CULL_FACE),O!==R&&(O===Sa?t.cullFace(t.BACK):O===_l?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ae(t.CULL_FACE),R=O}function Y(O){O!==L&&(F&&t.lineWidth(O),L=O)}function be(O,pe,q){O?(ie(t.POLYGON_OFFSET_FILL),(D!==pe||N!==q)&&(t.polygonOffset(pe,q),D=pe,N=q)):Ae(t.POLYGON_OFFSET_FILL)}function ae(O){O?ie(t.SCISSOR_TEST):Ae(t.SCISSOR_TEST)}function y(O){O===void 0&&(O=t.TEXTURE0+I-1),j!==O&&(t.activeTexture(O),j=O)}function b(O,pe,q){q===void 0&&(j===null?q=t.TEXTURE0+I-1:q=j);let J=re[q];J===void 0&&(J={type:void 0,texture:void 0},re[q]=J),(J.type!==O||J.texture!==pe)&&(j!==q&&(t.activeTexture(q),j=q),t.bindTexture(O,pe||ue[O]),J.type=O,J.texture=pe)}function z(){const O=re[j];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{t.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{t.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{t.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{t.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{t.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{t.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{t.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{t.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{t.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(O){He.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),He.copy(O))}function Se(O){K.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function Ye(O,pe){let q=f.get(pe);q===void 0&&(q=new WeakMap,f.set(pe,q));let J=q.get(O);J===void 0&&(J=t.getUniformBlockIndex(pe,O.name),q.set(O,J))}function We(O,pe){const J=f.get(pe).get(O);c.get(pe)!==J&&(t.uniformBlockBinding(pe,J,O.__bindingPointIndex),c.set(pe,J))}function ct(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},j=null,re={},l={},d=new WeakMap,m=[],g=null,v=!1,h=null,u=null,S=null,_=null,x=null,A=null,w=null,T=new Re(0,0,0),P=0,E=!1,M=null,R=null,L=null,D=null,N=null,He.set(0,0,t.canvas.width,t.canvas.height),K.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:ie,disable:Ae,bindFramebuffer:$,drawBuffers:se,useProgram:Be,setBlending:U,setMaterial:qe,setFlipSided:Pe,setCullFace:De,setLineWidth:Y,setPolygonOffset:be,setScissorTest:ae,activeTexture:y,bindTexture:b,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:te,texImage2D:ve,texImage3D:Ue,updateUBOMapping:Ye,uniformBlockBinding:We,texStorage2D:Le,texStorage3D:ne,texSubImage2D:Q,texSubImage3D:Ee,compressedTexSubImage2D:ce,compressedTexSubImage3D:Ce,scissor:Oe,viewport:Se,reset:ct}}function lh(t,n,e,i,o,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new yt,p=new WeakMap;let l;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,b){return m?new OffscreenCanvas(y,b):Ol("canvas")}function v(y,b,z){let Z=1;const te=ae(y);if((te.width>z||te.height>z)&&(Z=z/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const Q=Math.floor(Z*te.width),Ee=Math.floor(Z*te.height);l===void 0&&(l=g(Q,Ee));const ce=b?g(Q,Ee):l;return ce.width=Q,ce.height=Ee,ce.getContext("2d").drawImage(y,0,0,Q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Q+"x"+Ee+")."),ce}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),y;return y}function h(y){return y.generateMipmaps}function u(y){t.generateMipmap(y)}function S(y){return y.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?t.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(y,b,z,Z,te=!1){if(y!==null){if(t[y]!==void 0)return t[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Q=b;if(b===t.RED&&(z===t.FLOAT&&(Q=t.R32F),z===t.HALF_FLOAT&&(Q=t.R16F),z===t.UNSIGNED_BYTE&&(Q=t.R8)),b===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.R8UI),z===t.UNSIGNED_SHORT&&(Q=t.R16UI),z===t.UNSIGNED_INT&&(Q=t.R32UI),z===t.BYTE&&(Q=t.R8I),z===t.SHORT&&(Q=t.R16I),z===t.INT&&(Q=t.R32I)),b===t.RG&&(z===t.FLOAT&&(Q=t.RG32F),z===t.HALF_FLOAT&&(Q=t.RG16F),z===t.UNSIGNED_BYTE&&(Q=t.RG8)),b===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.RG8UI),z===t.UNSIGNED_SHORT&&(Q=t.RG16UI),z===t.UNSIGNED_INT&&(Q=t.RG32UI),z===t.BYTE&&(Q=t.RG8I),z===t.SHORT&&(Q=t.RG16I),z===t.INT&&(Q=t.RG32I)),b===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),z===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),z===t.UNSIGNED_INT&&(Q=t.RGB32UI),z===t.BYTE&&(Q=t.RGB8I),z===t.SHORT&&(Q=t.RGB16I),z===t.INT&&(Q=t.RGB32I)),b===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),z===t.UNSIGNED_INT&&(Q=t.RGBA32UI),z===t.BYTE&&(Q=t.RGBA8I),z===t.SHORT&&(Q=t.RGBA16I),z===t.INT&&(Q=t.RGBA32I)),b===t.RGB&&z===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),b===t.RGBA){const Ee=te?Hs:vt.getTransfer(Z);z===t.FLOAT&&(Q=t.RGBA32F),z===t.HALF_FLOAT&&(Q=t.RGBA16F),z===t.UNSIGNED_BYTE&&(Q=Ee===ft?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&n.get("EXT_color_buffer_float"),Q}function x(y,b){let z;return y?b===null||b===Wi||b===zi?z=t.DEPTH24_STENCIL8:b===Zn?z=t.DEPTH32F_STENCIL8:b===bo&&(z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===zi?z=t.DEPTH_COMPONENT24:b===Zn?z=t.DEPTH_COMPONENT32F:b===bo&&(z=t.DEPTH_COMPONENT16),z}function A(y,b){return h(y)===!0||y.isFramebufferTexture&&y.minFilter!==ti&&y.minFilter!==yn?Math.log2(Math.max(b.width,b.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?b.mipmaps.length:1}function w(y){const b=y.target;b.removeEventListener("dispose",w),P(b),b.isVideoTexture&&p.delete(b)}function T(y){const b=y.target;b.removeEventListener("dispose",T),M(b)}function P(y){const b=i.get(y);if(b.__webglInit===void 0)return;const z=y.source,Z=d.get(z);if(Z){const te=Z[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&E(y),Object.keys(Z).length===0&&d.delete(z)}i.remove(y)}function E(y){const b=i.get(y);t.deleteTexture(b.__webglTexture);const z=y.source,Z=d.get(z);delete Z[b.__cacheKey],a.memory.textures--}function M(y){const b=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let te=0;te<b.__webglFramebuffer[Z].length;te++)t.deleteFramebuffer(b.__webglFramebuffer[Z][te]);else t.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)t.deleteFramebuffer(b.__webglFramebuffer[Z]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=y.textures;for(let Z=0,te=z.length;Z<te;Z++){const Q=i.get(z[Z]);Q.__webglTexture&&(t.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(z[Z])}i.remove(y)}let R=0;function L(){R=0}function D(){const y=R;return y>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+o.maxTextures),R+=1,y}function N(y){const b=[];return b.push(y.wrapS),b.push(y.wrapT),b.push(y.wrapR||0),b.push(y.magFilter),b.push(y.minFilter),b.push(y.anisotropy),b.push(y.internalFormat),b.push(y.format),b.push(y.type),b.push(y.generateMipmaps),b.push(y.premultiplyAlpha),b.push(y.flipY),b.push(y.unpackAlignment),b.push(y.colorSpace),b.join()}function I(y,b){const z=i.get(y);if(y.isVideoTexture&&Y(y),y.isRenderTargetTexture===!1&&y.version>0&&z.__version!==y.version){const Z=y.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,y,b);return}}e.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+b)}function F(y,b){const z=i.get(y);if(y.version>0&&z.__version!==y.version){K(z,y,b);return}e.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+b)}function V(y,b){const z=i.get(y);if(y.version>0&&z.__version!==y.version){K(z,y,b);return}e.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+b)}function B(y,b){const z=i.get(y);if(y.version>0&&z.__version!==y.version){ee(z,y,b);return}e.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+b)}const j={[Xi]:t.REPEAT,[Rs]:t.CLAMP_TO_EDGE,[As]:t.MIRRORED_REPEAT},re={[ti]:t.NEAREST,[ws]:t.NEAREST_MIPMAP_NEAREST,[Ii]:t.NEAREST_MIPMAP_LINEAR,[yn]:t.LINEAR,[ho]:t.LINEAR_MIPMAP_NEAREST,[$n]:t.LINEAR_MIPMAP_LINEAR},fe={[al]:t.NEVER,[rl]:t.ALWAYS,[ol]:t.LESS,[Cs]:t.LEQUAL,[il]:t.EQUAL,[nl]:t.GEQUAL,[tl]:t.GREATER,[el]:t.NOTEQUAL};function me(y,b){if(b.type===Zn&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===yn||b.magFilter===ho||b.magFilter===Ii||b.magFilter===$n||b.minFilter===yn||b.minFilter===ho||b.minFilter===Ii||b.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(y,t.TEXTURE_WRAP_S,j[b.wrapS]),t.texParameteri(y,t.TEXTURE_WRAP_T,j[b.wrapT]),(y===t.TEXTURE_3D||y===t.TEXTURE_2D_ARRAY)&&t.texParameteri(y,t.TEXTURE_WRAP_R,j[b.wrapR]),t.texParameteri(y,t.TEXTURE_MAG_FILTER,re[b.magFilter]),t.texParameteri(y,t.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(t.texParameteri(y,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(y,t.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ti||b.minFilter!==Ii&&b.minFilter!==$n||b.type===Zn&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const z=n.get("EXT_texture_filter_anisotropic");t.texParameterf(y,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function He(y,b){let z=!1;y.__webglInit===void 0&&(y.__webglInit=!0,b.addEventListener("dispose",w));const Z=b.source;let te=d.get(Z);te===void 0&&(te={},d.set(Z,te));const Q=N(b);if(Q!==y.__cacheKey){te[Q]===void 0&&(te[Q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[Q].usedTimes++;const Ee=te[y.__cacheKey];Ee!==void 0&&(te[y.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(b)),y.__cacheKey=Q,y.__webglTexture=te[Q].texture}return z}function K(y,b,z){let Z=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=t.TEXTURE_3D);const te=He(y,b),Q=b.source;e.bindTexture(Z,y.__webglTexture,t.TEXTURE0+z);const Ee=i.get(Q);if(Q.version!==Ee.__version||te===!0){e.activeTexture(t.TEXTURE0+z);const ce=vt.getPrimaries(vt.workingColorSpace),Ce=b.colorSpace===qn?null:vt.getPrimaries(b.colorSpace),Le=b.colorSpace===qn||ce===Ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ne=v(b.image,!1,o.maxTextureSize);ne=be(b,ne);const ve=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type);let Oe=_(b.internalFormat,ve,Ue,b.colorSpace,b.isVideoTexture);me(Z,b);let Se;const Ye=b.mipmaps,We=b.isVideoTexture!==!0,ct=Ee.__version===void 0||te===!0,O=Q.dataReady,pe=A(b,ne);if(b.isDepthTexture)Oe=x(b.format===Eo,b.type),ct&&(We?e.texStorage2D(t.TEXTURE_2D,1,Oe,ne.width,ne.height):e.texImage2D(t.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ve,Ue,null));else if(b.isDataTexture)if(Ye.length>0){We&&ct&&e.texStorage2D(t.TEXTURE_2D,pe,Oe,Ye[0].width,Ye[0].height);for(let q=0,J=Ye.length;q<J;q++)Se=Ye[q],We?O&&e.texSubImage2D(t.TEXTURE_2D,q,0,0,Se.width,Se.height,ve,Ue,Se.data):e.texImage2D(t.TEXTURE_2D,q,Oe,Se.width,Se.height,0,ve,Ue,Se.data);b.generateMipmaps=!1}else We?(ct&&e.texStorage2D(t.TEXTURE_2D,pe,Oe,ne.width,ne.height),O&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,Ue,ne.data)):e.texImage2D(t.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ve,Ue,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){We&&ct&&e.texStorage3D(t.TEXTURE_2D_ARRAY,pe,Oe,Ye[0].width,Ye[0].height,ne.depth);for(let q=0,J=Ye.length;q<J;q++)if(Se=Ye[q],b.format!==Cn)if(ve!==null)if(We){if(O)if(b.layerUpdates.size>0){const ge=ba(Se.width,Se.height,b.format,b.type);for(const he of b.layerUpdates){const Ve=Se.data.subarray(he*ge/Se.data.BYTES_PER_ELEMENT,(he+1)*ge/Se.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,he,Se.width,Se.height,1,ve,Ve)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,ne.depth,ve,Se.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,q,Oe,Se.width,Se.height,ne.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?O&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,ne.depth,ve,Ue,Se.data):e.texImage3D(t.TEXTURE_2D_ARRAY,q,Oe,Se.width,Se.height,ne.depth,0,ve,Ue,Se.data)}else{We&&ct&&e.texStorage2D(t.TEXTURE_2D,pe,Oe,Ye[0].width,Ye[0].height);for(let q=0,J=Ye.length;q<J;q++)Se=Ye[q],b.format!==Cn?ve!==null?We?O&&e.compressedTexSubImage2D(t.TEXTURE_2D,q,0,0,Se.width,Se.height,ve,Se.data):e.compressedTexImage2D(t.TEXTURE_2D,q,Oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?O&&e.texSubImage2D(t.TEXTURE_2D,q,0,0,Se.width,Se.height,ve,Ue,Se.data):e.texImage2D(t.TEXTURE_2D,q,Oe,Se.width,Se.height,0,ve,Ue,Se.data)}else if(b.isDataArrayTexture)if(We){if(ct&&e.texStorage3D(t.TEXTURE_2D_ARRAY,pe,Oe,ne.width,ne.height,ne.depth),O)if(b.layerUpdates.size>0){const q=ba(ne.width,ne.height,b.format,b.type);for(const J of b.layerUpdates){const ge=ne.data.subarray(J*q/ne.data.BYTES_PER_ELEMENT,(J+1)*q/ne.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ve,Ue,ge)}b.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Ue,ne.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,Oe,ne.width,ne.height,ne.depth,0,ve,Ue,ne.data);else if(b.isData3DTexture)We?(ct&&e.texStorage3D(t.TEXTURE_3D,pe,Oe,ne.width,ne.height,ne.depth),O&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Ue,ne.data)):e.texImage3D(t.TEXTURE_3D,0,Oe,ne.width,ne.height,ne.depth,0,ve,Ue,ne.data);else if(b.isFramebufferTexture){if(ct)if(We)e.texStorage2D(t.TEXTURE_2D,pe,Oe,ne.width,ne.height);else{let q=ne.width,J=ne.height;for(let ge=0;ge<pe;ge++)e.texImage2D(t.TEXTURE_2D,ge,Oe,q,J,0,ve,Ue,null),q>>=1,J>>=1}}else if(Ye.length>0){if(We&&ct){const q=ae(Ye[0]);e.texStorage2D(t.TEXTURE_2D,pe,Oe,q.width,q.height)}for(let q=0,J=Ye.length;q<J;q++)Se=Ye[q],We?O&&e.texSubImage2D(t.TEXTURE_2D,q,0,0,ve,Ue,Se):e.texImage2D(t.TEXTURE_2D,q,Oe,ve,Ue,Se);b.generateMipmaps=!1}else if(We){if(ct){const q=ae(ne);e.texStorage2D(t.TEXTURE_2D,pe,Oe,q.width,q.height)}O&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Ue,ne)}else e.texImage2D(t.TEXTURE_2D,0,Oe,ve,Ue,ne);h(b)&&u(Z),Ee.__version=Q.version,b.onUpdate&&b.onUpdate(b)}y.__version=b.version}function ee(y,b,z){if(b.image.length!==6)return;const Z=He(y,b),te=b.source;e.bindTexture(t.TEXTURE_CUBE_MAP,y.__webglTexture,t.TEXTURE0+z);const Q=i.get(te);if(te.version!==Q.__version||Z===!0){e.activeTexture(t.TEXTURE0+z);const Ee=vt.getPrimaries(vt.workingColorSpace),ce=b.colorSpace===qn?null:vt.getPrimaries(b.colorSpace),Ce=b.colorSpace===qn||Ee===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Le=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!Le&&!ne?ve[J]=v(b.image[J],!0,o.maxCubemapSize):ve[J]=ne?b.image[J].image:b.image[J],ve[J]=be(b,ve[J]);const Ue=ve[0],Oe=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Ye=_(b.internalFormat,Oe,Se,b.colorSpace),We=b.isVideoTexture!==!0,ct=Q.__version===void 0||Z===!0,O=te.dataReady;let pe=A(b,Ue);me(t.TEXTURE_CUBE_MAP,b);let q;if(Le){We&&ct&&e.texStorage2D(t.TEXTURE_CUBE_MAP,pe,Ye,Ue.width,Ue.height);for(let J=0;J<6;J++){q=ve[J].mipmaps;for(let ge=0;ge<q.length;ge++){const he=q[ge];b.format!==Cn?Oe!==null?We?O&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,he.width,he.height,Oe,he.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Ye,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?O&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,he.width,he.height,Oe,Se,he.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Ye,he.width,he.height,0,Oe,Se,he.data)}}}else{if(q=b.mipmaps,We&&ct){q.length>0&&pe++;const J=ae(ve[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,pe,Ye,J.width,J.height)}for(let J=0;J<6;J++)if(ne){We?O&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,Oe,Se,ve[J].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,ve[J].width,ve[J].height,0,Oe,Se,ve[J].data);for(let ge=0;ge<q.length;ge++){const Ve=q[ge].image[J].image;We?O&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Ve.width,Ve.height,Oe,Se,Ve.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Ye,Ve.width,Ve.height,0,Oe,Se,Ve.data)}}else{We?O&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Oe,Se,ve[J]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,Oe,Se,ve[J]);for(let ge=0;ge<q.length;ge++){const he=q[ge];We?O&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Oe,Se,he.image[J]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Ye,Oe,Se,he.image[J])}}}h(b)&&u(t.TEXTURE_CUBE_MAP),Q.__version=te.version,b.onUpdate&&b.onUpdate(b)}y.__version=b.version}function ue(y,b,z,Z,te,Q){const Ee=r.convert(z.format,z.colorSpace),ce=r.convert(z.type),Ce=_(z.internalFormat,Ee,ce,z.colorSpace),Le=i.get(b),ne=i.get(z);if(ne.__renderTarget=b,!Le.__hasExternalTextures){const ve=Math.max(1,b.width>>Q),Ue=Math.max(1,b.height>>Q);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?e.texImage3D(te,Q,Ce,ve,Ue,b.depth,0,Ee,ce,null):e.texImage2D(te,Q,Ce,ve,Ue,0,Ee,ce,null)}e.bindFramebuffer(t.FRAMEBUFFER,y),De(b)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Z,te,ne.__webglTexture,0,Pe(b)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Z,te,ne.__webglTexture,Q),e.bindFramebuffer(t.FRAMEBUFFER,null)}function ie(y,b,z){if(t.bindRenderbuffer(t.RENDERBUFFER,y),b.depthBuffer){const Z=b.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,Q=x(b.stencilBuffer,te),Ee=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=Pe(b);De(b)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ce,Q,b.width,b.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,ce,Q,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Q,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,y)}else{const Z=b.textures;for(let te=0;te<Z.length;te++){const Q=Z[te],Ee=r.convert(Q.format,Q.colorSpace),ce=r.convert(Q.type),Ce=_(Q.internalFormat,Ee,ce,Q.colorSpace),Le=Pe(b);z&&De(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Ce,b.width,b.height):De(b)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Le,Ce,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Ce,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ae(y,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,y),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I(b.depthTexture,0);const te=Z.__webglTexture,Q=Pe(b);if(b.depthTexture.format===Cr)De(b)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0);else if(b.depthTexture.format===Eo)De(b)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function $(y){const b=i.get(y),z=y.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==y.depthTexture){const Z=y.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=Z}if(y.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Z=y.texture.mipmaps;Z&&Z.length>0?Ae(b.__webglFramebuffer[0],y):Ae(b.__webglFramebuffer,y)}else if(z){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=t.createRenderbuffer(),ie(b.__webglDepthbuffer[Z],y,!1);else{const te=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[Z];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,Q)}}else{const Z=y.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),ie(b.__webglDepthbuffer,y,!1);else{const te=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,Q)}}e.bindFramebuffer(t.FRAMEBUFFER,null)}function se(y,b,z){const Z=i.get(y);b!==void 0&&ue(Z.__webglFramebuffer,y,y.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&$(y)}function Be(y){const b=y.texture,z=i.get(y),Z=i.get(b);y.addEventListener("dispose",T);const te=y.textures,Q=y.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=t.createTexture()),Z.__version=b.version,a.memory.textures++),Q){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let Ce=0;Ce<b.mipmaps.length;Ce++)z.__webglFramebuffer[ce][Ce]=t.createFramebuffer()}else z.__webglFramebuffer[ce]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)z.__webglFramebuffer[ce]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let ce=0,Ce=te.length;ce<Ce;ce++){const Le=i.get(te[ce]);Le.__webglTexture===void 0&&(Le.__webglTexture=t.createTexture(),a.memory.textures++)}if(y.samples>0&&De(y)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<te.length;ce++){const Ce=te[ce];z.__webglColorRenderbuffer[ce]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);const Le=r.convert(Ce.format,Ce.colorSpace),ne=r.convert(Ce.type),ve=_(Ce.internalFormat,Le,ne,Ce.colorSpace,y.isXRRenderTarget===!0),Ue=Pe(y);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue,ve,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}t.bindRenderbuffer(t.RENDERBUFFER,null),y.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),ie(z.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){e.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture),me(t.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)ue(z.__webglFramebuffer[ce][Ce],y,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce);else ue(z.__webglFramebuffer[ce],y,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);h(b)&&u(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ee){for(let ce=0,Ce=te.length;ce<Ce;ce++){const Le=te[ce],ne=i.get(Le);e.bindTexture(t.TEXTURE_2D,ne.__webglTexture),me(t.TEXTURE_2D,Le),ue(z.__webglFramebuffer,y,Le,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,0),h(Le)&&u(t.TEXTURE_2D)}e.unbindTexture()}else{let ce=t.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ce=y.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(ce,Z.__webglTexture),me(ce,b),b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)ue(z.__webglFramebuffer[Ce],y,b,t.COLOR_ATTACHMENT0,ce,Ce);else ue(z.__webglFramebuffer,y,b,t.COLOR_ATTACHMENT0,ce,0);h(b)&&u(ce),e.unbindTexture()}y.depthBuffer&&$(y)}function Ge(y){const b=y.textures;for(let z=0,Z=b.length;z<Z;z++){const te=b[z];if(h(te)){const Q=S(y),Ee=i.get(te).__webglTexture;e.bindTexture(Q,Ee),u(Q),e.unbindTexture()}}}const Te=[],U=[];function qe(y){if(y.samples>0){if(De(y)===!1){const b=y.textures,z=y.width,Z=y.height;let te=t.COLOR_BUFFER_BIT;const Q=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=i.get(y),ce=b.length>1;if(ce)for(let Le=0;Le<b.length;Le++)e.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Ce=y.texture.mipmaps;Ce&&Ce.length>0?e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),ce){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Le]);const ne=i.get(b[Le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ne,0)}t.blitFramebuffer(0,0,z,Z,0,0,z,Z,te,t.NEAREST),c===!0&&(Te.length=0,U.length=0,Te.push(t.COLOR_ATTACHMENT0+Le),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Te.push(Q),U.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,U)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ce)for(let Le=0;Le<b.length;Le++){e.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Le]);const ne=i.get(b[Le]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,ne,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){const b=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Pe(y){return Math.min(o.maxSamples,y.samples)}function De(y){const b=i.get(y);return y.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Y(y){const b=a.render.frame;p.get(y)!==b&&(p.set(y,b),y.update())}function be(y,b){const z=y.colorSpace,Z=y.format,te=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||z!==Qt&&z!==qn&&(vt.getTransfer(z)===ft?(Z!==Cn||te!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function ae(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(f.width=y.naturalWidth||y.width,f.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(f.width=y.displayWidth,f.height=y.displayHeight):(f.width=y.width,f.height=y.height),f}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=se,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=De}function fh(t,n){function e(i,o=qn){let r;const a=vt.getTransfer(o);if(i===ai)return t.UNSIGNED_BYTE;if(i===Us)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ds)return t.UNSIGNED_SHORT_5_5_5_1;if(i===cl)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ll)return t.BYTE;if(i===fl)return t.SHORT;if(i===bo)return t.UNSIGNED_SHORT;if(i===Is)return t.INT;if(i===Wi)return t.UNSIGNED_INT;if(i===Zn)return t.FLOAT;if(i===Do)return t.HALF_FLOAT;if(i===ul)return t.ALPHA;if(i===dl)return t.RGB;if(i===Cn)return t.RGBA;if(i===Cr)return t.DEPTH_COMPONENT;if(i===Eo)return t.DEPTH_STENCIL;if(i===pl)return t.RED;if(i===Ns)return t.RED_INTEGER;if(i===hl)return t.RG;if(i===Os)return t.RG_INTEGER;if(i===Fs)return t.RGBA_INTEGER;if(i===Ho||i===ko||i===Vo||i===zo)if(a===ft)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qr||i===jr||i===$r||i===Zr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$r)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qr||i===Jr||i===ea)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qr||i===Jr)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ea)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ta||i===na||i===ia||i===oa||i===ra||i===aa||i===sa||i===ca||i===la||i===fa||i===ua||i===da||i===pa||i===ha)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ta)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===na)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ia)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ra)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===aa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ca)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===la)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ua)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===da)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ha)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===ma||i===ga)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Wo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===_a||i===va||i===xa)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zi?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:e}}const uh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dh=`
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

}`;class ph{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,e,i){if(this.texture===null){const o=new Ki,r=n.properties.get(o);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){const e=n.cameras[0].viewport,i=new Gn({vertexShader:uh,fragmentShader:dh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hh extends Ic{constructor(n,e){super();const i=this;let o=null,r=1,a=null,s="local-floor",c=1,f=null,p=null,l=null,d=null,m=null,g=null;const v=new ph,h=e.getContextAttributes();let u=null,S=null;const _=[],x=[],A=new yt;let w=null;const T=new ei;T.viewport=new Xt;const P=new ei;P.viewport=new Xt;const E=[T,P],M=new Nc;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=_[K];return ee===void 0&&(ee=new Go,_[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=_[K];return ee===void 0&&(ee=new Go,_[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=_[K];return ee===void 0&&(ee=new Go,_[K]=ee),ee.getHandSpace()};function D(K){const ee=x.indexOf(K.inputSource);if(ee===-1)return;const ue=_[ee];ue!==void 0&&(ue.update(K.inputSource,K.frame,f||a),ue.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){o.removeEventListener("select",D),o.removeEventListener("selectstart",D),o.removeEventListener("selectend",D),o.removeEventListener("squeeze",D),o.removeEventListener("squeezestart",D),o.removeEventListener("squeezeend",D),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",I);for(let K=0;K<_.length;K++){const ee=x[K];ee!==null&&(x[K]=null,_[K].disconnect(ee))}R=null,L=null,v.reset(),n.setRenderTarget(u),m=null,d=null,l=null,o=null,S=null,He.stop(),i.isPresenting=!1,n.setPixelRatio(w),n.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(K){f=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return l},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(u=n.getRenderTarget(),o.addEventListener("select",D),o.addEventListener("selectstart",D),o.addEventListener("selectend",D),o.addEventListener("squeeze",D),o.addEventListener("squeezestart",D),o.addEventListener("squeezeend",D),o.addEventListener("end",N),o.addEventListener("inputsourceschange",I),h.xrCompatible!==!0&&await e.makeXRCompatible(),w=n.getPixelRatio(),n.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ie=null,Ae=null;h.depth&&(Ae=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ue=h.stencil?Eo:Cr,ie=h.stencil?zi:Wi);const $={colorFormat:e.RGBA8,depthFormat:Ae,scaleFactor:r};l=new XRWebGLBinding(o,e),d=l.createProjectionLayer($),o.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),S=new ri(d.textureWidth,d.textureHeight,{format:Cn,type:ai,depthTexture:new bs(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:h.stencil,colorSpace:n.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ue={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(o,e,ue),o.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new ri(m.framebufferWidth,m.framebufferHeight,{format:Cn,type:ai,colorSpace:n.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await o.requestReferenceSpace(s),He.setContext(o),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(K){for(let ee=0;ee<K.removed.length;ee++){const ue=K.removed[ee],ie=x.indexOf(ue);ie>=0&&(x[ie]=null,_[ie].disconnect(ue))}for(let ee=0;ee<K.added.length;ee++){const ue=K.added[ee];let ie=x.indexOf(ue);if(ie===-1){for(let $=0;$<_.length;$++)if($>=x.length){x.push(ue),ie=$;break}else if(x[$]===null){x[$]=ue,ie=$;break}if(ie===-1)break}const Ae=_[ie];Ae&&Ae.connect(ue)}}const F=new _e,V=new _e;function B(K,ee,ue){F.setFromMatrixPosition(ee.matrixWorld),V.setFromMatrixPosition(ue.matrixWorld);const ie=F.distanceTo(V),Ae=ee.projectionMatrix.elements,$=ue.projectionMatrix.elements,se=Ae[14]/(Ae[10]-1),Be=Ae[14]/(Ae[10]+1),Ge=(Ae[9]+1)/Ae[5],Te=(Ae[9]-1)/Ae[5],U=(Ae[8]-1)/Ae[0],qe=($[8]+1)/$[0],Pe=se*U,De=se*qe,Y=ie/(-U+qe),be=Y*-U;if(ee.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(Y),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ae[10]===-1)K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const ae=se+Y,y=Be+Y,b=Pe-be,z=De+(ie-be),Z=Ge*Be/y*ae,te=Te*Be/y*ae;K.projectionMatrix.makePerspective(b,z,Z,te,ae,y),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let ee=K.near,ue=K.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),M.near=P.near=T.near=ee,M.far=P.far=T.far=ue,(R!==M.near||L!==M.far)&&(o.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,L=M.far),T.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,M.layers.mask=T.layers.mask|P.layers.mask;const ie=K.parent,Ae=M.cameras;j(M,ie);for(let $=0;$<Ae.length;$++)j(Ae[$],ie);Ae.length===2?B(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),re(K,M,ie)};function re(K,ee,ue){ue===null?K.matrix.copy(ee.matrixWorld):(K.matrix.copy(ue.matrixWorld),K.matrix.invert(),K.matrix.multiply(ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Oc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let fe=null;function me(K,ee){if(p=ee.getViewerPose(f||a),g=ee,p!==null){const ue=p.views;m!==null&&(n.setRenderTargetFramebuffer(S,m.framebuffer),n.setRenderTarget(S));let ie=!1;ue.length!==M.cameras.length&&(M.cameras.length=0,ie=!0);for(let se=0;se<ue.length;se++){const Be=ue[se];let Ge=null;if(m!==null)Ge=m.getViewport(Be);else{const U=l.getViewSubImage(d,Be);Ge=U.viewport,se===0&&(n.setRenderTargetTextures(S,U.colorTexture,U.depthStencilTexture),n.setRenderTarget(S))}let Te=E[se];Te===void 0&&(Te=new ei,Te.layers.enable(se),Te.viewport=new Xt,E[se]=Te),Te.matrix.fromArray(Be.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Be.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),se===0&&(M.matrix.copy(Te.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ie===!0&&M.cameras.push(Te)}const Ae=o.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&l){const se=l.getDepthInformation(ue[0]);se&&se.isValid&&se.texture&&v.init(n,se,o.renderState)}}for(let ue=0;ue<_.length;ue++){const ie=x[ue],Ae=_[ue];ie!==null&&Ae!==void 0&&Ae.update(ie,ee,f||a)}fe&&fe(K,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const He=new ec;He.setAnimationLoop(me),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}}const zn=new Pr,mh=new hn;function gh(t,n){function e(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,Gs(t)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function o(h,u,S,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(h,u):u.isMeshToonMaterial?(r(h,u),l(h,u)):u.isMeshPhongMaterial?(r(h,u),p(h,u)):u.isMeshStandardMaterial?(r(h,u),d(h,u),u.isMeshPhysicalMaterial&&m(h,u,x)):u.isMeshMatcapMaterial?(r(h,u),g(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),v(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(a(h,u),u.isLineDashedMaterial&&s(h,u)):u.isPointsMaterial?c(h,u,S,_):u.isSpriteMaterial?f(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,e(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===Zt&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,e(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===Zt&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,e(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,e(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const S=n.get(u),_=S.envMap,x=S.envMapRotation;_&&(h.envMap.value=_,zn.copy(x),zn.x*=-1,zn.y*=-1,zn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.envMapRotation.value.setFromMatrix4(mh.makeRotationFromEuler(zn)),h.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,h.aoMapTransform))}function a(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform))}function s(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function c(h,u,S,_){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*S,h.scale.value=_*.5,u.map&&(h.map.value=u.map,e(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function f(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function p(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function l(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function m(h,u,S){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Zt&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=S.texture,h.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,u){u.matcap&&(h.matcap.value=u.matcap)}function v(h,u){const S=n.get(u).light;h.referencePosition.value.setFromMatrixPosition(S.matrixWorld),h.nearDistance.value=S.shadow.camera.near,h.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function _h(t,n,e,i){let o={},r={},a=[];const s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,_){const x=_.program;i.uniformBlockBinding(S,x)}function f(S,_){let x=o[S.id];x===void 0&&(g(S),x=p(S),o[S.id]=x,S.addEventListener("dispose",h));const A=_.program;i.updateUBOMapping(S,A);const w=n.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function p(S){const _=l();S.__bindingPointIndex=_;const x=t.createBuffer(),A=S.__size,w=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,A,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,x),x}function l(){for(let S=0;S<s;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const _=o[S.id],x=S.uniforms,A=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let w=0,T=x.length;w<T;w++){const P=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,M=P.length;E<M;E++){const R=P[E];if(m(R,w,E,A)===!0){const L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let I=0;I<D.length;I++){const F=D[I],V=v(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,t.bufferSubData(t.UNIFORM_BUFFER,L+N,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,N),N+=V.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(S,_,x,A){const w=S.value,T=_+"_"+x;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{const P=A[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(S){const _=S.uniforms;let x=0;const A=16;for(let T=0,P=_.length;T<P;T++){const E=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,R=E.length;M<R;M++){const L=E[M],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,I=D.length;N<I;N++){const F=D[N],V=v(F),B=x%A,j=B%V.boundary,re=B+j;x+=j,re!==0&&A-re<V.storage&&(x+=A-re),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=V.storage}}}const w=x%A;return w>0&&(x+=A-w),S.__size=x,S.__cache={},this}function v(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function h(S){const _=S.target;_.removeEventListener("dispose",h);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),t.deleteBuffer(o[_.id]),delete o[_.id],delete r[_.id]}function u(){for(const S in o)t.deleteBuffer(o[S]);a=[],o={},r={}}return{bind:c,update:f,dispose:u}}class vh{constructor(n={}){const{canvas:e=Cc(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:d=!1}=n;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let h=null,u=null;const S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Ln;let w=0,T=0,P=null,E=-1,M=null;const R=new Xt,L=new Xt;let D=null;const N=new Re(0);let I=0,F=e.width,V=e.height,B=1,j=null,re=null;const fe=new Xt(0,0,F,V),me=new Xt(0,0,F,V);let He=!1;const K=new Ts;let ee=!1,ue=!1;const ie=new hn,Ae=new hn,$=new _e,se=new Xt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function Te(){return P===null?B:1}let U=i;function qe(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ge,!1),e.addEventListener("webglcontextcreationerror",he,!1),U===null){const H="webgl2";if(U=qe(H,C),U===null)throw qe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Pe,De,Y,be,ae,y,b,z,Z,te,Q,Ee,ce,Ce,Le,ne,ve,Ue,Oe,Se,Ye,We,ct,O;function pe(){Pe=new C0(U),Pe.init(),We=new fh(U,Pe),De=new M0(U,Pe,n,We),Y=new ch(U,Pe),De.reverseDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),be=new L0(U),ae=new jp,y=new lh(U,Pe,Y,ae,De,We,be),b=new T0(x),z=new w0(x),Z=new Ff(U),ct=new x0(U,Z),te=new y0(U,Z,be,ct),Q=new D0(U,te,Z,be),Oe=new U0(U,De,y),ne=new E0(ae),Ee=new qp(x,b,z,Pe,De,ct,ne),ce=new gh(x,ae),Ce=new Zp,Le=new ih(Pe),Ue=new v0(x,b,z,Y,Q,m,c),ve=new ah(x,Q,De),O=new _h(U,be,De,Y),Se=new S0(U,Pe,be),Ye=new P0(U,Pe,be),be.programs=Ee.programs,x.capabilities=De,x.extensions=Pe,x.properties=ae,x.renderLists=Ce,x.shadowMap=ve,x.state=Y,x.info=be}pe();const q=new hh(x,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=Pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(F,V,!1))},this.getSize=function(C){return C.set(F,V)},this.setSize=function(C,H,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,V=H,e.width=Math.floor(C*B),e.height=Math.floor(H*B),W===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(F*B,V*B).floor()},this.setDrawingBufferSize=function(C,H,W){F=C,V=H,B=W,e.width=Math.floor(C*W),e.height=Math.floor(H*W),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,H,W,X){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,H,W,X),Y.viewport(R.copy(fe).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,H,W,X){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,H,W,X),Y.scissor(L.copy(me).multiplyScalar(B).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(C){Y.setScissorTest(He=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,W=!0){let X=0;if(C){let k=!1;if(P!==null){const oe=P.texture.format;k=oe===Fs||oe===Os||oe===Ns}if(k){const oe=P.texture.type,de=oe===ai||oe===Wi||oe===bo||oe===zi||oe===Us||oe===Ds,xe=Ue.getClearColor(),Me=Ue.getClearAlpha(),Fe=xe.r,Ie=xe.g,we=xe.b;de?(g[0]=Fe,g[1]=Ie,g[2]=we,g[3]=Me,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Fe,v[1]=Ie,v[2]=we,v[3]=Me,U.clearBufferiv(U.COLOR,0,v))}else X|=U.COLOR_BUFFER_BIT}H&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",he,!1),Ue.dispose(),Ce.dispose(),Le.dispose(),ae.dispose(),b.dispose(),z.dispose(),Q.dispose(),ct.dispose(),O.dispose(),Ee.dispose(),q.dispose(),q.removeEventListener("sessionstart",kr),q.removeEventListener("sessionend",Vr),Hn.stop()};function J(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=be.autoReset,H=ve.enabled,W=ve.autoUpdate,X=ve.needsUpdate,k=ve.type;pe(),be.autoReset=C,ve.enabled=H,ve.autoUpdate=W,ve.needsUpdate=X,ve.type=k}function he(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ve(C){const H=C.target;H.removeEventListener("dispose",Ve),mt(H)}function mt(C){Nt(C),ae.remove(C)}function Nt(C){const H=ae.get(C).programs;H!==void 0&&(H.forEach(function(W){Ee.releaseProgram(W)}),C.isShaderMaterial&&Ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,W,X,k,oe){H===null&&(H=Be);const de=k.isMesh&&k.matrixWorld.determinant()<0,xe=Ec(C,H,W,X,k);Y.setMaterial(X,de);let Me=W.index,Fe=1;if(X.wireframe===!0){if(Me=te.getWireframeAttribute(W),Me===void 0)return;Fe=2}const Ie=W.drawRange,we=W.attributes.position;let je=Ie.start*Fe,Je=(Ie.start+Ie.count)*Fe;oe!==null&&(je=Math.max(je,oe.start*Fe),Je=Math.min(Je,(oe.start+oe.count)*Fe)),Me!==null?(je=Math.max(je,0),Je=Math.min(Je,Me.count)):we!=null&&(je=Math.max(je,0),Je=Math.min(Je,we.count));const Tt=Je-je;if(Tt<0||Tt===1/0)return;ct.setup(k,X,xe,W,Me);let gt,Ze=Se;if(Me!==null&&(gt=Z.get(Me),Ze=Ye,Ze.setIndex(gt)),k.isMesh)X.wireframe===!0?(Y.setLineWidth(X.wireframeLinewidth*Te()),Ze.setMode(U.LINES)):Ze.setMode(U.TRIANGLES);else if(k.isLine){let ye=X.linewidth;ye===void 0&&(ye=1),Y.setLineWidth(ye*Te()),k.isLineSegments?Ze.setMode(U.LINES):k.isLineLoop?Ze.setMode(U.LINE_LOOP):Ze.setMode(U.LINE_STRIP)}else k.isPoints?Ze.setMode(U.POINTS):k.isSprite&&Ze.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ze.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))Ze.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ye=k._multiDrawStarts,Dt=k._multiDrawCounts,et=k._multiDrawCount,ln=Me?Z.get(Me).bytesPerElement:1,li=ae.get(X).currentProgram.getUniforms();for(let Yt=0;Yt<et;Yt++)li.setValue(U,"_gl_DrawID",Yt),Ze.render(ye[Yt]/ln,Dt[Yt])}else if(k.isInstancedMesh)Ze.renderInstances(je,Tt,k.count);else if(W.isInstancedBufferGeometry){const ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Dt=Math.min(W.instanceCount,ye);Ze.renderInstances(je,Tt,Dt)}else Ze.render(je,Tt)};function nt(C,H,W){C.transparent===!0&&C.side===Ct&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,Ji(C,H,W),C.side=Mi,C.needsUpdate=!0,Ji(C,H,W),C.side=Ct):Ji(C,H,W)}this.compile=function(C,H,W=null){W===null&&(W=C),u=Le.get(W),u.init(H),_.push(u),W.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),C!==W&&C.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();const X=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const oe=k.material;if(oe)if(Array.isArray(oe))for(let de=0;de<oe.length;de++){const xe=oe[de];nt(xe,W,k),X.add(xe)}else nt(oe,W,k),X.add(oe)}),u=_.pop(),X},this.compileAsync=function(C,H,W=null){const X=this.compile(C,H,W);return new Promise(k=>{function oe(){if(X.forEach(function(de){ae.get(de).currentProgram.isReady()&&X.delete(de)}),X.size===0){k(C);return}setTimeout(oe,10)}Pe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let cn=null;function En(C){cn&&cn(C)}function kr(){Hn.stop()}function Vr(){Hn.start()}const Hn=new ec;Hn.setAnimationLoop(En),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(C){cn=C,q.setAnimationLoop(C),C===null?Hn.stop():Hn.start()},q.addEventListener("sessionstart",kr),q.addEventListener("sessionend",Vr),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(H),H=q.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,H,P),u=Le.get(C,_.length),u.init(H),_.push(u),Ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K.setFromProjectionMatrix(Ae),ue=this.localClippingEnabled,ee=ne.init(this.clippingPlanes,ue),h=Ce.get(C,S.length),h.init(),S.push(h),q.enabled===!0&&q.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&Fo(oe,H,-1/0,x.sortObjects)}Fo(C,H,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(j,re),Ge=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ge&&Ue.addToRenderList(h,C),this.info.render.frame++,ee===!0&&ne.beginShadows();const W=u.state.shadowsArray;ve.render(W,C,H),ee===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=h.opaque,k=h.transmissive;if(u.setupLights(),H.isArrayCamera){const oe=H.cameras;if(k.length>0)for(let de=0,xe=oe.length;de<xe;de++){const Me=oe[de];Wr(X,k,C,Me)}Ge&&Ue.render(C);for(let de=0,xe=oe.length;de<xe;de++){const Me=oe[de];zr(h,C,Me,Me.viewport)}}else k.length>0&&Wr(X,k,C,H),Ge&&Ue.render(C),zr(h,C,H);P!==null&&T===0&&(y.updateMultisampleRenderTarget(P),y.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(x,C,H),ct.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?(u=_[_.length-1],ee===!0&&ne.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?h=S[S.length-1]:h=null};function Fo(C,H,W,X){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){X&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);const de=Q.update(C),xe=C.material;xe.visible&&h.push(C,de,xe,W,se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const de=Q.update(C),xe=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),se.copy(de.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(xe)){const Me=de.groups;for(let Fe=0,Ie=Me.length;Fe<Ie;Fe++){const we=Me[Fe],je=xe[we.materialIndex];je&&je.visible&&h.push(C,de,je,W,se.z,we)}}else xe.visible&&h.push(C,de,xe,W,se.z,null)}}const oe=C.children;for(let de=0,xe=oe.length;de<xe;de++)Fo(oe[de],H,W,X)}function zr(C,H,W,X){const k=C.opaque,oe=C.transmissive,de=C.transparent;u.setupLightsView(W),ee===!0&&ne.setGlobalState(x.clippingPlanes,W),X&&Y.viewport(R.copy(X)),k.length>0&&Qi(k,H,W),oe.length>0&&Qi(oe,H,W),de.length>0&&Qi(de,H,W),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Wr(C,H,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new ri(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Do:ai,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const oe=u.state.transmissionRenderTarget[X.id],de=X.viewport||R;oe.setSize(de.z*x.transmissionResolutionScale,de.w*x.transmissionResolutionScale);const xe=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(N),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Ge&&Ue.render(W);const Me=x.toneMapping;x.toneMapping=On;const Fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),ee===!0&&ne.setGlobalState(x.clippingPlanes,X),Qi(C,W,X),y.updateMultisampleRenderTarget(oe),y.updateRenderTargetMipmap(oe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let we=0,je=H.length;we<je;we++){const Je=H[we],Tt=Je.object,gt=Je.geometry,Ze=Je.material,ye=Je.group;if(Ze.side===Ct&&Tt.layers.test(X.layers)){const Dt=Ze.side;Ze.side=Zt,Ze.needsUpdate=!0,Xr(Tt,W,X,gt,Ze,ye),Ze.side=Dt,Ze.needsUpdate=!0,Ie=!0}}Ie===!0&&(y.updateMultisampleRenderTarget(oe),y.updateRenderTargetMipmap(oe))}x.setRenderTarget(xe),x.setClearColor(N,I),Fe!==void 0&&(X.viewport=Fe),x.toneMapping=Me}function Qi(C,H,W){const X=H.isScene===!0?H.overrideMaterial:null;for(let k=0,oe=C.length;k<oe;k++){const de=C[k],xe=de.object,Me=de.geometry,Fe=de.group;let Ie=de.material;Ie.allowOverride===!0&&X!==null&&(Ie=X),xe.layers.test(W.layers)&&Xr(xe,H,W,Me,Ie,Fe)}}function Xr(C,H,W,X,k,oe){C.onBeforeRender(x,H,W,X,k,oe),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(x,H,W,X,C,oe),k.transparent===!0&&k.side===Ct&&k.forceSinglePass===!1?(k.side=Zt,k.needsUpdate=!0,x.renderBufferDirect(W,H,X,k,C,oe),k.side=Mi,k.needsUpdate=!0,x.renderBufferDirect(W,H,X,k,C,oe),k.side=Ct):x.renderBufferDirect(W,H,X,k,C,oe),C.onAfterRender(x,H,W,X,k,oe)}function Ji(C,H,W){H.isScene!==!0&&(H=Be);const X=ae.get(C),k=u.state.lights,oe=u.state.shadowsArray,de=k.state.version,xe=Ee.getParameters(C,k.state,oe,H,W),Me=Ee.getProgramCacheKey(xe);let Fe=X.programs;X.environment=C.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(C.isMeshStandardMaterial?z:b).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Fe===void 0&&(C.addEventListener("dispose",Ve),Fe=new Map,X.programs=Fe);let Ie=Fe.get(Me);if(Ie!==void 0){if(X.currentProgram===Ie&&X.lightsStateVersion===de)return Yr(C,xe),Ie}else xe.uniforms=Ee.getUniforms(C),C.onBeforeCompile(xe,x),Ie=Ee.acquireProgram(xe,Me),Fe.set(Me,Ie),X.uniforms=xe.uniforms;const we=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(we.clippingPlanes=ne.uniform),Yr(C,xe),X.needsLights=bc(C),X.lightsStateVersion=de,X.needsLights&&(we.ambientLightColor.value=k.state.ambient,we.lightProbe.value=k.state.probe,we.directionalLights.value=k.state.directional,we.directionalLightShadows.value=k.state.directionalShadow,we.spotLights.value=k.state.spot,we.spotLightShadows.value=k.state.spotShadow,we.rectAreaLights.value=k.state.rectArea,we.ltc_1.value=k.state.rectAreaLTC1,we.ltc_2.value=k.state.rectAreaLTC2,we.pointLights.value=k.state.point,we.pointLightShadows.value=k.state.pointShadow,we.hemisphereLights.value=k.state.hemi,we.directionalShadowMap.value=k.state.directionalShadowMap,we.directionalShadowMatrix.value=k.state.directionalShadowMatrix,we.spotShadowMap.value=k.state.spotShadowMap,we.spotLightMatrix.value=k.state.spotLightMatrix,we.spotLightMap.value=k.state.spotLightMap,we.pointShadowMap.value=k.state.pointShadowMap,we.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ie,X.uniformsList=null,Ie}function Kr(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=go.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Yr(C,H){const W=ae.get(C);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function Ec(C,H,W,X,k){H.isScene!==!0&&(H=Be),y.resetTextureUnits();const oe=H.fog,de=X.isMeshStandardMaterial?H.environment:null,xe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qt,Me=(X.isMeshStandardMaterial?z:b).get(X.envMap||de),Fe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ie=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),we=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,Je=!!W.morphAttributes.color;let Tt=On;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ze=gt!==void 0?gt.length:0,ye=ae.get(X),Dt=u.state.lights;if(ee===!0&&(ue===!0||C!==M)){const Gt=C===M&&X.id===E;ne.setState(X,C,Gt)}let et=!1;X.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==Dt.state.version||ye.outputColorSpace!==xe||k.isBatchedMesh&&ye.batching===!1||!k.isBatchedMesh&&ye.batching===!0||k.isBatchedMesh&&ye.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ye.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ye.instancing===!1||!k.isInstancedMesh&&ye.instancing===!0||k.isSkinnedMesh&&ye.skinning===!1||!k.isSkinnedMesh&&ye.skinning===!0||k.isInstancedMesh&&ye.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ye.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ye.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ye.instancingMorph===!1&&k.morphTexture!==null||ye.envMap!==Me||X.fog===!0&&ye.fog!==oe||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==ne.numPlanes||ye.numIntersection!==ne.numIntersection)||ye.vertexAlphas!==Fe||ye.vertexTangents!==Ie||ye.morphTargets!==we||ye.morphNormals!==je||ye.morphColors!==Je||ye.toneMapping!==Tt||ye.morphTargetsCount!==Ze)&&(et=!0):(et=!0,ye.__version=X.version);let ln=ye.currentProgram;et===!0&&(ln=Ji(X,H,k));let li=!1,Yt=!1,Ci=!1;const dt=ln.getUniforms(),Jt=ye.uniforms;if(Y.useProgram(ln.program)&&(li=!0,Yt=!0,Ci=!0),X.id!==E&&(E=X.id,Yt=!0),li||M!==C){Y.buffers.depth.getReversed()?(ie.copy(C.projectionMatrix),Pc(ie),Lc(ie),dt.setValue(U,"projectionMatrix",ie)):dt.setValue(U,"projectionMatrix",C.projectionMatrix),dt.setValue(U,"viewMatrix",C.matrixWorldInverse);const zt=dt.map.cameraPosition;zt!==void 0&&zt.setValue(U,$.setFromMatrixPosition(C.matrixWorld)),De.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&dt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Yt=!0,Ci=!0)}if(k.isSkinnedMesh){dt.setOptional(U,k,"bindMatrix"),dt.setOptional(U,k,"bindMatrixInverse");const Gt=k.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),dt.setValue(U,"boneTexture",Gt.boneTexture,y))}k.isBatchedMesh&&(dt.setOptional(U,k,"batchingTexture"),dt.setValue(U,"batchingTexture",k._matricesTexture,y),dt.setOptional(U,k,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",k._indirectTexture,y),dt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",k._colorsTexture,y));const en=W.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Oe.update(k,W,ln),(Yt||ye.receiveShadow!==k.receiveShadow)&&(ye.receiveShadow=k.receiveShadow,dt.setValue(U,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Jt.envMap.value=Me,Jt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(Jt.envMapIntensity.value=H.environmentIntensity),Yt&&(dt.setValue(U,"toneMappingExposure",x.toneMappingExposure),ye.needsLights&&Tc(Jt,Ci),oe&&X.fog===!0&&ce.refreshFogUniforms(Jt,oe),ce.refreshMaterialUniforms(Jt,X,B,V,u.state.transmissionRenderTarget[C.id]),go.upload(U,Kr(ye),Jt,y)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(go.upload(U,Kr(ye),Jt,y),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&dt.setValue(U,"center",k.center),dt.setValue(U,"modelViewMatrix",k.modelViewMatrix),dt.setValue(U,"normalMatrix",k.normalMatrix),dt.setValue(U,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Gt=X.uniformsGroups;for(let zt=0,Bo=Gt.length;zt<Bo;zt++){const kn=Gt[zt];O.update(kn,ln),O.bind(kn,ln)}}return ln}function Tc(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function bc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,H,W){const X=ae.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ae.get(C.texture).__webglTexture=H,ae.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){const W=ae.get(C);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};const Ac=U.createFramebuffer();this.setRenderTarget=function(C,H=0,W=0){P=C,w=H,T=W;let X=!0,k=null,oe=!1,de=!1;if(C){const Me=ae.get(C);if(Me.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)y.setupRenderTarget(C);else if(Me.__hasExternalTextures)y.rebindTextures(C,ae.get(C.texture).__webglTexture,ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const we=C.depthTexture;if(Me.__boundDepthTexture!==we){if(we!==null&&ae.has(we)&&(C.width!==we.image.width||C.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(C)}}const Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(de=!0);const Ie=ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ie[H])?k=Ie[H][W]:k=Ie[H],oe=!0):C.samples>0&&y.useMultisampledRTT(C)===!1?k=ae.get(C).__webglMultisampledFramebuffer:Array.isArray(Ie)?k=Ie[W]:k=Ie,R.copy(C.viewport),L.copy(C.scissor),D=C.scissorTest}else R.copy(fe).multiplyScalar(B).floor(),L.copy(me).multiplyScalar(B).floor(),D=He;if(W!==0&&(k=Ac),Y.bindFramebuffer(U.FRAMEBUFFER,k)&&X&&Y.drawBuffers(C,k),Y.viewport(R),Y.scissor(L),Y.setScissorTest(D),oe){const Me=ae.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,W)}else if(de){const Me=ae.get(C.texture),Fe=H;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,W,Fe)}else if(C!==null&&W!==0){const Me=ae.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(C,H,W,X,k,oe,de){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){Y.bindFramebuffer(U.FRAMEBUFFER,xe);try{const Me=C.texture,Fe=Me.format,Ie=Me.type;if(!De.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-X&&W>=0&&W<=C.height-k&&U.readPixels(H,W,X,k,We.convert(Fe),We.convert(Ie),oe)}finally{const Me=P!==null?ae.get(P).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(C,H,W,X,k,oe,de){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe)if(H>=0&&H<=C.width-X&&W>=0&&W<=C.height-k){Y.bindFramebuffer(U.FRAMEBUFFER,xe);const Me=C.texture,Fe=Me.format,Ie=Me.type;if(!De.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(H,W,X,k,We.convert(Fe),We.convert(Ie),0);const je=P!==null?ae.get(P).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,je);const Je=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Uc(U,Je,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(we),U.deleteSync(Je),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,W=0){const X=Math.pow(2,-W),k=Math.floor(C.image.width*X),oe=Math.floor(C.image.height*X),de=H!==null?H.x:0,xe=H!==null?H.y:0;y.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,de,xe,k,oe),Y.unbindTexture()};const Rc=U.createFramebuffer(),wc=U.createFramebuffer();this.copyTextureToTexture=function(C,H,W=null,X=null,k=0,oe=null){oe===null&&(k!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=k,k=0):oe=0);let de,xe,Me,Fe,Ie,we,je,Je,Tt;const gt=C.isCompressedTexture?C.mipmaps[oe]:C.image;if(W!==null)de=W.max.x-W.min.x,xe=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,Ie=W.min.y,we=W.isBox3?W.min.z:0;else{const en=Math.pow(2,-k);de=Math.floor(gt.width*en),xe=Math.floor(gt.height*en),C.isDataArrayTexture?Me=gt.depth:C.isData3DTexture?Me=Math.floor(gt.depth*en):Me=1,Fe=0,Ie=0,we=0}X!==null?(je=X.x,Je=X.y,Tt=X.z):(je=0,Je=0,Tt=0);const Ze=We.convert(H.format),ye=We.convert(H.type);let Dt;H.isData3DTexture?(y.setTexture3D(H,0),Dt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(y.setTexture2DArray(H,0),Dt=U.TEXTURE_2D_ARRAY):(y.setTexture2D(H,0),Dt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const et=U.getParameter(U.UNPACK_ROW_LENGTH),ln=U.getParameter(U.UNPACK_IMAGE_HEIGHT),li=U.getParameter(U.UNPACK_SKIP_PIXELS),Yt=U.getParameter(U.UNPACK_SKIP_ROWS),Ci=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,we);const dt=C.isDataArrayTexture||C.isData3DTexture,Jt=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const en=ae.get(C),Gt=ae.get(H),zt=ae.get(en.__renderTarget),Bo=ae.get(Gt.__renderTarget);Y.bindFramebuffer(U.READ_FRAMEBUFFER,zt.__webglFramebuffer),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bo.__webglFramebuffer);for(let kn=0;kn<Me;kn++)dt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ae.get(C).__webglTexture,k,we+kn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ae.get(H).__webglTexture,oe,Tt+kn)),U.blitFramebuffer(Fe,Ie,de,xe,je,Je,de,xe,U.DEPTH_BUFFER_BIT,U.NEAREST);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||ae.has(C)){const en=ae.get(C),Gt=ae.get(H);Y.bindFramebuffer(U.READ_FRAMEBUFFER,Rc),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,wc);for(let zt=0;zt<Me;zt++)dt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,k,we+zt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,k),Jt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.__webglTexture,oe,Tt+zt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gt.__webglTexture,oe),k!==0?U.blitFramebuffer(Fe,Ie,de,xe,je,Je,de,xe,U.COLOR_BUFFER_BIT,U.NEAREST):Jt?U.copyTexSubImage3D(Dt,oe,je,Je,Tt+zt,Fe,Ie,de,xe):U.copyTexSubImage2D(Dt,oe,je,Je,Fe,Ie,de,xe);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jt?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Dt,oe,je,Je,Tt,de,xe,Me,Ze,ye,gt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,oe,je,Je,Tt,de,xe,Me,Ze,gt.data):U.texSubImage3D(Dt,oe,je,Je,Tt,de,xe,Me,Ze,ye,gt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,je,Je,de,xe,Ze,ye,gt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,je,Je,gt.width,gt.height,Ze,gt.data):U.texSubImage2D(U.TEXTURE_2D,oe,je,Je,de,xe,Ze,ye,gt);U.pixelStorei(U.UNPACK_ROW_LENGTH,et),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ln),U.pixelStorei(U.UNPACK_SKIP_PIXELS,li),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ci),oe===0&&H.generateMipmaps&&U.generateMipmap(Dt),Y.unbindTexture()},this.copyTextureToTexture3D=function(C,H,W=null,X=null,k=0){return po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,W,X,k)},this.initRenderTarget=function(C){ae.get(C).__webglFramebuffer===void 0&&y.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?y.setTextureCube(C,0):C.isData3DTexture?y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?y.setTexture2DArray(C,0):y.setTexture2D(C,0),Y.unbindTexture()},this.resetState=function(){w=0,T=0,P=null,Y.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const e=this.getContext();e.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(n),e.unpackColorSpace=vt._getUnpackColorSpace()}}let _o=71979;function ui(t){_o=t}function G(t=0,n=1){return _o=Math.imul(_o,1664525)+1013904223>>>0,t+(n-t)*_o/4294967296}const Vt=t=>t[Math.floor(G(0,t.length))],Ne=Math.PI,on=Ne*2,rt=Math.sin,st=Math.cos;function gn(t,n,e){const i=document.createElement("canvas");i.width=t,i.height=n;const o=i.getContext("2d");e(o,t,n);const r=new zl(i);return r.colorSpace=Ln,r.anisotropy=4,r}const xh=new Vs,wo=[],rc=[];function It(t){let n;wo.push(new Promise(i=>n=i));const e=xh.load("./assets/"+t+".webp",n,void 0,()=>{rc.push(t);const i=document.createElement("canvas");i.width=i.height=1;const o=i.getContext("2d");o.fillStyle="#ccc",o.fillRect(0,0,1,1),e.image=i,e.needsUpdate=!0,n()});return e.colorSpace=Ln,e.anisotropy=4,e.wrapS=e.wrapT=Xi,e}const pt={};function Et(t,n={},e=!1){const i=e?Ft:Ur;return pt[t]=new i({side:Ct,vertexColors:!0,...n})}Et("solid");Et("cement",{map:It("beton")});Et("litter",{map:It("serasah")});const ac=It("pematang");ac.anisotropy=1;Et("verge",{map:ac,alphaTest:.46},!0);Et("teras",{map:It("teras")});for(const[t,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const e=t==="meadow"?pt.fronds.map:It(n);e.anisotropy=1,Et(t,{map:e,alphaTest:t==="meadow"?.72:.52},t==="meadow")}function Bn(t,n,e,i,o,r,a,s="#fff"){const c=a%2*.5,f=a<2?.5:0,p=c+.006,l=c+.494,d=f+.006,m=f+.494;t.face([n-o/2,e,i],[n+o/2,e,i],[n+o/2,e+r,i],[n-o/2,e+r,i],s,a===1?"windows":"teras",null,[[p,d],[l,d],[l,m],[p,m]])}function At(t,n,e,i,o,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(o/(a?1.44:3.3))),f=a?0:.5;for(let p=0;p<c;p++){const l=n+o*(p/c-.5),d=l+o/c,m=f+(p%2?.494:.006),g=f+(p%2?.006:.494),v=.006+Math.min(.488,r*(a?.32:.135)),h=ke(s,.61);t.face([l,e,i],[d,e,i],[d,e+r,i],[l,e+r,i],[h,h,s,s],"teras",null,[[m,.006],[g,.006],[g,v],[m,v]])}}Et("leaf");Et("vehicle");Et("grass",{map:It("grass_ground")});Et("windows",{map:pt.teras.map,emissiveMap:pt.teras.map});Et("bulbs",{},!0);Et("pools",{map:gn(96,96,(t,n,e)=>{const i=t.createRadialGradient(48,48,1,48,48,48);i.addColorStop(0,"rgba(255,191,110,.73)"),i.addColorStop(.44,"rgba(255,159,76,.36)"),i.addColorStop(1,"rgba(254,171,78,0)"),t.fillStyle=i,t.fillRect(0,0,n,e)}),transparent:!0,depthWrite:!1,blending:Ao,opacity:0},!0);const sc=It("worn_asphalt_nor_gl"),cc=It("worn_asphalt_rough");sc.colorSpace=cc.colorSpace=qn;const dn={sheet:{value:null},mirrorProjection:{value:new hn},reflection:{value:0},water:{value:0},rainClock:{value:new yt},haze:{value:new Re},aggregate:{value:It("worn_asphalt")}},lc=pt.asphalt=new ci({map:It("aerial_asphalt_01"),normalMap:sc,normalScale:new yt(.52,.52),roughnessMap:cc,roughness:1,vertexColors:!0,side:Ct});lc.map.anisotropy=8;lc.onBeforeCompile=t=>{Object.assign(t.uniforms,dn),t.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
`+t.vertexShader.replace("#include <project_vertex>",`
 #include <project_vertex>
 mirrorCoord=mirrorProjection*modelMatrix*vec4(transformed,1.);
 `),t.fragmentShader=`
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
 `+t.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 vec2 p=vMapUv;
 vec3 worn=texture2D(aggregate,p*1.73+vec2(.37,.05)).rgb;
 float stone=dot(worn, vec3(.24,.66,.10));
 float noiseField=patchAt(p*vec2(4.,1.8))*.6+patchAt(p*vec2(11.,6.))*.26+patchAt(p*58.)*.14;
 float puddle=water*smoothstep(.435,.64,noiseField-.092*stone);
 float tone=dot(diffuseColor.rgb, vec3(.22,.68,.10));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(tone*.99,tone,tone*.99),.64);
 diffuseColor.rgb*=clamp(.60+stone*4.4+noiseField*.34,.59,1.62)*(1.-water*.28-puddle*.23);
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
 `)};function fc(t,n,e,i=5.86){t.bulb(n,i,e,.264,.076,.145,"#fff7d6","bulbs",0),t.face([n-4.9,.061,e+5.4],[n+4.9,.061,e+5.4],[n+4.9,.061,e-5.4],[n-4.9,.061,e-5.4],"#fff","pools"),Or.push([...t.xz(n,e),i])}const Or=[];Et("gravel",{map:It("brown_mud_dry")});Et("roof",{map:It("roof_tiles")});Et("palm",{map:It("palm_tree_bark")});Et("shadow",{map:gn(128,128,(t,n,e)=>{const i=t.createRadialGradient(64,64,3,64,64,64);i.addColorStop(0,"#1b1720b0"),i.addColorStop(.55,"#1b17204a"),i.addColorStop(1,"#1b172000"),t.fillStyle=i,t.fillRect(0,0,n,e)}),transparent:!0,depthWrite:!1},!0);const er=new Map;function ke(t,n=1){if(typeof t!="string")return n===1?t:t.map(i=>i*n);er.has(t)||er.set(t,new Re(t).toArray());const e=er.get(t);return n===1?e:[e[0]*n,e[1]*n,e[2]*n]}const Hi=new Ri,Sh=new zs(1,0),Mh=new zs(1,1),Eh=(()=>{const t=Hi.attributes.position,n=Hi.attributes.normal,e=Array.from(Hi.index.array),i=[],o=[];for(let a=0;a<24;a++){const s=new _e().fromBufferAttribute(t,a),c=new _e().fromBufferAttribute(n,a),f=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(o[f]??=[]).push(a),i.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const f=i[a],p=i[s].clone().sub(f),l=i[c].clone().sub(f);p.cross(l).dot(f)<0?e.push(a,c,s):e.push(a,s,c)}for(let a=0;a<8;a++){r(...o[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>o[m].filter(g=>!n.getComponent(g,s)),[f,p]=c(a),[l,d]=c(a|1<<s);r(f,p,d),r(f,d,l)}}return e})(),Qn=[],ki=new Map;function Wn(t){for(const[n,e]of ki){const i=new sn;i.setAttribute("position",new Pn(e.v,3)),i.setAttribute("color",new Pn(e.col,3)),i.setAttribute("uv",new Pn(e.uv,2)),i.setIndex(e.i),i.computeVertexNormals(),i.computeBoundingSphere();const o=new at(i,pt[e.name]);o.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(e.name),o.receiveShadow=!0,o.name=e.name,o.matrixAutoUpdate=!1,t.add(o),Qn.push([o,e.name]),ki.delete(n)}}function Pi(t,n,e){const i=t==="verge"||t==="litter"?23:t==="far"?999:Math.abs(n)>125||Math.abs(e)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(t)?21:73,o=t+Math.floor(n/i+.5)+"_"+Math.floor(e/i+.5);return ki.has(o)||ki.set(o,{name:t,v:[],col:[],uv:[],i:[]}),ki.get(o)}class lt{constructor(n=0,e=0,i=0){this.x=n,this.z=e,this.yaw=i,this.c=st(i),this.s=rt(i)}xz(n,e){return[this.x+n*this.c+e*this.s,this.z+e*this.c-n*this.s]}at(n,e,i=0){const o=new lt(...this.xz(n,e),this.yaw+i);return o.level=this.level,o}levelHouse(n,e,i){this.level=Rt(this.x,this.z);for(const o of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,Rt(...this.xz(o*n/2,r*e/2))-i+.16)}block(n,e,i,o,r=4){Vl(...this.xz(n,e),i,o,this.yaw,r)}vertex(n,e,i,o,r,a,s){const c=this.x+e*this.c+o*this.s,f=this.z+o*this.c-e*this.s,p=this.level!==void 0&&!["shadow","gravel"].includes(n.name),l=p&&i>.009?this.level:Rt(c,f)-(p?.07:0);n.v.push(c,i+l,f),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,e,i,o,r,a="solid",s=[1,1],c){const f=Pi(a,...this.xz(n[0],n[2])),p=f.v.length/3,[l,d]=s||[1,1],m=c||[[0,0],[l,0],[l,d],[0,d]],g=Array.isArray(r)&&typeof r[0]!="number",v=o?[n,e,i,o]:[n,e,i];for(let h=0;h<v.length;h++){const u=v[h];this.vertex(f,u[0],u[1],u[2],ke(g?r[h]:r),m[h][0],m[h][1])}f.i.push(p,p+1,p+2),o&&f.i.push(p,p+2,p+3)}plane(n,e,i,o,r,a,s="solid",c){this.face([n-o/2,e-r/2,i],[n+o/2,e-r/2,i],[n+o/2,e+r/2,i],[n-o/2,e+r/2,i],a,s,c)}ground(n,e,i,o,r,a="solid",s=.012,c=1){this.face([n-i/2,s,e+o/2],[n+i/2,s,e+o/2],[n+i/2,s,e-o/2],[n-i/2,s,e-o/2],r,a,[i/c,o/c])}ao(n,e,i,o,r=.038){this.ground(n,e,i,o,"#ffffff","shadow",r,1),Pi("shadow",...this.xz(n-i/2,e+o/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,e,i,o,r,a,s,c="solid",f=1){const p=Pi(c,...this.xz(n,i)),l=p.v.length/3,d=Hi.attributes,m=Math.min(o,r,a),g=Math.abs(this.x)<132&&Math.abs(this.z)<142,v=m>.018&&(g||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,h=ke(s),u=ke(h,e<=r*.52?.64:.91);for(let S=0;S<24;S++){const _=d.position.getX(S),x=d.position.getY(S),A=d.position.getZ(S);this.vertex(p,n+_*(o-(S<8?0:2*v)),e+x*(r-(S>=8&&S<16?0:2*v)),i+A*(a-(S>=16?0:2*v)),x<0?u:h,d.uv.getX(S)*(S<8?a:o)/f,d.uv.getY(S)*(S>=8&&S<16?a:r)/f)}for(const S of v?Eh:Hi.index.array)p.i.push(l+S)}bulb(n,e,i,o,r,a,s,c="leaf",f=.08){const p=Pi(c,...this.xz(n,i)),l=(Math.max(o,r,a)>.067&&Math.hypot(this.x+n,this.z+i)<102?Mh:Sh).attributes.position,d=p.v.length/3,m=ke(s),g=G(-1,1);for(let v=0;v<l.count;v++){const h=l.getX(v),u=l.getY(v),S=l.getZ(v),_=1+f*rt(21*h-56*u+93*S+5*g);this.vertex(p,n+h*o*_,e+u*r*_,i+S*a*_,ke(m,.87+.28*u+.06*_),h,u),p.i.push(d+v)}}rod(n,e,i,o,r,a=6,s="solid",c=1){a>=5&&Math.max(i,o)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(i,o)>.085?14:10));const f=new _e(e[0]-n[0],e[1]-n[1],e[2]-n[2]).normalize(),p=new _e(Math.abs(f.x)<.8?1:0,Math.abs(f.x)<.8?0:1,0).cross(f).normalize(),l=new _e().crossVectors(f,p),d=Pi(s,...this.xz(n[0],n[2])),m=d.v.length/3,g=ke(r),v=ke(g,.86);for(let h=0;h<=a;h++){const u=st(on*h/a),S=rt(on*h/a),_=u*p.x+S*l.x,x=u*p.y+S*l.y,A=u*p.z+S*l.z;this.vertex(d,n[0]+_*i,n[1]+x*i,n[2]+A*i,v,h/a,0),this.vertex(d,e[0]+_*o,e[1]+x*o,e[2]+A*o,g,h/a,c);let w=m+h*2;h<a&&d.i.push(w,w+2,w+1,w+2,w+3,w+1)}}post(n,e,i,o,r,a=7,s="solid"){this.rod([n,0,e],[n,o,e],i,i*.88,r,a,s,Math.max(o/3,1))}}const Xe=new lt;function os(t,n,e,i,o=3,r=null){const a=gn(1024,Math.round(1024/o),(s,c,f)=>{s.fillStyle=e,s.fillRect(0,0,c,f),s.strokeStyle=i,s.lineWidth=5,s.strokeRect(12,12,c-24,f-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=i;for(const[p,l,d,m]of n)s.fillStyle=m||i,s.font="bold "+Math.round(f*d)+"px sans-serif",s.fillText(p,c/2,f*l,c*.91);r&&r(s,c,f)});return Et(t,{map:a}),t}const{sin:_t,cos:pi,PI:ro,hypot:rs}=Math,vo=new Map,Mr=[],bi=4,Fr=(t,n)=>t*4096+n;function Th(t,n,e,i,o){const r=Fr(Math.floor(t/bi),Math.floor(n/bi));vo.has(r)||vo.set(r,[]),vo.get(r).push({x:t,z:n,h:e,red:i,base:o})}function uc(t,n,e,i,o){Mr.push({x:t,z:n,h:e,kind:i,span:o})}function dc(t){let n=t|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const bh=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(t=>new Re(t));class pc{constructor(n){this.rand=dc(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,e,i,o,r,a,s,c){const f=bh[o];this.xyz.push(n,e,i),this.uv.push(a,s),this.rgb.push(f.r*r,f.g*r,f.b*r),this.flex.push(c)}blade(n,e,i,o,r,a,s,c,f,p,l,d=0,m=1){const g=_t(o),v=pi(o),h=(this.rand()-.5)*r*.22,u=l?3:2,S=(this.rand()-.5)*.79;for(let _=0;_<=p;_++){const x=_/p,A=r*x,w=h*x*x,T=a*(l?.05+.95*_t(ro*(.015+.975*x))**.64:.055+.945*(1-x*x)),P=e+s*x-c*x*x,E=m*(.43+.62*x+.19*_t(x*ro)),M=d+.32*x*(Math.abs(s)+r)*(.37+.63*x),R=this.flex.length;for(let L=0;L<u;L++){const D=2*L/(u-1)-1,N=w+T*D;if(this.vertex(n+g*A+v*N,P+T*(D*S-.24*Math.abs(D)*l),i+v*A-g*N,f,E*(D===0?1.28:D>0?.89:1.03),L/(u-1),x,M),_&&L){const I=R+L;this.ix.push(I-u-1,I-1,I,I-u-1,I,I-u)}}}}grass(n,e,i,o,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),f=.65+.46*a();for(let p=0;p<r;p++){const l=s+p*2.399+a()*.32,d=o*(.51+.65*a()),m=.05+.22*a(),g=a()<.055?12:(c+p)%8;this.blade(n+_t(l)*m*o,e-.012,i+pi(l)*m*o,l,d*(.13+.64*a()),.004+.011*a(),d*(.98+.31*a()),d*(.13+.57*a()),g,3,!1,0,f)}}bush(n,e,i,o,r){const a=this.rand,s=5+(o>.9?2:0);for(let c=0;c<s;c++){const f=c*2.4+_t(n+i)*3,p=o*(.17+.31*a()),l=o*(.57+.45*a()),d=o*(.14+.12*a());this.blade(n,e,i,f,p,.009*o,l,0,12,2,!1);for(let m=0;m<6;m++){const g=.28+m*.142,v=n+_t(f)*p*g,h=e+l*g,u=i+pi(f)*p*g,S=f+(m%2?-1:1)*(.29+a()*1.26),_=d*(.58+a()*.63);this.blade(v,h,u,S,_,_*(.135+a()*.17),_*(.45+.76*a()),_*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*g*(p+l),.7+.39*g)}}}banana(n){const e=this.rand,i=n*.57;for(let o=0;o<8;o++){const r=o*2.399+e()*.5,a=o/7,s=n*(.21+.27*a)*(.85+.26*e()),c=n*(.45+.23*e()),f=n*(.09+.73*a),p=o===7?12:o<3?3:[10,6,7,17][Math.floor(4*e())],l=n*(.05+.029*e()),d=i-.14*a,m=_t(r),g=pi(r);for(const v of[-1,1]){let h=-1;const u=18;for(let S=0;S<=u;S++){const _=S/u,x=.68+.46*_,A=l*(.04+.96*_t(_*ro)**.57)*(.94+.09*e()),w=s*_*m,T=s*_*g,P=d+c*_-f*_*_,E=_*s*.55,M=this.flex.length;this.vertex(w,P,T,p,x*1.37,.5,_,E);const R=S>3&&S<u-1&&e()<.22,L=v*A*(R?.22:1);this.vertex(w+g*L+.03*m,P-.22*A+v*A*.31*_t(_*4+o)+.014*_t(7*S),T-m*L+.03*g,p,x*(v>0?.78:.99),v>0?1:0,_,E),h>=0&&this.ix.push(h,M,M+1,M+1,h+1,h),h=M}}this.blade(0,d+.004,0,r,s,.013,c,f,11,16,!1,0,1.06)}for(let o=0;o<6;o++)this.blade(0,-.074,0,o*1.047,.06,.084,i+.12,0,o%2?12:7,3,!1,0,.72)}palm(n,e){const i=this.rand;for(let o=0;o<12;o++){const r=o*2.399+.45*i(),a=o/11,s=e*(.3+i()*.18),c=s*(.63+.7*a),f=s*(1.31-.77*a),p=o===11?12:Math.floor(7*i());this.blade(0,n,0,r,s,.057,f,c,5,12,!1);for(let l=1;l<=18;l++){const d=l/19,m=_t(r)*s*d,g=pi(r)*s*d,v=n+f*d-c*d*d,h=s*(.087+.155*_t(ro*d))*(.82+.26*i());for(const u of[-1,1])this.blade(m,v,g,r+u*(1.19-.72*d),h,.036+.022*i(),.058,h*(.66+.33*i()),p,3,!1,d*s*.78,.62+.39*i())}}}geometry(){const n=new sn;for(const[e,i,o]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(e,new Pn(i,o));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function Ah(t,n,e){const i=t*bi,o=n*bi,r=new pc(Math.imul(t,10939)^Math.imul(n,19081)^29317),a=r.rand,s=Bt(i+2,o+2);if(s>7||s<-3)return;const c=Rt(i,o);for(const f of vo.get(Fr(t,n))||[])r.bush(f.x-i,Rt(f.x,f.z)-c+Math.max(-.045,f.base-.13),f.z-o,f.h,f.red);for(let f=0;f<109;f++){const p=a()*4,l=a()*4,d=i+p,m=o+l,g=Bt(d,m);if(g<.12||g>3.4||ii(d,m)<-.026||Kt(d,m,.08)||g<1.5&&Wl(d,m)||Number.isFinite(Xl(d,m)))continue;const v=.52+.21*_t(2.75*d+1.2*m)+.18*pi(m*4.3-d)+.19*_t(m*7-d*3);if(v<.23||g>1.8&&a()>.33)continue;const h=(.07+v*.29)*wt(g/.62,.47,1),u=kt(d,m)-c;if(r.grass(p,u,l,h,e?8:5),v>.64&&a()>.74)for(let S=0;S<5;S++)r.blade(p,u,l,S*2.4,h*.98,.025+.024*a(),h*1.11,h*(.45+.52*a()),S%2?8:10,4,!0)}if(r.ix.length)return{x:i,y:c,z:o,flora:r}}function Rh(t,n){const e=new xn;t.add(e);const i=gn(256,512,(v,h,u)=>{const S=dc(82),_=v.createImageData(h,u);for(let x=0;x<u;x++)for(let A=0;A<h;A++){const w=(A-128)/128,T=Math.abs(w),P=x/512,E=_t(451*P+71*T+1.7*_t(57*P)+2*_t(5*T)),M=(P*23+T*1.74+.12*_t(39*P)+.2*T*T)%1,R=Math.max(0,1-T*49),L=218+7*E+10*_t(58*P+28*T)+S()*13+(M<.093?19:0)-23*T**3-9*_t(T*13+P*51),D=(x*h+A)*4;_.data[D]=L+R*56,_.data[D+1]=L+6+R*38,_.data[D+2]=L-5+R*19,_.data[D+3]=255}v.putImageData(_,0,0)}),o=new ci({side:Ct,map:i,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new _e},c=`
    #include <begin_vertex>
    vec3 w=(modelMatrix*vec4(position,1.)).xyz;
    float a=seconds*(1.24+gust)+dot(w.xz,vec2(.78,.36));
    float s=flex*gust*(sin(a)*.76+sin(a*2.13)*.19+sin(a*.55)*.28);
    transformed.xz+=s*vec2(.66,.25);
    transformed.y-=abs(s)*.14;
    vec3 d=w-feet;
    float brush=(1.-smoothstep(.12,.56,length(d)))*min(1.,flex*4.);
    transformed.xz+=d.xz*brush;
    transformed.y-=.11*brush;
  `;function f(v){Object.assign(v.uniforms,{gust:r,seconds:a,feet:s}),v.vertexShader=`attribute float flex; uniform float seconds, gust; uniform vec3 feet;
`+v.vertexShader.replace("#include <begin_vertex>",c)}o.onBeforeCompile=v=>{f(v),v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float d=abs(vMapUv.x-.5);
      float veins=sin(145.*(vMapUv.y-.31*d));
      float ridge=1.-smoothstep(.004,.024,d);
      diffuseColor.rgb*=.94+.23*ridge+.036*veins*(1.-smoothstep(.003,.02,fwidth(vMapUv.y)));
    `).replace("#include <opaque_fragment>",`
      outgoingLight += diffuseColor.rgb*.07;
      #include <opaque_fragment>
    `)};const p=new Ps({depthPacking:Ls});p.onBeforeCompile=f;const l=new Map;function d(v,h,u=!1){if(!v){l.set(h,null);return}const{x:S,y:_,z:x,flora:A}=v,w=A.geometry(),T=new at(w,o);T.name="botany",T.receiveShadow=!0,T.castShadow=u,u&&T.layers.enable(1),T.customDepthMaterial=p,T.position.set(S,_,x),e.add(T),T.userData.rest=n?null:w.attributes.position.array.slice(),T.userData.crown=u,l.set(h,T)}let m="",g=-1;return(v,h,u,S)=>{const _=Math.floor(v.x/bi),x=Math.floor(v.z/bi),A=_+"/"+x+"/"+S;if(A!==m){m=A;const w=new Set,T=n?S==="Rendah"?3:S==="Sedang"?4:5:2;for(let P=_-T;P<=_+T;P++)for(let E=x-T;E<=x+T;E++){if((P-_)**2+(E-x)**2>(T+.55)**2)continue;const M=Fr(P,E)+"/"+S;w.add(M),l.has(M)||d(Ah(P,E,!!n&&S!=="Rendah"),M)}for(let P=0;P<Mr.length;P++){const{x:E,z:M,h:R,kind:L,span:D}=Mr[P];if(rs(E-v.x,M-v.z)>(n?52:28))continue;const N="c"+P;if(w.add(N),!l.has(N)){const I=new pc(4201+P*17);L==="palm"?I.palm(R,D):I.banana(R),d({x:E,z:M,y:Rt(E,M),flora:I},N,!0)}}for(const[P,E]of l)w.has(P)||(E&&(e.remove(E),E.geometry.dispose()),l.delete(P))}if(r.value=.12+.52*u.wind,a.value=h,s.value.set(v.x,v.y??kt(v.x,v.z),v.z),o.roughness=.82-.34*u.water,!(n||h-g<1/24)){g=h;for(const w of e.children){const T=w.geometry,P=T.attributes.position.array,E=w.userData.rest,M=T.attributes.flex.array,R=w.position.x,L=w.position.z,D=rs(R+2-v.x,L+2-v.z);if(w.visible=D<(w.userData.crown?21:8.4),!w.visible||D>14)continue;const N=h*(1.24+r.value)+R*.78+L*.36,I=r.value*(.66*_t(N)+.19*_t(N*2.13));for(let F=0,V=0;V<P.length;V+=3,F++){const B=M[F]*I,j=R+E[V]-v.x,re=L+E[V+2]-v.z,fe=w.userData.crown?0:Math.max(0,1-3.4*(j*j+re*re))*Math.min(1,M[F]*4);P[V]=E[V]+B*.66+j*fe,P[V+1]=E[V+1]-.11*fe-.14*Math.abs(B),P[V+2]=E[V+2]+B*.25+re*fe}}}}}const Li=new _e;function tn(t,n,e,i,o,r){const a=2*Math.PI*o/4,s=Math.max(r-2*o,0),c=Math.PI/4;Li.copy(n),Li[i]=0,Li.normalize();const f=.5*a/(a+s),p=1-Li.angleTo(t)/c;return Math.sign(Li[e])===1?p*f:s/(a+s)+f+f*(1-p)}class wh extends Ri{constructor(n=1,e=1,i=1,o=2,r=.1){if(o=o*2+1,r=Math.min(n/2,e/2,i/2,r),super(1,1,1,o,o,o),o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new _e,c=new _e,f=new _e(n,e,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,l=this.attributes.normal.array,d=this.attributes.uv.array,m=p.length/6,g=new _e,v=.5/o;for(let h=0,u=0;h<p.length;h+=3,u+=2)switch(s.fromArray(p,h),c.copy(s),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),p[h+0]=f.x*Math.sign(s.x)+c.x*r,p[h+1]=f.y*Math.sign(s.y)+c.y*r,p[h+2]=f.z*Math.sign(s.z)+c.z*r,l[h+0]=c.x,l[h+1]=c.y,l[h+2]=c.z,Math.floor(h/m)){case 0:g.set(1,0,0),d[u+0]=tn(g,c,"z","y",r,i),d[u+1]=1-tn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[u+0]=1-tn(g,c,"z","y",r,i),d[u+1]=1-tn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[u+0]=1-tn(g,c,"x","z",r,n),d[u+1]=tn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),d[u+0]=1-tn(g,c,"x","z",r,n),d[u+1]=1-tn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),d[u+0]=1-tn(g,c,"x","y",r,n),d[u+1]=1-tn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[u+0]=tn(g,c,"x","y",r,n),d[u+1]=1-tn(g,c,"y","x",r,e);break}}}function Br(t,n=!1){const e=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),o=new Set(Object.keys(t[0].morphAttributes)),r={},a={},s=t[0].morphTargetsRelative,c=new sn;let f=0;for(let p=0;p<t.length;++p){const l=t[p];let d=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(l.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(l.morphAttributes[m])}if(n){let m;if(e)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,m,p),f+=m}}if(e){let p=0;const l=[];for(let d=0;d<t.length;++d){const m=t[d].index;for(let g=0;g<m.count;++g)l.push(m.getX(g)+p);p+=t[d].attributes.position.count}c.setIndex(l)}for(const p in r){const l=as(r[p]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,l)}for(const p in a){const l=a[p][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let d=0;d<l;++d){const m=[];for(let v=0;v<a[p].length;++v)m.push(a[p][v][d]);const g=as(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(g)}}return c}function as(t){let n,e,i,o=-1,r=0;for(let f=0;f<t.length;++f){const p=t[f];if(n===void 0&&(n=p.array.constructor),n!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=p.gpuType),o!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}const a=new n(r),s=new rn(a,e,i);let c=0;for(let f=0;f<t.length;++f){const p=t[f];if(p.isInterleavedBufferAttribute){const l=c/e;for(let d=0,m=p.count;d<m;d++)for(let g=0;g<e;g++){const v=p.getComponent(d,g);s.setComponent(d+l,g,v)}}else a.set(p.array,c);c+=p.count*e}return o!==void 0&&(s.gpuType=o),s}function xg(t){let n=0;for(const i in t.attributes){const o=t.getAttribute(i);n+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}const e=t.getIndex();return n+=e?e.count*e.itemSize*e.array.BYTES_PER_ELEMENT:0,n}function ss(t,n){if(n===Kl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===gr||n===Ws){let e=t.getIndex();if(e===null){const a=[],s=t.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);t.setIndex(a),e=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}const i=e.count-2,o=[];if(n===gr)for(let a=1;a<=i;a++)o.push(e.getX(0)),o.push(e.getX(a)),o.push(e.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(o.push(e.getX(a)),o.push(e.getX(a+1)),o.push(e.getX(a+2))):(o.push(e.getX(a+2)),o.push(e.getX(a+1)),o.push(e.getX(a)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=t.clone();return r.setIndex(o),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}const{PI:wn,sin:St,cos:Oi,hypot:Er}=Math,_i=(t,n=0,e=0,i=0)=>{const o=new xn;return t.add(o),o.position.set(n,e,i),o},$t=(t,n=.7,e=0)=>new ci({color:t,roughness:n,metalness:e}),Co=t=>new Ft({color:t}),ut=(t,n,e,i=0,o=0,r=0)=>{const a=new at(n,e);return t.add(a),a.position.set(i,o,r),a.receiveShadow=!e.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function Ut(t,n,e,i,o,r,a,s,c=.025){return ut(t,new wh(r,a,s,1,c),n,e,i,o)}function Gr(t,n,e){const i=ut(t,new mn(n,e),pt.shadow,0,.017,0);return i.rotation.x=-wn/2,i}function Ch(t){const n=_i(t),e=_i(n),i=[],o=$t(6589324,.28,.31),r=$t(2308420,.18,.28),a=$t(1383456),s=$t(1118998,.94),c=$t(13949143,.31,.59),f=Co(16772027),p=Co(14953234);function l(h,u){const S=[],_=[];h.forEach(([w,T,P,E],M)=>{for(let R=0;R<24;R++){const L=R*wn*2/24,D=Math.sign(St(L))*Math.abs(St(L))**.42;S.push(T*(1-.12*Math.max(D,0))*Math.sign(Oi(L))*Math.abs(Oi(L))**.36,(P+E+(E-P)*D)/2,w);const N=24*M+R,I=M*24+(R+1)%24;M&&_.push(N-24,I-24,N,N,I-24,I),M===0&&R>=2&&_.push(0,R,R-1),M===h.length-1&&R>=2&&_.push(M*24,N-1,N)}});const A=new sn;A.setAttribute("position",new Pn(S,3)),A.setIndex(_),A.computeVertexNormals(),u.side=Ct,ut(e,A,u)}l([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],o),l([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),l([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],o),Ut(e,a,0,.497,2.008,1.22,.252,.103,.046),Ut(e,c,0,.6,2.064,1.13,.019,.012),Ut(e,a,0,.34,-1.99,1.46,.096,.11);for(const h of[-2.063,2.074])Ut(e,c,0,.476,h,.424,.13,.012);for(const h of[-1,1]){Ut(e,f,h*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*h,Ut(e,p,h*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*h,Ut(e,r,h*.849,.965,.759,.229,.11,.164,.052),Ut(e,a,h*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*h,Ut(e,o,h*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,Ut(e,o,h*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const u of[-.94,-.232])Ut(e,c,h*.818,.81,u,.043,.038,.16);for(const u of[-1.285,1.27]){const S=_i(n,.792*h,.323,u),_=_i(S),x=ut(_,new qi(.253,.072,8,26),s);x.rotation.y=wn/2,ut(_,new Ti(.209,.209,.152,22),a).rotation.z=wn/2;const A=ut(_,new qi(.183,.013,6,22),c,.091*h,0,0);A.rotation.y=wn/2;const w=Array.from({length:6},(T,P)=>new Ri(.024,.181,.032).translate(.094*h,.091,0).rotateX(P*wn/3));ut(_,Br(w),c),w.forEach(T=>T.dispose()),i.push({axle:S,disk:_,z:u,s:h})}}const d=Gr(n,2.72,5.1);let m=0,g=0,v=0;return(h,u,S,_,x)=>{const{x:A,z:w,dir:T}=h,P=A-u.x,E=w-u.z,M=Er(P,E),R=(P*S.matrixWorld.elements[0]+E*S.matrixWorld.elements[2])/Math.max(.5,M);if(Xs(M<28?.93/(1+.06*M*M):0,R),n.visible=M<66&&Er(S.position.x-A,S.position.z-w)>1.21,!n.visible)return;const L=Math.atan2((tt(w+.75)-tt(w-.75))*T,1.5*T),D=kt(A,w);n.position.set(A,D,w),n.rotation.y=L;let N=0,I=0,F=0;for(const j of i){const re=A+j.s*.765*Oi(L)+j.z*St(L),fe=w+j.z*Oi(L)-j.s*.765*St(L),me=kt(re,fe)-D+.0045*St(h.distance*3.31+j.z);j.axle.position.y=.325+me,N+=me*.25,I+=Math.sign(j.z)*me/5.1,F+=j.s*me/3.06,j.disk.rotation.x=h.distance/.325}const V=v>h.speed+.008||h.speed<.1;v=h.speed;const B=N+.012*St(h.distance*1.68)*Math.min(1,h.speed/3);for(let j=_;j>0;j-=.01){const re=Math.min(.01,j);g+=((B-m)*136-g*15)*re,m+=g*re}e.position.y=m,e.rotation.x+=(-I+(V?.029:0)-e.rotation.x)*(1-Math.exp(-_*9)),e.rotation.z+=(F-e.rotation.z)*(1-Math.exp(-_*7)),d.rotation.x=-wn/2-I,p.color.setRGB(V?3.4:1.2,.034,.015),f.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+x.gold+x.glow)}}function yh(t){const n=_i(t,5.13,Rt(5.13,-8.93)+.048,-8.93);n.rotation.y=.29;const e=$t(8409910),i=$t(10002846,.4,.39),o=$t(8205863),r=Co(16760427);for(const p of[-.57,.57])for(const l of[-.27,.27])Ut(n,e,p,1.02,l,.047,2.05,.047);Ut(n,o,0,.51,0,1.19,.773,.63),Ut(n,e,0,.91,0,1.34,.074,.71),Ut(n,o,0,2,0,1.55,.073,1.13).rotation.x=.09;const a=gn(512,116,(p,l,d)=>{p.fillStyle="#331f18",p.fillRect(0,0,l,d),p.strokeStyle="#ff895a",p.lineWidth=6,p.strokeRect(7,7,l-14,d-14),p.font="bold 73px sans-serif",p.textAlign="center",p.fillStyle="#ffda83",p.shadowColor="#fa6824",p.shadowBlur=11,p.fillText("BAKSO",256,84)}),s=new Ft({map:a,side:Ct});ut(n,new mn(1.33,.301),s,0,1.818,.544),Ut(n,r,0,1.833,.189,1.11,.035,.058),ut(n,new Ti(.202,.186,.295,20),i,.306,1.09,0),ut(n,new qi(.2,.012,6,22),i,.306,1.242,0).rotation.x=wn/2;for(let p=0;p<4;p++)ut(n,new Ti(.107,.062,.069,16),i,-.316,1+p*.046,0);const c=gn(64,64,p=>{const l=p.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffaf2dd"),l.addColorStop(1,"#fffaf200"),p.fillStyle=l,p.fillRect(0,0,64,64)}),f=Array.from({length:8},()=>ut(n,new mn(1,1),new Ft({side:Ct,transparent:!0,depthWrite:!1,map:c,opacity:.15})));return Gr(n,2.1,1.16),(p,l,d)=>{const g=.68+wt(l.gold+l.glow*2,0,1)*(.8+.05*St(p*2.17));r.color.setRGB(1,.59,.32).multiplyScalar(g),s.color.setRGB(1,.96,.87).multiplyScalar(g),f.forEach((v,h)=>{const u=(h/8+p*.59)%1;v.position.set(.31+.14*u*St(7*u+p)+l.wind*u*.31,1.25+.55*u,.066*St(p*3+u*6)),v.scale.setScalar(.126+.32*u),v.material.opacity=.28*St(u*wn),v.lookAt(d.position)})}}function Ph(t,n,e){const i=n.clone(!0),o=e===1,r=[2.28,3.42,3.98][e],a=[-9.65,-9.24,-8.08][e];t.add(i),i.scale.setScalar([.97,1.025,.935][e]),i.position.set(r,Rt(r,a)+.049,a),i.rotation.y=[-1.92,1.16,-.54][e];const s=u=>i.getObjectByName(u);i.traverse(u=>{u.isMesh&&(u.layers.enable(1),u.receiveShadow=!0,u.castShadow=!0,(u.parent.name==="Chest"||u.parent.name.startsWith("UpperArm")&&u.geometry.attributes.color.getZ(0)>u.geometry.attributes.color.getX(0))&&(u.material=u.material.clone(),u.material.color.set([10245442,4745845,13412184][e])))});const c=s("Head"),f=s("Chest"),p=s("Pelvis"),l=$t([9919806,11959894,13079664][e]),d=$t(2235160);c.clear(),ut(c,new Ti(.061,.066,.16,10),l,0,.042,0),ut(c,new Ot(1,16,12),l,0,.151,-.009).scale.set(.093,.124,.101),ut(c,new Ot(1,14,10),d,0,.208,.015).scale.set(.104,.094,.112),ut(c,new Ot(1,10,7),l,0,.143,-.104).scale.set(.017,.025,.019);for(const u of[-1,1])ut(c,new Ot(1,8,5),d,.038*u,.164,-.101).scale.set(.013,.004,.004);const m=$t(9193273);ut(c,new Ot(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const u of[-1,1])ut(c,new Ot(1,9,7),l,.089*u,.15,.007).scale.set(.019,.032,.021),ut(c,new Ot(1,9,7),d,.037*u,.183,-.1).scale.set(.022,.005,.006);if(ut(c,new Ot(1,12,9),d,0,.169,.066).scale.set(.09,.101,.065),e===1){const u=$t(2108982);ut(c,new Ot(1,14,9),u,0,.236,-.003).scale.set(.114,.083,.128),ut(c,new Ot(1,13,7),u,0,.216,-.113).scale.set(.102,.009,.084)}e===2&&ut(c,new Ot(1,12,8),d,0,.218,.132).scale.set(.058,.068,.064);const g=s("UpperArmR"),v=s("ForearmR"),h=s("UpperArmL");return o&&(Ut(v,d,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,Ut(v,Co(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),Gr(i,1,.8),(u,S)=>{if(i.visible=i.position.distanceTo(S.position)<20,!i.visible)return;const _=u+e*1.4;p.position.x=.019*St(_),f.rotation.y=St(.77*_)*.086,c.rotation.x=o?-.31+.13*St(_):-.065+.06*St(_*2.6),c.rotation.y=.19*Oi(_*.88),g.rotation.x=o?.28:.12+.125*St(_*1.82),v.rotation.x=o?1.95:.99+.55*St(_*1.67),h.rotation.x=-.17+.1*St(_)}}function Lh(t,n){const e=Ch(t),i=_i(t),o=yh(i),r=[0,1,2].map(c=>Ph(i,n,c)),a=$t(12165756),s=Array.from({length:11},()=>ut(i,new mn(.102,.061,2,1),a));return a.side=Ct,(c,f,p,l,d,m)=>{e(m,c,f,l,d),i.visible=Er(c.x-5,c.z+9)<31,i.visible&&(o(p,d,f),r.forEach(g=>g(p,f)),s.forEach((g,v)=>{const h=-12+v*1.54+.8*St(v+p*.44),u=tt(h)+(v%2?1:-1)*(1.96+d.wind*St(1.38*p+v)*1.28),S=Math.max(0,St(p*2.44+v*1.263));g.position.set(u,kt(u,h)+.017+d.wind*S*.12,h),g.rotation.set(-1.56+S*.33,v,.48*St(v+p*1.9))}))}}function cs(){const t=[];for(const n of[1,-1])for(let e=0;e<6;e++){const i=(n===1?-42:33)+(e-3)*155,o=n*1.07,r=5.25+(e*11+(n+1)*7)%17*.145;t.push({auto:n===1&&e===3,z:i,x:tt(i)+o,speed:r,dir:n,desired:r,offset:o,distance:0})}return t}function Uh(t,n,e,i,o){for(const r of t){const{dir:a}=r,s=(i-r.z)*a,c=e-tt(i),f=Math.abs(c-r.offset),p=s>-.7&&s<15,l=a*(p&&!r.auto&&Math.abs(c)<.75?1.46:1.07);r.offset+=wt(l-r.offset,-n*.82,n*.82);let d=p&&f<(r.auto?1.17:.91)?s-(r.auto?2.56:1.94):1/0;for(const v of t){if(v===r||v.dir!==a)continue;const h=(v.z-r.z)*a;h>0&&(d=Math.min(d,h-(r.auto||v.auto?5.14:3.2)))}const m=Math.min(r.desired*(1-o*.29),Math.sqrt(Math.max(0,6.5*d)));r.speed+=wt(m-r.speed,-n*6.45,n*2.18);const g=Math.min(n*r.speed,Math.max(0,d));r.distance+=g,r.z+=g*a,r.z>529&&(r.z-=1018),r.z<-489&&(r.z+=1018),r.x=tt(r.z)+r.offset}}const{PI:Vi,sin:xt,cos:un,atan2:ao,hypot:so}=Math,Fi=(...t)=>new _e(...t),Dh=Fi(0,1,0);function vn(t,n=0,e=0,i=0){const o=new xn;return t.add(o),o.position.set(n,e,i),o}function oi(t){const n=[],e=(a,s,c,f,p)=>{const l=new Float32Array(a.attributes.position.count*3),d=new Re(s);for(let m=0;m<l.length;m+=3)d.toArray(l,m);a.setAttribute("color",new rn(l,3)),a.clearGroups(),n.push(a.translate(c,f,p))};return{oval:(a,s,c,f,p,l,d,m=0,g=10)=>e(new Ot(1,g,Math.max(5,g/2|0)).scale(p,l,d).rotateX(m),a,s,c,f),rod:(a,s,c,f,p=f,l=7)=>{const d=Fi(...c).sub(Fi(...s)),m=new Ti(p,f,d.length(),l);m.applyQuaternion(new Sn().setFromUnitVectors(Dh,d.normalize())),e(m,a,...Fi(...s).lerp(Fi(...c),.5).toArray())},add:e,done:()=>{const a=new at(Br(n),new Ur({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,t.add(a),n.forEach(s=>s.dispose()),a}}}function hc(t,n,e){const i=new at(new mn(n,e),pt.shadow);i.rotation.x=-Vi/2,i.position.y=.016,t.add(i)}function Ih(t,n){const e=vn(t),i=vn(e),o="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],f=["#8b6744","#335657","#5a6578","#6d4741"][n%4],p=[];for(const h of[-.61,.608]){const u=vn(i,0,.295,h),S=oi(u);for(const[_,x,A]of[[.242,.053,o],[.188,.021,a],[.112,.012,s]])S.add(new qi(_,x,7,28).rotateY(Vi/2),A,0,0,0);for(let _=0;_<7;_++){const x=_*Vi*2/7;S.rod(s,[0,0,0],[0,.185*xt(x),.185*un(x)],.019,.008,5)}S.rod(s,[-.095,0,0],[.095,0,0],.054),S.done(),p.push(u)}const{rod:l,oval:d,done:m}=oi(i);d(c,0,.62,-.403,.202,.171,.534,-.19,16),d(o,0,.765,-.359,.194,.077,.449,-.11,14),d(r,0,.335,-.255,.149,.153,.28,.04),d(r,0,.321,.164,.21,.059,.31),d(c,0,.644,.421,.225,.365,.113,.31,14),d(c,0,.601,.617,.102,.053,.242,.085),d(c,0,1.002,.51,.215,.116,.157,.13,14),d("#fdf4d7",0,1.006,.633,.14,.073,.05),d("#e74927",0,.723,-.886,.122,.055,.042),l(s,[0,.74,.47],[0,1,.439],.044),l(s,[-.39,.974,.329],[.39,.974,.329],.022),l(s,[.144,.21,-.787],[.145,.25,-.166],.063),d("#313436",0,.861,-.18,.19,.134,.18),d(f,0,1.142,-.12,.237,.33,.167,.17,14),d("#383c40",0,1.348,-.076,.188,.079,.138),d(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),d("#203038",0,1.544,.055,.15,.099,.101),d("#414348",0,1.434,.05,.125,.056,.093);for(const h of[-1,1]){l(s,[.083*h,.295,.608],[h*.061,.843,.414],.023),l(s,[.094*h,.295,-.61],[.09*h,.345,-.17],.022),l(a,[.265*h,.96,.367],[.345*h,1.206,.343],.008),d(r,.346*h,1.202,.34,.083,.042,.019);const u=[.121*h,.843,-.168],S=[.181*h,.713,.206],_=[.161*h,.444,.097];l("#344052",u,S,.104,.081),d("#344052",...S,.082,.084,.08),l("#324055",S,_,.078,.057),d("#29262b",h*.162,.402,.157,.069,.044,.127);const x=[h*.191,1.306,-.079],A=[h*.28,1.036,.046],w=[h*.313,.99,.322];d(f,...x,.08,.08,.08),l(f,x,A,.079,.061),d(f,...A,.06,.062,.068),l(f,A,w,.062,.042),d(r,...w,.049,.045,.061)}m();const g=new at(new Ot(1,10,6),new Ft({color:"#fff4be"}));g.scale.set(.114,.059,.036),g.position.set(0,1.01,.662),i.add(g),hc(e,1.05,2.82);const v=new at(new mn(3.18,6.9),pt.pools.clone());return v.name="pools",v.material.color.setRGB(1,.99,.82),v.rotation.x=-Vi/2,v.position.set(0,.023,3.18),e.add(v),{root:e,body:i,wheels:p,lamp:g,beam:v}}function Nh(t,n){const e=vn(t),i=vn(e,0,.201,0),o=vn(i,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=oi(i),s=oi(o);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const f of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",f*.078,0,-.027,.043,.083,.141,.17);for(let p=0;p<3;p++)a.oval(p%2?"#293a36":"#392820",(.026+p*.009)*f,.078+p*.019,-.159,.023,.029,.118,.53+.27*p);s.oval("#2f241f",f*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(f=>{const p=vn(e,f*.043,.144,0),l=oi(p);l.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const d of[-1,1])l.rod("#b98241",[0,-.129,.004],[.021*d,-.133,.054],.006,.002);return l.done(),p});return hc(e,.42,.58),{root:e,bird:i,face:o,feet:c}}function Oh(t){const n=vn(t),e=oi(n);e.oval("#2b3332",0,0,0,.032,.031,.136),e.done();const i=[-1,1].map(o=>{const r=vn(n),a=oi(r);return a.rod("#29312e",[0,0,.031],[o*.12,.03,0],.031,.021,4),a.rod("#29312e",[o*.12,.03,0],[o*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:i}}function Fh(t,n){const e=vn(t),i=cs(),o=Array.from({length:4},(d,m)=>Ih(e,m)),r=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[3.21,-1],[4.17,-1],[-42,-1],[-63,1]].map(([d,m],g)=>{const v=Nh(e,g);return g%3===1&&v.root.scale.setScalar(.73),{...v,x:d,z:g===4||g===5?-8.31:ot(d)+m*1.02,phase:3*g}}),a=Array.from({length:6},()=>Oh(e)),s=new Ft({color:16773016}),c=Array.from({length:29},(d,m)=>{const g=new at(new Ot(.013,5,4),s);e.add(g);const v=-27+35*Math.abs(xt(m*8.1)),h=ot(v)+(m%2?1:-1)*(2.8+1.3*xt(m));return{m:g,x:v,z:h,y:kt(v,h)+1.41+xt(m*.78)*.75}}),f=Lh(e,n);let p=0,l=!1;return(d,m,g,v,h)=>{const u=(d.cinema||_r.life)&&!h;if(e.visible=u,!u){Ra(0,0,0),Xs(0,0);return}p+=g;const S=p;d.cinema&&!l&&(p=0,i.splice(0,i.length,...cs()),i[3].z=-34,i[3].speed=i[3].desired=5.88),l=d.cinema,Uh(i,g,d.x,d.z,v.rain),d.autoX=i[3].x,d.autoZ=i[3].z,f(d,m,S,g,v,i[3]);let _=0,x=45,A=0,w=0;for(const T of i){if(T===i[3])continue;const{x:P,z:E,dir:M}=T,R=P-d.x,L=E-d.z,D=so(R,L);if(D>88||_>=o.length)continue;const{root:N,body:I,wheels:F,lamp:V,beam:B}=o[_++],j=ao((tt(E+.7)-tt(E-.7))*M,1.4*M),re=kt(P+.6*xt(j),E+.6*un(j))-kt(P-.6*xt(j),E-.6*un(j));N.visible=so(m.position.x-P,m.position.z-E)>.92,N.position.set(P,kt(P,E)+.009,E),N.rotation.set(-ao(re,1.2),j,0,"YXZ"),I.rotation.z=.014*xt(2.2*S+M),V.material.color.setRGB(1,.88,.61).multiplyScalar(.85+v.glow*2.5),B.visible=v.glow>.04,B.material.opacity=v.glow*.65,F.forEach(fe=>fe.rotation.x=T.distance/.295),D<x&&(x=D,A=(R*m.matrixWorld.elements[0]+L*m.matrixWorld.elements[2])/Math.max(1,D),w=T.speed)}for(;_<o.length;_++)o[_].root.visible=!1;Ra(x>=45?0:1/(1+.105*x*x),A,w),r.forEach(({root:T,bird:P,face:E,feet:M,x:R,z:L,phase:D},N)=>{const I=S*.68+D,F=un(I),V=S*11+D,B=R-d.x,j=L-d.z,re=so(B,j);if(T.visible=re<31&&v.day>.18&&v.rain<.58,!T.visible)return;const fe=wt(2.32-re,0,1);let me=R+.72*xt(I)+fe*B/(re+.25),He=L+.19*xt(2*I)+fe*j/(re+.25);Kt(me,He,.095)&&(me=R,He=L),T.position.set(me,kt(me,He),He);const K=ao(.72*F,.38*un(I*2));T.rotation.y+=ao(xt(K-T.rotation.y),un(K-T.rotation.y))*(1-Math.exp(-g*7));const ee=Math.max(0,1-Math.abs(F)*2.8)*(.5+.5*un(13*S));P.rotation.x=ee*1.03+.04*xt(V),P.position.y=.201+.009*Math.abs(xt(V)*F),E.rotation.x=.82*ee+.1*xt(V),M.forEach((ue,ie)=>ue.rotation.x=(ie?1:-1)*.5*xt(V)*Math.abs(F))}),a.forEach(({obj:T,wings:P},E)=>{const M=.34*S+E*.19,R=9+22*xt(M)+E*1.3,L=-7+23*un(M)-E*1.9;T.visible=v.day>.32&&v.rain<.45&&so(R-d.x,L-d.z)<75;const D=wt((p-1.38-E*.102)/6,0,1),N=D*D*(3-2*D),I=6.78-.244*E,F=-5.3-.32*E,V=kt(I,F)+.141;T.position.set(I+(R-I)*N,V+(12.3+.58*E+1.3*xt(M*3.1)-V)*D,F+(L-F)*N),T.rotation.set(-.13*un(3.1*M),M+Vi/2,.21*xt(M*2),"YXZ"),P.forEach((B,j)=>B.rotation.z=(j?1:-1)*(.13+.82*un(S*39+E)*Math.max(0,xt(S*2.9+E))))}),c.forEach(({m:T,x:P,y:E,z:M},R)=>{const L=xt(S*2.61+R*3.64);T.visible=v.night>.28&&v.rain<.27&&L>.02,T.visible&&(T.position.set(P+xt(S*.66+R),E+.3*xt(S*.93+R),M+.6*un(S*.45+R)),T.scale.setScalar(L))})}}const xi=512,vi=new Float32Array(xi*xi);function Oo(t,n,e,i){const o=256+2*t,r=256+2*n,a=e*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let f=Math.max(0,Math.ceil(o-a));f<=Math.min(511,o+a);f++){const p=Math.max(0,1-((f-o)**2+(c-r)**2)*s);vi[c*xi+f]+=i*p*p}}function Bh(t,n){const e=256+2*t,i=256+2*n,o=Math.floor(e),r=Math.floor(i),a=e-o,s=i-r,c=r*xi+o,f=(1-s)*(vi[c]*(1-a)+vi[c+1]*a)+s*(vi[c+xi]*(1-a)+vi[c+xi+1]*a);return Math.min(1,(127-Math.max(Math.abs(t),Math.abs(n)))/16)*f/(1+f)}const Gh=new Set(["far","shadow","bulbs","pools","meadow"]),Hh=new Set(["cement","teras","solid","palm"]);function kh(t){for(const[n,e]of t){if(Gh.has(e))continue;const i=n.geometry,o=i.boundingSphere;if(Math.max(Math.abs(o.center.x),Math.abs(o.center.z))>127+o.radius)continue;const r=i.attributes.position.array,a=i.attributes.color.array,s=Hh.has(e);for(let c=0;c<r.length;c+=3){const f=r[c],p=r[c+2];if(Math.abs(f)>=127||Math.abs(p)>=127)continue;const l=Math.max(0,r[c+1]-Rt(f,p)),d=Bh(f,p)*Math.max(0,1-l/7),m=s?1-.27*Math.max(0,1-l/.85):1;a[c]*=m*(1-.52*d),a[c+1]*=m*(1-.44*d),a[c+2]*=m*(1-.32*d)}}vi.fill(0)}const{sin:tr,cos:co,PI:lo}=Math,it=Fn.lerp;function Vh(t){const n=x=>t.getObjectByName(x),e=n("Pelvis"),i=n("Chest"),o=n("Head"),r=["L","R"].map((x,A)=>({s:A?1:-1,upper:n("Thigh"+x),lower:n("Calf"+x),shoe:n("Shoe"+x),arm:n("UpperArm"+x),elbow:n("Forearm"+x)})),a=new _e(0,-1,0),s=new _e,c=new _e,f=new _e,p=new Sn,l=new Sn,d=new Sn,m=new Pr;let g=0,v=0,h=0,u=0,S=1;function _(x,A,w,T){const P=-x.lower.position.y,E=-x.shoe.position.y,M=wt(s.length(),.045,P+E-1e-4);s.normalize();const R=(P*P-E*E+M*M)/(2*M);c.addScaledVector(s,-c.dot(s)).normalize(),f.copy(s).multiplyScalar(R).addScaledVector(c,Math.sqrt(Math.max(0,P*P-R*R))),s.multiplyScalar(M).sub(f),p.setFromUnitVectors(a,f.normalize()),l.setFromUnitVectors(a,s.normalize()),d.setFromEuler(m.set(A,w,0)),x.upper.quaternion.slerp(p,T),x.lower.quaternion.slerp(p.invert().multiply(l),T),x.shoe.quaternion.slerp(l.invert().multiply(d),T)}return function(A,w){if(A.riding||A.portrait){g=v=h=u=0;return}const T=1-Math.exp(-w*19),P=Math.hypot(A.localRight,A.localForward);P>.09&&(v=it(v,A.localRight/P,T),g=it(g,A.localForward/P,T));const E=wt(Math.abs(A.turning)*.32,0,1);h=it(h,wt(P/.84,0,1),T),A.airborne&&u<.03&&(S=co(A.stride*lo*2)>0?1:-1),u=it(u,A.airborne?1:0,1-Math.exp(-w*(A.airborne?17:23)));const{duck:M,prone:R,landing:L}=A,D=E*(1-h)*(1-R),N=1-u,I=Math.max(h,D,M,R,u,L),F=A.stride*2*lo,V=co(F),B=tr(F),j=wt((A.speed-1.8)/1.9,0,1)*(1-M),re=v*v,fe=re*h,me=N*h,He=Math.max(0,-g),K=me*(1-R),ee=wt(A.peekX,-1.12,1.12)*(1-.64*R),ue=-V*g*K*(.15+.08*j);if(o.rotation.y-=ee*.68,o.rotation.x-=wt(A.lookPitch-.105,-.44,.7)*.36,I<.001){i.rotation.y-=ee*.19;return}const ie=M*(1-R),Ae=tr(F+j*.45)**2,$=.811+.048*Ae-.062*j-.035*fe,se=it(it(.862,$,h),.556+.035*Ae*me,M);e.position.y=it(e.position.y,it(se,.157+.015*me*co(2*F),R)-.119*L-.072*u,Math.min(1,I*1.6)),e.position.x=it(e.position.x,.024*B*me+.031*me*R*V,I),e.position.z=.065*ie+.055*L,e.rotation.y=it(e.rotation.y,-.25*ue+.082*R*V*h,I);const Be=-.031-(.05+.17*j)*g*h-.36*ie-.17*u-.26*L,Ge=it(Be,-1.31,R);i.rotation.x=it(i.rotation.x,Ge,I),i.rotation.z=it(i.rotation.z,-v*me*(.065+.1*j)+.026*K*B,I),i.rotation.y=it(i.rotation.y,ue-.135*v*K-.115*R*V*h,I)-ee*.19,o.rotation.x=it(o.rotation.x,-Ge*.85-.32*wt(A.lookPitch-.105,-.45,.58),I),o.rotation.y=it(o.rotation.y,-ue*.67+.09*v*K-ee*.68,I);for(const Te of r){const{s:U,arm:qe,elbow:Pe}=Te,De=(A.stride+(U>0?0:.5))%1,Y=.5-.172*j,be=Math.max(0,(De-Y)/(1-Y)),ae=tr(lo*be)**2,y=be?-.5*co(lo*be):.5-De/Y,b=(.7+.14*j-.208*ie)*(1-.41*re),z=me*b*y;let Z=U*(.032+.052*ie+.029*fe)+v*z-.62*e.position.x;Z=U*Math.max(-.035,U*Z);let te=-g*z+.057*v*me*U-.043*U*(1-h)+D*.085*V*U*Math.sign(A.turning),Q=.112+.008-e.position.y+ae*((.106+.17*j)*me+.064*D);const Ee=S===U;Z=it(Z,U*.05,u),te=it(te,Ee?-.25:.23,u),Q=it(Q,Ee?-.34-.12*wt(-A.vy/4,0,1):-.495,u);const ce=U*V*me;s.set(it(Z,U*(.089+.053*ce),R),it(Q,-.024+.052*ae*me,R),it(te,.684-.072*ce,R)),c.set(U*(.11+.22*ie+.9*R)+.34*v*K,-.07*R,-1+.91*R);const Ce=it(-(.22+.31*j)*ae*me*(1-1.4*He)-.29*u,-1.12,R);_(Te,Ce,-U*(.086+.13*ie+.23*R)-v*K*.23,I);const ne=-U*V*K*(.32+.36*j)*(g+.22*v)-.13-.26*j+.17*ie+.09*L+u*(Ee?-.5:.45),ve=.35+j*.89+.48*ie+.32*fe+.52*u;qe.rotation.x=it(qe.rotation.x,it(ne,1.61-.28*ce,R),I),qe.rotation.z=it(qe.rotation.z,U*(.146+.19*fe+.32*u+.17*L+.21*R)-.16*V*v*me,I),Pe.rotation.x=it(Pe.rotation.x,it(ve,1.22+.29*ce,R),I),Pe.rotation.z=it(Pe.rotation.z,-U*(.065+.16*ie+.27*R),I)}}}const Jn=(...t)=>new _e(...t),{sin:xo,cos:So,PI:Hr}=Math,In="#b2b8b6",Mo="#191d22",zh="#e9642f",An="#243038",mc="#ffa329",Wh=Jn(0,1,0);function Bi(t){const n=new xn,e=[];t.add(n);function i(c,f,p){c.clearGroups();const l=new Float32Array(c.attributes.position.count*3),d=new Re(f);for(let m=0;m<l.length;m+=3)d.toArray(l,m);c.setAttribute("color",new rn(l,3)),c.translate(...p),e.push(c)}function o(c,f,p,l=zh,d=8){const m=Jn(...f).sub(Jn(...c)),g=Jn(...c).lerp(Jn(...f),.5),v=new Ti(p,p,m.length(),d);v.applyQuaternion(new Sn().setFromUnitVectors(Wh,m.normalize())),i(v,l,g.toArray())}function r(c,f,p,l=[0,0,0],d=36){i(new qi(c,f,7,d).rotateY(Hr/2),p,l)}function a(c,f,p){i(new Ri(...f),p,c)}function s(){const c=new at(Br(e),new ci({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const f of e)f.dispose();return n}return{group:n,tube:o,torus:r,box:a,put:i,finish:s}}function ls(t,n){const e=Bi(t);e.torus(.317,.028,Mo),e.torus(.289,.014,In),e.torus(.283,.007,An),e.tube([-.079,0,0],[.079,0,0],.024,In),e.torus(.071,.006,In,[-.041,0,0],18);for(let o=0;o<22;o++){const r=2*Hr*o/22;e.tube([o%2?.036:-.036,0,0],[0,.286*So(r),.286*xo(r)],.00165,"#929da4",4)}for(const o of[-1,1])e.box([0,o*.224,0],[.024,.046,.087],mc);const i=e.finish();return i.position.set(0,.345,n),i}function Xh(t){const n=new xn;t.add(n);const e=Bi(n),i=[0,.304,.052],o=[0,.745,.168],r=[0,.789,-.397];e.tube(i,[0,.693,-.437],.038),e.tube(o,r,.026),e.tube(i,o,.03),e.tube(o,[0,.85,.19],.019,In),e.tube([0,.666,-.438],[0,.85,-.38],.034),e.tube([-.07,.304,.052],[.07,.304,.052],.041,An),e.torus(.096,.009,An,[.063,.304,.052],26),e.torus(.048,.008,In,[.063,.345,.55],20);for(const _ of[-1,1]){const x=[_*.062,.345,.55];e.tube([_*.037,.304,.052],x,.016),e.tube(o,x,.014),e.tube([.066,.304+_*.095,.052],[.066,.345+_*.048,.55],.005,An,5)}e.put(new Ot(1,14,7).scale(.084,.032,.123),Mo,[0,.851,.19]),e.box([0,.845,.1],[.074,.038,.133],Mo),e.box([0,.795,.223],[.063,.035,.024],"#ea2316"),e.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),e.finish();const a=Bi(n);a.group.position.z=-.535;for(const _ of[-1,1])a.tube([.059*_,.345,0],[.047*_,.676,.095],.018,An),a.tube([.047*_,.676,.095],[0,.691,.1],.019,An),a.tube([0,.98,.065],[.203*_,1.011,.083],.014,In),a.tube([.194*_,1.01,.083],[.315*_,1.01,.101],.021,Mo),a.tube([.184*_,1.011,.072],[.274*_,.99,.024],.008,An);a.tube([0,.808,.145],[0,.951,.167],.018,In),a.tube([0,.951,.167],[0,.98,.065],.021,An),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=ls(a.group,0),c=ls(n,.55),f=[-1,1].map(_=>{const x=Bi(n);x.box([0,0,0],[.112,.024,.088],An),x.box([0,0,.046],[.079,.012,.005],mc);const A=Bi(n);return A.tube([0,0,0],[0,.164,0],.012,In),A.group.position.set(_*.081,.304,.052),{s:_,foot:x.finish(),lever:A.finish()}}),p=_=>t.getObjectByName(_),l=p("Pelvis"),d=p("Chest"),m=p("Head"),g=f.map(({s:_})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(x=>p(x+(_<0?"L":"R")))),v=new _e;function h(_,x,A,w,T,P,E){const M=E*Math.acos(Fn.clamp((T*T+P*P-A*A-w*w)/(2*A*w),-1,1)),R=Math.atan2(P,T)-Math.atan2(w*xo(M),A+w*So(M));return _.rotation.set(R,0,0),x.rotation.set(M,0,0),R+M}let u=1;function S(_,x){if(n.visible=_.riding,!_.riding){u=1;return}u+=((_.speed<.22?1:0)-u)*(1-Math.exp(-x*13));const A=_.pedalPhase,w=Math.min(1,_.speed/2.4),T=.012*w*xo(A);s.rotation.x=c.rotation.x=-_.odometer/.345,a.group.rotation.y=-_.steering*.41,l.position.set(T-.024*u,.955+.006*w*So(A*2)-.079*u,.177-.069*u),l.rotation.set(0,0,T*1.2);const P=-.5-.11*w;d.rotation.set(P,T*1.8,-T*1.8),m.rotation.set(-P*.92,-_.steering*.28,T);for(let E=0;E<2;E++){const{s:M,foot:R,lever:L}=f[E],[D,N,I,F,V]=g[E],B=A+(M===1?0:Hr);L.rotation.x=-B,R.position.set(.114*M,.304+.164*So(B),.052-.164*xo(B));const j=E===0?u:0,re=l.position.y-.008-Fn.lerp(R.position.y+.126,.113,j),fe=Fn.lerp(l.position.z-R.position.z-.081,.061,j),me=h(D,N,.39,.377,re,fe,-1);D.rotation.z=(.034+.147*j)*M,I.rotation.set(-me,0,-D.rotation.z),v.set(.254*M,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(l.position).applyAxisAngle(Jn(0,0,1),-l.rotation.z).sub(d.position).applyAxisAngle(Jn(1,0,0),-P).sub(F.position),h(F,V,.288,.308,-v.y,-v.z,1),F.rotation.z=M*.088}}return{animate:S,vehicle:n}}const fo=[[.012,.018,-.068,-.022,612,35,1060],[.018,.031,-.088,-.009,606,55,1056],[.028,.043,-.096,.003,588,82,1032],[.042,.055,-.098,.017,561,101,990],[.052,.062,-.096,.033,541,111,949],[.06,.066,-.099,.045,526,119,918],[.068,.069,-.097,.059,510,126,889],[.081,.073,-.094,.072,484,135,847],[.088,.076,-.094,.081,470,141,818],[.096,.079,-.095,.088,454,145,788],[.105,.081,-.095,.095,436,148,754],[.118,.083,-.095,.099,409,151,706],[.132,.083,-.093,.103,380,151,657],[.141,.082,-.093,.105,361,152,627],[.152,.082,-.097,.106,338,153,593],[.163,.083,-.1,.104,316,154,546],[.187,.085,-.098,.101,267,163,462],[.214,.083,-.092,.092,207,168,373],[.236,.078,-.074,.079,161,165,291],[.254,.065,-.051,.055,123,130,214],[.269,.042,-.032,.042,87,88,151],[.277,.001,.002,.003,69,2,117]],{sin:$e,cos:Ht,PI:Un,exp:Kh}=Math,fn=(t,n)=>Kh(-(t*t)/(n*n));function Yh(t){t.clear();const n=It("wajah"),e=It("profil"),i=[],o=new xn;t.add(o);function r(u,S,_,x,A,w,T=.84){const P=[],E=[],M=[],R=[];for(let I=0;I<=x;I++)for(let F=0;F<=_;F++){const[V,B,j,re,fe,me=1]=A(F/_,I/x,I);P.push(V,B,j),E.push(re,1-fe),R.push(me,me,me);const He=I*(_+1)+F;F<_&&I<x&&M.push(He,He+_+1,He+1,He+1,He+_+1,He+_+2)}const L=new sn;for(const[I,F,V]of[["position",P,3],["uv",E,2],["color",R,3]])L.setAttribute(I,new Pn(F,V));L.setIndex(M),L.computeVertexNormals();const D=new Ur({map:S,side:Ct,vertexColors:!0});D.emissiveMap=S;const N=new at(L,D);N.name=w,N.receiveShadow=!0,i.push([D,T,N]),u.add(N)}function a(u,S,_){const[x,A,w,T,P,E,M]=S,R=Ht(u),L=$e(u)*A,D=Math.abs(L),N=(T+w)*.5-(T-w)*.5*(R>0?R**.76:R),I=fn(L,.013)*(.024*fn(x-.098,.016)+.012*fn(x-.119,.028))+.009*fn(D-.013,.009)*fn(x-.093,.009),F=.007*fn(D-.034,.018)*fn(x-.137,.012),V=.006*fn(D-.045,.023)*fn(x-.114,.02),B=N+(F-I-V)*Math.max(0,R);if(_){const j=Fn.clamp(694+B*3660,440,928);return[L,x,B,j/1152,M/2048,R<0?.52:.94]}return[L,x,B,(321-E*$e(u)*(1-.19*fn(x-.048,.052)))/639,(P+$e(u)*16-12*fn(x-.037,.036))/1137,1.16]}r(t.parent,n,30,7,(u,S)=>{const _=2*Un*(u-.5),x=.057+.027*(1-S)**3+.003*S*S;return[$e(_)*x,.495+.117*S,-.015+.005*S-Ht(_)*x*.96,(319-60*$e(_))/639,(675-58*S)/1137,.95-.24*S]},"Leher",.75);const s=new Ki;s.colorSpace=Ln;const c=Promise.all(wo.slice(-2)).then(()=>{const u=document.createElement("canvas"),S=u.width=1024,_=u.height=560,x=u.getContext("2d"),A=x.createImageData(S,_);function w({image:M}){const R=document.createElement("canvas");R.width=M.width,R.height=M.height;const L=R.getContext("2d");L.drawImage(M,0,0);const D=L.getImageData(0,0,R.width,R.height).data;return(N,I,F)=>D[((N*R.width|0)+(I*R.height|0)*R.width)*4+F]}const T=w(n),P=w(e),E=fo.length-1;for(let M=0;M<S;M++){const R=((M+.5)/S-.5)*Un*2,L=Fn.smoothstep(Math.abs(R),.88,1.53),D=fo.map(N=>{const I=a(R,N,!1),F=a(R,N,!0);return[I[3],I[4],F[3],F[4]]});for(let N=0;N<_;N++){const I=(1-(N+.5)/_)*E,F=I|0,V=D[F],B=D[F+1],j=I-F,re=V[0]+j*(B[0]-V[0]),fe=V[1]+j*(B[1]-V[1]),me=V[2]+j*(B[2]-V[2]),He=V[3]+j*(B[3]-V[3]),K=4*(N*S+M);for(let ee=0;ee<3;ee++)A.data[K+ee]=(1-L)*T(re,fe,ee)+L*P(me,He,ee);A.data[K+3]=255}}x.putImageData(A,0,0),s.image=u,s.needsUpdate=!0});wo.push(c),r(t,s,88,fo.length-1,(u,S,_)=>{const x=(u-.5)*Un*2,[A,w,T]=a(x,fo[_],!1);return[A,w,T,u,1-S,.56+.56*Fn.smoothstep(Ht(x),-.42,.48)]},"Wajah");for(const u of[-1,1])r(t,e,12,10,(S,_)=>{const x=(S-.5)*Un,A=Math.sin(Un*_)**.58,w=.004+.022*$e(x)*A+.006*(_-.5);return[u*(.076+.02*Ht(x)*A),.07+.065*_,w,(736+79*$e(x)*A)/1152,(854-205*_)/2048,.9]},"Telinga");r(t,e,40,12,(u,S)=>{const _=u*Un*2,x=Ht(_),A=(1-S)*(1.72-1.08*x),w=$e(A)*(1+.032*$e(_*9+S*6)+.017*$e(_*17-S*4)),T=.011-.12*w*x;return[$e(_)*w*.106,.16+.13*Ht(A),T,(710+T*1470)/1152,(108+330*(1-S))/2048,.71]},"Rambut");const f=[],p=[],l=[],d=[];function m(u,S,_,x=.53){const A=new Yl(u.map(M=>new _e(...M))),w=14,T=7,P=f.length/3,E=A.computeFrenetFrames(w,!1);for(let M=0;M<=w;M++){const R=M/w,L=A.getPointAt(R),D=S*(.03+Math.sin(Math.PI*(.21+.79*R))**.86)*(1-.38*R);for(let N=0;N<T;N++){const I=N*2*Un/T,F=L.clone().addScaledVector(E.normals[M],D*Ht(I)).addScaledVector(E.binormals[M],x*D*$e(I));f.push(...F.toArray()),l.push(...new Re(_).multiplyScalar((.62+.32*$e(R*Un))*(N===1?1.4:1)).toArray()),d.push(N/T,R);const V=P+M*T+N,B=P+M*T+(N+1)%T;M<w&&p.push(V,B,V+T,V+T,B,B+T)}}}const g=["#252328","#191a20","#2c2c31","#121317","#35333a"];for(const u of[-1,1]){for(let S=0;S<14;S++){const _=S/13,x=u*(.012+.028*_),A=.013+.006*$e(2.4*S);m([[x,.269,-.046+.09*_],[u*(.042+.013*$e(S)),.275+.015*$e(4*S+.9*u),-.051+.11*_],[u*(.083+.016*Ht(3.4*S+u)),.241+.015*$e(S),-.041+.12*_],[u*(.096+.012*$e(S)),.194+.008*Ht(S+2*u),-.017+.103*_],[u*(.093+.012*Ht(1.8*S)),.124+.035*$e(5*S),.029+.068*_]],A,g[S%5])}for(let S=0;S<9;S++){const _=S/9,x=S<3;m([[u*(.006+.005*S),.25,-.085+.006*S],[u*(.021+_*.043+.006*$e(S+u)),.224+.03*_,-.103+.036*_],[u*(.041+.044*_+.007*$e(S+2*u)),.18+.021*_+.004*u,-.095+.034*_],[u*(.071+.019*_+.011*$e(S)),.147+.031*_+.006*$e(S*6+u),-.068+.038*_],[u*(.101+.005*$e(S)),.135+.032*_,-.014+.021*_]],x?.0017:.0085,x?["#bebcc0","#686973","#96949c"][S]:g[S%5],.44)}for(let S=0;S<6;S++){const _=u*(.075+.005*S);m([[_,.158,.038],[_,.091,.058],[_*.97,.03,.045],[_*1.11,-.025,.035],[_*1.21,-.037-.011*Ht(S),.041]],.011,S===2?"#77767b":g[S%5])}}for(const u of[-1,1])for(let S=0;S<13;S++){const _=S/13;m([[u*.009,.257,-.056+.07*_],[u*(.03+.021*_),.279+.016*$e(S*5+u),-.05+.096*_],[u*(.09+.014*$e(S*3+u)),.245+.017*$e(S*8),-.031+.081*_],[u*(.105+.01*$e(S*4+u)),.182+.028*Ht(S),.008+.083*_],[u*(.094+.019*$e(S)),.132+.033*Ht(S),.039+.07*_]],S%3===0?.0014:.0027,S===2?"#6e6762":g[S%5],.6)}for(let u=0;u<26;u++){const S=2*u/25-1,_=.095*S,x=.104-.044*S*S;m([[_*.81,.208,x*.92],[_,.117,x+.018],[_*.89,.019,x+.014],[_*1.16,-.08+.022*Ht(u*3),x+.045],[_*1.05+.009*$e(u),-.147+.047*Math.abs(S)+.027*$e(7*u),x+.061]],.012+.006*$e(u*4)**2,u===5||u===21?"#62636e":g[u%5])}const v=new sn;for(const[u,S,_]of[["position",f,3],["color",l,3],["uv",d,2]])v.setAttribute(u,new Pn(S,_));v.setIndex(p),v.computeVertexNormals();const h=new at(v,new ci({vertexColors:!0,side:Ct,roughness:.55}));return o.add(h),(u,S,_,x)=>{o.rotation.x=.026*S*$e(u*2-.7),o.rotation.z=.021*S*Ht(u-.3);for(const[A,w,T]of i){const P=T.name!=="Rambut";T.receiveShadow=!(P&&x),A.emissive.setRGB(1,.925,.85).multiplyScalar((.022+(P&&x?.49:.33)*_)*w)}}}class qh extends ql{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Jh(e)}),this.register(function(e){return new em(e)}),this.register(function(e){return new lm(e)}),this.register(function(e){return new fm(e)}),this.register(function(e){return new um(e)}),this.register(function(e){return new nm(e)}),this.register(function(e){return new im(e)}),this.register(function(e){return new om(e)}),this.register(function(e){return new rm(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new am(e)}),this.register(function(e){return new tm(e)}),this.register(function(e){return new cm(e)}),this.register(function(e){return new sm(e)}),this.register(function(e){return new $h(e)}),this.register(function(e){return new dm(e)}),this.register(function(e){return new pm(e)})}load(n,e,i,o){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const f=Gi.extractUrlBase(n);a=Gi.resolveURL(f,this.path)}else a=Gi.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){o?o(f):console.error(f),r.manager.itemError(n),r.manager.itemEnd(n)},c=new Ks(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(f){try{r.parse(f,a,function(p){e(p),r.manager.itemEnd(n)},s)}catch(p){s(p)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,e,i,o){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===gc){try{a[Ke.KHR_BINARY_GLTF]=new hm(n)}catch(l){o&&o(l);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new wm(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const l=this.pluginCallbacks[p](f);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[l.name]=l,a[l.name]=!0}if(r.extensionsUsed)for(let p=0;p<r.extensionsUsed.length;++p){const l=r.extensionsUsed[p],d=r.extensionsRequired||[];switch(l){case Ke.KHR_MATERIALS_UNLIT:a[l]=new Zh;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[l]=new mm(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[l]=new gm;break;case Ke.KHR_MESH_QUANTIZATION:a[l]=new _m;break;default:d.indexOf(l)>=0&&s[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}f.setExtensions(a),f.setPlugins(s),f.parse(i,o)}parseAsync(n,e){const i=this;return new Promise(function(o,r){i.parse(n,e,o,r)})}}function jh(){let t={};return{get:function(n){return t[n]},add:function(n,e){t[n]=e},remove:function(n){delete t[n]},removeAll:function(){t={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $h{constructor(n){this.parser=n,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,e=this.parser.json.nodes||[];for(let i=0,o=e.length;i<o;i++){const r=e[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const e=this.parser,i="light:"+n;let o=e.cache.get(i);if(o)return o;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let f;const p=new Re(16777215);c.color!==void 0&&p.setRGB(c.color[0],c.color[1],c.color[2],Qt);const l=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new Dr(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new vr(p),f.distance=l;break;case"spot":f=new jl(p),f.distance=l,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),Rn(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=e.createUniqueName(c.name||"light_"+n),o=Promise.resolve(f),e.cache.add(i,o),o}getDependency(n,e){if(n==="light")return this._loadLight(e)}createNodeAttachment(n){const e=this,i=this.parser,r=i.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(e.cache,s,c)})}}class Zh{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(n,e,i){const o=[];n.color=new Re(1,1,1),n.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],Qt),n.opacity=a[3]}r.baseColorTexture!==void 0&&o.push(i.assignTexture(n,"map",r.baseColorTexture,Ln))}return Promise.all(o)}}class Qh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,e){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Jh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new yt(s,s)}return Promise.all(r)}}class em{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class tm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class nm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Re(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=o.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],Qt)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Ln)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class im{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class om{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return e.attenuationColor=new Re().setRGB(s[0],s[1],s[2],Qt),Promise.all(r)}}class rm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class am{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(e,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return e.specularColor=new Re().setRGB(s[0],s[1],s[2],Qt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(e,"specularColorMap",a.specularColorTexture,Ln)),Promise.all(r)}}class sm{constructor(n){this.parser=n,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(r)}}class cm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class lm{constructor(n){this.parser=n,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(n){const e=this.parser,i=e.json,o=i.textures[n];if(!o.extensions||!o.extensions[this.name])return null;const r=o.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(n,r.source,a)}}class fm{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(n){const e=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(c=f)}return i.loadTextureImage(n,a.source,c)}}class um{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(n){const e=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(c=f)}return i.loadTextureImage(n,a.source,c)}}class dm{constructor(n){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const e=this.parser.json,i=e.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const o=i.extensions[this.name],r=this.parser.getDependency("buffer",o.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=o.byteOffset||0,f=o.byteLength||0,p=o.count,l=o.byteStride,d=new Uint8Array(s,c,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(p,l,d,o.mode,o.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(p*l);return a.decodeGltfBuffer(new Uint8Array(m),p,l,d,o.mode,o.filter),m})})}else return null}}class pm{constructor(n){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const e=this.parser.json,i=e.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const o=e.meshes[i.mesh];for(const f of o.primitives)if(f.mode!==nn.TRIANGLES&&f.mode!==nn.TRIANGLE_STRIP&&f.mode!==nn.TRIANGLE_FAN&&f.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],c={};for(const f in a)s.push(this.parser.getDependency("accessor",a[f]).then(p=>(c[f]=p,c[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const p=f.pop(),l=p.isGroup?p.children:[p],d=f[0].count,m=[];for(const g of l){const v=new hn,h=new _e,u=new Sn,S=new _e(1,1,1),_=new $l(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&u.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,v.compose(h,u,S));for(const x in c)if(x==="_COLOR_0"){const A=c[x];_.instanceColor=new Zl(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Ys.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),m.push(_)}return p.isGroup?(p.clear(),p.add(...m),p):m[0]}))}}const gc="glTF",Ui=12,fs={JSON:1313821514,BIN:5130562};class hm{constructor(n){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(n,0,Ui),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==gc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-Ui,r=new DataView(n,Ui);let a=0;for(;a<o;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===fs.JSON){const f=new Uint8Array(n,Ui+a,s);this.content=i.decode(f)}else if(c===fs.BIN){const f=Ui+a;this.body=n.slice(f,f+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class mm{constructor(n,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(n,e){const i=this.json,o=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},f={};for(const p in a){const l=Tr[p]||p.toLowerCase();s[l]=a[p]}for(const p in n.attributes){const l=Tr[p]||p.toLowerCase();if(a[p]!==void 0){const d=i.accessors[n.attributes[p]],m=Si[d.componentType];f[l]=m.name,c[l]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(p){return new Promise(function(l,d){o.decodeDracoFile(p,function(m){for(const g in m.attributes){const v=m.attributes[g],h=c[g];h!==void 0&&(v.normalized=h)}l(m)},s,f,Qt,d)})})}}class gm{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(n,e){return(e.texCoord===void 0||e.texCoord===n.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(n=n.clone(),e.texCoord!==void 0&&(n.channel=e.texCoord),e.offset!==void 0&&n.offset.fromArray(e.offset),e.rotation!==void 0&&(n.rotation=e.rotation),e.scale!==void 0&&n.repeat.fromArray(e.scale),n.needsUpdate=!0),n}}class _m{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class _c extends df{constructor(n,e,i,o){super(n,e,i,o)}copySampleValue_(n){const e=this.resultBuffer,i=this.sampleValues,o=this.valueSize,r=n*o*3+o;for(let a=0;a!==o;a++)e[a]=i[r+a];return e}interpolate_(n,e,i,o){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,f=s*3,p=o-e,l=(i-e)/p,d=l*l,m=d*l,g=n*f,v=g-f,h=-2*m+3*d,u=m-d,S=1-h,_=u-d+l;for(let x=0;x!==s;x++){const A=a[v+x+s],w=a[v+x+c]*p,T=a[g+x+s],P=a[g+x]*p;r[x]=S*A+_*w+h*T+u*P}return r}}const vm=new Sn;class xm extends _c{interpolate_(n,e,i,o){const r=super.interpolate_(n,e,i,o);return vm.fromArray(r).normalize().toArray(r),r}}const nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Si={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},us={9728:ti,9729:yn,9984:ws,9985:ho,9986:Ii,9987:$n},ds={33071:Rs,33648:As,10497:Xi},nr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Dn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sm={CUBICSPLINE:void 0,LINEAR:js,STEP:ff},ir={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mm(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new ci({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),t.DefaultMaterial}function Xn(t,n,e){for(const i in e.extensions)t[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=e.extensions[i])}function Rn(t,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(t.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Em(t,n,e){let i=!1,o=!1,r=!1;for(let f=0,p=n.length;f<p;f++){const l=n[f];if(l.POSITION!==void 0&&(i=!0),l.NORMAL!==void 0&&(o=!0),l.COLOR_0!==void 0&&(r=!0),i&&o&&r)break}if(!i&&!o&&!r)return Promise.resolve(t);const a=[],s=[],c=[];for(let f=0,p=n.length;f<p;f++){const l=n[f];if(i){const d=l.POSITION!==void 0?e.getDependency("accessor",l.POSITION):t.attributes.position;a.push(d)}if(o){const d=l.NORMAL!==void 0?e.getDependency("accessor",l.NORMAL):t.attributes.normal;s.push(d)}if(r){const d=l.COLOR_0!==void 0?e.getDependency("accessor",l.COLOR_0):t.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(f){const p=f[0],l=f[1],d=f[2];return i&&(t.morphAttributes.position=p),o&&(t.morphAttributes.normal=l),r&&(t.morphAttributes.color=d),t.morphTargetsRelative=!0,t})}function Tm(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let e=0,i=n.weights.length;e<i;e++)t.morphTargetInfluences[e]=n.weights[e];if(n.extras&&Array.isArray(n.extras.targetNames)){const e=n.extras.targetNames;if(t.morphTargetInfluences.length===e.length){t.morphTargetDictionary={};for(let i=0,o=e.length;i<o;i++)t.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bm(t){let n;const e=t.extensions&&t.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(e?n="draco:"+e.bufferView+":"+e.indices+":"+or(e.attributes):n=t.indices+":"+or(t.attributes)+":"+t.mode,t.targets!==void 0)for(let i=0,o=t.targets.length;i<o;i++)n+=":"+or(t.targets[i]);return n}function or(t){let n="";const e=Object.keys(t).sort();for(let i=0,o=e.length;i<o;i++)n+=e[i]+":"+t[e[i]]+";";return n}function br(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Am(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Rm=new hn;class wm{constructor(n={},e={}){this.json=n,this.extensions={},this.plugins={},this.options=e,this.cache=new jh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,o=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);o=i&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&o<17||r&&a<98?this.textureLoader=new Vs(this.options.manager):this.textureLoader=new Ql(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,e){const i=this,o=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][o.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:o.asset,parser:i,userData:{}};return Xn(r,s,o),Rn(s,o),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(e)}_markDefs(){const n=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let o=0,r=e.length;o<r;o++){const a=e[o].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let o=0,r=n.length;o<r;o++){const a=n[o];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,e){e!==void 0&&(n.refs[e]===void 0&&(n.refs[e]=n.uses[e]=0),n.refs[e]++)}_getNodeRef(n,e,i){if(n.refs[e]<=1)return i;const o=i.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[f,p]of a.children.entries())r(p,s.children[f])};return r(i,o),o.name+="_instance_"+n.uses[e]++,o}_invokeOne(n){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const o=n(e[i]);if(o)return o}return null}_invokeAll(n){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let o=0;o<e.length;o++){const r=n(e[o]);r&&i.push(r)}return i}getDependency(n,e){const i=n+":"+e;let o=this.cache.get(i);if(!o){switch(n){case"scene":o=this.loadScene(e);break;case"node":o=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":o=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":o=this.loadAccessor(e);break;case"bufferView":o=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":o=this.loadBuffer(e);break;case"material":o=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":o=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":o=this.loadSkin(e);break;case"animation":o=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":o=this.loadCamera(e);break;default:if(o=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,e)}),!o)throw new Error("Unknown type: "+n);break}this.cache.add(i,o)}return o}getDependencies(n){let e=this.cache.get(n);if(!e){const i=this,o=this.json[n+(n==="mesh"?"es":"s")]||[];e=Promise.all(o.map(function(r,a){return i.getDependency(n,a)})),this.cache.add(n,e)}return e}loadBuffer(n){const e=this.json.buffers[n],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(r,a){i.load(Gi.resolveURL(e.uri,o.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(n){const e=this.json.bufferViews[n];return this.getDependency("buffer",e.buffer).then(function(i){const o=e.byteLength||0,r=e.byteOffset||0;return i.slice(r,r+o)})}loadAccessor(n){const e=this,i=this.json,o=this.json.accessors[n];if(o.bufferView===void 0&&o.sparse===void 0){const a=nr[o.type],s=Si[o.componentType],c=o.normalized===!0,f=new s(o.count*a);return Promise.resolve(new rn(f,a,c))}const r=[];return o.bufferView!==void 0?r.push(this.getDependency("bufferView",o.bufferView)):r.push(null),o.sparse!==void 0&&(r.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=nr[o.type],f=Si[o.componentType],p=f.BYTES_PER_ELEMENT,l=p*c,d=o.byteOffset||0,m=o.bufferView!==void 0?i.bufferViews[o.bufferView].byteStride:void 0,g=o.normalized===!0;let v,h;if(m&&m!==l){const u=Math.floor(d/m),S="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+u+":"+o.count;let _=e.cache.get(S);_||(v=new f(s,u*m,o.count*m/p),_=new Jl(v,m/p),e.cache.add(S,_)),h=new uf(_,c,d%m/p,g)}else s===null?v=new f(o.count*c):v=new f(s,d,o.count*c),h=new rn(v,c,g);if(o.sparse!==void 0){const u=nr.SCALAR,S=Si[o.sparse.indices.componentType],_=o.sparse.indices.byteOffset||0,x=o.sparse.values.byteOffset||0,A=new S(a[1],_,o.sparse.count*u),w=new f(a[2],x,o.sparse.count*c);s!==null&&(h=new rn(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let T=0,P=A.length;T<P;T++){const E=A[T];if(h.setX(E,w[T*c]),c>=2&&h.setY(E,w[T*c+1]),c>=3&&h.setZ(E,w[T*c+2]),c>=4&&h.setW(E,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(n){const e=this.json,i=this.options,r=e.textures[n].source,a=e.images[r];let s=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,e,i){const o=this,r=this.json,a=r.textures[n],s=r.images[e],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(e,i).then(function(p){p.flipY=!1,p.name=a.name||s.name||"",p.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(p.name=s.uri);const d=(r.samplers||{})[a.sampler]||{};return p.magFilter=us[d.magFilter]||yn,p.minFilter=us[d.minFilter]||$n,p.wrapS=ds[d.wrapS]||Xi,p.wrapT=ds[d.wrapT]||Xi,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==ti&&p.minFilter!==yn,o.associations.set(p,{textures:n}),p}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(n,e){const i=this,o=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(l=>l.clone());const a=o.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",f=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(l){f=!0;const d=new Blob([l],{type:a.mimeType});return c=s.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const p=Promise.resolve(c).then(function(l){return new Promise(function(d,m){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){const h=new Ki(v);h.needsUpdate=!0,d(h)}),e.load(Gi.resolveURL(l,r.path),g,void 0,m)})}).then(function(l){return f===!0&&s.revokeObjectURL(c),Rn(l,a),l.userData.mimeType=a.mimeType||Am(a.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),l});return this.sourceCache[n]=p,p}assignTexture(n,e,i,o){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return o!==void 0&&(a.colorSpace=o),n[e]=a,a})}assignFinalMaterial(n){const e=n.geometry;let i=n.material;const o=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new ef,Xo.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new tf,Xo.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(o||r||a){let s="ClonedMaterial:"+i.uuid+":";o&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),o&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return ci}loadMaterial(n){const e=this,i=this.json,o=this.extensions,r=i.materials[n];let a;const s={},c=r.extensions||{},f=[];if(c[Ke.KHR_MATERIALS_UNLIT]){const l=o[Ke.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),f.push(l.extendParams(s,r,e))}else{const l=r.pbrMetallicRoughness||{};if(s.color=new Re(1,1,1),s.opacity=1,Array.isArray(l.baseColorFactor)){const d=l.baseColorFactor;s.color.setRGB(d[0],d[1],d[2],Qt),s.opacity=d[3]}l.baseColorTexture!==void 0&&f.push(e.assignTexture(s,"map",l.baseColorTexture,Ln)),s.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,s.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(f.push(e.assignTexture(s,"metalnessMap",l.metallicRoughnessTexture)),f.push(e.assignTexture(s,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=Ct);const p=r.alphaMode||ir.OPAQUE;if(p===ir.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,p===ir.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ft&&(f.push(e.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new yt(1,1),r.normalTexture.scale!==void 0)){const l=r.normalTexture.scale;s.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&a!==Ft&&(f.push(e.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ft){const l=r.emissiveFactor;s.emissive=new Re().setRGB(l[0],l[1],l[2],Qt)}return r.emissiveTexture!==void 0&&a!==Ft&&f.push(e.assignTexture(s,"emissiveMap",r.emissiveTexture,Ln)),Promise.all(f).then(function(){const l=new a(s);return r.name&&(l.name=r.name),Rn(l,r),e.associations.set(l,{materials:n}),r.extensions&&Xn(o,l,r),l})}createUniqueName(n){const e=nf.sanitizeNodeName(n||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(n){const e=this,i=this.extensions,o=this.primitiveCache;function r(s){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,e).then(function(c){return ps(c,s,e)})}const a=[];for(let s=0,c=n.length;s<c;s++){const f=n[s],p=bm(f),l=o[p];if(l)a.push(l.promise);else{let d;f.extensions&&f.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(f):d=ps(new sn,f,e),o[p]={primitive:f,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(n){const e=this,i=this.json,o=this.extensions,r=i.meshes[n],a=r.primitives,s=[];for(let c=0,f=a.length;c<f;c++){const p=a[c].material===void 0?Mm(this.cache):this.getDependency("material",a[c].material);s.push(p)}return s.push(e.loadGeometries(a)),Promise.all(s).then(function(c){const f=c.slice(0,c.length-1),p=c[c.length-1],l=[];for(let m=0,g=p.length;m<g;m++){const v=p[m],h=a[m];let u;const S=f[m];if(h.mode===nn.TRIANGLES||h.mode===nn.TRIANGLE_STRIP||h.mode===nn.TRIANGLE_FAN||h.mode===void 0)u=r.isSkinnedMesh===!0?new of(v,S):new at(v,S),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),h.mode===nn.TRIANGLE_STRIP?u.geometry=ss(u.geometry,Ws):h.mode===nn.TRIANGLE_FAN&&(u.geometry=ss(u.geometry,gr));else if(h.mode===nn.LINES)u=new Ir(v,S);else if(h.mode===nn.LINE_STRIP)u=new rf(v,S);else if(h.mode===nn.LINE_LOOP)u=new af(v,S);else if(h.mode===nn.POINTS)u=new sf(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(u.geometry.morphAttributes).length>0&&Tm(u,r),u.name=e.createUniqueName(r.name||"mesh_"+n),Rn(u,r),h.extensions&&Xn(o,u,h),e.assignFinalMaterial(u),l.push(u)}for(let m=0,g=l.length;m<g;m++)e.associations.set(l[m],{meshes:n,primitives:m});if(l.length===1)return r.extensions&&Xn(o,l[0],r),l[0];const d=new xn;r.extensions&&Xn(o,d,r),e.associations.set(d,{meshes:n});for(let m=0,g=l.length;m<g;m++)d.add(l[m]);return d})}loadCamera(n){let e;const i=this.json.cameras[n],o=i[i.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new ei(Fn.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):i.type==="orthographic"&&(e=new ks(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Rn(e,i),Promise.resolve(e)}loadSkin(n){const e=this.json.skins[n],i=[];for(let o=0,r=e.joints.length;o<r;o++)i.push(this._loadNodeShallow(e.joints[o]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(o){const r=o.pop(),a=o,s=[],c=[];for(let f=0,p=a.length;f<p;f++){const l=a[f];if(l){s.push(l);const d=new hn;r!==null&&d.fromArray(r.array,f*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[f])}return new cf(s,c)})}loadAnimation(n){const e=this.json,i=this,o=e.animations[n],r=o.name?o.name:"animation_"+n,a=[],s=[],c=[],f=[],p=[];for(let l=0,d=o.channels.length;l<d;l++){const m=o.channels[l],g=o.samplers[m.sampler],v=m.target,h=v.node,u=o.parameters!==void 0?o.parameters[g.input]:g.input,S=o.parameters!==void 0?o.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",h)),s.push(this.getDependency("accessor",u)),c.push(this.getDependency("accessor",S)),f.push(g),p.push(v))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(f),Promise.all(p)]).then(function(l){const d=l[0],m=l[1],g=l[2],v=l[3],h=l[4],u=[];for(let S=0,_=d.length;S<_;S++){const x=d[S],A=m[S],w=g[S],T=v[S],P=h[S];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=i._createAnimationTracks(x,A,w,T,P);if(E)for(let M=0;M<E.length;M++)u.push(E[M])}return new qs(r,void 0,u)})}createNodeMesh(n){const e=this.json,i=this,o=e.nodes[n];return o.mesh===void 0?null:i.getDependency("mesh",o.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,o.mesh,r);return o.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,f=o.weights.length;c<f;c++)s.morphTargetInfluences[c]=o.weights[c]}),a})}loadNode(n){const e=this.json,i=this,o=e.nodes[n],r=i._loadNodeShallow(n),a=[],s=o.children||[];for(let f=0,p=s.length;f<p;f++)a.push(i.getDependency("node",s[f]));const c=o.skin===void 0?Promise.resolve(null):i.getDependency("skin",o.skin);return Promise.all([r,Promise.all(a),c]).then(function(f){const p=f[0],l=f[1],d=f[2];d!==null&&p.traverse(function(m){m.isSkinnedMesh&&m.bind(d,Rm)});for(let m=0,g=l.length;m<g;m++)p.add(l[m]);return p})}_loadNodeShallow(n){const e=this.json,i=this.extensions,o=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=e.nodes[n],a=r.name?o.createUniqueName(r.name):"",s=[],c=o._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(o.getDependency("camera",r.camera).then(function(f){return o._getNodeRef(o.cameraCache,r.camera,f)})),o._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let p;if(r.isBone===!0?p=new lf:f.length>1?p=new xn:f.length===1?p=f[0]:p=new Ys,p!==f[0])for(let l=0,d=f.length;l<d;l++)p.add(f[l]);if(r.name&&(p.userData.name=r.name,p.name=a),Rn(p,r),r.extensions&&Xn(i,p,r),r.matrix!==void 0){const l=new hn;l.fromArray(r.matrix),p.applyMatrix4(l)}else r.translation!==void 0&&p.position.fromArray(r.translation),r.rotation!==void 0&&p.quaternion.fromArray(r.rotation),r.scale!==void 0&&p.scale.fromArray(r.scale);return o.associations.has(p)||o.associations.set(p,{}),o.associations.get(p).nodes=n,p}),this.nodeCache[n]}loadScene(n){const e=this.extensions,i=this.json.scenes[n],o=this,r=new xn;i.name&&(r.name=o.createUniqueName(i.name)),Rn(r,i),i.extensions&&Xn(e,r,i);const a=i.nodes||[],s=[];for(let c=0,f=a.length;c<f;c++)s.push(o.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let p=0,l=c.length;p<l;p++)r.add(c[p]);const f=p=>{const l=new Map;for(const[d,m]of o.associations)(d instanceof Xo||d instanceof Ki)&&l.set(d,m);return p.traverse(d=>{const m=o.associations.get(d);m!=null&&l.set(d,m)}),l};return o.associations=f(r),r})}_createAnimationTracks(n,e,i,o,r){const a=[],s=n.name?n.name:n.uuid,c=[];Dn[r.path]===Dn.weights?n.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(s);let f;switch(Dn[r.path]){case Dn.weights:f=Ca;break;case Dn.rotation:f=ya;break;case Dn.translation:case Dn.scale:f=wa;break;default:switch(i.itemSize){case 1:f=Ca;break;case 2:case 3:default:f=wa;break}break}const p=o.interpolation!==void 0?Sm[o.interpolation]:js,l=this._getArrayFromAccessor(i);for(let d=0,m=c.length;d<m;d++){const g=new f(c[d]+"."+Dn[r.path],e.array,l,p);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let e=n.array;if(n.normalized){const i=br(e.constructor),o=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)o[r]=e[r]*i;e=o}return e}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const o=this instanceof ya?xm:_c;return new o(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Cm(t,n,e){const i=n.attributes,o=new pf;if(i.POSITION!==void 0){const s=e.json.accessors[i.POSITION],c=s.min,f=s.max;if(c!==void 0&&f!==void 0){if(o.set(new _e(c[0],c[1],c[2]),new _e(f[0],f[1],f[2])),s.normalized){const p=br(Si[s.componentType]);o.min.multiplyScalar(p),o.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new _e,c=new _e;for(let f=0,p=r.length;f<p;f++){const l=r[f];if(l.POSITION!==void 0){const d=e.json.accessors[l.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){const v=br(Si[d.componentType]);c.multiplyScalar(v)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(s)}t.boundingBox=o;const a=new hf;o.getCenter(a.center),a.radius=o.min.distanceTo(o.max)/2,t.boundingSphere=a}function ps(t,n,e){const i=n.attributes,o=[];function r(a,s){return e.getDependency("accessor",a).then(function(c){t.setAttribute(s,c)})}for(const a in i){const s=Tr[a]||a.toLowerCase();s in t.attributes||o.push(r(i[a],s))}if(n.indices!==void 0&&!t.index){const a=e.getDependency("accessor",n.indices).then(function(s){t.setIndex(s)});o.push(a)}return vt.workingColorSpace!==Qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Rn(t,n),Cm(t,n,e),Promise.all(o).then(function(){return n.targets!==void 0?Em(t,n.targets,e):t})}async function ym(){const t=new AbortController,n=setTimeout(()=>t.abort(),18e3);try{let e=function($,se,Be){Ae=.16+.84*Be,N.material.opacity=.38*se;const Ge=$.x/Math.max(.85,$.y),Te=$.z/Math.max(.85,$.y);Ge===re&&Te===fe||(re=Ge,fe=Te,N.position.set(-.88*Ge,.019-.88*(Ge*T.x+Te*T.z),-.88*Te),j=-1,i())},i=function(){if(!(ee<.02&&j>=0&&j<.02&&!me)){j=ee,L.updateMatrixWorld(!0),I.clearRect(0,0,128,128),I.strokeStyle="#121924",I.lineCap="round",I.lineJoin="round";for(const{nodes:$,size:se}of V)I.beginPath(),I.lineWidth=se,$.forEach((Be,Ge)=>{B.setFromMatrixPosition(Be.matrixWorld).sub(L.position);const Te=Be.name==="Head"?.155:0,U=64+40*(B.x-re*(B.y+K+Te-.88)),qe=64+40*(B.z-fe*(B.y+K+Te-.88));Ge?I.lineTo(U,qe):(I.moveTo(U,qe),I.lineTo(U+.1,qe))}),I.stroke();if(d.vehicle.visible){I.lineWidth=1.9;const $=(se,Be,Ge=!1)=>{B.set(0,se,Be).applyMatrix4(d.vehicle.matrixWorld).sub(L.position);const Te=64+40*(B.x-re*(B.y-.88)),U=64+40*(B.z-fe*(B.y-.88));Ge?I.moveTo(Te,U):I.lineTo(Te,U)};I.beginPath();for(const se of[-.535,.55])for(let Be=0;Be<=24;Be++){const Ge=Be*Math.PI/12;$(.345+.317*Math.sin(Ge),se+.317*Math.cos(Ge),!Be)}$(.345,.55,!0),$(.306,.05),$(.69,-.43),$(.345,-.535),$(.345,.55,!0),$(.74,.16),$(.78,-.4),$(.96,-.43),I.stroke()}D.needsUpdate=!0}},o=function($,se,Be){if((L.position.x!==$.x||L.position.z!==$.z)&&(T=Ro($.x,$.z),T.x=wt(T.x,-.18,.18),T.z=wt(T.z,-.18,.18),R.quaternion.setFromUnitVectors(x,A.set(-T.x,1,-T.z).normalize()),h.setFromUnitVectors(v,A),N.quaternion.copy(R.quaternion),N.position.set(-.88*re,.019-.88*(re*T.x+fe*T.z),-.88*fe)),L.position.set($.x,$.y+.003,$.z),u.setFromAxisAngle(v,-$.facing),s.quaternion.copy(h).multiply(u),$.riding){const qe=Math.sin($.facing),Pe=-Math.cos($.facing),De=kt($.x+qe*.535,$.z+Pe*.535),Y=kt($.x-qe*.55,$.z-Pe*.55),be=Math.atan2(De-Y,1.085);L.position.y=Math.max(L.position.y-.04,(De+Y)*.5+.003),s.quaternion.copy(u),s.rotateX(be),s.rotateZ($.lean)}s.visible=!Be,K=$.lift;const Ge=$.facing+$.duck+2*$.prone+$.lift+$.landing+$.peekX;me=Math.abs(Ge-He)>5e-4,He=Ge,R.position.y=.013-K,R.material.opacity=1-.88*K,R.scale.y=1+$.prone*.68,R.scale.x=1+$.prone*.44,N.position.y=.019-.88*(re*T.x+fe*T.z)-K,ee+=($.speed-ee)*(1-Math.exp(-se*23));const Te=wt(ee/.48,0,1),U=wt((ee-1.8)/1.9,0,1);P.weight=1-Te,E.weight=Te*(1-U),M.weight=Te*U,ue=$.stride,E.timeScale=M.timeScale=0,E.time=ue*E.getClip().duration,M.time=ue*M.getClip().duration;for(const{bone:qe,q:Pe,pos:De}of w)qe.quaternion.copy(Pe),qe.position.copy(De);c.update(se);for(const{bone:qe,q:Pe,pos:De}of w)Pe.copy(qe.quaternion),De.copy(qe.position);m($,se),S.copy(u).invert().multiply(h).multiply(u).invert(),_.quaternion.premultiply(S),ie+=($.turning-ie)*(1-Math.exp(-se*10)),_.rotateZ(-ie*.022*Te),_.rotateX(-.04*wt(($.speed-ee)*3,-1,1)),f.rotateY(-.085*ie),$.riding!==d.vehicle.visible&&(j=-1),d.animate($,se),l($.riding?$.pedalPhase:ue*Math.PI*2,Te,Ae,$.portrait),i()};const r=await fetch(gf("penjelajah.glb"),{signal:t.signal});if(!r.ok)throw Error();const a=await new qh().parseAsync(await r.arrayBuffer(),""),s=a.scene,c=new mf(s),f=s.getObjectByName("Head"),p=s.clone(!0),l=Yh(f),d=Xh(s),m=Vh(s),g=It("kain");s.traverse($=>{$ instanceof at&&($.receiveShadow=!0,$.material.name==="Kain"&&($.material.map=g,$.material.needsUpdate=!0))});const v=new _e(0,1,0),h=new Sn,u=new Sn,S=new Sn,_=s.getObjectByName("Chest"),x=new _e(0,0,1),A=new _e,w=["Pelvis","Chest","Head",...["L","R"].flatMap($=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(se=>se+$))].map($=>{const se=s.getObjectByName($);return{bone:se,q:se.quaternion.clone(),pos:se.position.clone()}});let T=Ro(0,0);const[P,E,M]=["Idle","Walk","Run"].map($=>c.clipAction(qs.findByName(a.animations,$)).play()),R=new at(new mn(1.26,1.07),new Ft({map:gn(96,96,$=>{const se=$.createRadialGradient(48,48,0,48,48,48);se.addColorStop(0,"#151323cc"),se.addColorStop(.52,"#211d2c66"),se.addColorStop(1,"#16132200"),$.fillStyle=se,$.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));R.quaternion.setFromUnitVectors(new _e(0,0,1),new _e(-T.x,1,-T.z).normalize());const L=new xn;L.add(s,R);const D=gn(128,128,()=>{});D.name="cast";const N=new at(new mn(3.2,3.2),new Ft({map:D,transparent:!0,depthWrite:!1,opacity:.38}));N.quaternion.copy(R.quaternion),N.position.set(-.7,.019-.7*T.x-.35*T.z,-.35),L.add(N);const I=D.image.getContext("2d",{willReadFrequently:!0}),F=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const $ of["L","R"])F.push([["Thigh"+$,"Calf"+$,"Shoe"+$],6.5],[["UpperArm"+$,"Forearm"+$],6]);const V=F.map(([$,se])=>({nodes:$.map(Be=>s.getObjectByName(Be)),size:se})),B=new _e;let j=-1,re=.84,fe=.4,me=!0,He=0,K=0,ee=0,ue=0,ie=0,Ae=1;return{root:L,pedestrian:p,update:o,shadows:e,dispose(){c.stopAllAction(),c.uncacheRoot(s)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(n)}}const Tn="#191a1c",Di="#a6a9aa",Kn="#525657",Pm="#f5efc6",Lm="#303033";function uo(t,n,e,i,o=!1){const r=new lt(t,n,e),a=(p,l,d,m=Kn,g=6)=>r.rod(p,l,d,d,m,g,"vehicle"),s=(p,l,d,m,g,v,h)=>r.box(p,l,d,m,g,v,h,"vehicle");r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049);function c(p,l,d=12){let m;for(const[g,v,h,u,S=0]of p){const _=Array.from({length:d},(x,A)=>[g,v+h*st(A*on/d),S+u*rt(A*on/d)]);if(m)for(let x=0;x<d;x++){const A=(x+1)%d,w=ke(l,.79+.32*st(x*on/d)),T=ke(l,.79+.32*st(A*on/d));r.face(m[x],m[A],_[A],_[x],[w,T,T,w],"vehicle")}m=_}}function f(p,l,d,m,g,v=22){for(let h=0;h<v;h++){const u=on*h/v,S=on*(h+1)/v;for(const _ of[-1,1]){const x=(A,w,T)=>[p+st(A)*w,.328+rt(A)*w,_*T];r.face(x(u,l-m,d*.82),x(S,l-m,d*.82),x(S,l,d),x(u,l,d),g,"vehicle"),r.face(x(u,l,d),x(S,l,d),x(S,l+m*.31,0),x(u,l+m*.31,0),g,"vehicle")}}}for(const p of[-.624,.624]){r.ao(p,0,.42,.31,.05),f(p,.269,.057,.069,Tn),f(p,.21,.039,.019,Di),a([p,.328,-.084],[p,.328,.084],.056,Kn,10);for(let l=0;l<10;l++){const d=l*on/10;a([p,.328,0],[p+.205*st(d),.328+.205*rt(d),0],.01,Di,4)}for(const l of[-1,1])s(p,.329,l*.087,.035,.038,.016,Di),p>0?a([p,.33,l*.078],[.442,.846,l*.079],.027,Di):(a([p,.33,l*.082],[-.42,.664,l*.113],.031,"#814536"),a([p,.33,l*.086],[-.089,.319,l*.091],.039,Kn))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],i),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],Lm),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],i),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],i,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],i,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],Pm,10),a([.373,.487,0],[.437,1.009,0],.055,Tn),a([.482,1,0],[.342,.983,-.384],.025,Tn),a([.482,1,0],[.342,.983,.384],.025,Tn),a([-.205,.389,-.144],[-.205,.389,.144],.121,Kn,12),s(-.222,.326,0,.33,.147,.289,Tn),a([-.84,.349,.153],[-.123,.254,.153],.061,Kn,12),a([-.802,.352,.185],[-.276,.285,.185],.048,Di,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,Kn),s(-.844,.557,0,.036,.146,.245,Tn),s(.62,.828,0,.043,.097,.275,Tn);for(const p of[-1,1]){const l=p*.182;a([.426,1.052,l],[.417,1.261,l*1.83],.009,Kn),c([[.38,1.27,0,0,l*1.85],[.397,1.27,.052,.087,l*1.85],[.441,1.27,.043,.076,l*1.85],[.451,1.27,0,0,l*1.85]],Tn,8),a([.52,1.01,l],[.577,1.01,l],.038,"#db932e"),a([-.682,.699,l*.76],[-.23,.615,l*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,l*1.35],.019,Tn,5)}o&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function Um(){uo(-8.12,ot(-8.12)+1.118,-.173,"#394857",!0),uo(tt(-46)+2.91,-46,Ne*.48,"#853326"),uo(tt(39)-2.72,39,-Ne*.62,"#283333",!0),uo(-34.6,ot(-34.6)+1.91,-.58,"#873836")}function Dm(t,n,e){const i=new _e(0,1,0),o=new ys().setFromNormalAndCoplanarPoint(i,new _e(0,.038,0)),r=new ei,a=new _e,s=new _e,c=new _e,f=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid"]);for(const g of n.children)(g.isLight||g===e||f.has(g.name))&&g.layers.enable(1);r.layers.set(1);let p,l="",d=-10;function m(g,v,h,u,S){if(!t||u==="Rendah"||S<.76||v.water<.07){dn.reflection.value=0;return}const _=u==="Tinggi"?512:320,x=v.key+":"+_+":"+g.aspect+":"+g.fov;if(g.getWorldDirection(a),p&&l===x&&h-d<.95&&(h-d<(u==="Tinggi"?.088:.142)||s.distanceToSquared(g.position)<.006&&a.distanceToSquared(c)<7e-5))return;l=x,d=h,c.copy(a),s.copy(g.position),p||(p=new ri(_,Math.round(_*.67)),dn.sheet.value=p.texture),p.setSize(_,Math.round(_*.67));const A=s.x+c.x*6,w=s.z+c.z*6,T=Ro(A,w);i.set(-T.x,1,-T.z).normalize(),o.setFromNormalAndCoplanarPoint(i,new _e(A,Rt(A,w)+.038,w)),r.position.copy(s).addScaledVector(i,-2*o.distanceToPoint(s)),r.up.set(0,1,0).applyQuaternion(g.quaternion).reflect(i),r.lookAt(a.reflect(i).add(r.position)),r.projectionMatrix.copy(g.projectionMatrix),r.projectionMatrixInverse.copy(g.projectionMatrixInverse),r.updateMatrixWorld(),dn.mirrorProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const P=t.getRenderTarget(),E=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1;try{t.setRenderTarget(p),t.render(n,r),dn.reflection.value=.94}finally{t.setRenderTarget(P),t.shadowMap.needsUpdate=E}}return{update:m,dispose(){dn.sheet.value=null,p?.dispose()}}}function Im(t){const e=new sn,i=new Float32Array(8500*6),o=new Float32Array(8500*2);for(let l=0;l<8500;l++){const d=Math.random(),m=Math.random(),g=Math.random();i.set([d,m,g,d,m,g],6*l),o[2*l+1]=1}e.setAttribute("position",new rn(i,3)),e.setAttribute("tip",new rn(o,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new Re}},a=new Gn({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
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
    }`}),s=new Ir(e,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",t.add(s);let c=0,f=0,p=0;return(l,d,m,g)=>{const v=Math.min(.25,Math.max(0,d-p));if(p=d,s.visible=l.rain>.001,!s.visible)return;const h=m==="Rendah"?3100:m==="Sedang"?6400:8500;e.setDrawRange(0,2*Math.floor(h*l.rain*(g?.36:1))),c+=v,f+=v*l.wind*(.86+.14*Math.sin(d*.57)),r.tick.value=c,r.wind.value=l.wind,r.drift.value=f,r.strength.value=l.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*l.day)}}const hi=(t,n,e)=>new Re(t).lerp(new Re(n),e),ji=t=>Math.max(0,Math.min(1,t)),Ar=2*Math.PI,Rr={seconds:{value:0},strength:{value:.14}},hs=["foliage","fronds","meadow","verge"];function Nm(t){t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",ze.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),Object.assign(t.uniforms,Rr),t.vertexShader=`uniform float seconds; uniform float strength;
`+t.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.71+.29*sin(dot(position.xz,vec2(.13,.19))+.83*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function Om(t){const n=t.material.map,e=gn(1536,768,()=>{}),i=e.image,o=i.getContext("2d"),r=i.width,a=i.height;e.name="liveSky",t.material.color.set(16777215),pt.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:e},c.uniforms.skyYaw={value:t.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const f=c.key+"-"+!!n.image;if(f===s)return;s=f;const{gold:p,day:l,night:d,cloud:m,fog:g,dir:v}=c,h=1-l,u=hi(1334714,7503760,m).lerp(new Re(330788),h),S=c.mist.clone().lerp(new Re(16751698),p*.76).lerp(new Re(2635863),d*.6),_=o.createLinearGradient(0,0,0,.56*a);if(_.addColorStop(0,u.getStyle()),_.addColorStop(.53,u.clone().lerp(S,.21).getStyle()),_.addColorStop(.89,S.getStyle()),_.addColorStop(1,c.mist.getStyle()),o.fillStyle=_,o.fillRect(0,0,r,a),n.image?.width>4&&(o.globalAlpha=(.83-.32*p)*(.13+l*.87)*(1-.72*g),o.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12-m*.51)+")",o.drawImage(n.image,0,0,r,a),o.filter="none",o.globalAlpha=1),d>.1&&m<.8)for(let T=1;T<720;T++){const P=Math.sin(T*78.298)*5261.133;o.fillStyle="rgba(234,243,255,"+d*(1-m)*(.23+.65*(P-Math.floor(P)))+")",o.fillRect(T*271.147%r,Math.abs(Math.cos(T*31.181))*a*.449,T%7?1:1.74,T%7?1:1.74)}const x=v.clone().applyAxisAngle(new _e(0,1,0),-t.rotation.y),A=(Math.atan2(x.z,-x.x)/Ar+1)%1*r,w=a*(.5-Math.asin(x.y)/Math.PI);o.globalAlpha=(1-m*.99)*(1-g)*ji(l+d+.1);for(const T of[A-r,A,A+r]){const P=o.createRadialGradient(T,w,1,T,w,d>.6?64:170);P.addColorStop(0,d>.6?"#f8faff":"#fff8da"),P.addColorStop(.11,d>.6?"#9abced87":"#ffdc867d"),P.addColorStop(1,d>.6?"#73a5fc00":"#ffab4700"),o.fillStyle=P,o.fillRect(T-180,w-180,360,360),o.fillStyle=d>.6?"#e1edff":"#fff7d9",o.beginPath(),o.ellipse(T,w,5.4/Math.max(.23,Math.hypot(v.x,v.z)),5.4,0,0,Ar),o.fill()}o.globalAlpha=1,e.needsUpdate=!0,t.material.map=e}}function Fm(t){const{altitude:n,cloud:e,day:i,gold:o,night:r,fog:a,rain:s,sun:c,heat:f}=t,p=n<-.09?-1:1,l=new _e(p*Math.cos(t.a),Math.max(.07,n*p),.145+.14*Math.cos(t.a)).normalize(),d=hi(13623519,9871268,e).lerp(new Re(16758147),o*.75).lerp(new Re(2373199),1-i),m=hi(15200255,14147309,e).lerp(new Re(16763301),o*.47).lerp(new Re(9547483),1-i),g=hi(16047300,12963796,e).lerp(new Re(7834802),1-i),v=hi(16774375,16747335,o).lerp(new Re(10865407),1-i),h=i*c*3.12*f+r*.32*(1-e*.79),u=.625+i*(.675+e*.74-.55*s-.2*o),S=hi(16185847,14936303,e).lerp(new Re(16623477),o*.66).lerp(new Re(8560083),1-i).multiplyScalar(.16+i*(.91-.25*e-.22*s)*f);return{...t,dir:l,mist:d,hemi:u,power:h,tint:S,ambient:m,ground:g,sun:v,glow:Math.max(r,1-i),shadow:ji(h/2.4)}}function Bm(t,n,e,i){const o=Om(n);let r="",a,s="";const c=gn(96,96,(g,v,h)=>{const u=g.createRadialGradient(48,48,1,48,48,48);u.addColorStop(0,"#fffcef"),u.addColorStop(.14,"#ffde9ca1"),u.addColorStop(.38,"#ffae5d3b"),u.addColorStop(1,"#ff993300"),g.fillStyle=u,g.fillRect(0,0,v,h)}),f=Array.from({length:7},()=>{const g=new at(new mn(3.85,3.85),new Ft({map:c,transparent:!0,blending:Ao,depthWrite:!1}));return g.visible=!1,t.add(g),g}),p=new vr(16759402,0,12,1.87),l=new vr(16760692,0,11,1.78);i&&t.add(l,p);for(const g of hs)pt[g].onBeforeCompile=Nm;const d=Gm(i?Im(t):null);return(g,v,h,u,S)=>{const _=S?"ref":Math.floor(eo.minute)+eo.preset+eo.values.join("/"),x=_!==r||u!==s;if(x){r=_,s=u,a=Fm(_f(S?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:eo)),t.userData.weather=a,t.fog.near=1.2+25*(1-a.fog)**2;const A=u==="Rendah"?93:u==="Sedang"?115:139;t.fog.far=18+(A-18)*(1-a.fog)**1.5,t.fog.color.copy(a.mist),t.background.copy(a.mist),pt.far.color.copy(a.mist).multiplyScalar(1.23),pt.far.color.r*=1.24;for(const w of hs){const T=pt[w];T.isMeshBasicMaterial?T.color.copy(a.tint).multiplyScalar(.86):T.color.setRGB(.86,.98,1.19).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}pt.asphalt.roughness=1-.39*a.water,pt.asphalt.normalScale.setScalar(.57-.27*a.water),pt.asphalt.color.setScalar(1-.16*a.water),dn.water.value=a.water,dn.haze.value.copy(a.mist),pt.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.12+.85*a.glow),pt.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),pt.pools.opacity=a.glow*(i?.38:.68),pt.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),Rr.strength.value=a.wind}if(o(a),e(g.x,g.z,a,x),a.glow>.015){const A=[];for(const[w,T,P]of Or){const E=Math.hypot(w-g.x,T-g.z);E<58&&A.push({x:w,z:T,y:Rt(w,T)+P,d:E})}A.sort((w,T)=>w.d-T.d);for(let w=0;w<f.length;w++){const T=f[w],P=A[w];if(T.visible=!!P,P&&(T.position.set(P.x,P.y-.066,P.z),T.quaternion.copy(v.quaternion),T.material.opacity=a.glow*.81*ji((58-P.d)/22)),w>1||!i)continue;const E=w===0?l:p;P?(E.position.set(P.x,P.y-.18,P.z),E.intensity=a.glow*(w?50:55)*ji((27-P.d)/7)):E.intensity=0}}else{l.intensity=p.intensity=0;for(const A of f)A.visible=!1}return dn.rainClock.value.set(h,a.rain),Rr.seconds.value=h,d(a,h,u,v),a}}function Gm(t){const n=document.getElementById("weatherFX"),e=n.getContext("2d"),i=matchMedia("(prefers-reduced-motion:reduce)").matches,o=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,f,p,l)=>{if(t&&t(c,f,p,i),c.rain<=0){s||e.clearRect(0,0,n.width,n.height),s=!0,r=f+5,Pa(c);return}const d=Math.min(p==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*d),g=Math.ceil(innerHeight*d);(n.width!==m||n.height!==g)&&(n.width=m,n.height=g),e.clearRect(0,0,m,g),s=!1;let v=!1;if(c.storm&&f>r&&(r=f+6+Math.random()*9,a=f,v=!0),c.storm&&!i&&f-a<.29&&(e.fillStyle="rgba(204,220,255,"+.19*(1-(f-a)/.29)+")",e.fillRect(0,0,m,g)),Pa(c,v),t)return;const h=Math.min(o.length,(p==="Rendah"?344:p==="Sedang"?584:850)*(i?.52:1)*c.rain),u=c.wind*.47*(.85+.15*Math.sin(f*.56));e.lineCap="round";for(let _=0;_<3;_++){e.lineWidth=(.62+.35*_)*d,e.strokeStyle="rgba(209,227,243,"+(.16+_*.084)*(.68+c.day*.32)+")",e.beginPath();for(let x=_;x<h;x+=3){const[A,w,T,P]=o[x],E=.64+_*.63+.48*T,M=f*E+w,R=M%1,L=(A+u*M*g/(m+80)+Math.floor(M)*.431)%1*(m+80)-40,D=R*(g+60)-30,N=(5+5.4*_+7*P)*(c.rain*.57+.62)*d;e.moveTo(L,D),e.lineTo(L+u*N,D+N)}e.stroke()}const S=ji(.53+l.matrixWorld.elements[9]*l.projectionMatrix.elements[5]*.5);e.lineWidth=d,e.strokeStyle="rgba(218,231,242,.24)",e.beginPath();for(let _=0;_<h*.16;_++){const[x,A,w,T]=o[_],P=f*2.8+x,E=P%1;if(E>.57)continue;const M=g*(S+(1-S)*(.21+w*.79)),R=m*((A+Math.floor(P)*.192)%1);Math.abs(R-m*.5)<m*.084&&M<g*.91||(e.moveTo(R+E*12*w,M),e.ellipse(R,M,E*12*w,E*2.7*w,0,0,Ar))}e.stroke()}}const{sin:jt,cos:yo,PI:$i}=Math;function vc(t,n,e,i,o,r=0){const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[f,p]=a[c-1],[l,d]=a[c];t.rod([n,e+f*o,i],[n,e+l*o,i],p*o,d*o,ke(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}t.rod([n,e+.86*o,i],[n,e+.87*o,i],.43*o,.003,"#392a20",16);for(let c=0;c<17;c++){const f=c*2.399+r,p=o*(.49+.72*c/16),l=o*(2.77-1.03*c/16+.24*jt(c*23)),d=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(g,v)=>{const h=v*o*Math.pow(Math.sin($i*g),.63)*.135,u=g*p;return[n+u*yo(f)-h*jt(f),e+.86*o+l*(g-.48*g*g)-.8*p*g**4+.27*Math.abs(h),i+u*jt(f)+h*yo(f)]};for(let g=0;g<5;g++)for(const v of[-1,1]){const h=g/5,u=(g+1)/5;t.face(m(h,0),m(u,0),m(u,v),m(h,v),[ke(d,.55+h),ke(d,.55+u),ke(d,1.12+.48*u),ke(d,1.02+.38*h)],"leaf")}}}function Hm(){const t=gn(512,512,(n,e,i)=>{const o=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=o[r],n.fillRect(0,0,e,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,e,2),n.fillRect(0,57,e,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=o[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*jt(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});Et("wrap",{map:t,emissiveMap:t})}function ms(t,n,e,i,o,r,a){const s=[1.15,1.13,1.05],c=(f,p)=>[n+(f-.5)*o,e+p*r,i+.019*jt(f*$i)+.015*jt(p*$i)];for(let f=0;f<3;f++){const p=f/3,l=(f+1)/3;t.face(c(p,0),c(l,0),c(l,1),c(p,1),s,"wrap",null,[[p,0],[l,0],[l,1],[p,1]].map(([d,m])=>[.003+.24*d,1-(a+.97-.94*m)/8]))}}function gs(t,n,e,i,o,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let f=1;f<c.length;f++){const[p,l]=c[f-1],[d,m]=c[f];t.rod([n,e+r*p,i],[n,e+r*d,i],o*l,o*m,f>5?s:a,9)}t.rod([n,e+.21*r,i],[n,e+.59*r,i],o*1.023,o*1.023,"#e1ddbf",9),t.rod([n,e+.28*r,i],[n,e+.44*r,i],o*1.032,o*1.032,s,9),t.rod([n,e+r,i],[n,e+r+.002,i],o*.47,3e-4,s,9)}function km(t){Hm(),os("tokoBanner",[["TOKO  KELONTONG",.388,.269,"#62362b"],["SEMBAKO    •    MINUMAN    •    PULSA",.748,.117,"#fff7ce"]],"#f3e1b2","#973c2c",4.9,(i,o,r)=>{i.fillStyle="#9c3928",i.fillRect(0,.62*r,o,.34*r),i.fillStyle="#fff3cf",i.font="bold 26px sans-serif",i.fillText("SEMBAKO    •    MINUMAN    •    PULSA",o/2,.79*r),i.fillStyle="#bf8931",i.fillRect(0,0,o,7);for(let a=0;a<1050;a++)i.fillStyle="rgba(73,52,27,.12)",i.fillRect(a*373%1023,a*279%207,2+jt(a)*2,1)});for(let i=0;i<32;i++){const o=l=>[-2.58+5.16*l,3.26-.055*jt(l*$i),5.185+.024*jt(l*24)],r=i/32,a=(i+1)/32,s=o(r),c=o(a),f=l=>[l[0],l[1]-.923,l[2]+.078];t.face(f(s),f(c),c,s,"#ffffff","tokoBanner",null,[[r,0],[a,0],[a,1],[r,1]]);const p=ke(i%4<2?"#874634":"#c7ae83",.87+.08*yo(i*6));t.face(f(s),f(c),[c[0],2.21,5.49],[s[0],2.21,5.49],p);for(let l=0;l<4;l++){const d=(m,g)=>[s[0]+m*5.16/32,2.21-g*(.054+.035*jt($i*m)),5.491];t.face(d(l/4,0),d((l+1)/4,0),d((l+1)/4,1),d(l/4,1),p)}}for(const i of[-1,1])t.rod([2.58*i,.23,4.74],[2.58*i,3.31,4.74],.045,.048,"#473f36",12),t.rod([2.58*i,2.01,4.74],[2.58*i,2.216,5.47],.019,.022,"#3d3631"),vc(t,i*2.21,.232,3.77,.395,i+1);os("drinks",[["ES  TEH",.39,.304,"#fffce1"],["D I N G I N",.738,.123,"#f3d69a"]],"#256459","#b8c99c",1.5),t.plane(2.31,4.19,4.37,1.436,.929,"#fff","drinks");for(let i=0;i<4;i++)for(let o=0;o<9;o++)ms(t,-1.99+o*.206,.641+.49*i,2.346,.181,.218+.06*(.5+.5*jt(o+i)),(i*3+o)%8);for(let i=0;i<6;i++)for(let o=0;o<7;o++)ms(t,-1.89+i*.154,2.61-o*.145+.011*jt(i*2),3.91+.04*jt(o*.48+i),.147,.141,(i+1)%8);for(let i=0;i<11;i++)gs(t,.31+i*.135,1.385,3.17,.051,.28+.06*yo(i),["#6a913f","#824b21","#6fadb4"][i%3],["#933723","#247867","#b87922"][i%3]),t.box(.27+i*.15,.806,3.51,.136,.9,.038,i%2?"#92633d":"#724b32");for(let i=0;i<3;i++)gs(t,-1.61+i*.349,.245,3.38,.152,.53,"#47819a","#2f526c");At(t,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let i=0;i<Nn.steps;i++){const o=t.at(.14,4.06+(i+.5)*Nn.tread);o.level=Nn.floor-(i+1)*Nn.rise-.136,o.box(0,.068,0,3.26,.136,.295,[1.29,1.23,1.11],"cement",1.52),o.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const n=t.at(0,0);for(const i of[-1,1])n.box(i*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);t.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),t.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),Or.push([...t.xz(.35,4.48),t.level+2.08-.45]);const e=t.at(.23,5.81);e.level=void 0,e.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function Vm(){const t=new lt(Nn.x,Nn.z,Nn.yaw);t.level=Nn.floor-.24,t.block(0,-.55,5.56,6.94,4.4),t.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),t.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const e of[-1,1]){const i=t.at(e*2.76,-.5,e*Math.PI/2);for(let o=0;o<4;o++){i.box(-3+o*2,2.08,.025,.115,3.89,.078,"#adada7");for(let r=0;r<4;r++)i.box(-2.64+o*2+r*.22,3.39,.032,.12,.145,.08,"#565651")}At(i,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),i.box(0,.43,.034,7,.54,.08,"#8d8779"),i.box(0,3.81,.034,7,.105,.08,"#a19b90")}t.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const e of[-1,1]){t.box(e*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),t.block(e*2.6,4.75,.12,.12,3.22),t.box(e*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let i=0;i<8;i++)t.box(e*(2.41-.054*i),1.75,3.94,.036,3,.06,"#54504d")}for(let e=0;e<4;e++){t.box(-1.17,.61+.49*e,2.22,1.94,.05,.46,"#84624a");for(let i=0;i<9;i++)t.box(-1.99+i*.206,.763+.49*e,2.25,.154,.235+.07*Math.sin(i+e),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(i+3*e)%5])}t.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),t.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),t.box(0,4,0,5.85,.18,8.31,"#7e8081"),t.box(0,3.88,4.02,5.74,1.19,.24,"#aba89a"),At(t,0,3.32,4.15,5.71,1.12,!1,[1.6,1.56,1.38]),t.box(0,4.51,4.02,5.92,.105,.35,"#676969"),t.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let e=0;e<26;e++)t.box(-2.84+e*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");t.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),km(t),t.rod([2.51,4.4,4.05],[3.42,4.84,4.52],.032,.032,"#454644"),t.bulb(3.47,4.78,4.53,.19,.11,.13,"#4b5051"),t.ao(0,3.65,5.48,.72,.244);const n=new lt(3.23,-9.26,-.13);for(let e=-12;e<12;e++)for(let i=-10;i<16;i++){const o=e*.25,r=i*.25;n.face([o,.041,r+.25],[o+.25,.041,r+.25],[o+.25,.041,r],[o,.041,r],[1.75,1.6,1.48],"gravel",null,[[o,r+.25],[o+.25,r+.25],[o+.25,r],[o,r]].map(([a,s])=>[a/3,s/3]))}}function di(t,n,e,i){const o=Math.ceil((n-t)/2.1);for(let r=0;r<o;r++){const a=t+(n-t)*r/o,s=t+(n-t)*(r+1)/o,c=(a+s)/2,f=tt(s)-tt(a),p=new lt(tt(c)+e*3.03,c,Math.PI/2+Math.atan2(f,s-a)),l=Math.hypot(f,s-a)+.012,d=i==="white"?.48:.65;p.box(0,d/2,0,l,d,.27,"#77786e","cement",1.8),At(p,0,0,-e*.141,l,d,!0,[.82,.85,.84]),p.box(0,d+.035,0,l,.07,.33,"#c0b8a6"),i==="white"&&(p.box(0,.84,0,l,.66,.2,"#e4e3db"),p.box(l/2-.14,.76,0,.265,1.52,.28,"#e9e6df"),p.box(l/2-.14,1.54,0,.31,.065,.32,"#b5b2a7")),p.block(0,0,l,.27,i==="white"?1.4:d)}}function zm(){const t=new lt(70,-464.6,-.096),n="#d5ddbe",e="#47765a",i="#767362";for(let o=-17;o<6;o++)t.ground(0,o*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const o of[-1,1]){const r=o*2.79;t.block(r,0,.88,.84,4.51),t.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){t.box(r,a,0,.89,1.4,.88,i,"cement",1.6);for(let s=0;s<8;s++)t.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}t.box(r,2.22,.405,.16,1.08,.05,e),t.box(5.84*o,.31,0,5.36,.62,.32,e),t.box(5.84*o,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)t.box(o*(3.33+a*.45),.82,0,.26,.51,.21,n);t.block(5.84*o,0,5.36,.34,1.18);for(let a=0;a<7;a++)t.box(o*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])t.box(o*1.92,a,0,.82,.049,.07,"#302f2e");t.block(o*1.92,0,.83,.08,1.7)}t.box(0,4.51,0,6.73,.24,1.02,e),t.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let o=0;o<40;o++)t.box(-3.47+o*.178,4.92,0,.14,.18,1.5,"#434640");t.box(5.4,1.82,0,3.29,1.1,.16,e),t.box(5.4,2.42,0,3.46,.13,.32,"#426047"),t.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),t.block(-5.46,-8.74,14.36,2.84,4);for(let o=0;o<6;o++){const r=-11.7+o*2.39;t.box(r,1.99,-5.91,.19,3.98,.21,e),Bn(t,r+.78,1.02,-7.29,1.36,1.83,1)}t.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),t.box(-5.5,3.96,-5.56,15,.2,.2,e)}function Wm(){Vm(),di(-108,-93,-1,"white"),di(-89,-81,-1,"white"),di(-210,-195,-1,"stone"),di(-208,-194,1,"stone"),di(-330,-309,-1,"stone"),di(98,117,1,"stone"),zm()}function xc(t){if(!t.outline)return!1;const n=t.points.map(([l,d])=>[l-t.x,d-t.z]);vf(n)<0&&n.reverse();const e=new lt(t.x,t.z),i=3.32+.147*(t.id%4),o=.32;e.level=Math.max(...t.points.map(([l,d])=>Rt(l,d)))-.126;const r=ke(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][t.id%5],1.281),a=n.map(([l,d],m)=>{const[g,v]=n[(m+1)%n.length],h=Math.hypot(g-l,v-d),u=e.at((l+g)*.5,(d+v)*.5,Math.atan2(v-d,l-g)),S=h<2.1?1e5:Bt(...u.xz(0,1.64))-.105*Math.min(h,13);return{q:u,L:h,score:S}}),s=a.reduce((l,d)=>d.score<l.score?d:l);for(const l of a){const{q:d,L:m}=l;At(d,0,0,0,m,o,!0,[.89,.88,.79]),At(d,0,o,0,m,i-o,!1,r),d.box(0,i-.08,.064,m+.12,.172,.246,"#674937");const g=Math.floor(m/2.64)||1;if(!(m<1.63))for(let v=0;v<g;v++){const h=m*((v+.5)/g-.5),u=l===s&&v===Math.floor(g/2);if(!u&&l!==s&&v%2===1)continue;const S=Math.min(1.488,m/g-.416),_=u?2.309:1.438,x=u?o:o+.728;d.box(h,x+_/2,.022,S+.115,_+.13,.074,"#714e3b"),Bn(d,h,x,.064,S,_,u?0:1),u&&(d.face([h-1.017,2.789,.71],[h+1.017,2.789,.71],[h+1.017,3.142,0],[h-1.017,3.142,0],"#bd9480","roof",[.71,.33]),d.box(h,2.75,.683,2.047,.076,.108,"#735340"))}}const c=xf.triangulateShape(n.map(([l,d])=>new yt(l,d)),[]),f=Math.max(5,Math.min(13,Math.ceil(Math.max(t.w,t.d)/1.9))),p=["#c3a790","#bd9183","#ddc0aa","#cda190"][t.id%4];for(const[l,d,m]of c){let S=function(_,x,A){e.face(_,x,A,null,p,"roof",null,[_,x,A].map(([w,,T])=>[w/3.63,T/3.63]))};const g=n[l],v=n[d],h=n[m],u=[];for(let _=0;_<=f;_++){const x=[];for(let A=0;A<=f-_;A++){const w=(g[0]*(f-_-A)+v[0]*_+h[0]*A)/f,T=(g[1]*(f-_-A)+v[1]*_+h[1]*A)/f,P=Math.min(3.65,Math.abs(Sf(n,w,T))*.534);x.push([w,i+P,T])}u.push(x)}for(let _=0;_<f;_++)for(let x=0;x<f-_;x++){const A=u[_],w=u[_+1];S(A[x],A[x+1],w[x]),x<f-_-1&&S(w[x],A[x+1],w[x+1])}}return!0}const si="#65412c",Xm="#989588",Km="#f0e8d2";function Ai(t,n,e,i,o,r){t.box(0,i/2,0,n+.09,i,e+.09,"#868071","cement",1.6),t.box(0,(o+i)/2,0,n,o-i,e,r);for(const[a,s,c]of[[0,e/2,n],[Ne,e/2,n],[Ne/2,n/2,e],[-Ne/2,n/2,e]]){const f=t.at(0,0,a);At(f,0,i,s+.012,c,o-i,!1,ke(r,1.48)),At(f,0,0,s+.058,c+.08,i,!0,[.93,.88,.81])}}function pn(t,n,e,i,o,r,a=1,s=si,c=!1){t.box(n,i+r/2,e+.038,o+.13,r+.13,.088,s);const f=o/a;for(let p=0;p<a;p++){const l=n+f*(p+.5-a/2);t.box(l,i+r/2,e+.085,f-.052,r,.031,"#252425"),c?Bn(t,l,i+.018,e+.104,f-.06,r-.29,0,[.91,.73,.62]):(t.box(l,i+.435*r,e+.105,f-.098,.81*r,.024,"#34413e"),t.box(l,i+.445*r,e+.121,f-.062,.036,.029,s),t.box(l,i+.81*r,e+.126,f-.09,.027,.02,"#887a61")),t.box(l,i+r-.236,e+.122,f,.056,.056,s),t.box(l,i+r-.118,e+.124,.03,.214,.023,s)}t.box(n,i-.042,e+.109,o+.21,.074,.18,s)}function Po(t,n,e,i,o,r,a="#bda392",s=0,c=0){const f=-n/2,p=n/2,l=i+o,d=e/2+.52;for(const m of[-1,1]){const g=m<0?f:p,v=i-(m>0?c:0),h=g+.46*m,u=v-(l-v)*.46/Math.abs(g-s),S=d*m;t.face([h,u,S],[h,u,-S],[s,l,-S],[s,l,S],ke(a,1.29),"roof",[2*d/3.6,Math.hypot(s-h,l-u)/3.6]),t.box(h,u-.075,0,.095,.17,d*2+.05,"#50372b");for(const x of[-d,d])t.rod([h,u-.04,x],[s,l-.04,x],.102,.102,si,6),t.rod([h,u+.04,x],[s,l+.04,x],.05,.064,"#986047",7);const _=t.at(0,m*e/2,m<0?Ne:0);_.face([m*f,i-c,0],[m*p,i-c,0],[s*m,l,0],null,r),c&&_.face([m*f,i-c,0],[s*m,l,0],[m*f,i,0],null,r),t.box(0,i-c-.015,m*e/2,n,.115,.11,si)}t.rod([s,l,-d-.11],[s,l,d+.11],.112,.112,"#995338",8)}function Lo(t,n,e,i,o,r,a,s=!0){const c=t.at(n,e),f=o/2,p=r+a;c.face([-f,r,i],[f,r,i],[f,p,0],[-f,p,0],s?Xm:"#d4ad99",s?"solid":"roof",[o/3.1,i/3.1]),c.box(0,r-.064,i,o+.06,.123,.097,s?"#898578":"#764533");const l=Math.ceil(o/(s?.135:.44));for(let d=0;d<=l;d++){const m=o*(d/l-.5),g=s?.006:-.094;c.rod([m,p+g,0],[m,r+g,i],s?.017:.05,s?.017:.05,s?"#b5b3a9":si,4)}c.box(0,r-.128,i-.49,o-.15,.145,.102,"#514436")}function Uo(t,n,e,i,o,r=.19,a=Km){t.box(n,(o+i)/2,e,r,o-i,r,a);for(const[s,c,f]of[[i+.17,.34,.095],[i+.368,.056,.123],[o-.169,.162,.062],[o-.058,.057,.138]])t.box(n,s,e,r+f,c,r+f,a)}function Ym(t,n,e,i){const a=e/2,s=2.14,c=a-s,f=t.at(0,-s/2);Ai(f,n,e-s,.36,3.58,"#e2c597"),i(f,3.58,n,e-s,1.95,"#b29582");const p=t.at(-n/2,-s/2,-Ne/2),l=e-s;p.box(0,.36+.2,.034,l,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const g=(m+.5)/77-.5;p.box(l*g,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])pn(p,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])pn(t,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,si,m===-1.05);t.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),t.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),t.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),t.block(-n/2+.91,a+.207,1.871,.404,.144),t.block(-.97,a+.22,1.83,.423,.18);const d=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,g]of d.entries()){if(Uo(t,g,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const v=(g+d[m-1])/2,h=g-d[m-1];t.box(v,.36+.378,a-.12,h,.756,.18,"#e6dfcc"),t.box(v,.36+.78,a-.12,h,.088,.218,"#9b8064")}t.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),t.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),Lo(t,0,c-.035,2.79,n+1.06,3.05,.51)}function qm(t,n,e){const i=e/2,o=.29,r=-.89,a=i-1.43,s=n-1.72,c=t.at(.86,(a+r)/2);Ai(c,s,a-r,o,3.03,"#c14d36");const f=t.at(.86,a);Po(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),f.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let d=0;d<8;d++)f.box(-.98,3.76+d*.145,.047,5.1-.45*d,.052,.058,"#785636");for(const[d,m,g,v]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])f.rod([d,m,.102],[g,v,.102],.055,.055,"#c19665",4);f.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),pn(f,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),pn(f,.42,.018,o+.033,1.02,2.31,1,"#824526",!0),pn(f,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const d of[-3.69,1.491,3.691])f.box(d,1.681,.031,.075,2.719,.089,"#8e3c29");f.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),f.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),f.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const d of[-3.556,1.37])Uo(f,d,1.283,o,2.777,.181,"#f6ebd8");Lo(f,-1.062,-.083,1.97,6.011,2.883,.543,!1);const p=t.at(-.156,(r-i)/2);Ai(p,n-.312,i+r,.203,3.058,"#e3ab86"),Po(p,n-.312,i+r,3.058,1.69,"#b66f53");const l=p.at(0,(i+r)/2);pn(l,-3.81,.015,.91,1.31,1.52,2,"#964333"),pn(l,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),Lo(l,-2.78,0,1.41,4.23,2.694,.358),Uo(l,-4.18,1.04,.205,2.65,.125),l.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),l.block(-3.55,.566,1.89,1.196,.214);for(const d of[2.89,4.53])f.rod([d,0,4.15],[d+.065,2.25,4.15],.041,.029,si),f.block(d,4.15,.08,.08,2.25);f.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function jm(t,n,e){const o=n-2.38,r=e/2,a=3.52,s=t.at(2.38/2,0);Ai(s,o,e,.44,a,"#b7694a"),Po(s.at(0,0,Ne/2),e,o,a,2.49,"#ac5e40","#b6937e");const c=s.at(o/2,0,Ne/2);for(let p=0;p<55;p++){const l=.47+p*.099,d=Math.min(e,Math.max(0,(6-l)/2.49*e));c.box(0,l,.025,d,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const g=m*.891+p%2*.448;Math.abs(g)<d/2&&c.box(g,l+.045,.027,.012,.089,.009,"#a57e61")}}for(const p of[-5.738,-2.69,.34,3.326,5.738])c.box(p,1.82,.06,.145,3.64,.162,"#a29683");for(const p of[.98,3.96])pn(c,p,.061,1.491,.78,1.196,1,"#6d513b");At(s,0,.44,r+.032,o,a-.44,!1,[1.48,1.21,.85]);for(let p=-3.43;p<3.8;p+=.66)s.box(p,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const p of[-2.03,-.27])s.box(p,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),pn(s,2.05,r+.041,1.131,1.609,1.532,2);const f=t.at(-o/2,-.4);Ai(f,2.38,e-.8,.313,3.071,"#d5b995"),Po(f.at(0,0,Ne/2),e-.8,2.38,3.071,1.823,"#b88963"),pn(f,0,r-.4,.985,1.31,1.47,2)}function $m(t,n,e,i,o=!1){const r=o?1.707:2.321,a=e/2,s=a-r,c=o?3.89:3.348,f=.29,p=t.at(0,-r/2);Ai(p,n,e-r,f,c,o?"#faf6e8":"#b2d7bd"),i(p,c,n,e-r,o?2.311:2.14,o?"#cba893":"#a28a78"),t.box(0,f/2,a-r/2,n,f,r,"#898277");for(let l=-2;l<=2;l++){const d=l*n/5;l===0?t.box(0,f+1.154,s+.039,1.049,2.31,.106,"#352e29"):(pn(t,d,s,.914,1.223,1.59,2,si),t.box(d,.642,a-.144,n/5,.701,.153,o?"#ccc9b6":"#88877d"),t.box(d,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let l=0;l<6;l++)Uo(t,(l/5-.5)*(n-.223),a-.147,f,2.843,.132);Lo(t,0,s-.03,r+.573,n+.904,2.943,.485,!o)}function Zm(t,n){if(![12,14,15,16,28].includes(t.id))return!1;const e=new lt(t.x,t.z,t.yaw);return e.levelHouse(t.w,t.d,.29),e.ao(0,0,t.w*1.32,t.d*1.24),t.id===28?Ym(e,t.w,t.d,n):t.id===14?qm(e,t.w,t.d):t.id===15?jm(e,t.w,t.d):$m(e,t.w,t.d,n,t.id===12),!0}const _s="#c7bca8",Qm="#78412b",Sc=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function wr(t,n,e,i,o,r,a=!1){const s=e/2+.55,c=i/2+.56,f=[-s,n,c],p=[s,n,c],l=[s,n,-c],d=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),g=[-m,n+o,0],v=[m,n+o,0],h=2*s/3.7,u=2*c/3.7,S=(s-m)/3.7,_=Math.hypot(c,o)/3.7,x=Math.hypot(s-m,o)/3.7,A=ke(r,1.35);if(t.face(f,p,v,g,A,"roof",null,[[0,0],[h,0],[h-S,_],[S,_]]),t.face(l,d,g,v,A,"roof",null,[[0,0],[h,0],[h-S,_],[S,_]]),t.face(p,l,v,null,A,"roof",null,[[0,0],[u,0],[u/2,x]]),t.face(d,f,g,null,A,"roof",null,[[0,0],[u,0],[u/2,x]]),a){t.box(0,n-.095,0,s*2,.2,c*2,_s);return}for(const[w,T]of[[f,g],[p,v],[l,v],[d,g],[g,v]])t.rod(w,T,.099,.098,"#854e3e");t.box(0,n-.102,0,s*2,.205,c*2,"#714630"),t.box(0,n-.09,0,s*2+.04,.085,c*2+.04,_s)}function vs(t,n,e,i,o,r,a){t.box(n,e,i+.027,o+.13,r+.14,.13,"#574233"),Bn(t,n,e-r/2,i+.103,o,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])t.box(n+s*(o/2+.017),e,i+.1,.065,r+.08,.083,a);t.box(n,e-r/2-.064,i+.112,o+.28,.098,.23,"#b3a698"),t.box(n,e+r/2+.056,i+.083,o+.18,.08,.157,a)}function Jm(t){if(Zm(t,wr)||xc(t))return;const{x:n,z:e,yaw:i,w:o,d:r,id:a}=t,s=new lt(n,e,i),c=Mf.includes(a),f=r/2,p=Mt(n,e)<51,l=G(.19,.47),d=l+(c?3.48:G(2.83,3.47)),m=Math.min(r*.25,G(1.24,2.13)),g=f-m;s.levelHouse(o,r,l);const v=c?"#edcc92":Vt(Sc),h=c?"#447260":Vt([Qm,"#5b473c","#876348","#607772","#4c564a"]),u=ke(v,1.17);s.box(0,(d+l)/2-.059,-m/2,o,d-l-.08,r-m,"#bdb4a1"),s.box(0,l/2,0,o+.27,l,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,l-.045,0,o+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,o*1.6,r*1.5);const S=d-.18;At(s,0,l,g+.014,o,S-l,!1,ke(u,.68)),l>.3&&At(s,0,0,f+.104,o+.245,l-.098,!0);const _=s.at(0,-f,Ne);At(_,0,l,.014,o,S-l,!1,u);for(const T of[-1,1]){const P=s.at(T*o/2,-m/2,T*Ne/2);if(At(P,0,l,.014,r-m,S-l,!1,u),p&&At(P,T*-m/2,0,.14,r+.185,l-.088,!0),p||r>13)for(const E of[-1,1])vs(P,E*(r-m)*.226,l+1.585,.021,1.47,1.53,h);a%2===0&&P.box(0,l+.19,.027,r-m,.38,.056,"#807465")}if(wr(s,d,o,r,Math.min(3.28,Math.min(o,r)*G(.21,.32)),Vt(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),Mt(n,e)>112)return;const x=Math.max(2,Math.round(o/3.5)),A=c?"#538471":Vt(["#dad1bc","#a6987c","#d7c8b0","#786459"]),w=c?"#4e8065":"#877461";for(let T=0;T<=x;T++){const P=(o-.45)*(T/x-.5);if(a%3!==2)for(const[M,R,L,D]of[[l+.66,l+.81,.146,.106],[l+.81,d-.45,.106,.092],[d-.45,d-.37,.092,.133],[d-.37,d-.29,.134,.14]])s.rod([P,M,f-.16],[P,R,f-.16],L,D,A,14);else s.box(P,(l+d)/2-.08,f-.16,.2,d-l-.09,.22,A);if(s.box(P,l+.34,f-.16,.28,.68,.3,w),s.box(P,l+.697,f-.16,.32,.095,.36,"#d7c9b4"),s.box(P,d-.36,f-.16,.28,.24,.34,h),p&&T!==0&&(T+a)%2===0&&vc(s,P-.49,l+.02,f-.47,.365,a%4),T===x)continue;const E=(o-.45)*((T+.5)/x-.5);if(p){const M=d-.52;if(M-.165>l+2.45){s.box(E,M,g+.03,1.28,.235,.063,"#3a322a");for(let R=-1;R<=1;R++)s.box(E,M+.082*R,g+.074,1.32,.039,.08,h)}}if(T===Math.floor(x/2)||c&&T%2===1){s.box(E,l+1.225,g+.044,1.67,2.45,.151,"#514339"),Bn(s,E,l+.01,g+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const R of[-1,1])s.box(E+R*.124,l+1.14,g+.154,.032,.188,.056,"#af9155");if(p){const R=f-.7;s.rod([E,d-.16,R],[E,d-.47,R],.014,.014,"#39382e",5),s.rod([E,d-.55,R],[E,d-.43,R],.179,.046,"#475142",10),s.bulb(E,d-.574,R,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(E,g+.48,1.03,.55,"#8e643d","solid",l+.023);for(const L of[-1,1])s.ground(E+.39*L,g+.48,.041,.54,"#443927","solid",l+.027)}const M=Math.max(1,Math.ceil(l/.18)-1);for(let R=1;R<=M;R++){const L=l*(1-R/(M+1));s.box(E,L/2,f+.12+R*.274,2.06,L,.287,[1.08,1.06,1.02],"cement",1.55),s.box(E,L-.016,f+.134+R*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(E,f+.23+M*.138,2.09,.29*M+.16,l)}else if(vs(s,E,l+1.54,g+.02,Math.min(o/x-.6,2.04),1.66,h),p&&T%2===0){const M=l+.021,R=f-.52;for(const L of[-1,1]){const D=E+L*.59,N=R,I=s.at(D,N,.14*T),F=L===-1?"#9a5540":"#77543a";I.rod([0,M,0],[0,M+.247,0],.109,.163,F,9),I.rod([0,M+.212,0],[0,M+.26,0],.177,.177,"#b56f4d",9),I.bulb(0,M+.24,0,.16,.039,.16,"#332e20","solid",0);const V=.59+.126*Math.sin(T+a+L);for(let B=0;B<3;B++)I.at(0,0,B*Ne/3).face([-V*.66,M+.15,0],[V*.66,M+.15,0],[V*.66,M+.15+V,.035],[-V*.66,M+.15+V,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(p){s.box(0,d-.29,f-.13,o+.14,.22,.25,w);for(let P=-o/2;P<o/2;P+=.53)s.box(P,d-.235,f-m/2,.082,.124,m+.81,"#5d4b3a");const T=s.at(0,f+.4);T.rod([-o/2-.54,d-.133,0],[o/2+.56,d-.133,0],.054,.054,"#746d62"),T.rod([o/2-.15,0,-.51],[o/2-.15,d-.13,0],.051,.051,"#7a756e")}c||s.ground(0,f+1.37,o+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function xs(t,n,e,i,o,r=!1){const a=new lt(t,n,e);a.box(0,o/2-.03,0,i,o+.06,.32,"#6e695d");for(const s of[0,Ne])At(a.at(0,0,s),0,0,.166,i,o,!0,[.916,.978,.93]);for(const s of[-1,1])At(a.at(s*(i/2+.003),0,s*Ne/2),0,0,0,.324,o,!0,[.82,.865,.87]);r&&a.box(0,o,0,i+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,i,.326,o+.04)}function eg(){const t=-Math.atan2(19.354,111.79);xs(-3.156,ot(-3.156)+2.087,t,17.605,.473);for(let o=0;o<127;o++){const r=G(-11.34,5.44),a=G(.043,.111);Xe.bulb(r,G(.043,.427),ot(r)+1.94,a*1.27,a,.087,Vt(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}xs(-21.98,ot(-21.98)-2.93,t,11.53,.52,!0);const n=Ne/2-.132;for(const o of[.65,-101])for(const r of o===-101?[1,-1]:[1]){const a=new lt(tt(o)-2.547*r,o,n),s=o===-101?2.18:1.71;a.level=La(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[o,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-o)/1.34);for(let s=0;s<a;s++){const c=o+(s+.5)/a*(r-o),f=tt(c)-3.18,p=Ne/2-Math.atan((tt(c-.56)-tt(c+.56))/1.12),l=new lt(f,c,p),d=(c<0?.917:.55)+G(-.018,.021),m=(r-o)*1.015/a;l.level=La(f,c),l.box(0,d/2,0,m,d,.372,"#79694e"),At(l,0,0,.194,m,d,!0,[.99,.931,.779]);for(let g=0;g<9;g++)l.bulb(G(-.57,.57),G(.085,d-.061),.17,G(.093,.173),G(.071,.121),.081,Vt(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);l.block(0,0,m,.401,d)}}for(let o=0;o<102;o++){const r=-14.6+.197*o,a=new lt(r,ot(r)-2.369,t);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),o%3===0&&a.bulb(0,.038,G(-.29,.27),.089,.057,.071,"#6e654c")}const e=new lt(-.594,-26.62,-.116);for(let o=0;o<40;o++){const r=(o-19.5)*.465;e.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let o=0;o<36;o++){const r=26.004+.38*o,a=tt(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+G(-.24,.24)),s=r<32?21.93:14.23,c=new lt((s+a)/2,r),f=(s-a)/2;c.face([-f,.016,-.19],[f,.016,-.19],[f,.016,.19],[-f,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[o,r]of[[9.38,10.26],[21.28,9.85]])new lt(13.73,o,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const i=new lt(-13.69,ot(-13.69)+2.43,t);for(const o of[-1.41,1.41])i.box(o,1.06,0,.38,2.12,.38,"#965338"),i.box(o,2.075,0,.54,.139,.52,"#815034"),i.box(o,2.207,0,.47,.135,.47,"#c99771"),i.block(o,0,.41,.41,2.3)}function tg(){const t=new lt(-36,ot(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let e=0;e<12;e++){if(e===5)continue;const i=(e-5.5)*3.18;t.box(i,.31,0,3.18,.62,.19,"#777c70"),t.box(i,.807,0,3.18,.38,.169,n[e%5]),t.box(i,1.03,0,3.22,.07,.213,"#72795a"),t.box(i-1.54,.556,0,.175,1.11,.257,"#977155"),t.block(i,0,3.18,.18,1.08)}}function ng(){for(const t of $s.slice(Zs)){if(xc(t))continue;const{x:n,z:e,w:i,d:o,yaw:r,id:a}=t,s=new lt(n,e,r),c=G(.16,.5),f=c+G(2.95,3.62),p=o/2,l=Math.min(o*.23,1.38),d=p-l;s.levelHouse(i,o,c);const m=ke(Vt(Sc),1.04);s.box(0,c/2,0,i+.19,c,o+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,i*1.52,o*1.5),At(s,0,c,d,i,f-c,!1,ke(m,.74)),At(s.at(0,0,Ne),0,c,p,i,f-c,!1,m),Bn(s,0,c,d+.023,Math.min(1.55,i*.45),2.36,0);for(const g of[-1,1]){const v=s.at(g*i/2,-l/2,g*Ne/2);At(v,0,c,0,o-l,f-c,!1,m),o>4.5&&Bn(v,0,c+.71,.026,1.48,1.49,1),i>5.5&&Bn(s,g*i*.304,c+.71,d+.027,Math.min(1.85,i*.236),1.49,1),s.box(g*(i/2-.21),f/2,p-.14,.19,f,.19,a%3===0?"#8e7250":"#e8ddc2")}wr(s,f,i,o,Math.min(3.18,Math.min(i,o)*G(.21,.35)),Vt(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function ig(){$s.slice(0,Zs).forEach(Jm),tg(),eg(),Wm()}function og(){const t=[[-145,-111,-84,-51,-27,18,42,65,94,120,143].map(n=>[tt(n)-2.87,n]),[-117,-93,-63,-39].map(n=>[n,ot(n)+2.37])];for(const n of t)n.forEach(([e,i],o)=>{const r=new lt(e,i);r.post(0,0,.152,7.42,"#958d77",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),r.box(0,5.41,0,.38,.42,.33,"#5a5851");for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===t[1];if(o%2===1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),fc(s,1.852,0,c+.401)}if(o)for(let s=0;s<4;s++){const c=(s-1.5)*.264,f=s<3?7.03:5.43;r.box(c,f,0,.085,.196,.093,"#362f2e");const[p,l]=n[o-1];let d;for(let m=0;m<=7;m++){const g=m/7,v=[p+(e-p)*g+c,f-(s===3?3.8:2.17)*g*(1-g),l+(i-l)*g];d&&Xe.rod(d,v,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),d=v}}})}function Mc(t,n,e,i){const[o,r]=bf(t,n,e);return[o,i-ii(o,r),r]}function Ss(t,n=!1){const e=Math.ceil((t.end-t.start)/(n?.45:1.19)),i=(o,r,a)=>Mc(t,o,r,a);for(let o=0;o<e;o++){let m=function(h,u,S,_,x,A,w,T="solid",P=[1,1]){const[E,M]=d(h,u,S),[R,L]=d(_,x,A);Xe.face(E,M,L,R,w,T,P)};const r=t.start+(t.end-t.start)*o/e,a=t.start+(t.end-t.start)*(o+1)/e,s=n?1:Ua(t,r),c=n?1:Ua(t,a),f=n?.128:.184,p=-t.depth*.55*s+.012,l=-t.depth*.55*c+.012,d=(h,u,S)=>[i(r,h,u),i(a,h,S)],g=ke("#233733",G(.81,1.07)),v=ke("#5b7872",G(.82,1.15));if(m(-f,p,l,0,p+.004,l+.004,[g,g,v,v],"stream"),m(0,p+.004,l+.004,f,p,l,[v,v,g,g],"stream"),s*c>.5&&G()>.18){const h=r+G(.1,.7)*(a-r),u=p+(l-p)*(h-r)/(a-r)+.008;Xe.face(i(h,-f*.62,u),i(h+.013,-.01,u),i(h+.04,f*.47,u),null,"#8ba195")}if(!n)for(const h of[-1,1]){const u=.045+.006*Math.sin(r*.74+h),S=.045+.006*Math.sin(a*.74+h),_=G(.8,1.07),x=ke([1.2,1.15,1.07],_),A=ke([.48,.54,.38],_);m(h*.116,p-.07,l-.07,h*.302,u,S,[[.095,.12,.1],[.092,.11,.1],A,A],"cement",[.64,.29]),m(h*.302,u,S,h*.443,u-.007,S-.007,[A,A,x,x],"cement",[.69,.115]),m(h*.443,u-.007,S-.007,h*.48,-.042,-.042,[x,x,A,A],"cement",[.72,.09]),o%2===0&&Xe.face(i(r,h*.302,u+.002),i(r+.016,h*.302,u+.002),i(r+.018,h*.443,u-.004),i(r,h*.443,u-.004),"#524f41")}}}function rg(){const t=Et("stream");t.onBeforeCompile=n=>{n.uniforms.rainClock=dn.rainClock,n.uniforms.haze=dn.haze,n.vertexShader=`varying vec3 riverPos;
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
        #include <opaque_fragment>`)},Ef.forEach(n=>Ss(n)),Ss({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t:e,half:i,grate:o}of Tf){const r=e-i,a=e+i,s=(f,p,l)=>Mc(n,f,p,l),c=(f,p,l,d,m,g,v="solid")=>Xe.face(s(f,l,m),s(p,l,m),s(p,d,m),s(f,d,m),g,v,[(p-f)/1.8,(d-l)/1.8]);if(o){for(const f of[-1,1])c(r,a,.237*f,.387*f,.065,"#302f29");for(let f=r;f<a;f+=.088)c(f,f+.038,-.354,.354,.072,"#706c5b"),Xe.face(s(f,-.354,.072),s(f,.354,.072),s(f,.354,.033),s(f,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(e-.012,e+.012,-.492,.492,.074,"#45453e");for(const f of[r,a])Xe.face(s(f,-.505,.072),s(f,.505,.072),s(f,.505,-.04),s(f,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function ht(t,n,e,i,o,r,a,s,c,f=0,p="foliage"){const l=new lt(t,e,r),d=s%2*.5,m=s<2?.5:0,g=ke(c,s===0?.76:.48),v=ke(c,1.19),h=f?2:1;for(let u=0;u<h;u++){const S=u/h,_=(u+1)/h,x=(T,P)=>[(T-.5)*i,n+P*o,f*(1-Math.abs(2*T-1))+P*a],A=d+.006+.488*S,w=d+.006+.488*_;l.face(x(S,0),x(_,0),x(_,1),x(S,1),[g,g,v,v],p,null,[[A,m+.006],[w,m+.006],[w,m+.494],[A,m+.494]])}}function bt(t,n,e,i=!1,o=0){Th(t,n,e,i,o);const r=G(0,Ne),a=e*G(1.09,1.49);Qs(t,n,.334*a,o+e),o<.08&&e>.65&&Xe.ao(t,n,a*1.22,a*.95,.025);const s=i?[1.17,1.11,1.23]:Vt([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const f=r+c*Ne/2;ht(t,o-.056,n,a*.83,e*.81,f,G(-.26,.26)*e,i?2:3,ke(s,.8),e>.95?.15*e:0)}}function Zi(t,n,e){uc(t,n,e,"banana",0),Oo(t,n,e*.85,.75),Qs(t,n,e*.524,e);const i=G(0,Ne);for(let o=0;o<2;o++){const r=i+o*Ne/2,a=e*G(.81,1.13),s=e*G(.91,1.06),c=G(-.094,.094)*e;Mt(t,n)>18&&ht(t,0,n,a*.67,s*.8,r,c,1,[.87,.85,.78],.05*e)}Xe.rod([t,0,n],[t+.07,1.19,n],.125,.076,"#a59856",6,"palm"),Xe.ao(t,n,e*.77,e*.82),Xe.block(t,n,.21,.21,1.6)}function mi(t,n,e,i=!0){const o=t+G(-.56,.56),r=n+G(-.6,.62),a=e*G(.34,.458),s=e*G(.017,.027)*(Mt(t,n)<26?.648:1);Oo(o,r,e*.55,1.4);const c=Vt([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(Xe.rod([t,-.05,n],[o,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),Xe.block(t,n,s*1.87,s*1.87,a),i&&(Xe.ao(t,n,4.5,4.5),Mt(t,n)<32))for(let d=0;d<5;d++)Xe.rod([t+rt(d*2.4)*s*2.84,.014,n+st(d*2.4)*s*2.84],[t,s*3.8,n],.026,.121,"#574b35",5);const f=i?5:3,p=G()>.41,l=p?[.587,.61,.6]:[.861,.828,.786];for(let d=0;d<f;d++){const m=d*2.4,g=e*(d?G(.13,.269):.02),v=e*(d?G(.53,.74):.84),h=o+g*rt(m),u=r+g*st(m),S=e*G(.365,.514),_=.52+.2*rt(d*7.91+t),x=a*_,A=x+(v-x)*.69,w=[t+(o-t)*_,x,n+(r-n)*_],T=[o+(h-o)*.68+.422*rt(t+d*4.811),A,r+(u-r)*.59+.3*st(n+d)],P=[.746,.648,.568];if(i&&Mt(t,n)<55){if(Xe.rod(w,T,s*.706,s*.39,P,6,"palm",1.56),Xe.rod(T,[h,v,u],s*.39,s*.085,P,5,"palm"),d%2===1){const M=[T[0]+.86*st(m),A+1.07,T[2]-.62*rt(m)];Xe.rod(T,M,s*.25,.023,P,4,"palm"),ht(M[0],M[1]-.77,M[2],S*.6,S*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else Xe.rod([o,a-.12,r],[h,v,u],s*.61,s*.115,P,4,"palm");const E=2;for(let M=0;M<E;M++){const R=m+M*Ne/E,L=S*G(-.18,.2),D=p||d===0;ht(h+L*rt(R),v-.31*S,u+L*st(R),S*(i?1.04:1.5),S*G(.83,1.22),R,G(-.38,.38)*S,D?d%2?1:3:0,D?ke(l,G(.71,1.11)):ke(c,.774),0,D?"fronds":"foliage")}}}function rr(t,n,e){const i=G(-.13,.13)*e,o=G(-.11,.11)*e,r=t+i,a=n+o;Xe.block(t,n,.33,.33,e);const s=[t+i*.62,e*.56,n+o*.62];Xe.rod([t,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",e*.28),Xe.rod(s,[r,e,a],.16,.121,"#c1b7ae",8,"palm",e*.23);const c=Math.min(8.75,e*.79);uc(r,a,e+Rt(t,n)-Rt(r,a),"palm",c),Oo(r,a,c*.68,.88);for(let f=0;f<3;f++){const p=Ne*f/3;ht(r,e-c*.32,a,c*.62,c*.61,p,0,0,[.62,.69,.56],0,"fronds")}for(let f=0;f<4;f++)Xe.bulb(r+rt(f*2)*.17,e-.26,a+st(f*2)*.15,.14,.185,.14,"#677142")}function Ms(t,n,e){const i=e*.44;for(let o=0;o<4;o++){const r=t+G(-.31,.28),a=n+G(-.32,.31);Xe.rod([r,0,a],[r+G(-.13,.19),i+.28,a+.065],.025,.019,"#887557",4)}bt(t,n,e-i,!1,i-.117),ht(t,i-.191,n,e*.64,e*.61,Ne*.44,.083,0,[.74,.87,.58],.117)}const an=(t,n)=>t>3.8&&t<8.4&&Math.abs(n-ot(t))<1.93||ii(t,n)<-.05||t>0&&t<8.4&&n<-5.1&&n>-21||t>65&&t<75&&n<-459&&n>-476||n>26&&n<39.5&&t>tt(n)+2.3&&t<22;function ar(t,n,e){Xe.rod([t,0,n],[t+.067,e*.82,n+.25],.059,.013,"#7d7355",5);for(let i=0;i<7;i++){const o=i*2.4,r=e*(.59+.059*i),a=t+.73*rt(o),s=n+.71*st(o);Xe.rod([t+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),ht(a,r-.27,s,1.46,.89,o,.1,0,[.77,.86,.54],.125)}Xe.block(t,n,.084,.094,e*.9)}function ag(){const t=(e,i,o=1)=>!an(e,i)&&Bt(e,i)>o&&!Kt(e,i,Math.min(.97,o)),n=(e,i,o,r)=>{t(e,i,.39)&&r(e,i,o)};for(const[e,i,o]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(e,i,o,mi);for(const[e,i,o]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(e,i,o,rr);for(const[e,i,o]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(e,i,o,Zi);ar(-3.61,ot(-3.61)-3.8,4.561),ar(-1.52,ot(-1.52)-3.774,4.396);for(let e=0;e<26;e++){const i=G(-9.77,1.02),o=ot(i)-G(2.81,3.47);bt(i,o,G(.26,.595))}for(let e=0;e<195;e++){const i=G(-11.84,1.28),o=ot(i)-G(2.83,4.621),r=G(.225,.61),a=G(0,Ne),s=.81+.19*rt(1.86*i-.96*o);ht(i,-.035,o,r*1.68,r*s,a,.15*st(e*2.4),2,[.51*s,.72*s,.62*s],.084,"meadow"),e%3===0&&ht(i,-.035,o,r*1.32,r*.83,a+Ne/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let e=0;e<26;e++){const i=G(-8.8,5.28);bt(i,ot(i)+G(2.08,2.45),G(.57,1.126),!1,G(.186,.332))}for(const e of[-.33,1.23,1.91,2.84])bt(e,ot(e)+2.16,G(.89,1.319),!0,.341);for(let e=-24;e<-21.4;e+=.776)bt(tt(e)-4.64,e,G(1.46,2.227),!1,.345),bt(tt(e)-3.59,e,G(.312,.688));for(let e=38;e<45;e+=.87)bt(10.8,e,G(1.13,2.224));for(let e=0;e<11;e++)bt(28+.64*e,31.235,G(1.05,2.244));ar(11.49,26.256,4.47);for(let e=0;e<7;e++)bt(4.44+.57*st(e),-1.117+.85*rt(e),1.157,!1,.129);for(let e=26.7;e<39.2;e+=.615)e>28.6&&e<36.7||bt(tt(e)+4.293,e,.47);for(let e=-11.79;e<4.39;e+=.88)bt(e,ot(e)+G(2.51,2.89),G(.91,1.53),!1,.358),e>-5&&Ms(e,ot(e)+G(3.53,3.97),G(1.99,2.93));for(const e of[3.75,-3.79,-8.76])bt(e,ot(e)+2.25,G(.71,1.255),!0,.326);for(let e=-18;e<5;e+=.773)(e<-6.19||e>2.15)&&bt(e,ot(e)-G(3.81,4.07),G(.412,1.186)),e<3.3&&bt(e,ot(e)-G(2.741,3.28),G(.23,.517));for(let e=-40;e<48;e+=.93)if((e<2.7||e>39.7||e>12.84&&e<17.561||e>19.5&&e<23.24)&&bt(tt(e)+G(4.06,4.57),e,G(.766,1.39)),e<-27.4||e>-24.1&&e<-21.4||e>-.021&&e<35.3){const i=tt(e)-G(3.872,4.462);(e>0||e<-21.3)&&Ms(i,e,e<0?G(1.67,2.173):G(2.05,2.76)),e>1.1&&bt(tt(e)-3.461,e,G(.795,1.27),e<2,.381)}for(let e=-14;e<3;e+=.83)bt(tt(e)+G(4.96,5.639),e,G(1.45,2.465));for(let e=0;e<176;e++){const i=G(-124,61),o=G(-123,124);!t(i,o,3.4)||i>-25&&i<26&&o>-42&&o<45||(e%4===0?rr(i,o,G(8,15)):mi(i,o,G(7,14),Mt(i,o)<78))}for(let e=0;e<82;e++){const i=e*2.4,o=G(113,144);t(rt(i)*o,st(i)*o,1.4)&&mi(rt(i)*o,st(i)*o,G(10,19),!1)}for(const e of[!1,!0])for(let i=-107;i<(e?109:-16);i+=1.56)for(const o of[-1,1]){if(e&&i>-41&&i<47)continue;const r=e?tt(i)+o*G(3.44,6.37):i,a=e?i:ot(i)+o*G(2.43,5.41);if(!t(r,a,.74))continue;const s=G();s<.113?mi(r,a,G(6.5,11.81)):s<.158?rr(r,a,G(7,14)):s<.266?Zi(r,a,G(2.9,4.76)):s<.88&&bt(r,a,G(.77,1.87),s<.321)}for(let e=-76;e<-38;e+=4.6)for(const i of[-1,1]){const o=ot(e)+i*3.05;t(e,o,.51)&&mi(e,o,8.32+1.72*st(e),!1),bt(e,ot(e)+i*2.71,1.93)}for(let e=0;e<83;e++){const i=5-e*.365;for(const o of[-1,1]){const r=ot(i)+o*(1.702+.185*rt(e*4.251+o));an(i,r)||ht(i,-.016,r,.384+.13*st(e*5),.168+.08*rt(e*2),Ne*(.4+.354*st(e*7.6+o)),.015,2,[.48,.53,.45],0,"meadow")}}for(let e=0;e<1710;e++){const i=G()<.61,o=e<668?G(-21,5):i?G(-108,108):G(-110,4),r=Vt([-1,1])*(G(.13,1.73)+(i?2.25:1.24)),a=i?tt(o)+r:o,s=i?o:ot(o)+r;if(an(a,s)||Bt(a,s)<.13)continue;const c=G(.103,.387),f=G(0,Ne);ht(a,-.026,s,.47,c,f,.023,2,[.55,.7,.53],0,"meadow"),e<360&&ht(a,-.015,s,.51,c,f+Ne/2,0,2,[.51,.58,.47],0,"meadow")}for(const e of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const i of[-1,1]){const o=ot(e)+i*3.12;ht(e,0,o,6.81,6.62,Ne/2+.22*i,.4,0,[.7,.82,.73],0),ht(e,0,o,4.75,3.81,Ne/2-.27*i,.15,3,[.78,.8,.73],0)}}function sg(){function t(i,o,r){const a=.017*r,s=G(0,Ne),c=G()>.78,f=r*(c?.54:.34),p=r*(c?.68:.85);Xe.rod([i,0,o],[i,f+.18*r,o],a,a*.62,[.79,.73,.65],5,"palm",r/4),Xe.block(i,o,a*1.9,a*1.9,f+.12*r),Xe.ao(i,o,3.1,3.1,.024);const l=c?0:Vt([1,3]),d=ke([.61,.64,.57],G(.88,1.27));for(let m=0;m<3;m++)ht(i,f-r*.08,o,p,r-f,s+m*Ne/3,G(-.46,.46),l,d,0,"fronds");c||ht(i,f-r*.16,o,p*.77,r*.53,s+Ne*.57,.47,0,[.74,.81,.74])}function n(i,o){return o<-457&&o>-475&&Math.abs(i-70)<8?!1:Mt(i,o)>114&&Mt(i,o)<563&&!Kt(i,o,1.45)&&Bt(i,o)>1.5}for(let i=0;i<1300;i++){const o=G(-555,555),r=G(-555,555);n(o,r)&&(t(o,r,G(5.8,14.7)),i%4===0&&n(o+4,r+3)&&t(o+4,r+3,G(6,12)))}for(const{x:i,z:o,len:r,dx:a,dz:s,half:c}of xr)for(let f=.32;f<r;f+=G(.65,1.63)){const p=i+a*f/r,l=o+s*f/r;if(!(Mt(p,l)<106||Mt(p,l)>536))for(const d of[-1,1]){const m=x=>[p-s*x*d/r,l+a*x*d/r],[g,v]=m(c+G(.23,1.57));if(an(g,v)||Bt(g,v)<.15||Kt(g,v,.13))continue;const h=G(0,Ne);ht(g,-.01,v,G(.58,1.56),G(.15,.65),h,.18,2,[.6,.68,.54],0,"meadow");const[u,S]=m(c+G(2.2,5.67));if(!n(u,S))continue;const _=G();if(_<.066)t(u,S,G(6.7,13.5));else if(_<.087)Zi(u,S,G(3.5,4.8));else if(_<.36){const x=G(.77,1.84);for(let A=0;A<2;A++)ht(u,0,S,x*1.68,x,h+Ne*.5*A,.05,3,[.85,1,.87])}}}const e=new Set;for(const{x:i,z:o,dx:r,dz:a,len:s,half:c,idx:f}of xr)for(const p of[-1,1])for(let l=0;l<(f<2?5:4);l++){const d=[4.3,5.4,6.3,7.8,9.1][l];for(let m=G(.1,d);m<s;m+=d*G(.76,1.15)){const g=m/s,v=p*(c+[4.4,9.9,16.8,25.6,37][l]+G(-1.7,1.7))/s,h=i+r*g-a*v,u=o+a*g+r*v;if(Mt(h,u)>539||an(h,u)||Bt(h,u)<2.42||Kt(h,u,1.48)||h>-25&&h<23&&u>-32&&u<39&&l===0)continue;const S=Math.floor(h/3.88)*4096+Math.floor(u/3.88);if(e.has(S))continue;e.add(S);const _=G(6.9,12.4)+l*1.16;l<2&&G()<.26?Zi(h,u,G(3.2,5.6)):(t(h,u,_),Mt(h,u)<137&&Oo(h,u,_*.45,.57));const x=l===0?3:2;for(let A=0;A<x;A++){const w=h+G(-2.41,2.41),T=u+G(-2.41,2.41);if(an(w,T)||Kt(w,T,.59)||Bt(w,T)<1.48)continue;const P=G(0,Ne),E=G(1.5,3.2)+.5*l,M=ke([.73,.86,.73],G(.67,1.06)),R=Vt([0,1,3,3]);for(const L of[P,P+Ne/2])ht(w,-.067,T,E*1.45,E,L,.16,R,M,l===0?.16:0)}}}}function cg(){for(let t=-536;t<536;t+=9)for(let n=-536;n<536;n+=9){const e=t+G(-3.5,3.5),i=n+G(-3.5,3.5);if(Mt(e,i)>540||an(e,i)||Bt(e,i)<26||Kt(e,i,1.7))continue;const o=G(0,Ne),r=G(4.7,9.1),a=ke([.63,.75,.68],G(.83,1.14)),s=G()<.31?1:0;for(const p of[o,o+Ne/2])ht(e,-.09,i,r*1.28,r,p,.27,s,a);const c=e+3.6,f=i+G(-4,4);if(!Kt(c,f,.64)&&!an(c,f))for(const p of[o,o+Ne/2])ht(c,-.075,f,5.3,r*.45,p,.19,3,[.71,.79,.69])}}function lg(){for(const[t,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let e=t;e<n;e+=.88)for(const i of[-1,1]){const o=tt(e)+i*G(3.57,4.42);an(o,e)||Kt(o,e,.48)||Bt(o,e)<1.08||(G()<.06?mi(o,e,G(7.1,11.9),!1):G()<.09?Zi(o,e,G(2.69,4.7)):bt(o,e,G(.72,1.85)))}}function fg(){lg();for(const{x:t,z:n,len:e,dx:i,dz:o,half:r}of xr){const a=Math.atan2(-o,i);for(let s=0;s<e;s+=G(1.27,2.37)){const c=t+i*s/e,f=n+o*s/e;if(Mt(c,f)>528)continue;const p=Mt(c,f)<132;for(const l of[-1,1]){const d=new lt(c,f,a),m=r+G(.23,.56),[g,v]=d.xz(0,m*l);if(an(g,v)||Bt(g,v)<.14||Kt(g,v,.18))continue;const h=G(.14,.54),u=G();if(u>.56&&ii(...d.xz(0,l*(m+.48)))>-.025){const S=G(.68,1.56),_=m*l;d.face([-S*.55,.022,_+l*.54],[S*.5,.019,_+l*.47],[S*.36,.021,_-l*.21],[-S*.23,.019,_-l*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[S*.42,.41])}for(let S=0;S<(p?5:3);S++){const _=m+.53*S/3,[x,A]=d.xz(G(-.61,.61),l*_);if(an(x,A)||Bt(x,A)<.12||Kt(x,A,.17))continue;const[w,T]=d.xz(0,l*(_+.3)),[P,E]=d.xz(0,l*(_-.3));if(ii(w,T)<-.025||ii(P,E)<-.025)continue;const M=h*G(.67,1.28)*(S===0?.68:1),R=S>0&&u<.27;ht(x,-M*(R?.15:.061),A,M*(R?1.21:1.06),M*.71,a+G(-1.34,1.34),M*G(-.13,.12),R?2:1,ke([.74,.79,.84],G(.53,.99)),0,"verge")}if(u>.83){const[S,_]=d.xz(0,l*G(r+1.26,r+2.27));if(an(S,_)||Bt(S,_)<.95||Kt(S,_,.79))continue;const x=G(.94,2.12);Xe.ao(S,_,x*.87,x*.83,.022);for(let A=0;A<2;A++)ht(S,-.099*x,_,x,x,a+A*Ne*.5,.08,3,[.52,.64,.67],.06,"verge")}if(p&&u>.4)for(let S=0;S<5;S++){const _=G(-.9,.91),x=l*(r+G(-.29,.26)),A=d.at(_,x,G(0,Ne)),w=G(.03,.097),T=Vt(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);A.face([-w,.047,0],[0,.048,.48*w],[w,.054,0],[.15*w,.053,-.31*w],[T,T,ke(T,.63),ke(T,.48)],"leaf")}}}}}function ug(t){const n=new at(new Ot(490,64,42),new Ft({map:It("kloofendal_48d_partly_cloudy_puresky"),side:Zt,fog:!1,depthWrite:!1,color:new Re(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,t.add(n),t.background=new Re(10935802),t.fog=new Js(13161421,31,103),Et("far",{fog:!1},!0),Af.ridges.forEach((e,i)=>{const o=326-i*53;let r;for(let a=0;a<=e.length;a++){const s=on*a/e.length,c=rt(s)*o,f=-st(s)*o,p=e[a%e.length]*o/1e4-Rt(c,f),l=[[c,-95-Rt(c,f),f],[c,p,f]];if(r){const d=["#a7bac8","#849eac","#678b86"][i],m=e[(a+1)%e.length]-e[(a+e.length-1)%e.length],g=ke(d,1+Math.max(-.11,Math.min(.11,m*.0016)));Xe.face(r[0],l[0],l[1],r[1],["#f2f0dc","#f2f0dc",g,g],"far")}r=l}}),n}function dg({path:t,width:n},e){const i=n/2;let o=0,r;const a=t.slice(1).map(([m,g],v)=>{const[h,u]=t[v],S=Mt(m-h,g-u);return{x:(u-g)/S,z:(m-h)/S,len:S}}),s=e===0?.34:.52,c=[-i-s,-i,-i+.135,-i*.69,-i*.52,-i*.32,0,i*.34,i*.52,i*.69,i-.135,i,i+s],f=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],p=e===0?.042:e===1?.039:.034-e*34e-5,l=e===1?[1.85,1.623,1.392]:[1.395,1.333,1.227];let d=19;for(let m=0;m<a.length;m++){const[g,v]=t[m],h=a[m],u=Math.ceil(h.len/(e===1?.38:e===0?.89:1.89));for(let S=m?1:0;S<=u;S++){const _=S/u,x=o+h.len*_;let A=h.x,w=h.z;if(S===u&&a[m+1]){const L=a[m+1],D=Math.max(.8,1+h.x*L.x+h.z*L.z);A=(A+L.x)/D,w=(w+L.z)/D}const T=g+h.z*h.len*_,P=v-h.x*h.len*_,E=Lf(e,i,T,P),M=(L,D=0,N=p)=>[T+A*L+h.z*D,N-Pf(e,L,E),P+w*L-h.x*D],R=c.map((L,D)=>{const N=D<=2||D>=10,I=D===0||D===12,F=L+(E-i)*Math.max(-1,Math.min(1,L/i))+G(-1,1)*(I?.064:N?.024:.031)+.023*rt(x*.91+D*.065)+(I?Math.sign(L)*.056*st(x*.57+D):0),V=(.98+.055*rt(.86*x+L)+.041*st(x*.36-L*3.9)+G(-.034,.034))*f[D];return{u:F,l:x,point:M(F),color:ke(l,V)}});if(r)for(let L=0;L<R.length-1;L++){const D=L===0||L===R.length-2,N=[r[L],r[L+1],R[L+1],R[L]],I=N.map(({point:[V,B,j]})=>[V,D?.016:B,j]),F=D?2.2:5.6;Xe.face(...I,N.map(V=>D?ke([1.32,1.13,.97],G(.94,1.05)):V.color),D?"gravel":"asphalt",null,N.map(V=>[V.u/F,V.l/F]))}if(r&&Mt(T,P)<121)for(const L of[-1,1]){const D=L*E;for(let N=0;N<7;N++){const I=-N*h.len/(u*7),F=G(.02,.105),V=D+L*(.032*rt(x*5.73+N)+G(-.034,.03)),B=V-L*F,j=V+L*G(.02,.15);Xe.face(M(B,I,p+.002),M(j,I+.08,p+.002),M(j,I-.179,p+.002),M(V,I-.084,p+.002),ke([.82,.76,.64],G(.8,1.38)),"gravel",[.13,.162])}}if(G()<(e===0?.021:.105)&&S>0){let L=G(-.72,.72)*i,D=-.65;const N=G(-.4,.4);for(let I=0;I<10;I++){const F=Math.min(i-.07,Math.max(-i+.07,L+G(-.126,.13)+N*.23)),V=D+G(.055,.214),B=G(.003,.014);Xe.face(M(L-B,D,p+.002),M(L+B,D,p+.002),M(F+B,V,p+.002),M(F-B,V,p+.002),"#383839","cracks"),L=F,D=V}}if(e<2||S%2===0)for(let L=0;L<(e<2?5:2);L++){const D=(G()>.5?-1:1)*(i+G(-.22,.58)),[N,I,F]=M(D,G(-.54,.54),p+.008),V=G(.008,.046);Bt(N,F)<-.28||Xe.face([N-V,I,F],[N,I+.005,F+V*.6],[N+V,I,F-V*.55],null,Vt(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(x>d&&(d=x+36,Mt(T,P)>137)){const[L,,D]=M(E+1.42);if(Bt(L,D)>.28&&!Kt(L,D,.4)){const N=new lt(L,D,Math.atan2(-h.x,-h.z));N.post(0,0,.102,6.2,"#928473",6),N.block(0,0,.19,.19,6.2),N.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),N.box(0,5.99,1.8,.43,.12,.62,"#494b49"),fc(N,0,1.8,5.9)}}r=R}o+=h.len}}function pg(t){const e=56/Yo;for(let i=-to;i<to;i+=56)for(let o=-to;o<to;o+=56){if(Mt(i+56/2,o+56/2)>697)continue;const r=[],a=[],s=[],c=[],f=[];for(let d=0;d<=e;d++)for(let m=0;m<=e;m++){const g=i+m*Yo,v=o+d*Yo,h=Ro(g,v),u=1/Math.hypot(h.x,1,h.z),S=.86+.14*st(.123*g+.059*v)+.06*rt(.33*v)*rt(.22*g);r.push(g,Rt(g,v),v),a.push(1.18*S,1.33*S,.97*S),s.push(g/6.08,-v/6.08),f.push(-h.x*u,u,-h.z*u);const _=m+d*(e+1);m<e&&d<e&&!yf(g,v)&&c.push(_,_+e+1,_+1,_+e+1,_+e+2,_+1)}const p=new sn;for(const[d,m,g]of[["position",r,3],["normal",f,3],["color",a,3],["uv",s,2]])p.setAttribute(d,new Pn(m,g));p.setIndex(c),p.computeBoundingSphere();const l=new at(p,pt.grass);l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.name="grass",t.add(l),Qn.push([l,"grass"])}}function hg(t){Et("cracks"),pg(t);const n=new Map;for(const{x:i,z:o,n:r,step:a}of wf){const s=Math.floor(i/16)*2048+Math.floor(o/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:f,uv:p,index:l}=n.get(s),d=c.length/3;for(let m=0;m<=r;m++)for(let g=0;g<=r;g++){const v=i+g*a,h=o+m*a,u=ii(v,h),S=Math.min(1,-Math.min(0,u)*4),_=Math.min(1,Math.max(0,u)*2);c.push(v,Rt(v,h),h),p.push(v/6.08,-h/6.08);const x=.86+.14*st(.123*v+.059*h)+.06*rt(.33*h)*rt(.22*v);f.push(x*(1.18-S*.94+_*.14),x*(1.33-S*.94-_*.26),x*(.97-S*.56-_*.06));const A=d+m*(r+1)+g;g<r&&m<r&&l.push(A,A+r+1,A+1,A+r+1,A+r+2,A+1)}}for(const{v:i,color:o,uv:r,index:a}of n.values()){const s=new sn;for(const[f,p,l]of[["position",i,3],["color",o,3],["uv",r,2]])s.setAttribute(f,new Pn(p,l));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new at(s,pt.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",t.add(c),Qn.push([c,"grass"])}Cf.forEach(dg);const e=Math.ceil(Ko*on/2.32);for(let i=0;i<e;i++){const o=i*on/e;new lt((Ko-.18)*rt(o),(Ko-.18)*st(o),o).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function mg(t,n,e){const i=new Rf(15199999,15850176,1.26),o=new Dr(16773082,3.15);t.add(i,o,o.target),o.castShadow=!0;const r=19;Object.assign(o.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),o.shadow.mapSize.setScalar(1024),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-25e-5,o.shadow.normalBias=.025,o.shadow.radius=2,n.shadowMap.type=Lr,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,f,p,l=!1)=>{i.color.copy(p.ambient),i.groundColor.copy(p.ground),i.intensity=p.hemi,o.color.copy(p.sun),o.intensity=p.power,!(!l&&Mt(c-a,f-s)<5)&&(a=c,s=f,o.position.set(c,Rt(c,f),f).addScaledVector(p.dir,57),o.target.position.set(c,Rt(c,f),f),n.shadowMap.needsUpdate=!0)}}function gg(t,n=qt.maps,e=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":t?e?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function Es(t){return t===401||t===403||t===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":t===429?"Kuota Google Maps habis.":t===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function _g(t,n,e,i,o){const r=()=>new Promise(Y=>requestAnimationFrame(()=>Y())),a=async Y=>{i(Y),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),f=c?.getExtension("WEBGL_debug_renderer_info"),p=f&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const l=p&&qt.maps.source!=="google"?null:t.getContext("webgl2",s),d=l?new vh({canvas:t,context:l,...s}):null,m=d??(await Da(async()=>{const{software:Y}=await import("./cpu-CH3ON-Ln.js");return{software:Y}},__vite__mapDeps([0,1,2]),import.meta.url)).software(t),g=new Uf,v=new ei(55,1,.045,650);await a("Membentuk jalan dan permukaan tanah…"),Df();const h=ug(g),u=mg(g,m);hg(g),ui(10876),rg(),Wn(g),await a("Menempatkan bangunan dan penghalang…"),ui(126483),ig(),og(),Um(),Wn(g),ui(84679),await a("Menata pohon pisang, kelapa dan semak…"),ag(),Wn(g),await a("Menyiapkan jalan dan rumah hingga 500 m…"),ui(81481),ng(),Wn(g),await a("Menyiapkan kebun dan lampu jalan…"),ui(42361),sg(),Wn(g),await a("Merapikan bahu jalan dan rumput…"),fg(),Wn(g),ui(19771),cg(),Wn(g),kh(Qn);const S=Bm(g,h,u,d),_=Rh(g,d),x=If(d),A=Dm(d,g,h),w=Qn.filter(([,Y])=>Y==="far").map(([Y])=>Y);await a("Memuat karakter dan animasi…");const T=await ym(),P=Fh(g,T.pedestrian);g.add(T.root);const E=g.children.find(Y=>Y instanceof Dr);let M=1,R=60,L=1/0,D=1/0,N=-1,I=!1,F=0,V=0;const B=matchMedia("(prefers-reduced-motion: reduce)");function j(){const Y=v.aspect<=1,be=!I&&n.portrait?Y?47:33:I?Y?77:Math.min(76,360/Math.PI*Math.atan(1.072/v.aspect)):n.firstPerson?(Y?81:69)+(n.zoom-qt.camera.distance)*5:Y?64:55;v.fov!==be&&(v.fov=be,v.updateProjectionMatrix())}let re=qt.reference.junction,fe=qt.reference.heading,me=qt.reference.tilt;function He(Y,be){I&&(fe-=Y*.13,me=Math.max(-62,Math.min(64,me+be*.117)))}function K(Y,be=qt.reference){re=be.junction,fe=be.heading,me=be.tilt,I=Y,L=1/0,ee()}function ee(){const Y=t.clientWidth||innerWidth,be=t.clientHeight||innerHeight;v.aspect=Y/be,j(),v.updateProjectionMatrix();const ae=qt.quality[e];"setMotionBudget"in m&&m.setMotionBudget(e==="Tinggi"?282e3:e==="Sedang"?76e3:73500);const y=d&&_r.natural?Math.min(devicePixelRatio,Math.max(ae.ratio,1.13)):M,b=d&&e==="Tinggi"&&Y>=1920?8294400:ae.pixels;m.setPixelRatio(Math.min(y,Math.sqrt(b/(Y*be)))),m.setSize(Y,be,!1)}function ue(Y){L=1/0,e=Y;const be=qt.quality[Y];if(M=Math.min(devicePixelRatio,be.ratio),R=d?be.detail:Math.min(be.detail,36),d){for(const[y,b]of Object.entries({roof:.023,cement:.009,palm:.016,teras:.006,gravel:.014})){const z=Reflect.get(pt,y);z.bumpMap=Y==="Rendah"?null:z.map,z.bumpScale=b}const ae=E.shadow;ae.map?.dispose(),ae.map=null,ae.mapSize.setScalar(be.shadow||512),d.shadowMap.enabled=!0,d.shadowMap.type=Y==="Rendah"?yr:Lr,d.shadowMap.needsUpdate=!0,g.traverse(y=>{y instanceof at&&(y.material.needsUpdate=!0)})}g.fog instanceof Js&&(g.fog.far=Y==="Rendah"?98:Y==="Sedang"?122:139),ee()}ue(e),addEventListener("resize",ee);const ie=Qn.filter(([,Y])=>Y!=="far");function Ae(Y){if(!(Math.hypot(L-Y.x,D-Y.z)<2)){L=Y.x,D=Y.z;for(const[be,ae]of ie){const y=be.geometry.boundingSphere,b=ae==="verge"||ae==="litter"?Math.min(R,d?e==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(ae)?R:d?e==="Rendah"?98:e==="Sedang"?122:146:91;be.visible=Math.hypot(y.center.x-Y.x,y.center.z-Y.z)<b+y.radius}}}let $;const se=gg(!!d,qt.maps,navigator.onLine);function Be(Y){g.add(T.root),$?.dispose(),$=void 0,o(Y+" Menggunakan rekonstruksi.")}if(se)Be(se);else if(qt.maps.source==="google"&&d){await a("Menghubungkan Google Maps…");try{$=(await Da(async()=>{const{createStream:Y}=await import("./tiles-CbCwtkv5.js");return{createStream:Y}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(d,v,i),$.scene.add(T.root)}catch{Be(Es())}}const Ge=()=>{$&&Be("Koneksi terputus.")};addEventListener("offline",Ge);let Te=0,U=0;function qe(Y,be){j();const ae=I?re:n;if(T.root.visible=!I,I){const b=fe*Math.PI/180;v.position.set(ae.x,kt(ae.x,ae.z)+2.26,ae.z),v.lookAt(ae.x+Math.sin(b),v.position.y+Math.tan(me*Math.PI/180),ae.z-Math.cos(b))}else if(n.portrait){T.update(n,Y,!1);const b=n.facing+n.orbit,z=n.y+(n.riding?1.628:1.596),Z=n.portraitZoom;v.position.set(n.x+Math.sin(b)*Z,z+n.portraitTilt*Z,n.z-Math.cos(b)*Z),v.lookAt(n.x,z,n.z)}else if(n.firstPerson){F=n.stride*Math.PI*2,V+=(Math.min(1,n.speed/1.55)-V)*(1-Math.exp(-16*Y));const b=n.eyePose(F,B.matches||V<.01?0:V);v.position.set(b.x,b.y,b.z),v.lookAt(b.tx,b.ty,b.tz),T.update(n,Y,!0)}else{const b=n.camera(Y,v.aspect);if(v.position.set(b.x,b.y,b.z),!B.matches&&!b.hide){const z=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),Z=n.stride*Math.PI*2,te=.024*Math.sin(Z)*z+(n.cinema?.008*Math.sin(be*2.83):0);v.position.x+=Math.cos(n.lookYaw)*te,v.position.z+=Math.sin(n.lookYaw)*te,v.position.y+=.019*z*Math.sin(2*Z)+(n.cinema?.008*Math.sin(be*2.1):0)}v.lookAt(b.tx,b.target,b.tz),T.update(n,Y,b.hide)}if($){try{if($.update())return m.render($.scene,v),!0}catch(b){Be(b instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(b.message)?b.message:Es())}if($)return!1}Ae(ae);for(const b of w)b.position.copy(v.position),b.updateMatrix();v.updateMatrixWorld();const y=S(ae,v,be,e,I);return _(ae,be,y,e),P(n,v,Y,y,I),T.shadows(y.dir,y.shadow,y.day),d&&e!=="Rendah"&&be-N>(e==="Tinggi"?.1:.24)&&(d.shadowMap.needsUpdate=!0,N=be),h.position.copy(v.position),A.update(v,y,be,e,M),x&&_r.natural?x.draw(g,v,y,e,M,B.matches?0:n.turning):m.render(g,v),!I&&n.speed>.15&&(Te+=Y,U++,Te>2.4&&(d&&U/Te>46&&M<Math.min(qt.quality[e].ratio,devicePixelRatio)?(M=Math.min(qt.quality[e].ratio,devicePixelRatio,M+.08),ee()):d&&U/Te<27&&M>.64&&(M=Math.max(.64,M*.84),ee()),Te=0,U=0)),!0}await a("Memeriksa material dan jalur awal…");let Pe;const De=await Promise.race([Promise.all(wo).then(()=>!0),new Promise(Y=>Pe=window.setTimeout(()=>Y(!1),9500))]);for(clearTimeout(Pe),(!De||rc.length)&&o("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!qe(.016,0);)await r();return n.ready(),{draw:qe,studyView:K,panStudy:He,change:ue,get mode(){return $?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return $?.credits()},backend:d?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:Y}=Nf();return{blocked:Y,obstacles:Of.length,ground:kt(n.x,n.z)}},dispose(){removeEventListener("resize",ee),removeEventListener("offline",Ge),T.dispose(),g.add(T.root),$?.dispose(),g.traverse(Y=>{(Y instanceof at||Y instanceof Ir)&&(Y.geometry.dispose(),Y.material.map?.dispose(),Y.material.normalMap?.dispose(),Y.material.roughnessMap?.dispose(),Y.material.dispose())}),Qn.length=0,x?.dispose(),A.dispose(),E.shadow.dispose(),d?.dispose(),g.clear()}}}const Sg=Object.freeze(Object.defineProperty({__proto__:null,createWorld:_g},Symbol.toStringTag,{value:"Module"}));export{qh as G,vh as W,xg as e,Es as m,Sg as w};
