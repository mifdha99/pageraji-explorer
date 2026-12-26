const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-BaTvt6Vr.js","./index-pqxPFarF.js","./index-Cs7S1OPy.css","./tiles-C3HA4wig.js"])))=>i.map(i=>d[i]);
import{c as wc,N as On,S as Ln,C as Re,R as Cc,V as Kt,w as po,M as hn,F as Es,W as si,a as xt,L as Zn,H as Do,U as ci,D as Ct,B as $t,b as Mi,t as yc,d as Pc,e as ge,f as Zt,p as Lc,g as Uc,E as Dc,h as yt,P as ni,A as Ic,i as Go,j as Cn,k as Eo,l as yr,m as zi,n as Wi,o as Ts,q as Nc,r as jn,s as To,u as Oc,v as Fc,x as yi,O as Bc,y as Gc,z as Hc,G as kc,I as Vc,J as zc,K as Wc,Q as Xc,T as Kc,X as Yc,Y as qc,Z as jc,_ as $c,$ as Zc,a0 as Qc,a1 as bs,a2 as As,a3 as Xi,a4 as ho,a5 as yn,a6 as Ii,a7 as Rs,a8 as ii,a9 as Jc,aa as el,ab as tl,ac as nl,ad as ws,ae as il,af as ol,ag as rl,ah as Cs,ai as Je,aj as ys,ak as Ps,al,am as Gn,an,ao as on,ap as ct,aq as Pr,ar as oi,as as bn,at as bo,au as Ls,av as Us,aw as Ki,ax as mn,ay as sl,az as cl,aA as ll,aB as Ds,aC as Qn,aD as fl,aE as ul,aF as dl,aG as Is,aH as pl,aI as Ns,aJ as Os,aK as Ho,aL as ko,aM as Vo,aN as zo,aO as ft,aP as jr,aQ as $r,aR as Zr,aS as Qr,aT as Jr,aU as ea,aV as ta,aW as na,aX as ia,aY as oa,aZ as ra,a_ as aa,a$ as sa,b0 as ca,b1 as la,b2 as fa,b3 as ua,b4 as da,b5 as pa,b6 as ha,b7 as ma,b8 as Wo,b9 as ga,ba as _a,bb as hl,bc as va,bd as xa,be as Sa,bf as ar,bg as sr,bh as cr,bi as lr,bj as fr,bk as ur,bl as dr,bm as ml,bn as Ma,bo as gl,bp as mo,bq as _l,br as Ea,bs as Ta,bt as Ao,bu as pr,bv as hr,bw as vl,bx as Fs,by as xl,bz as Io,bA as Sl,bB as Ml,bC as Bs,bD as Ri,bE as ba,bF as Lr,bG as Aa,bH as Gs,bI as Yi,bJ as Ei,bK as Hs,bL as Gt,bM as El,bN as Tl,bO as bl,bP as Ra,bQ as Xt,bR as Al,bS as Ur,bT as Rl,bU as wl,bV as Cl,bW as yl,bX as Pl,bY as Ll,bZ as Ul,b_ as Dl,b$ as Il,c0 as Nl,c1 as Ol,c2 as Fl,c3 as Bl,c4 as Gl,c5 as Hl,c6 as Pn,c7 as ks,c8 as Dr,c9 as Rt,ca as kl,cb as Vs,cc as Vl,cd as fi,ce as xn,cf as Vt,cg as It,ch as Ge,ci as ri,cj as Dt,ck as zl,cl as Wl,cm as wt,cn as Xl,co as mr,cp as zs,cq as qi,cr as Ti,cs as Ws,ct as Bt,cu as at,cv as gr,cw as wa,cx as Sn,cy as Fn,cz as Kl,cA as Yl,cB as Gi,cC as Xs,cD as Mn,cE as ql,cF as _r,cG as Ir,cH as jl,cI as $l,cJ as Ks,cK as Zl,cL as Ql,cM as Jl,cN as Xo,cO as ef,cP as tf,cQ as nf,cR as Nr,cS as of,cT as rf,cU as af,cV as sf,cW as Ys,cX as cf,cY as lf,cZ as qs,c_ as ff,c$ as Ca,d0 as ya,d1 as Pa,d2 as uf,d3 as df,d4 as pf,d5 as Ro,d6 as hf,d7 as mf,d8 as La,d9 as Qi,da as gf,db as Nn,dc as _f,dd as vf,de as xf,df as js,dg as $s,dh as Tt,di as Ua,dj as Sf,dk as Mf,dl as Ef,dm as Da,dn as Tf,dp as vr,dq as Zs,dr as Qs,ds as bf,dt as Af,du as Rf,dv as wf,dw as Ko,dx as Ji,dy as Cf,dz as Yo,dA as yf,dB as Pf,dC as qt,dD as Ia,dE as Lf,dF as Uf,dG as Df,dH as If,dI as Nf}from"./index-pqxPFarF.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Js(){let e=null,n=!1,t=null,i=null;function o(r,a){t(r,a),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Of(e){const n=new WeakMap;function t(s,c){const l=s.array,p=s.usage,f=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,p),s.onUploadCallback();let m;if(l instanceof Float32Array)m=e.FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=e.SHORT;else if(l instanceof Uint32Array)m=e.UNSIGNED_INT;else if(l instanceof Int32Array)m=e.INT;else if(l instanceof Int8Array)m=e.BYTE;else if(l instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,c,l){const p=c.array,f=c.updateRanges;if(e.bindBuffer(l,s),f.length===0)e.bufferSubData(l,0,p);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const v=f[m];e.bufferSubData(l,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const p=n.get(s);(!p||p.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=n.get(s);if(l===void 0)n.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:o,remove:r,update:a}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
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
#endif`,au=`#define PI 3.141592653589793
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
} // validated`,su=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cu=`vec3 transformedNormal = objectNormal;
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
#endif`,lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",hu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_u=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,Au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ru=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cu=`uniform bool receiveShadow;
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
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iu=`PhysicalMaterial material;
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
#endif`,Nu=`struct PhysicalMaterial {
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
}`,Ou=`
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ku=`#if defined( USE_POINTS_UV )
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
#endif`,Yu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$u=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qu=`#ifdef USE_MORPHTARGETS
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
#endif`,Ju=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,td=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rd=`#ifdef USE_NORMALMAP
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
#endif`,ad=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ld=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ud=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,md=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Md=`float getShadowMask() {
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
}`,Ed=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Td=`#ifdef USE_SKINNING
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
#endif`,bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ad=`#ifdef USE_SKINNING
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
#endif`,Rd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pd=`#ifdef USE_TRANSMISSION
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
#endif`,Ld=`#ifdef USE_TRANSMISSION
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Od=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fd=`uniform sampler2D t2D;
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
}`,Bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vd=`#include <common>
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
}`,zd=`#if DEPTH_PACKING == 3200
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
}`,Wd=`#define DISTANCE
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
}`,Xd=`#define DISTANCE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qd=`uniform float scale;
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
}`,jd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Qd=`#define LAMBERT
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
}`,Jd=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,a0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,l0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Ff,alphahash_pars_fragment:Bf,alphamap_fragment:Gf,alphamap_pars_fragment:Hf,alphatest_fragment:kf,alphatest_pars_fragment:Vf,aomap_fragment:zf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:Kf,begin_vertex:Yf,beginnormal_vertex:qf,bsdfs:jf,iridescence_fragment:$f,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:eu,clipping_planes_vertex:tu,color_fragment:nu,color_pars_fragment:iu,color_pars_vertex:ou,color_vertex:ru,common:au,cube_uv_reflection_fragment:su,defaultnormal_vertex:cu,displacementmap_pars_vertex:lu,displacementmap_vertex:fu,emissivemap_fragment:uu,emissivemap_pars_fragment:du,colorspace_fragment:pu,colorspace_pars_fragment:hu,envmap_fragment:mu,envmap_common_pars_fragment:gu,envmap_pars_fragment:_u,envmap_pars_vertex:vu,envmap_physical_pars_fragment:yu,envmap_vertex:xu,fog_vertex:Su,fog_pars_vertex:Mu,fog_fragment:Eu,fog_pars_fragment:Tu,gradientmap_pars_fragment:bu,lightmap_pars_fragment:Au,lights_lambert_fragment:Ru,lights_lambert_pars_fragment:wu,lights_pars_begin:Cu,lights_toon_fragment:Pu,lights_toon_pars_fragment:Lu,lights_phong_fragment:Uu,lights_phong_pars_fragment:Du,lights_physical_fragment:Iu,lights_physical_pars_fragment:Nu,lights_fragment_begin:Ou,lights_fragment_maps:Fu,lights_fragment_end:Bu,logdepthbuf_fragment:Gu,logdepthbuf_pars_fragment:Hu,logdepthbuf_pars_vertex:ku,logdepthbuf_vertex:Vu,map_fragment:zu,map_pars_fragment:Wu,map_particle_fragment:Xu,map_particle_pars_fragment:Ku,metalnessmap_fragment:Yu,metalnessmap_pars_fragment:qu,morphinstance_vertex:ju,morphcolor_vertex:$u,morphnormal_vertex:Zu,morphtarget_pars_vertex:Qu,morphtarget_vertex:Ju,normal_fragment_begin:ed,normal_fragment_maps:td,normal_pars_fragment:nd,normal_pars_vertex:id,normal_vertex:od,normalmap_pars_fragment:rd,clearcoat_normal_fragment_begin:ad,clearcoat_normal_fragment_maps:sd,clearcoat_pars_fragment:cd,iridescence_pars_fragment:ld,opaque_fragment:fd,packing:ud,premultiplied_alpha_fragment:dd,project_vertex:pd,dithering_fragment:hd,dithering_pars_fragment:md,roughnessmap_fragment:gd,roughnessmap_pars_fragment:_d,shadowmap_pars_fragment:vd,shadowmap_pars_vertex:xd,shadowmap_vertex:Sd,shadowmask_pars_fragment:Md,skinbase_vertex:Ed,skinning_pars_vertex:Td,skinning_vertex:bd,skinnormal_vertex:Ad,specularmap_fragment:Rd,specularmap_pars_fragment:wd,tonemapping_fragment:Cd,tonemapping_pars_fragment:yd,transmission_fragment:Pd,transmission_pars_fragment:Ld,uv_pars_fragment:Ud,uv_pars_vertex:Dd,uv_vertex:Id,worldpos_vertex:Nd,background_vert:Od,background_frag:Fd,backgroundCube_vert:Bd,backgroundCube_frag:Gd,cube_vert:Hd,cube_frag:kd,depth_vert:Vd,depth_frag:zd,distanceRGBA_vert:Wd,distanceRGBA_frag:Xd,equirect_vert:Kd,equirect_frag:Yd,linedashed_vert:qd,linedashed_frag:jd,meshbasic_vert:$d,meshbasic_frag:Zd,meshlambert_vert:Qd,meshlambert_frag:Jd,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:o0,meshphong_frag:r0,meshphysical_vert:a0,meshphysical_frag:s0,meshtoon_vert:c0,meshtoon_frag:l0,points_vert:f0,points_frag:u0,shadow_vert:d0,shadow_frag:p0,sprite_vert:h0,sprite_frag:m0},ce={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},_n={basic:{uniforms:Xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Re(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Xt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Xt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Re(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Xt([ce.points,ce.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Xt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Xt([ce.common,ce.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Xt([ce.sprite,ce.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Xt([ce.common,ce.displacementmap,{referencePosition:{value:new ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Xt([ce.lights,ce.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};_n.physical={uniforms:Xt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const eo={r:0,b:0,g:0},Vn=new Lr,g0=new hn;function _0(e,n,t,i,o,r,a){const s=new Re(0);let c=r===!0?0:1,l,p,f=null,d=0,m=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:n).get(x)),x}function v(_){let x=!1;const R=g(_);R===null?u(s,c):R&&R.isColor&&(u(R,1),x=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(_,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===Io)?(p===void 0&&(p=new ct(new Ri(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:ba(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),Vn.copy(x.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),p.material.uniforms.envMap.value=R,p.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(Vn)),p.material.toneMapped=xt.getTransfer(R.colorSpace)!==ft,(f!==R||d!==R.version||m!==e.toneMapping)&&(p.material.needsUpdate=!0,f=R,d=R.version,m=e.toneMapping),p.layers.enableAll(),_.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new ct(new mn(2,2),new Gn({name:"BackgroundMaterial",uniforms:ba(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=xt.getTransfer(R.colorSpace)!==ft,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,f=R,d=R.version,m=e.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function u(_,x){_.getRGB(eo,Bs(e)),i.buffers.color.setClear(eo.r,eo.g,eo.b,x,a)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,x=1){s.set(_),c=x,u(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,u(s,c)},render:v,addToRenderList:h,dispose:S}}function v0(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=d(null);let r=o,a=!1;function s(M,w,L,D,N){let I=!1;const B=f(D,L,w);r!==B&&(r=B,l(r.object)),I=m(M,D,L,N),I&&g(M,D,L,N),N!==null&&n.update(N,e.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(M,w,L,D),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(N).buffer))}function c(){return e.createVertexArray()}function l(M){return e.bindVertexArray(M)}function p(M){return e.deleteVertexArray(M)}function f(M,w,L){const D=L.wireframe===!0;let N=i[M.id];N===void 0&&(N={},i[M.id]=N);let I=N[w.id];I===void 0&&(I={},N[w.id]=I);let B=I[D];return B===void 0&&(B=d(c()),I[D]=B),B}function d(M){const w=[],L=[],D=[];for(let N=0;N<t;N++)w[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:D,object:M,attributes:{},index:null}}function m(M,w,L,D){const N=r.attributes,I=w.attributes;let B=0;const z=L.getAttributes();for(const O in z)if(z[O].location>=0){const ne=N[O];let ue=I[O];if(ue===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ne===void 0||ne.attribute!==ue||ue&&ne.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(M,w,L,D){const N={},I=w.attributes;let B=0;const z=L.getAttributes();for(const O in z)if(z[O].location>=0){let ne=I[O];ne===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));const ue={};ue.attribute=ne,ne&&ne.data&&(ue.data=ne.data),N[O]=ue,B++}r.attributes=N,r.attributesNum=B,r.index=D}function v(){const M=r.newAttributes;for(let w=0,L=M.length;w<L;w++)M[w]=0}function h(M){u(M,0)}function u(M,w){const L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,D[M]===0&&(e.enableVertexAttribArray(M),D[M]=1),N[M]!==w&&(e.vertexAttribDivisor(M,w),N[M]=w)}function S(){const M=r.newAttributes,w=r.enabledAttributes;for(let L=0,D=w.length;L<D;L++)w[L]!==M[L]&&(e.disableVertexAttribArray(L),w[L]=0)}function _(M,w,L,D,N,I,B){B===!0?e.vertexAttribIPointer(M,w,L,N,I):e.vertexAttribPointer(M,w,L,D,N,I)}function x(M,w,L,D){v();const N=D.attributes,I=L.getAttributes(),B=w.defaultAttributeValues;for(const z in I){const O=I[z];if(O.location>=0){let X=N[z];if(X===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){const ne=X.normalized,ue=X.itemSize,me=n.get(X);if(me===void 0)continue;const Be=me.buffer,$=me.type,ee=me.bytesPerElement,le=$===e.INT||$===e.UNSIGNED_INT||X.gpuType===Ds;if(X.isInterleavedBufferAttribute){const ie=X.data,xe=ie.stride,Q=X.offset;if(ie.isInstancedInterleavedBuffer){for(let ae=0;ae<O.locationSize;ae++)u(O.location+ae,ie.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ae=0;ae<O.locationSize;ae++)h(O.location+ae);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let ae=0;ae<O.locationSize;ae++)_(O.location+ae,ue/O.locationSize,$,ne,xe*ee,(Q+ue/O.locationSize*ae)*ee,le)}else{if(X.isInstancedBufferAttribute){for(let ie=0;ie<O.locationSize;ie++)u(O.location+ie,X.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ie=0;ie<O.locationSize;ie++)h(O.location+ie);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let ie=0;ie<O.locationSize;ie++)_(O.location+ie,ue/O.locationSize,$,ne,ue*ee,ue/O.locationSize*ie*ee,le)}}else if(B!==void 0){const ne=B[z];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(O.location,ne);break;case 3:e.vertexAttrib3fv(O.location,ne);break;case 4:e.vertexAttrib4fv(O.location,ne);break;default:e.vertexAttrib1fv(O.location,ne)}}}}S()}function R(){P();for(const M in i){const w=i[M];for(const L in w){const D=w[L];for(const N in D)p(D[N].object),delete D[N];delete w[L]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;const w=i[M.id];for(const L in w){const D=w[L];for(const N in D)p(D[N].object),delete D[N];delete w[L]}delete i[M.id]}function T(M){for(const w in i){const L=i[w];if(L[M.id]===void 0)continue;const D=L[M.id];for(const N in D)p(D[N].object),delete D[N];delete L[M.id]}}function P(){E(),a=!0,r!==o&&(r=o,l(r.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:P,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:h,disableUnusedAttributes:S}}function x0(e,n,t){let i;function o(l){i=l}function r(l,p){e.drawArrays(i,l,p),t.update(p,i,1)}function a(l,p,f){f!==0&&(e.drawArraysInstanced(i,l,p,f),t.update(p,i,f))}function s(l,p,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,p,0,f);let m=0;for(let g=0;g<f;g++)m+=p[g];t.update(m,i,1)}function c(l,p,f,d){if(f===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],p[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,p,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=p[v]*d[v];t.update(g,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function S0(e,n,t,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const T=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(T){return!(T!==Cn&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(T){const P=T===Do&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(T!==ci&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Qn&&!P)}function c(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const p=c(l);p!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:C}}function M0(e){const n=this;let t=null,i=0,o=!1,r=!1;const a=new Cs,s=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||o;return o=d,i=f.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=p(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,v=f.clipIntersection,h=f.clipShadows,u=e.get(f);if(!o||g===null||g.length===0||r&&!h)r?p(null):l();else{const S=r?0:i,_=S*4;let x=u.clippingState||null;c.value=x,x=p(g,d,_,m);for(let R=0;R!==_;++R)x[R]=t[R];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function p(f,d,m,g){const v=f!==null?f.length:0;let h=null;if(v!==0){if(h=c.value,g!==!0||h===null){const u=m+v*4,S=d.matrixWorldInverse;s.getNormalMatrix(S),(h===null||h.length<u)&&(h=new Float32Array(u));for(let _=0,x=m;_!==v;++_,x+=4)a.copy(f[_]).applyMatrix4(S,s),a.normal.toArray(h,x),h[x+3]=a.constant}c.value=h,c.needsUpdate=!0}return n.numPlanes=v,n.numIntersection=0,h}}function E0(e){let n=new WeakMap;function t(a,s){return s===pr?a.mapping=Yi:s===hr&&(a.mapping=Ei),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===pr||s===hr)if(n.has(a)){const c=n.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new vl(c.height);return l.fromEquirectangularTexture(e,a),n.set(a,l),a.addEventListener("dispose",o),t(l.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const gi=4,Na=[.125,.215,.35,.446,.526,.582],$n=20,qo=new Hs,Oa=new Re;let jo=null,$o=0,Zo=0,Qo=!1;const Yn=(1+Math.sqrt(5))/2,di=1/Yn,Fa=[new ge(-Yn,di,0),new ge(Yn,di,0),new ge(-di,0,Yn),new ge(di,0,Yn),new ge(0,Yn,-di),new ge(0,Yn,di),new ge(-1,1,-1),new ge(1,1,-1),new ge(-1,1,1),new ge(1,1,1)],T0=new ge;class Ba{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100,r={}){const{size:a=256,position:s=T0}=r;jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,o,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ka(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ha(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(jo,$o,Zo),this._renderer.xr.enabled=Qo,n.scissorTest=!1,to(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Yi||n.mapping===Ei?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Do,format:Cn,colorSpace:Zt,depthBuffer:!1},o=Ga(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ga(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=A0(r,n,t)}return o}_compileMaterial(n){const t=new ct(this._lodPlanes[0],n);this._renderer.compile(t,qo)}_sceneToCubeUV(n,t,i,o,r){const c=new ni(90,1,t,i),l=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Oa),f.toneMapping=On,f.autoClear=!1;const g=new Gt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),v=new ct(new Ri,g);let h=!1;const u=n.background;u?u.isColor&&(g.color.copy(u),n.background=null,h=!0):(g.color.copy(Oa),h=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+p[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+p[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+p[S]));const x=this._cubeSize;to(o,_*x,S>2?x:0,x,x),f.setRenderTarget(o),h&&f.render(v,c),f.render(n,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=m,f.autoClear=d,n.background=u}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===Yi||n.mapping===Ei;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ka()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ha());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;to(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,qo)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Fa[(o-r-1)%Fa.length];this._blur(n,r-1,r,a,s)}t.autoClear=i}_blur(n,t,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,i,o,"latitudinal",r),this._halfBlur(a,n,i,i,o,"longitudinal",r)}_halfBlur(n,t,i,o,r,a,s){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,f=new ct(this._lodPlanes[o],l),d=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*$n-1),v=r/g,h=isFinite(r)?1+Math.floor(p*v):$n;h>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${$n}`);const u=[];let S=0;for(let T=0;T<$n;++T){const P=T/v,E=Math.exp(-P*P/2);u.push(E),T===0?S+=E:T<h&&(S+=2*E)}for(let T=0;T<u.length;T++)u[T]=u[T]/S;d.envMap.value=n.texture,d.samples.value=h,d.weights.value=u,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;const x=this._sizeLods[o],R=3*x*(o>_-gi?o-_+gi:0),C=4*(this._cubeSize-x);to(t,R,C,3*x,2*x),c.setRenderTarget(t),c.render(f,qo)}}function b0(e){const n=[],t=[],i=[];let o=e;const r=e-gi+1+Na.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);t.push(s);let c=1/s;a>e-gi?c=Na[a-e+gi-1]:a===0&&(c=0),i.push(c);const l=1/(s-2),p=-l,f=1+l,d=[p,p,f,p,f,f,p,p,f,f,p,f],m=6,g=6,v=3,h=2,u=1,S=new Float32Array(v*g*m),_=new Float32Array(h*g*m),x=new Float32Array(u*g*m);for(let C=0;C<m;C++){const T=C%3*2/3-1,P=C>2?0:-1,E=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];S.set(E,v*g*C),_.set(d,h*g*C);const M=[C,C,C,C,C,C];x.set(M,u*g*C)}const R=new an;R.setAttribute("position",new on(S,v)),R.setAttribute("uv",new on(_,h)),R.setAttribute("faceIndex",new on(x,u)),n.push(R),o>gi&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Ga(e,n,t){const i=new si(e,n,t);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function A0(e,n,t){const i=new Float32Array($n),o=new ge(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Or(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ha(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Or(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function ka(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Or(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Or(){return`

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
	`}function R0(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const c=s.mapping,l=c===pr||c===hr,p=c===Yi||c===Ei;if(l||p){let f=n.get(s);const d=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return t===null&&(t=new Ba(e)),f=l?t.fromEquirectangular(s,f):t.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,n.set(s,f),f.texture;if(f!==void 0)return f.texture;{const m=s.image;return l&&m&&m.height>0||p&&m&&o(m)?(t===null&&(t=new Ba(e)),f=l?t.fromEquirectangular(s):t.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,n.set(s,f),s.addEventListener("dispose",r),f.texture):null}}}return s}function o(s){let c=0;const l=6;for(let p=0;p<l;p++)s[p]!==void 0&&c++;return c===l}function r(s){const c=s.target;c.removeEventListener("dispose",r);const l=n.get(c);l!==void 0&&(n.delete(c),l.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function w0(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&po("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function C0(e,n,t,i){const o={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&n.remove(d.index);for(const g in d.attributes)n.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete o[d.id];const m=r.get(d);m&&(n.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(f,d){return o[d.id]===!0||(d.addEventListener("dispose",a),o[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const m in d)n.update(d[m],e.ARRAY_BUFFER)}function l(f){const d=[],m=f.index,g=f.attributes.position;let v=0;if(m!==null){const S=m.array;v=m.version;for(let _=0,x=S.length;_<x;_+=3){const R=S[_+0],C=S[_+1],T=S[_+2];d.push(R,C,C,T,T,R)}}else if(g!==void 0){const S=g.array;v=g.version;for(let _=0,x=S.length/3-1;_<x;_+=3){const R=_+0,C=_+1,T=_+2;d.push(R,C,C,T,T,R)}}else return;const h=new(bl(d)?El:Tl)(d,1);h.version=v;const u=r.get(f);u&&n.remove(u),r.set(f,h)}function p(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:s,update:c,getWireframeAttribute:p}}function y0(e,n,t){let i;function o(d){i=d}let r,a;function s(d){r=d.type,a=d.bytesPerElement}function c(d,m){e.drawElements(i,m,r,d*a),t.update(m,i,1)}function l(d,m,g){g!==0&&(e.drawElementsInstanced(i,m,r,d*a,g),t.update(m,i,g))}function p(d,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let h=0;for(let u=0;u<g;u++)h+=m[u];t.update(h,i,1)}function f(d,m,g,v){if(g===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<d.length;u++)l(d[u]/a,m[u],v[u]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,g);let u=0;for(let S=0;S<g;S++)u+=m[S]*v[S];t.update(u,i,1)}}this.setMode=o,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=p,this.renderMultiDrawInstances=f}function P0(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function L0(e,n,t){const i=new WeakMap,o=new Kt;function r(a,s,c){const l=a.morphTargetInfluences,p=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=p!==void 0?p.length:0;let d=i.get(s);if(d===void 0||d.count!==f){let E=function(){T.dispose(),i.delete(s),s.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],S=s.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=s.attributes.position.count*_,R=1;x>n.maxTextureSize&&(R=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const C=new Float32Array(x*R*4*f),T=new Fs(C,x,R,f);T.type=Qn,T.needsUpdate=!0;const P=_*4;for(let M=0;M<f;M++){const w=h[M],L=u[M],D=S[M],N=x*R*4*M;for(let I=0;I<w.count;I++){const B=I*P;m===!0&&(o.fromBufferAttribute(w,I),C[N+B+0]=o.x,C[N+B+1]=o.y,C[N+B+2]=o.z,C[N+B+3]=0),g===!0&&(o.fromBufferAttribute(L,I),C[N+B+4]=o.x,C[N+B+5]=o.y,C[N+B+6]=o.z,C[N+B+7]=0),v===!0&&(o.fromBufferAttribute(D,I),C[N+B+8]=o.x,C[N+B+9]=o.y,C[N+B+10]=o.z,C[N+B+11]=D.itemSize===4?o.w:1)}}d={count:f,texture:T,size:new yt(x,R)},i.set(s,d),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];const g=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function U0(e,n,t,i){let o=new WeakMap;function r(c){const l=i.render.frame,p=c.geometry,f=n.get(c,p);if(o.get(f)!==l&&(n.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),o.get(c)!==l&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==l&&(d.update(),o.set(d,l))}return f}function a(){o=new WeakMap}function s(c){const l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const ec=new Ki,Va=new Ts(1,1),tc=new Fs,nc=new Il,ic=new Dl,za=[],Wa=[],Xa=new Float32Array(16),Ka=new Float32Array(9),Ya=new Float32Array(4);function wi(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let r=za[o];if(r===void 0&&(r=new Float32Array(o),za[o]=r),n!==0){i.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(r,s)}return r}function Pt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function No(e,n){let t=Wa[n];t===void 0&&(t=new Int32Array(n),Wa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function D0(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function I0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Pt(t,n))return;e.uniform2fv(this.addr,n),Lt(t,n)}}function N0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Pt(t,n))return;e.uniform3fv(this.addr,n),Lt(t,n)}}function O0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Pt(t,n))return;e.uniform4fv(this.addr,n),Lt(t,n)}}function F0(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Pt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Lt(t,n)}else{if(Pt(t,i))return;Ya.set(i),e.uniformMatrix2fv(this.addr,!1,Ya),Lt(t,i)}}function B0(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Pt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Lt(t,n)}else{if(Pt(t,i))return;Ka.set(i),e.uniformMatrix3fv(this.addr,!1,Ka),Lt(t,i)}}function G0(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Pt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Lt(t,n)}else{if(Pt(t,i))return;Xa.set(i),e.uniformMatrix4fv(this.addr,!1,Xa),Lt(t,i)}}function H0(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function k0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Pt(t,n))return;e.uniform2iv(this.addr,n),Lt(t,n)}}function V0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Pt(t,n))return;e.uniform3iv(this.addr,n),Lt(t,n)}}function z0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Pt(t,n))return;e.uniform4iv(this.addr,n),Lt(t,n)}}function W0(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function X0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Pt(t,n))return;e.uniform2uiv(this.addr,n),Lt(t,n)}}function K0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Pt(t,n))return;e.uniform3uiv(this.addr,n),Lt(t,n)}}function Y0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Pt(t,n))return;e.uniform4uiv(this.addr,n),Lt(t,n)}}function q0(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(Va.compareFunction=ws,r=Va):r=ec,t.setTexture2D(n||r,o)}function j0(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||nc,o)}function $0(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||ic,o)}function Z0(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||tc,o)}function Q0(e){switch(e){case 5126:return D0;case 35664:return I0;case 35665:return N0;case 35666:return O0;case 35674:return F0;case 35675:return B0;case 35676:return G0;case 5124:case 35670:return H0;case 35667:case 35671:return k0;case 35668:case 35672:return V0;case 35669:case 35673:return z0;case 5125:return W0;case 36294:return X0;case 36295:return K0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return Z0}}function J0(e,n){e.uniform1fv(this.addr,n)}function ep(e,n){const t=wi(n,this.size,2);e.uniform2fv(this.addr,t)}function tp(e,n){const t=wi(n,this.size,3);e.uniform3fv(this.addr,t)}function np(e,n){const t=wi(n,this.size,4);e.uniform4fv(this.addr,t)}function ip(e,n){const t=wi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function op(e,n){const t=wi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function rp(e,n){const t=wi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function ap(e,n){e.uniform1iv(this.addr,n)}function sp(e,n){e.uniform2iv(this.addr,n)}function cp(e,n){e.uniform3iv(this.addr,n)}function lp(e,n){e.uniform4iv(this.addr,n)}function fp(e,n){e.uniform1uiv(this.addr,n)}function up(e,n){e.uniform2uiv(this.addr,n)}function dp(e,n){e.uniform3uiv(this.addr,n)}function pp(e,n){e.uniform4uiv(this.addr,n)}function hp(e,n,t){const i=this.cache,o=n.length,r=No(t,o);Pt(i,r)||(e.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)t.setTexture2D(n[a]||ec,r[a])}function mp(e,n,t){const i=this.cache,o=n.length,r=No(t,o);Pt(i,r)||(e.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)t.setTexture3D(n[a]||nc,r[a])}function gp(e,n,t){const i=this.cache,o=n.length,r=No(t,o);Pt(i,r)||(e.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)t.setTextureCube(n[a]||ic,r[a])}function _p(e,n,t){const i=this.cache,o=n.length,r=No(t,o);Pt(i,r)||(e.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==o;++a)t.setTexture2DArray(n[a]||tc,r[a])}function vp(e){switch(e){case 5126:return J0;case 35664:return ep;case 35665:return tp;case 35666:return np;case 35674:return ip;case 35675:return op;case 35676:return rp;case 5124:case 35670:return ap;case 35667:case 35671:return sp;case 35668:case 35672:return cp;case 35669:case 35673:return lp;case 5125:return fp;case 36294:return up;case 36295:return dp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return _p}}class xp{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Q0(t.type)}}class Sp{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vp(t.type)}}class Mp{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(n,t[s.id],i)}}}const Jo=/(\w+)(\])?(\[|\.)?/g;function qa(e,n){e.seq.push(n),e.map[n.id]=n}function Ep(e,n,t){const i=e.name,o=i.length;for(Jo.lastIndex=0;;){const r=Jo.exec(i),a=Jo.lastIndex;let s=r[1];const c=r[2]==="]",l=r[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===o){qa(t,l===void 0?new xp(s,e,n):new Sp(s,e,n));break}else{let f=t.map[s];f===void 0&&(f=new Mp(s),qa(t,f)),t=f}}}class go{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=n.getActiveUniform(t,o),a=n.getUniformLocation(t,r.name);Ep(r,a,this)}}setValue(n,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let r=0,a=t.length;r!==a;++r){const s=t[r],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,r=n.length;o!==r;++o){const a=n[o];a.id in t&&i.push(a)}return i}}function ja(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Tp=37297;let bp=0;function Ap(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const $a=new Je;function Rp(e){xt._getMatrix($a,xt.workingColorSpace,e);const n=`mat3( ${$a.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(e)){case Gs:return[n,"LinearTransferOETF"];case ft:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Za(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=e.getShaderInfoLog(n).trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+Ap(e.getShaderSource(n),a)}else return o}function wp(e,n){const t=Rp(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cp(e,n){let t;switch(n){case Ul:t="Linear";break;case Ll:t="Reinhard";break;case Pl:t="Cineon";break;case yl:t="ACESFilmic";break;case Cl:t="AgX";break;case wl:t="Neutral";break;case Rl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const no=new ge;function yp(){xt.getLuminanceCoefficients(no);const e=no.x.toFixed(4),n=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ni).join(`
`)}function Lp(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Up(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=e.getActiveAttrib(n,o),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[a]={type:r.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Ni(e){return e!==""}function Qa(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ja(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function xr(e){return e.replace(Dp,Np)}const Ip=new Map;function Np(e,n){let t=ze[n];if(t===void 0){const i=Ip.get(n);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return xr(t)}const Op=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function es(e){return e.replace(Op,Fp)}function Fp(e,n,t,i){let o="";for(let r=parseInt(n);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function ts(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function Bp(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Pr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ur?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===bn&&(n="SHADOWMAP_TYPE_VSM"),n}function Gp(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Yi:case Ei:n="ENVMAP_TYPE_CUBE";break;case Io:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Hp(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ei:n="ENVMAP_MODE_REFRACTION";break}return n}function kp(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Bl:n="ENVMAP_BLENDING_MULTIPLY";break;case Fl:n="ENVMAP_BLENDING_MIX";break;case Ol:n="ENVMAP_BLENDING_ADD";break}return n}function Vp(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zp(e,n,t,i){const o=e.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=Bp(t),l=Gp(t),p=Hp(t),f=kp(t),d=Vp(t),m=Pp(t),g=Lp(r),v=o.createProgram();let h,u,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ni).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ni).join(`
`),u.length>0&&(u+=`
`)):(h=[ts(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ni).join(`
`),u=[ts(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?ze.tonemapping_pars_fragment:"",t.toneMapping!==On?Cp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,wp("linearToOutputTexel",t.outputColorSpace),yp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ni).join(`
`)),a=xr(a),a=Qa(a,t),a=Ja(a,t),s=xr(s),s=Qa(s,t),s=Ja(s,t),a=es(a),s=es(s),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",t.glslVersion===Ra?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ra?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=S+h+a,x=S+u+s,R=ja(o,o.VERTEX_SHADER,_),C=ja(o,o.FRAGMENT_SHADER,x);o.attachShader(v,R),o.attachShader(v,C),t.index0AttributeName!==void 0?o.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function T(w){if(e.debug.checkShaderErrors){const L=o.getProgramInfoLog(v).trim(),D=o.getShaderInfoLog(R).trim(),N=o.getShaderInfoLog(C).trim();let I=!0,B=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,v,R,C);else{const z=Za(o,R,"vertex"),O=Za(o,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+z+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(B=!1);B&&(w.diagnostics={runnable:I,programLog:L,vertexShader:{log:D,prefix:h},fragmentShader:{log:N,prefix:u}})}o.deleteShader(R),o.deleteShader(C),P=new go(o,v),E=Up(o,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(v,Tp)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bp++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let Wp=0;class Xp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Kp(n),t.set(n,i)),i}}class Kp{constructor(n){this.id=Wp++,this.code=n,this.usedTimes=0}}function Yp(e,n,t,i,o,r,a){const s=new Al,c=new Xp,l=new Set,p=[],f=o.logarithmicDepthBuffer,d=o.vertexTextures;let m=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function h(E,M,w,L,D){const N=L.fog,I=D.geometry,B=E.isMeshStandardMaterial?L.environment:null,z=(E.isMeshStandardMaterial?t:n).get(E.envMap||B),O=z&&z.mapping===Io?z.image.height:null,X=g[E.type];E.precision!==null&&(m=o.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ne=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ue=ne!==void 0?ne.length:0;let me=0;I.morphAttributes.position!==void 0&&(me=1),I.morphAttributes.normal!==void 0&&(me=2),I.morphAttributes.color!==void 0&&(me=3);let Be,$,ee,le;if(X){const ot=_n[X];Be=ot.vertexShader,$=ot.fragmentShader}else Be=E.vertexShader,$=E.fragmentShader,c.update(E),ee=c.getVertexShaderID(E),le=c.getFragmentShaderID(E);const ie=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),Q=D.isInstancedMesh===!0,ae=D.isBatchedMesh===!0,ke=!!E.map,Ae=!!E.matcap,be=!!z,U=!!E.aoMap,je=!!E.lightMap,Ce=!!E.bumpMap,Ue=!!E.normalMap,Se=!!E.displacementMap,Ye=!!E.emissiveMap,Te=!!E.metalnessMap,A=!!E.roughnessMap,b=E.anisotropy>0,G=E.clearcoat>0,j=E.dispersion>0,Y=E.iridescence>0,q=E.sheen>0,se=E.transmission>0,re=b&&!!E.anisotropyMap,ye=G&&!!E.clearcoatMap,De=G&&!!E.clearcoatNormalMap,te=G&&!!E.clearcoatRoughnessMap,_e=Y&&!!E.iridescenceMap,Ie=Y&&!!E.iridescenceThicknessMap,Oe=q&&!!E.sheenColorMap,Me=q&&!!E.sheenRoughnessMap,qe=!!E.specularMap,We=!!E.specularColorMap,lt=!!E.specularIntensityMap,F=se&&!!E.transmissionMap,de=se&&!!E.thicknessMap,Z=!!E.gradientMap,J=!!E.alphaMap,he=E.alphaTest>0,pe=!!E.alphaHash,Ve=!!E.extensions;let gt=On;E.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(gt=e.toneMapping);const Ft={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:Be,fragmentShader:$,defines:E.defines,customVertexShaderID:ee,customFragmentShaderID:le,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:ae,batchingColor:ae&&D._colorsTexture!==null,instancing:Q,instancingColor:Q&&D.instanceColor!==null,instancingMorph:Q&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Zt,alphaToCoverage:!!E.alphaToCoverage,map:ke,matcap:Ae,envMap:be,envMapMode:be&&z.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:je,bumpMap:Ce,normalMap:Ue,displacementMap:d&&Se,emissiveMap:Ye,normalMapObjectSpace:Ue&&E.normalMapType===Ml,normalMapTangentSpace:Ue&&E.normalMapType===Sl,metalnessMap:Te,roughnessMap:A,anisotropy:b,anisotropyMap:re,clearcoat:G,clearcoatMap:ye,clearcoatNormalMap:De,clearcoatRoughnessMap:te,dispersion:j,iridescence:Y,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:q,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:qe,specularColorMap:We,specularIntensityMap:lt,transmission:se,transmissionMap:F,thicknessMap:de,gradientMap:Z,opaque:E.transparent===!1&&E.blending===mo&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:he,alphaHash:pe,combine:E.combine,mapUv:ke&&v(E.map.channel),aoMapUv:U&&v(E.aoMap.channel),lightMapUv:je&&v(E.lightMap.channel),bumpMapUv:Ce&&v(E.bumpMap.channel),normalMapUv:Ue&&v(E.normalMap.channel),displacementMapUv:Se&&v(E.displacementMap.channel),emissiveMapUv:Ye&&v(E.emissiveMap.channel),metalnessMapUv:Te&&v(E.metalnessMap.channel),roughnessMapUv:A&&v(E.roughnessMap.channel),anisotropyMapUv:re&&v(E.anisotropyMap.channel),clearcoatMapUv:ye&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:De&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(E.sheenRoughnessMap.channel),specularMapUv:qe&&v(E.specularMap.channel),specularColorMapUv:We&&v(E.specularColorMap.channel),specularIntensityMapUv:lt&&v(E.specularIntensityMap.channel),transmissionMapUv:F&&v(E.transmissionMap.channel),thicknessMapUv:de&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ue||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(ke||J),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:gt,decodeVideoTexture:ke&&E.map.isVideoTexture===!0&&xt.getTransfer(E.map.colorSpace)===ft,decodeVideoTextureEmissive:Ye&&E.emissiveMap.isVideoTexture===!0&&xt.getTransfer(E.emissiveMap.colorSpace)===ft,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ct,flipSided:E.side===$t,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ve&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&E.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function u(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)M.push(w),M.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(S(M,E),_(M,E),M.push(e.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function S(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),E.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reverseDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),E.push(s.mask)}function x(E){const M=g[E.type];let w;if(M){const L=_n[M];w=xl.clone(L.uniforms)}else w=E.uniforms;return w}function R(E,M){let w;for(let L=0,D=p.length;L<D;L++){const N=p[L];if(N.cacheKey===M){w=N,++w.usedTimes;break}}return w===void 0&&(w=new zp(e,M,E,r),p.push(w)),w}function C(E){if(--E.usedTimes===0){const M=p.indexOf(E);p[M]=p[p.length-1],p.pop(),E.destroy()}}function T(E){c.remove(E)}function P(){c.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:x,acquireProgram:R,releaseProgram:C,releaseShaderCache:T,programs:p,dispose:P}}function qp(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function o(a,s,c){e.get(a)[s]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:r}}function jp(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function ns(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function is(){const e=[];let n=0;const t=[],i=[],o=[];function r(){n=0,t.length=0,i.length=0,o.length=0}function a(f,d,m,g,v,h){let u=e[n];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:h},e[n]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=v,u.group=h),n++,u}function s(f,d,m,g,v,h){const u=a(f,d,m,g,v,h);m.transmission>0?i.push(u):m.transparent===!0?o.push(u):t.push(u)}function c(f,d,m,g,v,h){const u=a(f,d,m,g,v,h);m.transmission>0?i.unshift(u):m.transparent===!0?o.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||jp),i.length>1&&i.sort(d||ns),o.length>1&&o.sort(d||ns)}function p(){for(let f=n,d=e.length;f<d;f++){const m=e[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:s,unshift:c,finish:p,sort:l}}function $p(){let e=new WeakMap;function n(i,o){const r=e.get(i);let a;return r===void 0?(a=new is,e.set(i,[a])):o>=r.length?(a=new is,r.push(a)):a=r[o],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function Zp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ge,color:new Re};break;case"SpotLight":t={position:new ge,direction:new ge,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ge,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ge,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new ge,halfWidth:new ge,halfHeight:new ge};break}return e[n.id]=t,t}}}function Qp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Jp=0;function eh(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function th(e){const n=new Zp,t=Qp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ge);const o=new ge,r=new hn,a=new hn;function s(l){let p=0,f=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,v=0,h=0,u=0,S=0,_=0,x=0,R=0,C=0,T=0;l.sort(eh);for(let E=0,M=l.length;E<M;E++){const w=l[E],L=w.color,D=w.intensity,N=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)p+=L.r*D,f+=L.g*D,d+=L.b*D;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],D);T++}else if(w.isDirectionalLight){const B=n.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const z=w.shadow,O=t.get(w);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=w.shadow.matrix,S++}i.directional[m]=B,m++}else if(w.isSpotLight){const B=n.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(L).multiplyScalar(D),B.distance=N,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[v]=B;const z=w.shadow;if(w.map&&(i.spotLightMap[R]=w.map,R++,z.updateMatrices(w),w.castShadow&&C++),i.spotLightMatrix[v]=z.matrix,w.castShadow){const O=t.get(w);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=I,x++}v++}else if(w.isRectAreaLight){const B=n.get(w);B.color.copy(L).multiplyScalar(D),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[h]=B,h++}else if(w.isPointLight){const B=n.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const z=w.shadow,O=t.get(w);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=w.shadow.matrix,_++}i.point[g]=B,g++}else if(w.isHemisphereLight){const B=n.get(w);B.skyColor.copy(w.color).multiplyScalar(D),B.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[u]=B,u++}}h>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==h||P.hemiLength!==u||P.numDirectionalShadows!==S||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=h,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=h,P.hemiLength=u,P.numDirectionalShadows=S,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=T,i.version=Jp++)}function c(l,p){let f=0,d=0,m=0,g=0,v=0;const h=p.matrixWorldInverse;for(let u=0,S=l.length;u<S;u++){const _=l[u];if(_.isDirectionalLight){const x=i.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),f++}else if(_.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),m++}else if(_.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),a.identity(),r.copy(_.matrixWorld),r.premultiply(h),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),d++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(h),v++}}}return{setup:s,setupView:c,state:i}}function os(e){const n=new th(e),t=[],i=[];function o(p){l.camera=p,t.length=0,i.length=0}function r(p){t.push(p)}function a(p){i.push(p)}function s(){n.setup(t)}function c(p){n.setupView(t,p)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function nh(e){let n=new WeakMap;function t(o,r=0){const a=n.get(o);let s;return a===void 0?(s=new os(e),n.set(o,[s])):r>=a.length?(s=new os(e),a.push(s)):s=a[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const ih=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oh=`uniform sampler2D shadow_pass;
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
}`;function rh(e,n,t){let i=new Es;const o=new yt,r=new yt,a=new Kt,s=new ys({depthPacking:Ps}),c=new al,l={},p=t.maxTextureSize,f={[Mi]:$t,[$t]:Mi,[Ct]:Ct},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ih,fragmentShader:oh}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ct(g,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let u=this.type;this.render=function(C,T,P){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||C.length===0)return;const E=e.getRenderTarget(),M=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),L=e.state;L.setBlending(oi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=u!==bn&&this.type===bn,N=u===bn&&this.type!==bn;for(let I=0,B=C.length;I<B;I++){const z=C[I],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;o.copy(O.mapSize);const X=O.getFrameExtents();if(o.multiply(X),r.copy(O.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(r.x=Math.floor(p/X.x),o.x=r.x*X.x,O.mapSize.x=r.x),o.y>p&&(r.y=Math.floor(p/X.y),o.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||D===!0||N===!0){const ue=this.type!==bn?{minFilter:ii,magFilter:ii}:{};O.map!==null&&O.map.dispose(),O.map=new si(o.x,o.y,ue),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}e.setRenderTarget(O.map),e.clear();const ne=O.getViewportCount();for(let ue=0;ue<ne;ue++){const me=O.getViewport(ue);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),L.viewport(a),O.updateMatrices(z,ue),i=O.getFrustum(),x(T,P,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===bn&&S(O,P),O.needsUpdate=!1}u=this.type,h.needsUpdate=!1,e.setRenderTarget(E,M,w)};function S(C,T){const P=n.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new si(o.x,o.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(T,null,P,d,v,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(T,null,P,m,v,null)}function _(C,T,P,E){let M=null;const w=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)M=w;else if(M=P.isPointLight===!0?c:s,e.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=M.uuid,D=T.uuid;let N=l[L];N===void 0&&(N={},l[L]=N);let I=N[D];I===void 0&&(I=M.clone(),N[D]=I,T.addEventListener("dispose",R)),M=I}if(M.visible=T.visible,M.wireframe=T.wireframe,E===bn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=e.properties.get(M);L.light=P}return M}function x(C,T,P,E,M){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===bn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const D=n.update(C),N=C.material;if(Array.isArray(N)){const I=D.groups;for(let B=0,z=I.length;B<z;B++){const O=I[B],X=N[O.materialIndex];if(X&&X.visible){const ne=_(C,X,E,M);C.onBeforeShadow(e,C,T,P,D,ne,O),e.renderBufferDirect(P,null,D,ne,C,O),C.onAfterShadow(e,C,T,P,D,ne,O)}}}else if(N.visible){const I=_(C,N,E,M);C.onBeforeShadow(e,C,T,P,D,I,null),e.renderBufferDirect(P,null,D,I,C,null),C.onAfterShadow(e,C,T,P,D,I,null)}}const L=C.children;for(let D=0,N=L.length;D<N;D++)x(L[D],T,P,E,M)}function R(C){C.target.removeEventListener("dispose",R);for(const P in l){const E=l[P],M=C.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const ah={[dr]:ur,[fr]:sr,[lr]:ar,[To]:cr,[ur]:dr,[sr]:fr,[ar]:lr,[cr]:To};function sh(e,n){function t(){let F=!1;const de=new Kt;let Z=null;const J=new Kt(0,0,0,0);return{setMask:function(he){Z!==he&&!F&&(e.colorMask(he,he,he,he),Z=he)},setLocked:function(he){F=he},setClear:function(he,pe,Ve,gt,Ft){Ft===!0&&(he*=gt,pe*=gt,Ve*=gt),de.set(he,pe,Ve,gt),J.equals(de)===!1&&(e.clearColor(he,pe,Ve,gt),J.copy(de))},reset:function(){F=!1,Z=null,J.set(-1,0,0,0)}}}function i(){let F=!1,de=!1,Z=null,J=null,he=null;return{setReversed:function(pe){if(de!==pe){const Ve=n.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),de=pe;const gt=he;he=null,this.setClear(gt)}},getReversed:function(){return de},setTest:function(pe){pe?ie(e.DEPTH_TEST):xe(e.DEPTH_TEST)},setMask:function(pe){Z!==pe&&!F&&(e.depthMask(pe),Z=pe)},setFunc:function(pe){if(de&&(pe=ah[pe]),J!==pe){switch(pe){case dr:e.depthFunc(e.NEVER);break;case ur:e.depthFunc(e.ALWAYS);break;case fr:e.depthFunc(e.LESS);break;case To:e.depthFunc(e.LEQUAL);break;case lr:e.depthFunc(e.EQUAL);break;case cr:e.depthFunc(e.GEQUAL);break;case sr:e.depthFunc(e.GREATER);break;case ar:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}J=pe}},setLocked:function(pe){F=pe},setClear:function(pe){he!==pe&&(de&&(pe=1-pe),e.clearDepth(pe),he=pe)},reset:function(){F=!1,Z=null,J=null,he=null,de=!1}}}function o(){let F=!1,de=null,Z=null,J=null,he=null,pe=null,Ve=null,gt=null,Ft=null;return{setTest:function(ot){F||(ot?ie(e.STENCIL_TEST):xe(e.STENCIL_TEST))},setMask:function(ot){de!==ot&&!F&&(e.stencilMask(ot),de=ot)},setFunc:function(ot,sn,En){(Z!==ot||J!==sn||he!==En)&&(e.stencilFunc(ot,sn,En),Z=ot,J=sn,he=En)},setOp:function(ot,sn,En){(pe!==ot||Ve!==sn||gt!==En)&&(e.stencilOp(ot,sn,En),pe=ot,Ve=sn,gt=En)},setLocked:function(ot){F=ot},setClear:function(ot){Ft!==ot&&(e.clearStencil(ot),Ft=ot)},reset:function(){F=!1,de=null,Z=null,J=null,he=null,pe=null,Ve=null,gt=null,Ft=null}}}const r=new t,a=new i,s=new o,c=new WeakMap,l=new WeakMap;let p={},f={},d=new WeakMap,m=[],g=null,v=!1,h=null,u=null,S=null,_=null,x=null,R=null,C=null,T=new Re(0,0,0),P=0,E=!1,M=null,w=null,L=null,D=null,N=null;const I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,z=0;const O=e.getParameter(e.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=z>=2);let X=null,ne={};const ue=e.getParameter(e.SCISSOR_BOX),me=e.getParameter(e.VIEWPORT),Be=new Kt().fromArray(ue),$=new Kt().fromArray(me);function ee(F,de,Z,J){const he=new Uint8Array(4),pe=e.createTexture();e.bindTexture(F,pe),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ve=0;Ve<Z;Ve++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(de,0,e.RGBA,1,1,J,0,e.RGBA,e.UNSIGNED_BYTE,he):e.texImage2D(de+Ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,he);return pe}const le={};le[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ie(e.DEPTH_TEST),a.setFunc(To),Ce(!1),Ue(Ma),ie(e.CULL_FACE),U(oi);function ie(F){p[F]!==!0&&(e.enable(F),p[F]=!0)}function xe(F){p[F]!==!1&&(e.disable(F),p[F]=!1)}function Q(F,de){return f[F]!==de?(e.bindFramebuffer(F,de),f[F]=de,F===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=de),F===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=de),!0):!1}function ae(F,de){let Z=m,J=!1;if(F){Z=d.get(de),Z===void 0&&(Z=[],d.set(de,Z));const he=F.textures;if(Z.length!==he.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let pe=0,Ve=he.length;pe<Ve;pe++)Z[pe]=e.COLOR_ATTACHMENT0+pe;Z.length=he.length,J=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,J=!0);J&&e.drawBuffers(Z)}function ke(F){return g!==F?(e.useProgram(F),g=F,!0):!1}const Ae={[yi]:e.FUNC_ADD,[Fc]:e.FUNC_SUBTRACT,[Oc]:e.FUNC_REVERSE_SUBTRACT};Ae[Gl]=e.MIN,Ae[Hl]=e.MAX;const be={[Qc]:e.ZERO,[Zc]:e.ONE,[$c]:e.SRC_COLOR,[jc]:e.SRC_ALPHA,[qc]:e.SRC_ALPHA_SATURATE,[Yc]:e.DST_COLOR,[Kc]:e.DST_ALPHA,[Xc]:e.ONE_MINUS_SRC_COLOR,[Wc]:e.ONE_MINUS_SRC_ALPHA,[zc]:e.ONE_MINUS_DST_COLOR,[Vc]:e.ONE_MINUS_DST_ALPHA,[kc]:e.CONSTANT_COLOR,[Hc]:e.ONE_MINUS_CONSTANT_COLOR,[Gc]:e.CONSTANT_ALPHA,[Bc]:e.ONE_MINUS_CONSTANT_ALPHA};function U(F,de,Z,J,he,pe,Ve,gt,Ft,ot){if(F===oi){v===!0&&(xe(e.BLEND),v=!1);return}if(v===!1&&(ie(e.BLEND),v=!0),F!==_l){if(F!==h||ot!==E){if((u!==yi||x!==yi)&&(e.blendEquation(e.FUNC_ADD),u=yi,x=yi),ot)switch(F){case mo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ao:e.blendFunc(e.ONE,e.ONE);break;case Ta:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ea:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case mo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ao:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ta:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ea:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,_=null,R=null,C=null,T.set(0,0,0),P=0,h=F,E=ot}return}he=he||de,pe=pe||Z,Ve=Ve||J,(de!==u||he!==x)&&(e.blendEquationSeparate(Ae[de],Ae[he]),u=de,x=he),(Z!==S||J!==_||pe!==R||Ve!==C)&&(e.blendFuncSeparate(be[Z],be[J],be[pe],be[Ve]),S=Z,_=J,R=pe,C=Ve),(gt.equals(T)===!1||Ft!==P)&&(e.blendColor(gt.r,gt.g,gt.b,Ft),T.copy(gt),P=Ft),h=F,E=!1}function je(F,de){F.side===Ct?xe(e.CULL_FACE):ie(e.CULL_FACE);let Z=F.side===$t;de&&(Z=!Z),Ce(Z),F.blending===mo&&F.transparent===!1?U(oi):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const J=F.stencilWrite;s.setTest(J),J&&(s.setMask(F.stencilWriteMask),s.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),s.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(F){M!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),M=F)}function Ue(F){F!==ml?(ie(e.CULL_FACE),F!==w&&(F===Ma?e.cullFace(e.BACK):F===gl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xe(e.CULL_FACE),w=F}function Se(F){F!==L&&(B&&e.lineWidth(F),L=F)}function Ye(F,de,Z){F?(ie(e.POLYGON_OFFSET_FILL),(D!==de||N!==Z)&&(e.polygonOffset(de,Z),D=de,N=Z)):xe(e.POLYGON_OFFSET_FILL)}function Te(F){F?ie(e.SCISSOR_TEST):xe(e.SCISSOR_TEST)}function A(F){F===void 0&&(F=e.TEXTURE0+I-1),X!==F&&(e.activeTexture(F),X=F)}function b(F,de,Z){Z===void 0&&(X===null?Z=e.TEXTURE0+I-1:Z=X);let J=ne[Z];J===void 0&&(J={type:void 0,texture:void 0},ne[Z]=J),(J.type!==F||J.texture!==de)&&(X!==Z&&(e.activeTexture(Z),X=Z),e.bindTexture(F,de||le[F]),J.type=F,J.texture=de)}function G(){const F=ne[X];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{e.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{e.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{e.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{e.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{e.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{e.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{e.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{e.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{e.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{e.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(F){Be.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Be.copy(F))}function Me(F){$.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function qe(F,de){let Z=l.get(de);Z===void 0&&(Z=new WeakMap,l.set(de,Z));let J=Z.get(F);J===void 0&&(J=e.getUniformBlockIndex(de,F.name),Z.set(F,J))}function We(F,de){const J=l.get(de).get(F);c.get(de)!==J&&(e.uniformBlockBinding(de,J,F.__bindingPointIndex),c.set(de,J))}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),p={},X=null,ne={},f={},d=new WeakMap,m=[],g=null,v=!1,h=null,u=null,S=null,_=null,x=null,R=null,C=null,T=new Re(0,0,0),P=0,E=!1,M=null,w=null,L=null,D=null,N=null,Be.set(0,0,e.canvas.width,e.canvas.height),$.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:ie,disable:xe,bindFramebuffer:Q,drawBuffers:ae,useProgram:ke,setBlending:U,setMaterial:je,setFlipSided:Ce,setCullFace:Ue,setLineWidth:Se,setPolygonOffset:Ye,setScissorTest:Te,activeTexture:A,bindTexture:b,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:Y,texImage2D:_e,texImage3D:Ie,updateUBOMapping:qe,uniformBlockBinding:We,texStorage2D:De,texStorage3D:te,texSubImage2D:q,texSubImage3D:se,compressedTexSubImage2D:re,compressedTexSubImage3D:ye,scissor:Oe,viewport:Me,reset:lt}}function ch(e,n,t,i,o,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,p=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):Nl("canvas")}function v(A,b,G){let j=1;const Y=Te(A);if((Y.width>G||Y.height>G)&&(j=G/Math.max(Y.width,Y.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const q=Math.floor(j*Y.width),se=Math.floor(j*Y.height);f===void 0&&(f=g(q,se));const re=b?g(q,se):f;return re.width=q,re.height=se,re.getContext("2d").drawImage(A,0,0,q,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+q+"x"+se+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function h(A){return A.generateMipmaps}function u(A){e.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(A,b,G,j,Y=!1){if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=b;if(b===e.RED&&(G===e.FLOAT&&(q=e.R32F),G===e.HALF_FLOAT&&(q=e.R16F),G===e.UNSIGNED_BYTE&&(q=e.R8)),b===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.R8UI),G===e.UNSIGNED_SHORT&&(q=e.R16UI),G===e.UNSIGNED_INT&&(q=e.R32UI),G===e.BYTE&&(q=e.R8I),G===e.SHORT&&(q=e.R16I),G===e.INT&&(q=e.R32I)),b===e.RG&&(G===e.FLOAT&&(q=e.RG32F),G===e.HALF_FLOAT&&(q=e.RG16F),G===e.UNSIGNED_BYTE&&(q=e.RG8)),b===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.RG8UI),G===e.UNSIGNED_SHORT&&(q=e.RG16UI),G===e.UNSIGNED_INT&&(q=e.RG32UI),G===e.BYTE&&(q=e.RG8I),G===e.SHORT&&(q=e.RG16I),G===e.INT&&(q=e.RG32I)),b===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.RGB8UI),G===e.UNSIGNED_SHORT&&(q=e.RGB16UI),G===e.UNSIGNED_INT&&(q=e.RGB32UI),G===e.BYTE&&(q=e.RGB8I),G===e.SHORT&&(q=e.RGB16I),G===e.INT&&(q=e.RGB32I)),b===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),G===e.UNSIGNED_INT&&(q=e.RGBA32UI),G===e.BYTE&&(q=e.RGBA8I),G===e.SHORT&&(q=e.RGBA16I),G===e.INT&&(q=e.RGBA32I)),b===e.RGB&&G===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),b===e.RGBA){const se=Y?Gs:xt.getTransfer(j);G===e.FLOAT&&(q=e.RGBA32F),G===e.HALF_FLOAT&&(q=e.RGBA16F),G===e.UNSIGNED_BYTE&&(q=se===ft?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&n.get("EXT_color_buffer_float"),q}function x(A,b){let G;return A?b===null||b===Wi||b===zi?G=e.DEPTH24_STENCIL8:b===Qn?G=e.DEPTH32F_STENCIL8:b===bo&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===zi?G=e.DEPTH_COMPONENT24:b===Qn?G=e.DEPTH_COMPONENT32F:b===bo&&(G=e.DEPTH_COMPONENT16),G}function R(A,b){return h(A)===!0||A.isFramebufferTexture&&A.minFilter!==ii&&A.minFilter!==yn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){const b=A.target;b.removeEventListener("dispose",C),P(b),b.isVideoTexture&&p.delete(b)}function T(A){const b=A.target;b.removeEventListener("dispose",T),M(b)}function P(A){const b=i.get(A);if(b.__webglInit===void 0)return;const G=A.source,j=d.get(G);if(j){const Y=j[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&E(A),Object.keys(j).length===0&&d.delete(G)}i.remove(A)}function E(A){const b=i.get(A);e.deleteTexture(b.__webglTexture);const G=A.source,j=d.get(G);delete j[b.__cacheKey],a.memory.textures--}function M(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Y=0;Y<b.__webglFramebuffer[j].length;Y++)e.deleteFramebuffer(b.__webglFramebuffer[j][Y]);else e.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)e.deleteFramebuffer(b.__webglFramebuffer[j]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=A.textures;for(let j=0,Y=G.length;j<Y;j++){const q=i.get(G[j]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(G[j])}i.remove(A)}let w=0;function L(){w=0}function D(){const A=w;return A>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+o.maxTextures),w+=1,A}function N(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function I(A,b){const G=i.get(A);if(A.isVideoTexture&&Se(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,A,b);return}}t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function B(A,b){const G=i.get(A);if(A.version>0&&G.__version!==A.version){$(G,A,b);return}t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function z(A,b){const G=i.get(A);if(A.version>0&&G.__version!==A.version){$(G,A,b);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function O(A,b){const G=i.get(A);if(A.version>0&&G.__version!==A.version){ee(G,A,b);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}const X={[Xi]:e.REPEAT,[As]:e.CLAMP_TO_EDGE,[bs]:e.MIRRORED_REPEAT},ne={[ii]:e.NEAREST,[Rs]:e.NEAREST_MIPMAP_NEAREST,[Ii]:e.NEAREST_MIPMAP_LINEAR,[yn]:e.LINEAR,[ho]:e.LINEAR_MIPMAP_NEAREST,[Zn]:e.LINEAR_MIPMAP_LINEAR},ue={[rl]:e.NEVER,[ol]:e.ALWAYS,[il]:e.LESS,[ws]:e.LEQUAL,[nl]:e.EQUAL,[tl]:e.GEQUAL,[el]:e.GREATER,[Jc]:e.NOTEQUAL};function me(A,b){if(b.type===Qn&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===yn||b.magFilter===ho||b.magFilter===Ii||b.magFilter===Zn||b.minFilter===yn||b.minFilter===ho||b.minFilter===Ii||b.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,X[b.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,X[b.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,X[b.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,ne[b.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,ne[b.minFilter]),b.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,ue[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ii||b.minFilter!==Ii&&b.minFilter!==Zn||b.type===Qn&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Be(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));const j=b.source;let Y=d.get(j);Y===void 0&&(Y={},d.set(j,Y));const q=N(b);if(q!==A.__cacheKey){Y[q]===void 0&&(Y[q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Y[q].usedTimes++;const se=Y[A.__cacheKey];se!==void 0&&(Y[A.__cacheKey].usedTimes--,se.usedTimes===0&&E(b)),A.__cacheKey=q,A.__webglTexture=Y[q].texture}return G}function $(A,b,G){let j=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=e.TEXTURE_3D);const Y=Be(A,b),q=b.source;t.bindTexture(j,A.__webglTexture,e.TEXTURE0+G);const se=i.get(q);if(q.version!==se.__version||Y===!0){t.activeTexture(e.TEXTURE0+G);const re=xt.getPrimaries(xt.workingColorSpace),ye=b.colorSpace===jn?null:xt.getPrimaries(b.colorSpace),De=b.colorSpace===jn||re===ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let te=v(b.image,!1,o.maxTextureSize);te=Ye(b,te);const _e=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type);let Oe=_(b.internalFormat,_e,Ie,b.colorSpace,b.isVideoTexture);me(j,b);let Me;const qe=b.mipmaps,We=b.isVideoTexture!==!0,lt=se.__version===void 0||Y===!0,F=q.dataReady,de=R(b,te);if(b.isDepthTexture)Oe=x(b.format===Eo,b.type),lt&&(We?t.texStorage2D(e.TEXTURE_2D,1,Oe,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,Oe,te.width,te.height,0,_e,Ie,null));else if(b.isDataTexture)if(qe.length>0){We&&lt&&t.texStorage2D(e.TEXTURE_2D,de,Oe,qe[0].width,qe[0].height);for(let Z=0,J=qe.length;Z<J;Z++)Me=qe[Z],We?F&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Me.width,Me.height,_e,Ie,Me.data):t.texImage2D(e.TEXTURE_2D,Z,Oe,Me.width,Me.height,0,_e,Ie,Me.data);b.generateMipmaps=!1}else We?(lt&&t.texStorage2D(e.TEXTURE_2D,de,Oe,te.width,te.height),F&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,te.width,te.height,_e,Ie,te.data)):t.texImage2D(e.TEXTURE_2D,0,Oe,te.width,te.height,0,_e,Ie,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){We&&lt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,de,Oe,qe[0].width,qe[0].height,te.depth);for(let Z=0,J=qe.length;Z<J;Z++)if(Me=qe[Z],b.format!==Cn)if(_e!==null)if(We){if(F)if(b.layerUpdates.size>0){const he=Aa(Me.width,Me.height,b.format,b.type);for(const pe of b.layerUpdates){const Ve=Me.data.subarray(pe*he/Me.data.BYTES_PER_ELEMENT,(pe+1)*he/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,pe,Me.width,Me.height,1,_e,Ve)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Me.width,Me.height,te.depth,_e,Me.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Oe,Me.width,Me.height,te.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?F&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Me.width,Me.height,te.depth,_e,Ie,Me.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,Oe,Me.width,Me.height,te.depth,0,_e,Ie,Me.data)}else{We&&lt&&t.texStorage2D(e.TEXTURE_2D,de,Oe,qe[0].width,qe[0].height);for(let Z=0,J=qe.length;Z<J;Z++)Me=qe[Z],b.format!==Cn?_e!==null?We?F&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?F&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Me.width,Me.height,_e,Ie,Me.data):t.texImage2D(e.TEXTURE_2D,Z,Oe,Me.width,Me.height,0,_e,Ie,Me.data)}else if(b.isDataArrayTexture)if(We){if(lt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,de,Oe,te.width,te.height,te.depth),F)if(b.layerUpdates.size>0){const Z=Aa(te.width,te.height,b.format,b.type);for(const J of b.layerUpdates){const he=te.data.subarray(J*Z/te.data.BYTES_PER_ELEMENT,(J+1)*Z/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,_e,Ie,he)}b.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ie,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Oe,te.width,te.height,te.depth,0,_e,Ie,te.data);else if(b.isData3DTexture)We?(lt&&t.texStorage3D(e.TEXTURE_3D,de,Oe,te.width,te.height,te.depth),F&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ie,te.data)):t.texImage3D(e.TEXTURE_3D,0,Oe,te.width,te.height,te.depth,0,_e,Ie,te.data);else if(b.isFramebufferTexture){if(lt)if(We)t.texStorage2D(e.TEXTURE_2D,de,Oe,te.width,te.height);else{let Z=te.width,J=te.height;for(let he=0;he<de;he++)t.texImage2D(e.TEXTURE_2D,he,Oe,Z,J,0,_e,Ie,null),Z>>=1,J>>=1}}else if(qe.length>0){if(We&&lt){const Z=Te(qe[0]);t.texStorage2D(e.TEXTURE_2D,de,Oe,Z.width,Z.height)}for(let Z=0,J=qe.length;Z<J;Z++)Me=qe[Z],We?F&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,_e,Ie,Me):t.texImage2D(e.TEXTURE_2D,Z,Oe,_e,Ie,Me);b.generateMipmaps=!1}else if(We){if(lt){const Z=Te(te);t.texStorage2D(e.TEXTURE_2D,de,Oe,Z.width,Z.height)}F&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Ie,te)}else t.texImage2D(e.TEXTURE_2D,0,Oe,_e,Ie,te);h(b)&&u(j),se.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ee(A,b,G){if(b.image.length!==6)return;const j=Be(A,b),Y=b.source;t.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+G);const q=i.get(Y);if(Y.version!==q.__version||j===!0){t.activeTexture(e.TEXTURE0+G);const se=xt.getPrimaries(xt.workingColorSpace),re=b.colorSpace===jn?null:xt.getPrimaries(b.colorSpace),ye=b.colorSpace===jn||se===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const De=b.isCompressedTexture||b.image[0].isCompressedTexture,te=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let J=0;J<6;J++)!De&&!te?_e[J]=v(b.image[J],!0,o.maxCubemapSize):_e[J]=te?b.image[J].image:b.image[J],_e[J]=Ye(b,_e[J]);const Ie=_e[0],Oe=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),qe=_(b.internalFormat,Oe,Me,b.colorSpace),We=b.isVideoTexture!==!0,lt=q.__version===void 0||j===!0,F=Y.dataReady;let de=R(b,Ie);me(e.TEXTURE_CUBE_MAP,b);let Z;if(De){We&&lt&&t.texStorage2D(e.TEXTURE_CUBE_MAP,de,qe,Ie.width,Ie.height);for(let J=0;J<6;J++){Z=_e[J].mipmaps;for(let he=0;he<Z.length;he++){const pe=Z[he];b.format!==Cn?Oe!==null?We?F&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,Oe,pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,qe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?F&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,Oe,Me,pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,qe,pe.width,pe.height,0,Oe,Me,pe.data)}}}else{if(Z=b.mipmaps,We&&lt){Z.length>0&&de++;const J=Te(_e[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,de,qe,J.width,J.height)}for(let J=0;J<6;J++)if(te){We?F&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_e[J].width,_e[J].height,Oe,Me,_e[J].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,_e[J].width,_e[J].height,0,Oe,Me,_e[J].data);for(let he=0;he<Z.length;he++){const Ve=Z[he].image[J].image;We?F&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Ve.width,Ve.height,Oe,Me,Ve.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,qe,Ve.width,Ve.height,0,Oe,Me,Ve.data)}}else{We?F&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Oe,Me,_e[J]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Oe,Me,_e[J]);for(let he=0;he<Z.length;he++){const pe=Z[he];We?F&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Oe,Me,pe.image[J]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,qe,Oe,Me,pe.image[J])}}}h(b)&&u(e.TEXTURE_CUBE_MAP),q.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function le(A,b,G,j,Y,q){const se=r.convert(G.format,G.colorSpace),re=r.convert(G.type),ye=_(G.internalFormat,se,re,G.colorSpace),De=i.get(b),te=i.get(G);if(te.__renderTarget=b,!De.__hasExternalTextures){const _e=Math.max(1,b.width>>q),Ie=Math.max(1,b.height>>q);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,q,ye,_e,Ie,b.depth,0,se,re,null):t.texImage2D(Y,q,ye,_e,Ie,0,se,re,null)}t.bindFramebuffer(e.FRAMEBUFFER,A),Ue(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Y,te.__webglTexture,0,Ce(b)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Y,te.__webglTexture,q),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(A,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,A),b.depthBuffer){const j=b.depthTexture,Y=j&&j.isDepthTexture?j.type:null,q=x(b.stencilBuffer,Y),se=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=Ce(b);Ue(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,q,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,re,q,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,q,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,A)}else{const j=b.textures;for(let Y=0;Y<j.length;Y++){const q=j[Y],se=r.convert(q.format,q.colorSpace),re=r.convert(q.type),ye=_(q.internalFormat,se,re,q.colorSpace),De=Ce(b);G&&Ue(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,De,ye,b.width,b.height):Ue(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De,ye,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ye,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I(b.depthTexture,0);const Y=j.__webglTexture,q=Ce(b);if(b.depthTexture.format===yr)Ue(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0);else if(b.depthTexture.format===Eo)Ue(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Q(A){const b=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Y)};j.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const j=A.texture.mipmaps;j&&j.length>0?xe(b.__webglFramebuffer[0],A):xe(b.__webglFramebuffer,A)}else if(G){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=e.createRenderbuffer(),ie(b.__webglDepthbuffer[j],A,!1);else{const Y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,q)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ie(b.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,q)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(A,b,G){const j=i.get(A);b!==void 0&&le(j.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Q(A)}function ke(A){const b=A.texture,G=i.get(A),j=i.get(b);A.addEventListener("dispose",T);const Y=A.textures,q=A.isWebGLCubeRenderTarget===!0,se=Y.length>1;if(se||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=b.version,a.memory.textures++),q){G.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[re]=[];for(let ye=0;ye<b.mipmaps.length;ye++)G.__webglFramebuffer[re][ye]=e.createFramebuffer()}else G.__webglFramebuffer[re]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)G.__webglFramebuffer[re]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(se)for(let re=0,ye=Y.length;re<ye;re++){const De=i.get(Y[re]);De.__webglTexture===void 0&&(De.__webglTexture=e.createTexture(),a.memory.textures++)}if(A.samples>0&&Ue(A)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let re=0;re<Y.length;re++){const ye=Y[re];G.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[re]);const De=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),_e=_(ye.internalFormat,De,te,ye.colorSpace,A.isXRRenderTarget===!0),Ie=Ce(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie,_e,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,G.__webglColorRenderbuffer[re])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),me(e.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)le(G.__webglFramebuffer[re][ye],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye);else le(G.__webglFramebuffer[re],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);h(b)&&u(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let re=0,ye=Y.length;re<ye;re++){const De=Y[re],te=i.get(De);t.bindTexture(e.TEXTURE_2D,te.__webglTexture),me(e.TEXTURE_2D,De),le(G.__webglFramebuffer,A,De,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,0),h(De)&&u(e.TEXTURE_2D)}t.unbindTexture()}else{let re=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(re,j.__webglTexture),me(re,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)le(G.__webglFramebuffer[ye],A,b,e.COLOR_ATTACHMENT0,re,ye);else le(G.__webglFramebuffer,A,b,e.COLOR_ATTACHMENT0,re,0);h(b)&&u(re),t.unbindTexture()}A.depthBuffer&&Q(A)}function Ae(A){const b=A.textures;for(let G=0,j=b.length;G<j;G++){const Y=b[G];if(h(Y)){const q=S(A),se=i.get(Y).__webglTexture;t.bindTexture(q,se),u(q),t.unbindTexture()}}}const be=[],U=[];function je(A){if(A.samples>0){if(Ue(A)===!1){const b=A.textures,G=A.width,j=A.height;let Y=e.COLOR_BUFFER_BIT;const q=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(A),re=b.length>1;if(re)for(let De=0;De<b.length;De++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);const ye=A.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let De=0;De<b.length;De++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[De]);const te=i.get(b[De]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,G,j,0,0,G,j,Y,e.NEAREST),c===!0&&(be.length=0,U.length=0,be.push(e.COLOR_ATTACHMENT0+De),A.depthBuffer&&A.resolveDepthBuffer===!1&&(be.push(q),U.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,U)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let De=0;De<b.length;De++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.RENDERBUFFER,se.__webglColorRenderbuffer[De]);const te=i.get(b[De]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.TEXTURE_2D,te,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Ce(A){return Math.min(o.maxSamples,A.samples)}function Ue(A){const b=i.get(A);return A.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(A){const b=a.render.frame;p.get(A)!==b&&(p.set(A,b),A.update())}function Ye(A,b){const G=A.colorSpace,j=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Zt&&G!==jn&&(xt.getTransfer(G)===ft?(j!==Cn||Y!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=ae,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Ue}function lh(e,n){function t(i,o=jn){let r;const a=xt.getTransfer(o);if(i===ci)return e.UNSIGNED_BYTE;if(i===Ls)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Us)return e.UNSIGNED_SHORT_5_5_5_1;if(i===sl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===cl)return e.BYTE;if(i===ll)return e.SHORT;if(i===bo)return e.UNSIGNED_SHORT;if(i===Ds)return e.INT;if(i===Wi)return e.UNSIGNED_INT;if(i===Qn)return e.FLOAT;if(i===Do)return e.HALF_FLOAT;if(i===fl)return e.ALPHA;if(i===ul)return e.RGB;if(i===Cn)return e.RGBA;if(i===yr)return e.DEPTH_COMPONENT;if(i===Eo)return e.DEPTH_STENCIL;if(i===dl)return e.RED;if(i===Is)return e.RED_INTEGER;if(i===pl)return e.RG;if(i===Ns)return e.RG_INTEGER;if(i===Os)return e.RGBA_INTEGER;if(i===Ho||i===ko||i===Vo||i===zo)if(a===ft)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jr||i===$r||i===Zr||i===Qr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jr||i===ea||i===ta)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jr||i===ea)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ta)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===na||i===ia||i===oa||i===ra||i===aa||i===sa||i===ca||i===la||i===fa||i===ua||i===da||i===pa||i===ha||i===ma)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===na)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ia)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ra)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===aa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ca)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===la)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ua)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===da)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ha)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ma)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===ga||i===_a)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Wo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===va||i===xa||i===Sa)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const fh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uh=`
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

}`;class dh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const o=new Ki,r=n.properties.get(o);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Gn({vertexShader:fh,fragmentShader:uh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ph extends Dc{constructor(n,t){super();const i=this;let o=null,r=1,a=null,s="local-floor",c=1,l=null,p=null,f=null,d=null,m=null,g=null;const v=new dh,h=t.getContextAttributes();let u=null,S=null;const _=[],x=[],R=new yt;let C=null;const T=new ni;T.viewport=new Kt;const P=new ni;P.viewport=new Kt;const E=[T,P],M=new Ic;let w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=_[$];return ee===void 0&&(ee=new Go,_[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=_[$];return ee===void 0&&(ee=new Go,_[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=_[$];return ee===void 0&&(ee=new Go,_[$]=ee),ee.getHandSpace()};function D($){const ee=x.indexOf($.inputSource);if(ee===-1)return;const le=_[ee];le!==void 0&&(le.update($.inputSource,$.frame,l||a),le.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){o.removeEventListener("select",D),o.removeEventListener("selectstart",D),o.removeEventListener("selectend",D),o.removeEventListener("squeeze",D),o.removeEventListener("squeezestart",D),o.removeEventListener("squeezeend",D),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",I);for(let $=0;$<_.length;$++){const ee=x[$];ee!==null&&(x[$]=null,_[$].disconnect(ee))}w=null,L=null,v.reset(),n.setRenderTarget(u),m=null,d=null,f=null,o=null,S=null,Be.stop(),i.isPresenting=!1,n.setPixelRatio(C),n.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function($){if(o=$,o!==null){if(u=n.getRenderTarget(),o.addEventListener("select",D),o.addEventListener("selectstart",D),o.addEventListener("selectend",D),o.addEventListener("squeeze",D),o.addEventListener("squeezestart",D),o.addEventListener("squeezeend",D),o.addEventListener("end",N),o.addEventListener("inputsourceschange",I),h.xrCompatible!==!0&&await t.makeXRCompatible(),C=n.getPixelRatio(),n.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ie=null,xe=null;h.depth&&(xe=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=h.stencil?Eo:yr,ie=h.stencil?zi:Wi);const Q={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=new XRWebGLBinding(o,t),d=f.createProjectionLayer(Q),o.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),S=new si(d.textureWidth,d.textureHeight,{format:Cn,type:ci,depthTexture:new Ts(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:h.stencil,colorSpace:n.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(o,t,le),o.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new si(m.framebufferWidth,m.framebufferHeight,{format:Cn,type:ci,colorSpace:n.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await o.requestReferenceSpace(s),Be.setContext(o),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I($){for(let ee=0;ee<$.removed.length;ee++){const le=$.removed[ee],ie=x.indexOf(le);ie>=0&&(x[ie]=null,_[ie].disconnect(le))}for(let ee=0;ee<$.added.length;ee++){const le=$.added[ee];let ie=x.indexOf(le);if(ie===-1){for(let Q=0;Q<_.length;Q++)if(Q>=x.length){x.push(le),ie=Q;break}else if(x[Q]===null){x[Q]=le,ie=Q;break}if(ie===-1)break}const xe=_[ie];xe&&xe.connect(le)}}const B=new ge,z=new ge;function O($,ee,le){B.setFromMatrixPosition(ee.matrixWorld),z.setFromMatrixPosition(le.matrixWorld);const ie=B.distanceTo(z),xe=ee.projectionMatrix.elements,Q=le.projectionMatrix.elements,ae=xe[14]/(xe[10]-1),ke=xe[14]/(xe[10]+1),Ae=(xe[9]+1)/xe[5],be=(xe[9]-1)/xe[5],U=(xe[8]-1)/xe[0],je=(Q[8]+1)/Q[0],Ce=ae*U,Ue=ae*je,Se=ie/(-U+je),Ye=Se*-U;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ye),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),xe[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Te=ae+Se,A=ke+Se,b=Ce-Ye,G=Ue+(ie-Ye),j=Ae*ke/A*Te,Y=be*ke/A*Te;$.projectionMatrix.makePerspective(b,G,j,Y,Te,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function X($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(o===null)return;let ee=$.near,le=$.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(le=v.depthFar)),M.near=P.near=T.near=ee,M.far=P.far=T.far=le,(w!==M.near||L!==M.far)&&(o.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,L=M.far),T.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,M.layers.mask=T.layers.mask|P.layers.mask;const ie=$.parent,xe=M.cameras;X(M,ie);for(let Q=0;Q<xe.length;Q++)X(xe[Q],ie);xe.length===2?O(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),ne($,M,ie)};function ne($,ee,le){le===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(le.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ue=null;function me($,ee){if(p=ee.getViewerPose(l||a),g=ee,p!==null){const le=p.views;m!==null&&(n.setRenderTargetFramebuffer(S,m.framebuffer),n.setRenderTarget(S));let ie=!1;le.length!==M.cameras.length&&(M.cameras.length=0,ie=!0);for(let ae=0;ae<le.length;ae++){const ke=le[ae];let Ae=null;if(m!==null)Ae=m.getViewport(ke);else{const U=f.getViewSubImage(d,ke);Ae=U.viewport,ae===0&&(n.setRenderTargetTextures(S,U.colorTexture,U.depthStencilTexture),n.setRenderTarget(S))}let be=E[ae];be===void 0&&(be=new ni,be.layers.enable(ae),be.viewport=new Kt,E[ae]=be),be.matrix.fromArray(ke.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ke.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ae===0&&(M.matrix.copy(be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ie===!0&&M.cameras.push(be)}const xe=o.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&f){const ae=f.getDepthInformation(le[0]);ae&&ae.isValid&&ae.texture&&v.init(n,ae,o.renderState)}}for(let le=0;le<_.length;le++){const ie=x[le],xe=_[le];ie!==null&&xe!==void 0&&xe.update(ie,ee,l||a)}ue&&ue($,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Be=new Js;Be.setAnimationLoop(me),this.setAnimationLoop=function($){ue=$},this.dispose=function(){}}}const zn=new Lr,hh=new hn;function mh(e,n){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,Bs(e)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function o(h,u,S,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(h,u):u.isMeshToonMaterial?(r(h,u),f(h,u)):u.isMeshPhongMaterial?(r(h,u),p(h,u)):u.isMeshStandardMaterial?(r(h,u),d(h,u),u.isMeshPhysicalMaterial&&m(h,u,x)):u.isMeshMatcapMaterial?(r(h,u),g(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),v(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(a(h,u),u.isLineDashedMaterial&&s(h,u)):u.isPointsMaterial?c(h,u,S,_):u.isSpriteMaterial?l(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===$t&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===$t&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const S=n.get(u),_=S.envMap,x=S.envMapRotation;_&&(h.envMap.value=_,zn.copy(x),zn.x*=-1,zn.y*=-1,zn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.envMapRotation.value.setFromMatrix4(hh.makeRotationFromEuler(zn)),h.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function a(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function s(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function c(h,u,S,_){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*S,h.scale.value=_*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function l(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function p(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function f(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function m(h,u,S){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===$t&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=S.texture,h.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,u){u.matcap&&(h.matcap.value=u.matcap)}function v(h,u){const S=n.get(u).light;h.referencePosition.value.setFromMatrixPosition(S.matrixWorld),h.nearDistance.value=S.shadow.camera.near,h.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function gh(e,n,t,i){let o={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,_){const x=_.program;i.uniformBlockBinding(S,x)}function l(S,_){let x=o[S.id];x===void 0&&(g(S),x=p(S),o[S.id]=x,S.addEventListener("dispose",h));const R=_.program;i.updateUBOMapping(S,R);const C=n.render.frame;r[S.id]!==C&&(d(S),r[S.id]=C)}function p(S){const _=f();S.__bindingPointIndex=_;const x=e.createBuffer(),R=S.__size,C=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,R,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,x),x}function f(){for(let S=0;S<s;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const _=o[S.id],x=S.uniforms,R=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let C=0,T=x.length;C<T;C++){const P=Array.isArray(x[C])?x[C]:[x[C]];for(let E=0,M=P.length;E<M;E++){const w=P[E];if(m(w,C,E,R)===!0){const L=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let I=0;I<D.length;I++){const B=D[I],z=v(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,L+N,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(S,_,x,R){const C=S.value,T=_+"_"+x;if(R[T]===void 0)return typeof C=="number"||typeof C=="boolean"?R[T]=C:R[T]=C.clone(),!0;{const P=R[T];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return R[T]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(S){const _=S.uniforms;let x=0;const R=16;for(let T=0,P=_.length;T<P;T++){const E=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,w=E.length;M<w;M++){const L=E[M],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,I=D.length;N<I;N++){const B=D[N],z=v(B),O=x%R,X=O%z.boundary,ne=O+X;x+=X,ne!==0&&R-ne<z.storage&&(x+=R-ne),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=z.storage}}}const C=x%R;return C>0&&(x+=R-C),S.__size=x,S.__cache={},this}function v(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function h(S){const _=S.target;_.removeEventListener("dispose",h);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),e.deleteBuffer(o[_.id]),delete o[_.id],delete r[_.id]}function u(){for(const S in o)e.deleteBuffer(o[S]);a=[],o={},r={}}return{bind:c,update:l,dispose:u}}class _h{constructor(n={}){const{canvas:t=wc(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=n;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let h=null,u=null;const S=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let R=!1;this._outputColorSpace=Ln;let C=0,T=0,P=null,E=-1,M=null;const w=new Kt,L=new Kt;let D=null;const N=new Re(0);let I=0,B=t.width,z=t.height,O=1,X=null,ne=null;const ue=new Kt(0,0,B,z),me=new Kt(0,0,B,z);let Be=!1;const $=new Es;let ee=!1,le=!1;const ie=new hn,xe=new hn,Q=new ge,ae=new Kt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function be(){return P===null?O:1}let U=i;function je(y,H){return t.getContext(y,H)}try{const y={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cc}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const H="webgl2";if(U=je(H,y),U===null)throw je(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ce,Ue,Se,Ye,Te,A,b,G,j,Y,q,se,re,ye,De,te,_e,Ie,Oe,Me,qe,We,lt,F;function de(){Ce=new w0(U),Ce.init(),We=new lh(U,Ce),Ue=new S0(U,Ce,n,We),Se=new sh(U,Ce),Ue.reverseDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),Ye=new P0(U),Te=new qp,A=new ch(U,Ce,Se,Te,Ue,We,Ye),b=new E0(x),G=new R0(x),j=new Of(U),lt=new v0(U,j),Y=new C0(U,j,Ye,lt),q=new U0(U,Y,j,Ye),Oe=new L0(U,Ue,A),te=new M0(Te),se=new Yp(x,b,G,Ce,Ue,lt,te),re=new mh(x,Te),ye=new $p,De=new nh(Ce),Ie=new _0(x,b,G,Se,q,m,c),_e=new rh(x,q,Ue),F=new gh(U,Ye,Ue,Se),Me=new x0(U,Ce,Ye),qe=new y0(U,Ce,Ye),Ye.programs=se.programs,x.capabilities=Ue,x.extensions=Ce,x.properties=Te,x.renderLists=ye,x.shadowMap=_e,x.state=Se,x.info=Ye}de();const Z=new ph(x,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=Ce.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ce.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(y){y!==void 0&&(O=y,this.setSize(B,z,!1))},this.getSize=function(y){return y.set(B,z)},this.setSize=function(y,H,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=y,z=H,t.width=Math.floor(y*O),t.height=Math.floor(H*O),W===!0&&(t.style.width=y+"px",t.style.height=H+"px"),this.setViewport(0,0,y,H)},this.getDrawingBufferSize=function(y){return y.set(B*O,z*O).floor()},this.setDrawingBufferSize=function(y,H,W){B=y,z=H,O=W,t.width=Math.floor(y*W),t.height=Math.floor(H*W),this.setViewport(0,0,y,H)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(ue)},this.setViewport=function(y,H,W,K){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,H,W,K),Se.viewport(w.copy(ue).multiplyScalar(O).round())},this.getScissor=function(y){return y.copy(me)},this.setScissor=function(y,H,W,K){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,H,W,K),Se.scissor(L.copy(me).multiplyScalar(O).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(y){Se.setScissorTest(Be=y)},this.setOpaqueSort=function(y){X=y},this.setTransparentSort=function(y){ne=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(y=!0,H=!0,W=!0){let K=0;if(y){let k=!1;if(P!==null){const oe=P.texture.format;k=oe===Os||oe===Ns||oe===Is}if(k){const oe=P.texture.type,fe=oe===ci||oe===Wi||oe===bo||oe===zi||oe===Ls||oe===Us,ve=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Fe=ve.r,Ne=ve.g,we=ve.b;fe?(g[0]=Fe,g[1]=Ne,g[2]=we,g[3]=Ee,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Fe,v[1]=Ne,v[2]=we,v[3]=Ee,U.clearBufferiv(U.COLOR,0,v))}else K|=U.COLOR_BUFFER_BIT}H&&(K|=U.DEPTH_BUFFER_BIT),W&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ie.dispose(),ye.dispose(),De.dispose(),Te.dispose(),b.dispose(),G.dispose(),q.dispose(),lt.dispose(),F.dispose(),se.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Vr),Z.removeEventListener("sessionend",zr),Hn.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const y=Ye.autoReset,H=_e.enabled,W=_e.autoUpdate,K=_e.needsUpdate,k=_e.type;de(),Ye.autoReset=y,_e.enabled=H,_e.autoUpdate=W,_e.needsUpdate=K,_e.type=k}function pe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ve(y){const H=y.target;H.removeEventListener("dispose",Ve),gt(H)}function gt(y){Ft(y),Te.remove(y)}function Ft(y){const H=Te.get(y).programs;H!==void 0&&(H.forEach(function(W){se.releaseProgram(W)}),y.isShaderMaterial&&se.releaseShaderCache(y))}this.renderBufferDirect=function(y,H,W,K,k,oe){H===null&&(H=ke);const fe=k.isMesh&&k.matrixWorld.determinant()<0,ve=Mc(y,H,W,K,k);Se.setMaterial(K,fe);let Ee=W.index,Fe=1;if(K.wireframe===!0){if(Ee=Y.getWireframeAttribute(W),Ee===void 0)return;Fe=2}const Ne=W.drawRange,we=W.attributes.position;let $e=Ne.start*Fe,nt=(Ne.start+Ne.count)*Fe;oe!==null&&($e=Math.max($e,oe.start*Fe),nt=Math.min(nt,(oe.start+oe.count)*Fe)),Ee!==null?($e=Math.max($e,0),nt=Math.min(nt,Ee.count)):we!=null&&($e=Math.max($e,0),nt=Math.min(nt,we.count));const At=nt-$e;if(At<0||At===1/0)return;lt.setup(k,K,ve,W,Ee);let _t,Qe=Me;if(Ee!==null&&(_t=j.get(Ee),Qe=qe,Qe.setIndex(_t)),k.isMesh)K.wireframe===!0?(Se.setLineWidth(K.wireframeLinewidth*be()),Qe.setMode(U.LINES)):Qe.setMode(U.TRIANGLES);else if(k.isLine){let Pe=K.linewidth;Pe===void 0&&(Pe=1),Se.setLineWidth(Pe*be()),k.isLineSegments?Qe.setMode(U.LINES):k.isLineLoop?Qe.setMode(U.LINE_LOOP):Qe.setMode(U.LINE_STRIP)}else k.isPoints?Qe.setMode(U.POINTS):k.isSprite&&Qe.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))Qe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Pe=k._multiDrawStarts,Nt=k._multiDrawCounts,it=k._multiDrawCount,cn=Ee?j.get(Ee).bytesPerElement:1,ui=Te.get(K).currentProgram.getUniforms();for(let Yt=0;Yt<it;Yt++)ui.setValue(U,"_gl_DrawID",Yt),Qe.render(Pe[Yt]/cn,Nt[Yt])}else if(k.isInstancedMesh)Qe.renderInstances($e,At,k.count);else if(W.isInstancedBufferGeometry){const Pe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nt=Math.min(W.instanceCount,Pe);Qe.renderInstances($e,At,Nt)}else Qe.render($e,At)};function ot(y,H,W){y.transparent===!0&&y.side===Ct&&y.forceSinglePass===!1?(y.side=$t,y.needsUpdate=!0,Zi(y,H,W),y.side=Mi,y.needsUpdate=!0,Zi(y,H,W),y.side=Ct):Zi(y,H,W)}this.compile=function(y,H,W=null){W===null&&(W=y),u=De.get(W),u.init(H),_.push(u),W.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),y!==W&&y.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();const K=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const oe=k.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){const ve=oe[fe];ot(ve,W,k),K.add(ve)}else ot(oe,W,k),K.add(oe)}),u=_.pop(),K},this.compileAsync=function(y,H,W=null){const K=this.compile(y,H,W);return new Promise(k=>{function oe(){if(K.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&K.delete(fe)}),K.size===0){k(y);return}setTimeout(oe,10)}Ce.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let sn=null;function En(y){sn&&sn(y)}function Vr(){Hn.stop()}function zr(){Hn.start()}const Hn=new Js;Hn.setAnimationLoop(En),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(y){sn=y,Z.setAnimationLoop(y),y===null?Hn.stop():Hn.start()},Z.addEventListener("sessionstart",Vr),Z.addEventListener("sessionend",zr),this.render=function(y,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,H,P),u=De.get(y,_.length),u.init(H),_.push(u),xe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(xe),le=this.localClippingEnabled,ee=te.init(this.clippingPlanes,le),h=ye.get(y,S.length),h.init(),S.push(h),Z.enabled===!0&&Z.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&Fo(oe,H,-1/0,x.sortObjects)}Fo(y,H,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(X,ne),Ae=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ae&&Ie.addToRenderList(h,y),this.info.render.frame++,ee===!0&&te.beginShadows();const W=u.state.shadowsArray;_e.render(W,y,H),ee===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=h.opaque,k=h.transmissive;if(u.setupLights(),H.isArrayCamera){const oe=H.cameras;if(k.length>0)for(let fe=0,ve=oe.length;fe<ve;fe++){const Ee=oe[fe];Xr(K,k,y,Ee)}Ae&&Ie.render(y);for(let fe=0,ve=oe.length;fe<ve;fe++){const Ee=oe[fe];Wr(h,y,Ee,Ee.viewport)}}else k.length>0&&Xr(K,k,y,H),Ae&&Ie.render(y),Wr(h,y,H);P!==null&&T===0&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(x,y,H),lt.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?(u=_[_.length-1],ee===!0&&te.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?h=S[S.length-1]:h=null};function Fo(y,H,W,K){if(y.visible===!1)return;if(y.layers.test(H.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(H);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||$.intersectsSprite(y)){K&&ae.setFromMatrixPosition(y.matrixWorld).applyMatrix4(xe);const fe=q.update(y),ve=y.material;ve.visible&&h.push(y,fe,ve,W,ae.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||$.intersectsObject(y))){const fe=q.update(y),ve=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ae.copy(y.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ae.copy(fe.boundingSphere.center)),ae.applyMatrix4(y.matrixWorld).applyMatrix4(xe)),Array.isArray(ve)){const Ee=fe.groups;for(let Fe=0,Ne=Ee.length;Fe<Ne;Fe++){const we=Ee[Fe],$e=ve[we.materialIndex];$e&&$e.visible&&h.push(y,fe,$e,W,ae.z,we)}}else ve.visible&&h.push(y,fe,ve,W,ae.z,null)}}const oe=y.children;for(let fe=0,ve=oe.length;fe<ve;fe++)Fo(oe[fe],H,W,K)}function Wr(y,H,W,K){const k=y.opaque,oe=y.transmissive,fe=y.transparent;u.setupLightsView(W),ee===!0&&te.setGlobalState(x.clippingPlanes,W),K&&Se.viewport(w.copy(K)),k.length>0&&$i(k,H,W),oe.length>0&&$i(oe,H,W),fe.length>0&&$i(fe,H,W),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Xr(y,H,W,K){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new si(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?Do:ci,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const oe=u.state.transmissionRenderTarget[K.id],fe=K.viewport||w;oe.setSize(fe.z*x.transmissionResolutionScale,fe.w*x.transmissionResolutionScale);const ve=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(N),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Ae&&Ie.render(W);const Ee=x.toneMapping;x.toneMapping=On;const Fe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),ee===!0&&te.setGlobalState(x.clippingPlanes,K),$i(y,W,K),A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let we=0,$e=H.length;we<$e;we++){const nt=H[we],At=nt.object,_t=nt.geometry,Qe=nt.material,Pe=nt.group;if(Qe.side===Ct&&At.layers.test(K.layers)){const Nt=Qe.side;Qe.side=$t,Qe.needsUpdate=!0,Kr(At,W,K,_t,Qe,Pe),Qe.side=Nt,Qe.needsUpdate=!0,Ne=!0}}Ne===!0&&(A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe))}x.setRenderTarget(ve),x.setClearColor(N,I),Fe!==void 0&&(K.viewport=Fe),x.toneMapping=Ee}function $i(y,H,W){const K=H.isScene===!0?H.overrideMaterial:null;for(let k=0,oe=y.length;k<oe;k++){const fe=y[k],ve=fe.object,Ee=fe.geometry,Fe=fe.group;let Ne=fe.material;Ne.allowOverride===!0&&K!==null&&(Ne=K),ve.layers.test(W.layers)&&Kr(ve,H,W,Ee,Ne,Fe)}}function Kr(y,H,W,K,k,oe){y.onBeforeRender(x,H,W,K,k,oe),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(x,H,W,K,y,oe),k.transparent===!0&&k.side===Ct&&k.forceSinglePass===!1?(k.side=$t,k.needsUpdate=!0,x.renderBufferDirect(W,H,K,k,y,oe),k.side=Mi,k.needsUpdate=!0,x.renderBufferDirect(W,H,K,k,y,oe),k.side=Ct):x.renderBufferDirect(W,H,K,k,y,oe),y.onAfterRender(x,H,W,K,k,oe)}function Zi(y,H,W){H.isScene!==!0&&(H=ke);const K=Te.get(y),k=u.state.lights,oe=u.state.shadowsArray,fe=k.state.version,ve=se.getParameters(y,k.state,oe,H,W),Ee=se.getProgramCacheKey(ve);let Fe=K.programs;K.environment=y.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(y.isMeshStandardMaterial?G:b).get(y.envMap||K.environment),K.envMapRotation=K.environment!==null&&y.envMap===null?H.environmentRotation:y.envMapRotation,Fe===void 0&&(y.addEventListener("dispose",Ve),Fe=new Map,K.programs=Fe);let Ne=Fe.get(Ee);if(Ne!==void 0){if(K.currentProgram===Ne&&K.lightsStateVersion===fe)return qr(y,ve),Ne}else ve.uniforms=se.getUniforms(y),y.onBeforeCompile(ve,x),Ne=se.acquireProgram(ve,Ee),Fe.set(Ee,Ne),K.uniforms=ve.uniforms;const we=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(we.clippingPlanes=te.uniform),qr(y,ve),K.needsLights=Tc(y),K.lightsStateVersion=fe,K.needsLights&&(we.ambientLightColor.value=k.state.ambient,we.lightProbe.value=k.state.probe,we.directionalLights.value=k.state.directional,we.directionalLightShadows.value=k.state.directionalShadow,we.spotLights.value=k.state.spot,we.spotLightShadows.value=k.state.spotShadow,we.rectAreaLights.value=k.state.rectArea,we.ltc_1.value=k.state.rectAreaLTC1,we.ltc_2.value=k.state.rectAreaLTC2,we.pointLights.value=k.state.point,we.pointLightShadows.value=k.state.pointShadow,we.hemisphereLights.value=k.state.hemi,we.directionalShadowMap.value=k.state.directionalShadowMap,we.directionalShadowMatrix.value=k.state.directionalShadowMatrix,we.spotShadowMap.value=k.state.spotShadowMap,we.spotLightMatrix.value=k.state.spotLightMatrix,we.spotLightMap.value=k.state.spotLightMap,we.pointShadowMap.value=k.state.pointShadowMap,we.pointShadowMatrix.value=k.state.pointShadowMatrix),K.currentProgram=Ne,K.uniformsList=null,Ne}function Yr(y){if(y.uniformsList===null){const H=y.currentProgram.getUniforms();y.uniformsList=go.seqWithValue(H.seq,y.uniforms)}return y.uniformsList}function qr(y,H){const W=Te.get(y);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function Mc(y,H,W,K,k){H.isScene!==!0&&(H=ke),A.resetTextureUnits();const oe=H.fog,fe=K.isMeshStandardMaterial?H.environment:null,ve=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zt,Ee=(K.isMeshStandardMaterial?G:b).get(K.envMap||fe),Fe=K.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ne=!!W.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),we=!!W.morphAttributes.position,$e=!!W.morphAttributes.normal,nt=!!W.morphAttributes.color;let At=On;K.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=x.toneMapping);const _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qe=_t!==void 0?_t.length:0,Pe=Te.get(K),Nt=u.state.lights;if(ee===!0&&(le===!0||y!==M)){const Ht=y===M&&K.id===E;te.setState(K,y,Ht)}let it=!1;K.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Nt.state.version||Pe.outputColorSpace!==ve||k.isBatchedMesh&&Pe.batching===!1||!k.isBatchedMesh&&Pe.batching===!0||k.isBatchedMesh&&Pe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Pe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Pe.instancing===!1||!k.isInstancedMesh&&Pe.instancing===!0||k.isSkinnedMesh&&Pe.skinning===!1||!k.isSkinnedMesh&&Pe.skinning===!0||k.isInstancedMesh&&Pe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pe.instancingMorph===!1&&k.morphTexture!==null||Pe.envMap!==Ee||K.fog===!0&&Pe.fog!==oe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==te.numPlanes||Pe.numIntersection!==te.numIntersection)||Pe.vertexAlphas!==Fe||Pe.vertexTangents!==Ne||Pe.morphTargets!==we||Pe.morphNormals!==$e||Pe.morphColors!==nt||Pe.toneMapping!==At||Pe.morphTargetsCount!==Qe)&&(it=!0):(it=!0,Pe.__version=K.version);let cn=Pe.currentProgram;it===!0&&(cn=Zi(K,H,k));let ui=!1,Yt=!1,Ci=!1;const pt=cn.getUniforms(),Qt=Pe.uniforms;if(Se.useProgram(cn.program)&&(ui=!0,Yt=!0,Ci=!0),K.id!==E&&(E=K.id,Yt=!0),ui||M!==y){Se.buffers.depth.getReversed()?(ie.copy(y.projectionMatrix),yc(ie),Pc(ie),pt.setValue(U,"projectionMatrix",ie)):pt.setValue(U,"projectionMatrix",y.projectionMatrix),pt.setValue(U,"viewMatrix",y.matrixWorldInverse);const Wt=pt.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,Q.setFromMatrixPosition(y.matrixWorld)),Ue.logarithmicDepthBuffer&&pt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&pt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Yt=!0,Ci=!0)}if(k.isSkinnedMesh){pt.setOptional(U,k,"bindMatrix"),pt.setOptional(U,k,"bindMatrixInverse");const Ht=k.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),pt.setValue(U,"boneTexture",Ht.boneTexture,A))}k.isBatchedMesh&&(pt.setOptional(U,k,"batchingTexture"),pt.setValue(U,"batchingTexture",k._matricesTexture,A),pt.setOptional(U,k,"batchingIdTexture"),pt.setValue(U,"batchingIdTexture",k._indirectTexture,A),pt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&pt.setValue(U,"batchingColorTexture",k._colorsTexture,A));const Jt=W.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Oe.update(k,W,cn),(Yt||Pe.receiveShadow!==k.receiveShadow)&&(Pe.receiveShadow=k.receiveShadow,pt.setValue(U,"receiveShadow",k.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Qt.envMap.value=Ee,Qt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Qt.envMapIntensity.value=H.environmentIntensity),Yt&&(pt.setValue(U,"toneMappingExposure",x.toneMappingExposure),Pe.needsLights&&Ec(Qt,Ci),oe&&K.fog===!0&&re.refreshFogUniforms(Qt,oe),re.refreshMaterialUniforms(Qt,K,O,z,u.state.transmissionRenderTarget[y.id]),go.upload(U,Yr(Pe),Qt,A)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(go.upload(U,Yr(Pe),Qt,A),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&pt.setValue(U,"center",k.center),pt.setValue(U,"modelViewMatrix",k.modelViewMatrix),pt.setValue(U,"normalMatrix",k.normalMatrix),pt.setValue(U,"modelMatrix",k.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ht=K.uniformsGroups;for(let Wt=0,Bo=Ht.length;Wt<Bo;Wt++){const kn=Ht[Wt];F.update(kn,cn),F.bind(kn,cn)}}return cn}function Ec(y,H){y.ambientLightColor.needsUpdate=H,y.lightProbe.needsUpdate=H,y.directionalLights.needsUpdate=H,y.directionalLightShadows.needsUpdate=H,y.pointLights.needsUpdate=H,y.pointLightShadows.needsUpdate=H,y.spotLights.needsUpdate=H,y.spotLightShadows.needsUpdate=H,y.rectAreaLights.needsUpdate=H,y.hemisphereLights.needsUpdate=H}function Tc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,H,W){const K=Te.get(y);K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Te.get(y.texture).__webglTexture=H,Te.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:W,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,H){const W=Te.get(y);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};const bc=U.createFramebuffer();this.setRenderTarget=function(y,H=0,W=0){P=y,C=H,T=W;let K=!0,k=null,oe=!1,fe=!1;if(y){const Ee=Te.get(y);if(Ee.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(Ee.__webglFramebuffer===void 0)A.setupRenderTarget(y);else if(Ee.__hasExternalTextures)A.rebindTextures(y,Te.get(y.texture).__webglTexture,Te.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const we=y.depthTexture;if(Ee.__boundDepthTexture!==we){if(we!==null&&Te.has(we)&&(y.width!==we.image.width||y.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(y)}}const Fe=y.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(fe=!0);const Ne=Te.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[H])?k=Ne[H][W]:k=Ne[H],oe=!0):y.samples>0&&A.useMultisampledRTT(y)===!1?k=Te.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?k=Ne[W]:k=Ne,w.copy(y.viewport),L.copy(y.scissor),D=y.scissorTest}else w.copy(ue).multiplyScalar(O).floor(),L.copy(me).multiplyScalar(O).floor(),D=Be;if(W!==0&&(k=bc),Se.bindFramebuffer(U.FRAMEBUFFER,k)&&K&&Se.drawBuffers(y,k),Se.viewport(w),Se.scissor(L),Se.setScissorTest(D),oe){const Ee=Te.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,W)}else if(fe){const Ee=Te.get(y.texture),Fe=H;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.__webglTexture,W,Fe)}else if(y!==null&&W!==0){const Ee=Te.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(y,H,W,K,k,oe,fe){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve){Se.bindFramebuffer(U.FRAMEBUFFER,ve);try{const Ee=y.texture,Fe=Ee.format,Ne=Ee.type;if(!Ue.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=y.width-K&&W>=0&&W<=y.height-k&&U.readPixels(H,W,K,k,We.convert(Fe),We.convert(Ne),oe)}finally{const Ee=P!==null?Te.get(P).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(y,H,W,K,k,oe,fe){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve)if(H>=0&&H<=y.width-K&&W>=0&&W<=y.height-k){Se.bindFramebuffer(U.FRAMEBUFFER,ve);const Ee=y.texture,Fe=Ee.format,Ne=Ee.type;if(!Ue.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(H,W,K,k,We.convert(Fe),We.convert(Ne),0);const $e=P!==null?Te.get(P).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,$e);const nt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Lc(U,nt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(we),U.deleteSync(nt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,H=null,W=0){const K=Math.pow(2,-W),k=Math.floor(y.image.width*K),oe=Math.floor(y.image.height*K),fe=H!==null?H.x:0,ve=H!==null?H.y:0;A.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,fe,ve,k,oe),Se.unbindTexture()};const Ac=U.createFramebuffer(),Rc=U.createFramebuffer();this.copyTextureToTexture=function(y,H,W=null,K=null,k=0,oe=null){oe===null&&(k!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=k,k=0):oe=0);let fe,ve,Ee,Fe,Ne,we,$e,nt,At;const _t=y.isCompressedTexture?y.mipmaps[oe]:y.image;if(W!==null)fe=W.max.x-W.min.x,ve=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,Ne=W.min.y,we=W.isBox3?W.min.z:0;else{const Jt=Math.pow(2,-k);fe=Math.floor(_t.width*Jt),ve=Math.floor(_t.height*Jt),y.isDataArrayTexture?Ee=_t.depth:y.isData3DTexture?Ee=Math.floor(_t.depth*Jt):Ee=1,Fe=0,Ne=0,we=0}K!==null?($e=K.x,nt=K.y,At=K.z):($e=0,nt=0,At=0);const Qe=We.convert(H.format),Pe=We.convert(H.type);let Nt;H.isData3DTexture?(A.setTexture3D(H,0),Nt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(A.setTexture2DArray(H,0),Nt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(H,0),Nt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const it=U.getParameter(U.UNPACK_ROW_LENGTH),cn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ui=U.getParameter(U.UNPACK_SKIP_PIXELS),Yt=U.getParameter(U.UNPACK_SKIP_ROWS),Ci=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ne),U.pixelStorei(U.UNPACK_SKIP_IMAGES,we);const pt=y.isDataArrayTexture||y.isData3DTexture,Qt=H.isDataArrayTexture||H.isData3DTexture;if(y.isDepthTexture){const Jt=Te.get(y),Ht=Te.get(H),Wt=Te.get(Jt.__renderTarget),Bo=Te.get(Ht.__renderTarget);Se.bindFramebuffer(U.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bo.__webglFramebuffer);for(let kn=0;kn<Ee;kn++)pt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(y).__webglTexture,k,we+kn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,oe,At+kn)),U.blitFramebuffer(Fe,Ne,fe,ve,$e,nt,fe,ve,U.DEPTH_BUFFER_BIT,U.NEAREST);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||Te.has(y)){const Jt=Te.get(y),Ht=Te.get(H);Se.bindFramebuffer(U.READ_FRAMEBUFFER,Ac),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,Rc);for(let Wt=0;Wt<Ee;Wt++)pt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Jt.__webglTexture,k,we+Wt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Jt.__webglTexture,k),Qt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,oe,At+Wt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,oe),k!==0?U.blitFramebuffer(Fe,Ne,fe,ve,$e,nt,fe,ve,U.COLOR_BUFFER_BIT,U.NEAREST):Qt?U.copyTexSubImage3D(Nt,oe,$e,nt,At+Wt,Fe,Ne,fe,ve):U.copyTexSubImage2D(Nt,oe,$e,nt,Fe,Ne,fe,ve);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qt?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Nt,oe,$e,nt,At,fe,ve,Ee,Qe,Pe,_t.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,oe,$e,nt,At,fe,ve,Ee,Qe,_t.data):U.texSubImage3D(Nt,oe,$e,nt,At,fe,ve,Ee,Qe,Pe,_t):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,$e,nt,fe,ve,Qe,Pe,_t.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,$e,nt,_t.width,_t.height,Qe,_t.data):U.texSubImage2D(U.TEXTURE_2D,oe,$e,nt,fe,ve,Qe,Pe,_t);U.pixelStorei(U.UNPACK_ROW_LENGTH,it),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,cn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ui),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ci),oe===0&&H.generateMipmaps&&U.generateMipmap(Nt),Se.unbindTexture()},this.copyTextureToTexture3D=function(y,H,W=null,K=null,k=0){return po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,H,W,K,k)},this.initRenderTarget=function(y){Te.get(y).__webglFramebuffer===void 0&&A.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?A.setTextureCube(y,0):y.isData3DTexture?A.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?A.setTexture2DArray(y,0):A.setTexture2D(y,0),Se.unbindTexture()},this.resetState=function(){C=0,T=0,P=null,Se.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Uc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(n),t.unpackColorSpace=xt._getUnpackColorSpace()}}let _o=71979;function pi(e){_o=e}function V(e=0,n=1){return _o=Math.imul(_o,1664525)+1013904223>>>0,e+(n-e)*_o/4294967296}const zt=e=>e[Math.floor(V(0,e.length))],Le=Math.PI,nn=Le*2,et=Math.sin,st=Math.cos;function gn(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const o=i.getContext("2d");t(o,e,n);const r=new Vl(i);return r.colorSpace=Ln,r.anisotropy=4,r}const vh=new ks,wo=[],oc=[];function Ot(e){let n;wo.push(new Promise(i=>n=i));const t=vh.load("./../assets/"+e+".webp",n,void 0,()=>{oc.push(e);const i=document.createElement("canvas");i.width=i.height=1;const o=i.getContext("2d");o.fillStyle="#ccc",o.fillRect(0,0,1,1),t.image=i,t.needsUpdate=!0,n()});return t.colorSpace=Ln,t.anisotropy=4,t.wrapS=t.wrapT=Xi,t}const ht={};function bt(e,n={},t=!1){const i=t?Gt:Dr;return ht[e]=new i({side:Ct,vertexColors:!0,...n})}bt("solid");bt("cement",{map:Ot("beton")});bt("litter",{map:Ot("serasah")});const rc=Ot("pematang");rc.anisotropy=1;bt("verge",{map:rc,alphaTest:.46},!0);bt("teras",{map:Ot("teras")});for(const[e,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const t=e==="meadow"?ht.fronds.map:Ot(n);t.anisotropy=1,bt(e,{map:t,alphaTest:e==="meadow"?.72:.52},e==="meadow")}function Bn(e,n,t,i,o,r,a,s="#fff"){const c=a%2*.5,l=a<2?.5:0,p=c+.006,f=c+.494,d=l+.006,m=l+.494;e.face([n-o/2,t,i],[n+o/2,t,i],[n+o/2,t+r,i],[n-o/2,t+r,i],s,a===1?"windows":"teras",null,[[p,d],[f,d],[f,m],[p,m]])}function dt(e,n,t,i,o,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(o/(a?1.44:3.3))),l=a?0:.5;for(let p=0;p<c;p++){const f=n+o*(p/c-.5),d=f+o/c,m=l+(p%2?.494:.006),g=l+(p%2?.006:.494),v=.006+Math.min(.488,r*(a?.32:.135)),h=He(s,.61);e.face([f,t,i],[d,t,i],[d,t+r,i],[f,t+r,i],[h,h,s,s],"teras",null,[[m,.006],[g,.006],[g,v],[m,v]])}}bt("leaf");bt("vehicle");bt("grass",{map:Ot("grass_ground")});bt("windows",{map:ht.teras.map,emissiveMap:ht.teras.map});bt("bulbs",{},!0);bt("pools",{map:gn(96,96,(e,n,t)=>{const i=e.createRadialGradient(48,48,1,48,48,48);i.addColorStop(0,"rgba(255,191,110,.73)"),i.addColorStop(.44,"rgba(255,159,76,.36)"),i.addColorStop(1,"rgba(254,171,78,0)"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1,blending:Ao,opacity:0},!0);const ac=Ot("worn_asphalt_nor_gl"),sc=Ot("worn_asphalt_rough");ac.colorSpace=sc.colorSpace=jn;const un={sheet:{value:null},mirrorProjection:{value:new hn},reflection:{value:0},water:{value:0},rainClock:{value:new yt},haze:{value:new Re},aggregate:{value:Ot("worn_asphalt")}},cc=ht.asphalt=new fi({map:Ot("aerial_asphalt_01"),normalMap:ac,normalScale:new yt(.52,.52),roughnessMap:sc,roughness:1,vertexColors:!0,side:Ct});cc.map.anisotropy=8;cc.onBeforeCompile=e=>{Object.assign(e.uniforms,un),e.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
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
 `)};function lc(e,n,t,i=5.86){e.bulb(n,i,t,.264,.076,.145,"#fff7d6","bulbs",0),e.face([n-4.9,.061,t+5.4],[n+4.9,.061,t+5.4],[n+4.9,.061,t-5.4],[n-4.9,.061,t-5.4],"#fff","pools"),Fr.push([...e.xz(n,t),i])}const Fr=[];bt("gravel",{map:Ot("brown_mud_dry")});bt("roof",{map:Ot("roof_tiles")});bt("palm",{map:Ot("palm_tree_bark")});bt("shadow",{map:gn(128,128,(e,n,t)=>{const i=e.createRadialGradient(64,64,3,64,64,64);i.addColorStop(0,"#1b1720b0"),i.addColorStop(.55,"#1b17204a"),i.addColorStop(1,"#1b172000"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1},!0);const er=new Map;function He(e,n=1){if(typeof e!="string")return n===1?e:e.map(i=>i*n);er.has(e)||er.set(e,new Re(e).toArray());const t=er.get(e);return n===1?t:[t[0]*n,t[1]*n,t[2]*n]}const Hi=new Ri,xh=new Vs(1,0),Sh=new Vs(1,1),Mh=(()=>{const e=Hi.attributes.position,n=Hi.attributes.normal,t=Array.from(Hi.index.array),i=[],o=[];for(let a=0;a<24;a++){const s=new ge().fromBufferAttribute(e,a),c=new ge().fromBufferAttribute(n,a),l=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(o[l]??=[]).push(a),i.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const l=i[a],p=i[s].clone().sub(l),f=i[c].clone().sub(l);p.cross(f).dot(l)<0?t.push(a,c,s):t.push(a,s,c)}for(let a=0;a<8;a++){r(...o[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>o[m].filter(g=>!n.getComponent(g,s)),[l,p]=c(a),[f,d]=c(a|1<<s);r(l,p,d),r(l,d,f)}}return t})(),Jn=[],ki=new Map;function Wn(e){for(const[n,t]of ki){const i=new an;i.setAttribute("position",new Pn(t.v,3)),i.setAttribute("color",new Pn(t.col,3)),i.setAttribute("uv",new Pn(t.uv,2)),i.setIndex(t.i),i.computeVertexNormals(),i.computeBoundingSphere();const o=new ct(i,ht[t.name]);o.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(t.name),o.receiveShadow=!0,o.name=t.name,o.matrixAutoUpdate=!1,e.add(o),Jn.push([o,t.name]),ki.delete(n)}}function Pi(e,n,t){const i=e==="verge"||e==="litter"?23:e==="far"?999:Math.abs(n)>125||Math.abs(t)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(e)?21:73,o=e+Math.floor(n/i+.5)+"_"+Math.floor(t/i+.5);return ki.has(o)||ki.set(o,{name:e,v:[],col:[],uv:[],i:[]}),ki.get(o)}class tt{constructor(n=0,t=0,i=0){this.x=n,this.z=t,this.yaw=i,this.c=st(i),this.s=et(i)}xz(n,t){return[this.x+n*this.c+t*this.s,this.z+t*this.c-n*this.s]}at(n,t,i=0){const o=new tt(...this.xz(n,t),this.yaw+i);return o.level=this.level,o}levelHouse(n,t,i){this.level=Rt(this.x,this.z);for(const o of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,Rt(...this.xz(o*n/2,r*t/2))-i+.16)}block(n,t,i,o,r=4){kl(...this.xz(n,t),i,o,this.yaw,r)}vertex(n,t,i,o,r,a,s){const c=this.x+t*this.c+o*this.s,l=this.z+o*this.c-t*this.s,p=this.level!==void 0&&!["shadow","gravel"].includes(n.name),f=p&&i>.009?this.level:Rt(c,l)-(p?.07:0);n.v.push(c,i+f,l),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,t,i,o,r,a="solid",s=[1,1],c){const l=Pi(a,...this.xz(n[0],n[2])),p=l.v.length/3,[f,d]=s||[1,1],m=c||[[0,0],[f,0],[f,d],[0,d]],g=Array.isArray(r)&&typeof r[0]!="number",v=o?[n,t,i,o]:[n,t,i];for(let h=0;h<v.length;h++){const u=v[h];this.vertex(l,u[0],u[1],u[2],He(g?r[h]:r),m[h][0],m[h][1])}l.i.push(p,p+1,p+2),o&&l.i.push(p,p+2,p+3)}plane(n,t,i,o,r,a,s="solid",c){this.face([n-o/2,t-r/2,i],[n+o/2,t-r/2,i],[n+o/2,t+r/2,i],[n-o/2,t+r/2,i],a,s,c)}ground(n,t,i,o,r,a="solid",s=.012,c=1){this.face([n-i/2,s,t+o/2],[n+i/2,s,t+o/2],[n+i/2,s,t-o/2],[n-i/2,s,t-o/2],r,a,[i/c,o/c])}ao(n,t,i,o,r=.038){this.ground(n,t,i,o,"#ffffff","shadow",r,1),Pi("shadow",...this.xz(n-i/2,t+o/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,t,i,o,r,a,s,c="solid",l=1){const p=Pi(c,...this.xz(n,i)),f=p.v.length/3,d=Hi.attributes,m=Math.min(o,r,a),g=Math.abs(this.x)<132&&Math.abs(this.z)<142,v=m>.018&&(g||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,h=He(s),u=He(h,t<=r*.52?.64:.91);for(let S=0;S<24;S++){const _=d.position.getX(S),x=d.position.getY(S),R=d.position.getZ(S);this.vertex(p,n+_*(o-(S<8?0:2*v)),t+x*(r-(S>=8&&S<16?0:2*v)),i+R*(a-(S>=16?0:2*v)),x<0?u:h,d.uv.getX(S)*(S<8?a:o)/l,d.uv.getY(S)*(S>=8&&S<16?a:r)/l)}for(const S of v?Mh:Hi.index.array)p.i.push(f+S)}bulb(n,t,i,o,r,a,s,c="leaf",l=.08){const p=Pi(c,...this.xz(n,i)),f=(Math.max(o,r,a)>.067&&Math.hypot(this.x+n,this.z+i)<102?Sh:xh).attributes.position,d=p.v.length/3,m=He(s),g=V(-1,1);for(let v=0;v<f.count;v++){const h=f.getX(v),u=f.getY(v),S=f.getZ(v),_=1+l*et(21*h-56*u+93*S+5*g);this.vertex(p,n+h*o*_,t+u*r*_,i+S*a*_,He(m,.87+.28*u+.06*_),h,u),p.i.push(d+v)}}rod(n,t,i,o,r,a=6,s="solid",c=1){a>=5&&Math.max(i,o)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(i,o)>.085?14:10));const l=new ge(t[0]-n[0],t[1]-n[1],t[2]-n[2]).normalize(),p=new ge(Math.abs(l.x)<.8?1:0,Math.abs(l.x)<.8?0:1,0).cross(l).normalize(),f=new ge().crossVectors(l,p),d=Pi(s,...this.xz(n[0],n[2])),m=d.v.length/3,g=He(r),v=He(g,.86);for(let h=0;h<=a;h++){const u=st(nn*h/a),S=et(nn*h/a),_=u*p.x+S*f.x,x=u*p.y+S*f.y,R=u*p.z+S*f.z;this.vertex(d,n[0]+_*i,n[1]+x*i,n[2]+R*i,v,h/a,0),this.vertex(d,t[0]+_*o,t[1]+x*o,t[2]+R*o,g,h/a,c);let C=m+h*2;h<a&&d.i.push(C,C+2,C+1,C+2,C+3,C+1)}}post(n,t,i,o,r,a=7,s="solid"){this.rod([n,0,t],[n,o,t],i,i*.88,r,a,s,Math.max(o/3,1))}}const Xe=new tt;function Eh(e,n,t,i,o=3,r=null){const a=gn(1024,Math.round(1024/o),(s,c,l)=>{s.fillStyle=t,s.fillRect(0,0,c,l),s.strokeStyle=i,s.lineWidth=5,s.strokeRect(12,12,c-24,l-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=i;for(const[p,f,d,m]of n)s.fillStyle=m||i,s.font="bold "+Math.round(l*d)+"px sans-serif",s.fillText(p,c/2,l*f,c*.91);r&&r(s,c,l)});return bt(e,{map:a}),e}const{sin:vt,cos:hi,PI:io,hypot:rs}=Math,vo=new Map,Sr=[],bi=4,Br=(e,n)=>e*4096+n;function Th(e,n,t,i,o){const r=Br(Math.floor(e/bi),Math.floor(n/bi));vo.has(r)||vo.set(r,[]),vo.get(r).push({x:e,z:n,h:t,red:i,base:o})}function fc(e,n,t,i,o){Sr.push({x:e,z:n,h:t,kind:i,span:o})}function uc(e){let n=e|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const bh=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(e=>new Re(e));class dc{constructor(n){this.rand=uc(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,t,i,o,r,a,s,c){const l=bh[o];this.xyz.push(n,t,i),this.uv.push(a,s),this.rgb.push(l.r*r,l.g*r,l.b*r),this.flex.push(c)}blade(n,t,i,o,r,a,s,c,l,p,f,d=0,m=1){const g=vt(o),v=hi(o),h=(this.rand()-.5)*r*.22,u=f?3:2,S=(this.rand()-.5)*.79;for(let _=0;_<=p;_++){const x=_/p,R=r*x,C=h*x*x,T=a*(f?.05+.95*vt(io*(.015+.975*x))**.64:.055+.945*(1-x*x)),P=t+s*x-c*x*x,E=m*(.43+.62*x+.19*vt(x*io)),M=d+.32*x*(Math.abs(s)+r)*(.37+.63*x),w=this.flex.length;for(let L=0;L<u;L++){const D=2*L/(u-1)-1,N=C+T*D;if(this.vertex(n+g*R+v*N,P+T*(D*S-.24*Math.abs(D)*f),i+v*R-g*N,l,E*(D===0?1.28:D>0?.89:1.03),L/(u-1),x,M),_&&L){const I=w+L;this.ix.push(I-u-1,I-1,I,I-u-1,I,I-u)}}}}grass(n,t,i,o,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),l=.65+.46*a();for(let p=0;p<r;p++){const f=s+p*2.399+a()*.32,d=o*(.51+.65*a()),m=.05+.22*a(),g=a()<.055?12:(c+p)%8;this.blade(n+vt(f)*m*o,t-.012,i+hi(f)*m*o,f,d*(.13+.64*a()),.004+.011*a(),d*(.98+.31*a()),d*(.13+.57*a()),g,3,!1,0,l)}}bush(n,t,i,o,r){const a=this.rand,s=5+(o>.9?2:0);for(let c=0;c<s;c++){const l=c*2.4+vt(n+i)*3,p=o*(.17+.31*a()),f=o*(.57+.45*a()),d=o*(.14+.12*a());this.blade(n,t,i,l,p,.009*o,f,0,12,2,!1);for(let m=0;m<6;m++){const g=.28+m*.142,v=n+vt(l)*p*g,h=t+f*g,u=i+hi(l)*p*g,S=l+(m%2?-1:1)*(.29+a()*1.26),_=d*(.58+a()*.63);this.blade(v,h,u,S,_,_*(.135+a()*.17),_*(.45+.76*a()),_*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*g*(p+f),.7+.39*g)}}}banana(n){const t=this.rand,i=n*.57;for(let o=0;o<8;o++){const r=o*2.399+t()*.5,a=o/7,s=n*(.21+.27*a)*(.85+.26*t()),c=n*(.45+.23*t()),l=n*(.09+.73*a),p=o===7?12:o<3?3:[10,6,7,17][Math.floor(4*t())],f=n*(.05+.029*t()),d=i-.14*a,m=vt(r),g=hi(r);for(const v of[-1,1]){let h=-1;const u=18;for(let S=0;S<=u;S++){const _=S/u,x=.68+.46*_,R=f*(.04+.96*vt(_*io)**.57)*(.94+.09*t()),C=s*_*m,T=s*_*g,P=d+c*_-l*_*_,E=_*s*.55,M=this.flex.length;this.vertex(C,P,T,p,x*1.37,.5,_,E);const w=S>3&&S<u-1&&t()<.22,L=v*R*(w?.22:1);this.vertex(C+g*L+.03*m,P-.22*R+v*R*.31*vt(_*4+o)+.014*vt(7*S),T-m*L+.03*g,p,x*(v>0?.78:.99),v>0?1:0,_,E),h>=0&&this.ix.push(h,M,M+1,M+1,h+1,h),h=M}}this.blade(0,d+.004,0,r,s,.013,c,l,11,16,!1,0,1.06)}for(let o=0;o<6;o++)this.blade(0,-.074,0,o*1.047,.06,.084,i+.12,0,o%2?12:7,3,!1,0,.72)}palm(n,t){const i=this.rand;for(let o=0;o<12;o++){const r=o*2.399+.45*i(),a=o/11,s=t*(.3+i()*.18),c=s*(.63+.7*a),l=s*(1.31-.77*a),p=o===11?12:Math.floor(7*i());this.blade(0,n,0,r,s,.057,l,c,5,12,!1);for(let f=1;f<=18;f++){const d=f/19,m=vt(r)*s*d,g=hi(r)*s*d,v=n+l*d-c*d*d,h=s*(.087+.155*vt(io*d))*(.82+.26*i());for(const u of[-1,1])this.blade(m,v,g,r+u*(1.19-.72*d),h,.036+.022*i(),.058,h*(.66+.33*i()),p,3,!1,d*s*.78,.62+.39*i())}}}geometry(){const n=new an;for(const[t,i,o]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(t,new Pn(i,o));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function Ah(e,n,t){const i=e*bi,o=n*bi,r=new dc(Math.imul(e,10939)^Math.imul(n,19081)^29317),a=r.rand,s=It(i+2,o+2);if(s>7||s<-3)return;const c=Rt(i,o);for(const l of vo.get(Br(e,n))||[])r.bush(l.x-i,Rt(l.x,l.z)-c+Math.max(-.045,l.base-.13),l.z-o,l.h,l.red);for(let l=0;l<109;l++){const p=Math.abs(o)<104&&Math.abs(i-Ge(o))<12,f=p?(l%11+.5)*4/11:a()*4,d=p?(Math.floor(l/11)+.5)*.4:a()*4,m=i+f,g=o+d;if(p&&(g<0&&g>-22&&m<Ge(g)&&m>0||g>86.5&&g<90&&m>Ge(g)))continue;const v=It(m,g);if(v<.12||v>3.4||ri(m,g)<-.026||Dt(m,g,.08)||v<1.5&&zl(m,g)||Number.isFinite(Wl(m,g)))continue;const h=.52+.21*vt(2.75*m+1.2*g)+.18*hi(g*4.3-m)+.19*vt(g*7-m*3);if(h<.23||v>1.8&&a()>.33)continue;const u=(.07+h*.29)*wt(v/.62,.47,1),S=Vt(m,g)-c;if(r.grass(f,S,d,u,t?8:5),h>.64&&a()>.74)for(let _=0;_<5;_++)r.blade(f,S,d,_*2.4,u*.98,.025+.024*a(),u*1.11,u*(.45+.52*a()),_%2?8:10,4,!0)}if(r.ix.length)return{x:i,y:c,z:o,flora:r}}function Rh(e,n){const t=new xn;e.add(t);const i=gn(256,512,(v,h,u)=>{const S=uc(82),_=v.createImageData(h,u);for(let x=0;x<u;x++)for(let R=0;R<h;R++){const C=(R-128)/128,T=Math.abs(C),P=x/512,E=vt(451*P+71*T+1.7*vt(57*P)+2*vt(5*T)),M=(P*23+T*1.74+.12*vt(39*P)+.2*T*T)%1,w=Math.max(0,1-T*49),L=218+7*E+10*vt(58*P+28*T)+S()*13+(M<.093?19:0)-23*T**3-9*vt(T*13+P*51),D=(x*h+R)*4;_.data[D]=L+w*56,_.data[D+1]=L+6+w*38,_.data[D+2]=L-5+w*19,_.data[D+3]=255}v.putImageData(_,0,0)}),o=new fi({side:Ct,map:i,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new ge},c=`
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
  `;function l(v){Object.assign(v.uniforms,{gust:r,seconds:a,feet:s}),v.vertexShader=`attribute float flex; uniform float seconds, gust; uniform vec3 feet;
`+v.vertexShader.replace("#include <begin_vertex>",c)}o.onBeforeCompile=v=>{l(v),v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float d=abs(vMapUv.x-.5);
      float veins=sin(145.*(vMapUv.y-.31*d));
      float ridge=1.-smoothstep(.004,.024,d);
      diffuseColor.rgb*=.94+.23*ridge+.036*veins*(1.-smoothstep(.003,.02,fwidth(vMapUv.y)));
    `).replace("#include <opaque_fragment>",`
      outgoingLight += diffuseColor.rgb*.07;
      #include <opaque_fragment>
    `)};const p=new ys({depthPacking:Ps});p.onBeforeCompile=l;const f=new Map;function d(v,h,u=!1){if(!v){f.set(h,null);return}const{x:S,y:_,z:x,flora:R}=v,C=R.geometry(),T=new ct(C,o);T.name="botany",T.receiveShadow=!0,T.castShadow=u,u&&T.layers.enable(1),T.customDepthMaterial=p,T.position.set(S,_,x),t.add(T),T.userData.rest=n?null:C.attributes.position.array.slice(),T.userData.crown=u,f.set(h,T)}let m="",g=-1;return(v,h,u,S)=>{const _=Math.floor(v.x/bi),x=Math.floor(v.z/bi),R=_+"/"+x+"/"+S;if(R!==m){m=R;const C=new Set,T=n?S==="Rendah"?3:S==="Sedang"?4:5:2;for(let P=_-T;P<=_+T;P++)for(let E=x-T;E<=x+T;E++){if((P-_)**2+(E-x)**2>(T+.55)**2)continue;const M=Br(P,E)+"/"+S;C.add(M),f.has(M)||d(Ah(P,E,!!n&&S!=="Rendah"),M)}for(let P=0;P<Sr.length;P++){const{x:E,z:M,h:w,kind:L,span:D}=Sr[P];if(rs(E-v.x,M-v.z)>(n?52:28))continue;const N="c"+P;if(C.add(N),!f.has(N)){const I=new dc(4201+P*17);L==="palm"?I.palm(w,D):I.banana(w),d({x:E,z:M,y:Rt(E,M),flora:I},N,!0)}}for(const[P,E]of f)C.has(P)||(E&&(t.remove(E),E.geometry.dispose()),f.delete(P))}if(r.value=.12+.52*u.wind,a.value=h,s.value.set(v.x,v.y??Vt(v.x,v.z),v.z),o.roughness=.82-.34*u.water,!(n||h-g<1/24)){g=h;for(const C of t.children){const T=C.geometry,P=T.attributes.position.array,E=C.userData.rest,M=T.attributes.flex.array,w=C.position.x,L=C.position.z,D=rs(w+2-v.x,L+2-v.z);if(C.visible=D<(C.userData.crown?21:8.4),!C.visible||D>14)continue;const N=h*(1.24+r.value)+w*.78+L*.36,I=r.value*(.66*vt(N)+.19*vt(N*2.13));for(let B=0,z=0;z<P.length;z+=3,B++){const O=M[B]*I,X=w+E[z]-v.x,ne=L+E[z+2]-v.z,ue=C.userData.crown?0:Math.max(0,1-3.4*(X*X+ne*ne))*Math.min(1,M[B]*4);P[z]=E[z]+O*.66+X*ue,P[z+1]=E[z+1]-.11*ue-.14*Math.abs(O),P[z+2]=E[z+2]+O*.25+ne*ue}}}}}const Li=new ge;function en(e,n,t,i,o,r){const a=2*Math.PI*o/4,s=Math.max(r-2*o,0),c=Math.PI/4;Li.copy(n),Li[i]=0,Li.normalize();const l=.5*a/(a+s),p=1-Li.angleTo(e)/c;return Math.sign(Li[t])===1?p*l:s/(a+s)+l+l*(1-p)}class wh extends Ri{constructor(n=1,t=1,i=1,o=2,r=.1){if(o=o*2+1,r=Math.min(n/2,t/2,i/2,r),super(1,1,1,o,o,o),o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new ge,c=new ge,l=new ge(n,t,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=p.length/6,g=new ge,v=.5/o;for(let h=0,u=0;h<p.length;h+=3,u+=2)switch(s.fromArray(p,h),c.copy(s),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),p[h+0]=l.x*Math.sign(s.x)+c.x*r,p[h+1]=l.y*Math.sign(s.y)+c.y*r,p[h+2]=l.z*Math.sign(s.z)+c.z*r,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/m)){case 0:g.set(1,0,0),d[u+0]=en(g,c,"z","y",r,i),d[u+1]=1-en(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[u+0]=1-en(g,c,"z","y",r,i),d[u+1]=1-en(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[u+0]=1-en(g,c,"x","z",r,n),d[u+1]=en(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),d[u+0]=1-en(g,c,"x","z",r,n),d[u+1]=1-en(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),d[u+0]=1-en(g,c,"x","y",r,n),d[u+1]=1-en(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[u+0]=en(g,c,"x","y",r,n),d[u+1]=1-en(g,c,"y","x",r,t);break}}}function Gr(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),r={},a={},s=e[0].morphTargetsRelative,c=new an;let l=0;for(let p=0;p<e.length;++p){const f=e[p];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m])}if(n){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,p),l+=m}}if(t){let p=0;const f=[];for(let d=0;d<e.length;++d){const m=e[d].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+p);p+=e[d].attributes.position.count}c.setIndex(f)}for(const p in r){const f=as(r[p]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,f)}for(const p in a){const f=a[p][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let d=0;d<f;++d){const m=[];for(let v=0;v<a[p].length;++v)m.push(a[p][v][d]);const g=as(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(g)}}return c}function as(e){let n,t,i,o=-1,r=0;for(let l=0;l<e.length;++l){const p=e[l];if(n===void 0&&(n=p.array.constructor),n!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=p.gpuType),o!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*t}const a=new n(r),s=new on(a,t,i);let c=0;for(let l=0;l<e.length;++l){const p=e[l];if(p.isInterleavedBufferAttribute){const f=c/t;for(let d=0,m=p.count;d<m;d++)for(let g=0;g<t;g++){const v=p.getComponent(d,g);s.setComponent(d+f,g,v)}}else a.set(p.array,c);c+=p.count*t}return o!==void 0&&(s.gpuType=o),s}function b1(e){let n=0;for(const i in e.attributes){const o=e.getAttribute(i);n+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}const t=e.getIndex();return n+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,n}function ss(e,n){if(n===Xl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===mr||n===zs){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,o=[];if(n===mr)for(let a=1;a<=i;a++)o.push(t.getX(0)),o.push(t.getX(a)),o.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(o.push(t.getX(a)),o.push(t.getX(a+1)),o.push(t.getX(a+2))):(o.push(t.getX(a+2)),o.push(t.getX(a+1)),o.push(t.getX(a)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(o),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const{PI:wn,sin:Et,cos:Oi,hypot:Mr}=Math,_i=(e,n=0,t=0,i=0)=>{const o=new xn;return e.add(o),o.position.set(n,t,i),o},jt=(e,n=.7,t=0)=>new fi({color:e,roughness:n,metalness:t}),Co=e=>new Gt({color:e}),ut=(e,n,t,i=0,o=0,r=0)=>{const a=new ct(n,t);return e.add(a),a.position.set(i,o,r),a.receiveShadow=!t.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function Ut(e,n,t,i,o,r,a,s,c=.025){return ut(e,new wh(r,a,s,1,c),n,t,i,o)}function Hr(e,n,t){const i=ut(e,new mn(n,t),ht.shadow,0,.017,0);return i.rotation.x=-wn/2,i}function Ch(e){const n=_i(e),t=_i(n),i=[],o=jt(6589324,.28,.31),r=jt(2308420,.18,.28),a=jt(1383456),s=jt(1118998,.94),c=jt(13949143,.31,.59),l=Co(16772027),p=Co(14953234);function f(h,u){const S=[],_=[];h.forEach(([C,T,P,E],M)=>{for(let w=0;w<24;w++){const L=w*wn*2/24,D=Math.sign(Et(L))*Math.abs(Et(L))**.42;S.push(T*(1-.12*Math.max(D,0))*Math.sign(Oi(L))*Math.abs(Oi(L))**.36,(P+E+(E-P)*D)/2,C);const N=24*M+w,I=M*24+(w+1)%24;M&&_.push(N-24,I-24,N,N,I-24,I),M===0&&w>=2&&_.push(0,w,w-1),M===h.length-1&&w>=2&&_.push(M*24,N-1,N)}});const R=new an;R.setAttribute("position",new Pn(S,3)),R.setIndex(_),R.computeVertexNormals(),u.side=Ct,ut(t,R,u)}f([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],o),f([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),f([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],o),Ut(t,a,0,.497,2.008,1.22,.252,.103,.046),Ut(t,c,0,.6,2.064,1.13,.019,.012),Ut(t,a,0,.34,-1.99,1.46,.096,.11);for(const h of[-2.063,2.074])Ut(t,c,0,.476,h,.424,.13,.012);for(const h of[-1,1]){Ut(t,l,h*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*h,Ut(t,p,h*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*h,Ut(t,r,h*.849,.965,.759,.229,.11,.164,.052),Ut(t,a,h*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*h,Ut(t,o,h*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,Ut(t,o,h*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const u of[-.94,-.232])Ut(t,c,h*.818,.81,u,.043,.038,.16);for(const u of[-1.285,1.27]){const S=_i(n,.792*h,.323,u),_=_i(S),x=ut(_,new qi(.253,.072,8,26),s);x.rotation.y=wn/2,ut(_,new Ti(.209,.209,.152,22),a).rotation.z=wn/2;const R=ut(_,new qi(.183,.013,6,22),c,.091*h,0,0);R.rotation.y=wn/2;const C=Array.from({length:6},(T,P)=>new Ri(.024,.181,.032).translate(.094*h,.091,0).rotateX(P*wn/3));ut(_,Gr(C),c),C.forEach(T=>T.dispose()),i.push({axle:S,disk:_,z:u,s:h})}}const d=Hr(n,2.72,5.1);let m=0,g=0,v=0;return(h,u,S,_,x)=>{const{x:R,z:C,dir:T}=h,P=R-u.x,E=C-u.z,M=Mr(P,E),w=(P*S.matrixWorld.elements[0]+E*S.matrixWorld.elements[2])/Math.max(.5,M);if(Ws(M<28?.93/(1+.06*M*M):0,w),n.visible=M<66&&Mr(S.position.x-R,S.position.z-C)>1.21,!n.visible)return;const L=Math.atan2((Ge(C+.75)-Ge(C-.75))*T,1.5*T),D=Vt(R,C);n.position.set(R,D,C),n.rotation.y=L;let N=0,I=0,B=0;for(const X of i){const ne=R+X.s*.765*Oi(L)+X.z*Et(L),ue=C+X.z*Oi(L)-X.s*.765*Et(L),me=Vt(ne,ue)-D+.0045*Et(h.distance*3.31+X.z);X.axle.position.y=.325+me,N+=me*.25,I+=Math.sign(X.z)*me/5.1,B+=X.s*me/3.06,X.disk.rotation.x=h.distance/.325}const z=v>h.speed+.008||h.speed<.1;v=h.speed;const O=N+.012*Et(h.distance*1.68)*Math.min(1,h.speed/3);for(let X=_;X>0;X-=.01){const ne=Math.min(.01,X);g+=((O-m)*136-g*15)*ne,m+=g*ne}t.position.y=m,t.rotation.x+=(-I+(z?.029:0)-t.rotation.x)*(1-Math.exp(-_*9)),t.rotation.z+=(B-t.rotation.z)*(1-Math.exp(-_*7)),d.rotation.x=-wn/2-I,p.color.setRGB(z?3.4:1.2,.034,.015),l.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+x.gold+x.glow)}}function yh(e){const n=_i(e,5.13,Rt(5.13,-8.93)+.048,-8.93);n.rotation.y=.29;const t=jt(8409910),i=jt(10002846,.4,.39),o=jt(8205863),r=Co(16760427);for(const p of[-.57,.57])for(const f of[-.27,.27])Ut(n,t,p,1.02,f,.047,2.05,.047);Ut(n,o,0,.51,0,1.19,.773,.63),Ut(n,t,0,.91,0,1.34,.074,.71),Ut(n,o,0,2,0,1.55,.073,1.13).rotation.x=.09;const a=gn(512,116,(p,f,d)=>{p.fillStyle="#331f18",p.fillRect(0,0,f,d),p.strokeStyle="#ff895a",p.lineWidth=6,p.strokeRect(7,7,f-14,d-14),p.font="bold 73px sans-serif",p.textAlign="center",p.fillStyle="#ffda83",p.shadowColor="#fa6824",p.shadowBlur=11,p.fillText("BAKSO",256,84)}),s=new Gt({map:a,side:Ct});ut(n,new mn(1.33,.301),s,0,1.818,.544),Ut(n,r,0,1.833,.189,1.11,.035,.058),ut(n,new Ti(.202,.186,.295,20),i,.306,1.09,0),ut(n,new qi(.2,.012,6,22),i,.306,1.242,0).rotation.x=wn/2;for(let p=0;p<4;p++)ut(n,new Ti(.107,.062,.069,16),i,-.316,1+p*.046,0);const c=gn(64,64,p=>{const f=p.createRadialGradient(32,32,0,32,32,32);f.addColorStop(0,"#fffaf2dd"),f.addColorStop(1,"#fffaf200"),p.fillStyle=f,p.fillRect(0,0,64,64)}),l=Array.from({length:8},()=>ut(n,new mn(1,1),new Gt({side:Ct,transparent:!0,depthWrite:!1,map:c,opacity:.15})));return Hr(n,2.1,1.16),(p,f,d)=>{const g=.68+wt(f.gold+f.glow*2,0,1)*(.8+.05*Et(p*2.17));r.color.setRGB(1,.59,.32).multiplyScalar(g),s.color.setRGB(1,.96,.87).multiplyScalar(g),l.forEach((v,h)=>{const u=(h/8+p*.59)%1;v.position.set(.31+.14*u*Et(7*u+p)+f.wind*u*.31,1.25+.55*u,.066*Et(p*3+u*6)),v.scale.setScalar(.126+.32*u),v.material.opacity=.28*Et(u*wn),v.lookAt(d.position)})}}function Ph(e,n,t){const i=n.clone(!0),o=t===1,r=[2.28,3.42,3.98][t],a=[-9.65,-9.24,-8.08][t];e.add(i),i.scale.setScalar([.97,1.025,.935][t]),i.position.set(r,Rt(r,a)+.049,a),i.rotation.y=[-1.92,1.16,-.54][t];const s=u=>i.getObjectByName(u);i.traverse(u=>{u.isMesh&&(u.layers.enable(1),u.receiveShadow=!0,u.castShadow=!0,(u.parent.name==="Chest"||u.parent.name.startsWith("UpperArm")&&u.geometry.attributes.color.getZ(0)>u.geometry.attributes.color.getX(0))&&(u.material=u.material.clone(),u.material.color.set([10245442,4745845,13412184][t])))});const c=s("Head"),l=s("Chest"),p=s("Pelvis"),f=jt([9919806,11959894,13079664][t]),d=jt(2235160);c.clear(),ut(c,new Ti(.061,.066,.16,10),f,0,.042,0),ut(c,new Bt(1,16,12),f,0,.151,-.009).scale.set(.093,.124,.101),ut(c,new Bt(1,14,10),d,0,.208,.015).scale.set(.104,.094,.112),ut(c,new Bt(1,10,7),f,0,.143,-.104).scale.set(.017,.025,.019);for(const u of[-1,1])ut(c,new Bt(1,8,5),d,.038*u,.164,-.101).scale.set(.013,.004,.004);const m=jt(9193273);ut(c,new Bt(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const u of[-1,1])ut(c,new Bt(1,9,7),f,.089*u,.15,.007).scale.set(.019,.032,.021),ut(c,new Bt(1,9,7),d,.037*u,.183,-.1).scale.set(.022,.005,.006);if(ut(c,new Bt(1,12,9),d,0,.169,.066).scale.set(.09,.101,.065),t===1){const u=jt(2108982);ut(c,new Bt(1,14,9),u,0,.236,-.003).scale.set(.114,.083,.128),ut(c,new Bt(1,13,7),u,0,.216,-.113).scale.set(.102,.009,.084)}t===2&&ut(c,new Bt(1,12,8),d,0,.218,.132).scale.set(.058,.068,.064);const g=s("UpperArmR"),v=s("ForearmR"),h=s("UpperArmL");return o&&(Ut(v,d,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,Ut(v,Co(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),Hr(i,1,.8),(u,S)=>{if(i.visible=i.position.distanceTo(S.position)<20,!i.visible)return;const _=u+t*1.4;p.position.x=.019*Et(_),l.rotation.y=Et(.77*_)*.086,c.rotation.x=o?-.31+.13*Et(_):-.065+.06*Et(_*2.6),c.rotation.y=.19*Oi(_*.88),g.rotation.x=o?.28:.12+.125*Et(_*1.82),v.rotation.x=o?1.95:.99+.55*Et(_*1.67),h.rotation.x=-.17+.1*Et(_)}}function Lh(e,n){const t=Ch(e),i=_i(e),o=yh(i),r=[0,1,2].map(c=>Ph(i,n,c)),a=jt(12165756),s=Array.from({length:11},()=>ut(i,new mn(.102,.061,2,1),a));return a.side=Ct,(c,l,p,f,d,m)=>{t(m,c,l,f,d),i.visible=Mr(c.x-5,c.z+9)<31,i.visible&&(o(p,d,l),r.forEach(g=>g(p,l)),s.forEach((g,v)=>{const h=-12+v*1.54+.8*Et(v+p*.44),u=Ge(h)+(v%2?1:-1)*(1.96+d.wind*Et(1.38*p+v)*1.28),S=Math.max(0,Et(p*2.44+v*1.263));g.position.set(u,Vt(u,h)+.017+d.wind*S*.12,h),g.rotation.set(-1.56+S*.33,v,.48*Et(v+p*1.9))}))}}function cs(){const e=[];for(const n of[1,-1])for(let t=0;t<6;t++){const i=(n===1?-42:33)+(t-3)*155,o=n*1.07,r=5.25+(t*11+(n+1)*7)%17*.145;e.push({auto:n===1&&t===3,z:i,x:Ge(i)+o,speed:r,dir:n,desired:r,offset:o,distance:0})}return e}function Uh(e,n,t,i,o){for(const r of e){const{dir:a}=r,s=(i-r.z)*a,c=t-Ge(i),l=Math.abs(c-r.offset),p=s>-.7&&s<15,f=a*(p&&!r.auto&&Math.abs(c)<.75?1.46:1.07);r.offset+=wt(f-r.offset,-n*.82,n*.82);let d=p&&l<(r.auto?1.17:.91)?s-(r.auto?2.56:1.94):1/0;for(const v of e){if(v===r||v.dir!==a)continue;const h=(v.z-r.z)*a;h>0&&(d=Math.min(d,h-(r.auto||v.auto?5.14:3.2)))}const m=Math.min(r.desired*(1-o*.29),Math.sqrt(Math.max(0,6.5*d)));r.speed+=wt(m-r.speed,-n*6.45,n*2.18);const g=Math.min(n*r.speed,Math.max(0,d));r.distance+=g,r.z+=g*a,r.z>529&&(r.z-=1018),r.z<-489&&(r.z+=1018),r.x=Ge(r.z)+r.offset}}const{PI:Vi,sin:St,cos:fn,atan2:oo,hypot:ro}=Math,Fi=(...e)=>new ge(...e),Dh=Fi(0,1,0);function vn(e,n=0,t=0,i=0){const o=new xn;return e.add(o),o.position.set(n,t,i),o}function ai(e){const n=[],t=(a,s,c,l,p)=>{const f=new Float32Array(a.attributes.position.count*3),d=new Re(s);for(let m=0;m<f.length;m+=3)d.toArray(f,m);a.setAttribute("color",new on(f,3)),a.clearGroups(),n.push(a.translate(c,l,p))};return{oval:(a,s,c,l,p,f,d,m=0,g=10)=>t(new Bt(1,g,Math.max(5,g/2|0)).scale(p,f,d).rotateX(m),a,s,c,l),rod:(a,s,c,l,p=l,f=7)=>{const d=Fi(...c).sub(Fi(...s)),m=new Ti(p,l,d.length(),f);m.applyQuaternion(new Sn().setFromUnitVectors(Dh,d.normalize())),t(m,a,...Fi(...s).lerp(Fi(...c),.5).toArray())},add:t,done:()=>{const a=new ct(Gr(n),new Dr({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,e.add(a),n.forEach(s=>s.dispose()),a}}}function pc(e,n,t){const i=new ct(new mn(n,t),ht.shadow);i.rotation.x=-Vi/2,i.position.y=.016,e.add(i)}function Ih(e,n){const t=vn(e),i=vn(t),o="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],l=["#8b6744","#335657","#5a6578","#6d4741"][n%4],p=[];for(const h of[-.61,.608]){const u=vn(i,0,.295,h),S=ai(u);for(const[_,x,R]of[[.242,.053,o],[.188,.021,a],[.112,.012,s]])S.add(new qi(_,x,7,28).rotateY(Vi/2),R,0,0,0);for(let _=0;_<7;_++){const x=_*Vi*2/7;S.rod(s,[0,0,0],[0,.185*St(x),.185*fn(x)],.019,.008,5)}S.rod(s,[-.095,0,0],[.095,0,0],.054),S.done(),p.push(u)}const{rod:f,oval:d,done:m}=ai(i);d(c,0,.62,-.403,.202,.171,.534,-.19,16),d(o,0,.765,-.359,.194,.077,.449,-.11,14),d(r,0,.335,-.255,.149,.153,.28,.04),d(r,0,.321,.164,.21,.059,.31),d(c,0,.644,.421,.225,.365,.113,.31,14),d(c,0,.601,.617,.102,.053,.242,.085),d(c,0,1.002,.51,.215,.116,.157,.13,14),d("#fdf4d7",0,1.006,.633,.14,.073,.05),d("#e74927",0,.723,-.886,.122,.055,.042),f(s,[0,.74,.47],[0,1,.439],.044),f(s,[-.39,.974,.329],[.39,.974,.329],.022),f(s,[.144,.21,-.787],[.145,.25,-.166],.063),d("#313436",0,.861,-.18,.19,.134,.18),d(l,0,1.142,-.12,.237,.33,.167,.17,14),d("#383c40",0,1.348,-.076,.188,.079,.138),d(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),d("#203038",0,1.544,.055,.15,.099,.101),d("#414348",0,1.434,.05,.125,.056,.093);for(const h of[-1,1]){f(s,[.083*h,.295,.608],[h*.061,.843,.414],.023),f(s,[.094*h,.295,-.61],[.09*h,.345,-.17],.022),f(a,[.265*h,.96,.367],[.345*h,1.206,.343],.008),d(r,.346*h,1.202,.34,.083,.042,.019);const u=[.121*h,.843,-.168],S=[.181*h,.713,.206],_=[.161*h,.444,.097];f("#344052",u,S,.104,.081),d("#344052",...S,.082,.084,.08),f("#324055",S,_,.078,.057),d("#29262b",h*.162,.402,.157,.069,.044,.127);const x=[h*.191,1.306,-.079],R=[h*.28,1.036,.046],C=[h*.313,.99,.322];d(l,...x,.08,.08,.08),f(l,x,R,.079,.061),d(l,...R,.06,.062,.068),f(l,R,C,.062,.042),d(r,...C,.049,.045,.061)}m();const g=new ct(new Bt(1,10,6),new Gt({color:"#fff4be"}));g.scale.set(.114,.059,.036),g.position.set(0,1.01,.662),i.add(g),pc(t,1.05,2.82);const v=new ct(new mn(3.18,6.9),ht.pools.clone());return v.name="pools",v.material.color.setRGB(1,.99,.82),v.rotation.x=-Vi/2,v.position.set(0,.023,3.18),t.add(v),{root:t,body:i,wheels:p,lamp:g,beam:v}}function Nh(e,n){const t=vn(e),i=vn(t,0,.201,0),o=vn(i,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=ai(i),s=ai(o);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const l of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",l*.078,0,-.027,.043,.083,.141,.17);for(let p=0;p<3;p++)a.oval(p%2?"#293a36":"#392820",(.026+p*.009)*l,.078+p*.019,-.159,.023,.029,.118,.53+.27*p);s.oval("#2f241f",l*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(l=>{const p=vn(t,l*.043,.144,0),f=ai(p);f.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const d of[-1,1])f.rod("#b98241",[0,-.129,.004],[.021*d,-.133,.054],.006,.002);return f.done(),p});return pc(t,.42,.58),{root:t,bird:i,face:o,feet:c}}function Oh(e){const n=vn(e),t=ai(n);t.oval("#2b3332",0,0,0,.032,.031,.136),t.done();const i=[-1,1].map(o=>{const r=vn(n),a=ai(r);return a.rod("#29312e",[0,0,.031],[o*.12,.03,0],.031,.021,4),a.rod("#29312e",[o*.12,.03,0],[o*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:i}}function Fh(e,n){const t=vn(e),i=cs(),o=Array.from({length:4},(d,m)=>Ih(t,m)),r=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[3.21,-1],[4.17,-1],[-42,-1],[-63,1]].map(([d,m],g)=>{const v=Nh(t,g);return g%3===1&&v.root.scale.setScalar(.73),{...v,x:d,z:g===4||g===5?-8.31:at(d)+m*1.02,phase:3*g}}),a=Array.from({length:6},()=>Oh(t)),s=new Gt({color:16773016}),c=Array.from({length:29},(d,m)=>{const g=new ct(new Bt(.013,5,4),s);t.add(g);const v=-27+35*Math.abs(St(m*8.1)),h=at(v)+(m%2?1:-1)*(2.8+1.3*St(m));return{m:g,x:v,z:h,y:Vt(v,h)+1.41+St(m*.78)*.75}}),l=Lh(t,n);let p=0,f=!1;return(d,m,g,v,h)=>{const u=(d.cinema||gr.life)&&!h;if(t.visible=u,!u){wa(0,0,0),Ws(0,0);return}p+=g;const S=p;d.cinema&&!f&&(p=0,i.splice(0,i.length,...cs()),i[3].z=-34,i[3].speed=i[3].desired=5.88),f=d.cinema,Uh(i,g,d.x,d.z,v.rain),d.autoX=i[3].x,d.autoZ=i[3].z,l(d,m,S,g,v,i[3]);let _=0,x=45,R=0,C=0;for(const T of i){if(T===i[3])continue;const{x:P,z:E,dir:M}=T,w=P-d.x,L=E-d.z,D=ro(w,L);if(D>88||_>=o.length)continue;const{root:N,body:I,wheels:B,lamp:z,beam:O}=o[_++],X=oo((Ge(E+.7)-Ge(E-.7))*M,1.4*M),ne=Vt(P+.6*St(X),E+.6*fn(X))-Vt(P-.6*St(X),E-.6*fn(X));N.visible=ro(m.position.x-P,m.position.z-E)>.92,N.position.set(P,Vt(P,E)+.009,E),N.rotation.set(-oo(ne,1.2),X,0,"YXZ"),I.rotation.z=.014*St(2.2*S+M),z.material.color.setRGB(1,.88,.61).multiplyScalar(.85+v.glow*2.5),O.visible=v.glow>.04,O.material.opacity=v.glow*.65,B.forEach(ue=>ue.rotation.x=T.distance/.295),D<x&&(x=D,R=(w*m.matrixWorld.elements[0]+L*m.matrixWorld.elements[2])/Math.max(1,D),C=T.speed)}for(;_<o.length;_++)o[_].root.visible=!1;wa(x>=45?0:1/(1+.105*x*x),R,C),r.forEach(({root:T,bird:P,face:E,feet:M,x:w,z:L,phase:D},N)=>{const I=S*.68+D,B=fn(I),z=S*11+D,O=w-d.x,X=L-d.z,ne=ro(O,X);if(T.visible=ne<31&&v.day>.18&&v.rain<.58,!T.visible)return;const ue=wt(2.32-ne,0,1);let me=w+.72*St(I)+ue*O/(ne+.25),Be=L+.19*St(2*I)+ue*X/(ne+.25);Dt(me,Be,.095)&&(me=w,Be=L),T.position.set(me,Vt(me,Be),Be);const $=oo(.72*B,.38*fn(I*2));T.rotation.y+=oo(St($-T.rotation.y),fn($-T.rotation.y))*(1-Math.exp(-g*7));const ee=Math.max(0,1-Math.abs(B)*2.8)*(.5+.5*fn(13*S));P.rotation.x=ee*1.03+.04*St(z),P.position.y=.201+.009*Math.abs(St(z)*B),E.rotation.x=.82*ee+.1*St(z),M.forEach((le,ie)=>le.rotation.x=(ie?1:-1)*.5*St(z)*Math.abs(B))}),a.forEach(({obj:T,wings:P},E)=>{const M=.34*S+E*.19,w=9+22*St(M)+E*1.3,L=-7+23*fn(M)-E*1.9;T.visible=v.day>.32&&v.rain<.45&&ro(w-d.x,L-d.z)<75;const D=wt((p-1.38-E*.102)/6,0,1),N=D*D*(3-2*D),I=6.78-.244*E,B=-5.3-.32*E,z=Vt(I,B)+.141;T.position.set(I+(w-I)*N,z+(12.3+.58*E+1.3*St(M*3.1)-z)*D,B+(L-B)*N),T.rotation.set(-.13*fn(3.1*M),M+Vi/2,.21*St(M*2),"YXZ"),P.forEach((O,X)=>O.rotation.z=(X?1:-1)*(.13+.82*fn(S*39+E)*Math.max(0,St(S*2.9+E))))}),c.forEach(({m:T,x:P,y:E,z:M},w)=>{const L=St(S*2.61+w*3.64);T.visible=v.night>.28&&v.rain<.27&&L>.02,T.visible&&(T.position.set(P+St(S*.66+w),E+.3*St(S*.93+w),M+.6*fn(S*.45+w)),T.scale.setScalar(L))})}}const xi=512,vi=new Float32Array(xi*xi);function Oo(e,n,t,i){const o=256+2*e,r=256+2*n,a=t*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let l=Math.max(0,Math.ceil(o-a));l<=Math.min(511,o+a);l++){const p=Math.max(0,1-((l-o)**2+(c-r)**2)*s);vi[c*xi+l]+=i*p*p}}function Bh(e,n){const t=256+2*e,i=256+2*n,o=Math.floor(t),r=Math.floor(i),a=t-o,s=i-r,c=r*xi+o,l=(1-s)*(vi[c]*(1-a)+vi[c+1]*a)+s*(vi[c+xi]*(1-a)+vi[c+xi+1]*a);return Math.min(1,(127-Math.max(Math.abs(e),Math.abs(n)))/16)*l/(1+l)}const Gh=new Set(["far","shadow","bulbs","pools","meadow"]),Hh=new Set(["cement","teras","solid","palm"]);function kh(e){for(const[n,t]of e){if(Gh.has(t))continue;const i=n.geometry,o=i.boundingSphere;if(Math.max(Math.abs(o.center.x),Math.abs(o.center.z))>127+o.radius)continue;const r=i.attributes.position.array,a=i.attributes.color.array,s=Hh.has(t);for(let c=0;c<r.length;c+=3){const l=r[c],p=r[c+2];if(Math.abs(l)>=127||Math.abs(p)>=127)continue;const f=Math.max(0,r[c+1]-Rt(l,p)),d=Bh(l,p)*Math.max(0,1-f/7),m=s?1-.27*Math.max(0,1-f/.85):1;a[c]*=m*(1-.52*d),a[c+1]*=m*(1-.44*d),a[c+2]*=m*(1-.32*d)}}vi.fill(0)}const{sin:tr,cos:ao,PI:so}=Math,rt=Fn.lerp;function Vh(e){const n=x=>e.getObjectByName(x),t=n("Pelvis"),i=n("Chest"),o=n("Head"),r=["L","R"].map((x,R)=>({s:R?1:-1,upper:n("Thigh"+x),lower:n("Calf"+x),shoe:n("Shoe"+x),arm:n("UpperArm"+x),elbow:n("Forearm"+x)})),a=new ge(0,-1,0),s=new ge,c=new ge,l=new ge,p=new Sn,f=new Sn,d=new Sn,m=new Lr;let g=0,v=0,h=0,u=0,S=1;function _(x,R,C,T){const P=-x.lower.position.y,E=-x.shoe.position.y,M=wt(s.length(),.045,P+E-1e-4);s.normalize();const w=(P*P-E*E+M*M)/(2*M);c.addScaledVector(s,-c.dot(s)).normalize(),l.copy(s).multiplyScalar(w).addScaledVector(c,Math.sqrt(Math.max(0,P*P-w*w))),s.multiplyScalar(M).sub(l),p.setFromUnitVectors(a,l.normalize()),f.setFromUnitVectors(a,s.normalize()),d.setFromEuler(m.set(R,C,0)),x.upper.quaternion.slerp(p,T),x.lower.quaternion.slerp(p.invert().multiply(f),T),x.shoe.quaternion.slerp(f.invert().multiply(d),T)}return function(R,C){if(R.riding||R.portrait){g=v=h=u=0;return}const T=1-Math.exp(-C*19),P=Math.hypot(R.localRight,R.localForward);P>.09&&(v=rt(v,R.localRight/P,T),g=rt(g,R.localForward/P,T));const E=wt(Math.abs(R.turning)*.32,0,1);h=rt(h,wt(P/.84,0,1),T),R.airborne&&u<.03&&(S=ao(R.stride*so*2)>0?1:-1),u=rt(u,R.airborne?1:0,1-Math.exp(-C*(R.airborne?17:23)));const{duck:M,prone:w,landing:L}=R,D=E*(1-h)*(1-w),N=1-u,I=Math.max(h,D,M,w,u,L),B=R.stride*2*so,z=ao(B),O=tr(B),X=wt((R.speed-1.8)/1.9,0,1)*(1-M),ne=v*v,ue=ne*h,me=N*h,Be=Math.max(0,-g),$=me*(1-w),ee=wt(R.peekX,-1.12,1.12)*(1-.64*w),le=-z*g*$*(.15+.08*X);if(o.rotation.y-=ee*.68,o.rotation.x-=wt(R.lookPitch-.105,-.44,.7)*.36,I<.001){i.rotation.y-=ee*.19;return}const ie=M*(1-w),xe=tr(B+X*.45)**2,Q=.811+.048*xe-.062*X-.035*ue,ae=rt(rt(.862,Q,h),.556+.035*xe*me,M);t.position.y=rt(t.position.y,rt(ae,.157+.015*me*ao(2*B),w)-.119*L-.072*u,Math.min(1,I*1.6)),t.position.x=rt(t.position.x,.024*O*me+.031*me*w*z,I),t.position.z=.065*ie+.055*L,t.rotation.y=rt(t.rotation.y,-.25*le+.082*w*z*h,I);const ke=-.031-(.05+.17*X)*g*h-.36*ie-.17*u-.26*L,Ae=rt(ke,-1.31,w);i.rotation.x=rt(i.rotation.x,Ae,I),i.rotation.z=rt(i.rotation.z,-v*me*(.065+.1*X)+.026*$*O,I),i.rotation.y=rt(i.rotation.y,le-.135*v*$-.115*w*z*h,I)-ee*.19,o.rotation.x=rt(o.rotation.x,-Ae*.85-.32*wt(R.lookPitch-.105,-.45,.58),I),o.rotation.y=rt(o.rotation.y,-le*.67+.09*v*$-ee*.68,I);for(const be of r){const{s:U,arm:je,elbow:Ce}=be,Ue=(R.stride+(U>0?0:.5))%1,Se=.5-.172*X,Ye=Math.max(0,(Ue-Se)/(1-Se)),Te=tr(so*Ye)**2,A=Ye?-.5*ao(so*Ye):.5-Ue/Se,b=(.7+.14*X-.208*ie)*(1-.41*ne),G=me*b*A;let j=U*(.032+.052*ie+.029*ue)+v*G-.62*t.position.x;j=U*Math.max(-.035,U*j);let Y=-g*G+.057*v*me*U-.043*U*(1-h)+D*.085*z*U*Math.sign(R.turning),q=.112+.008-t.position.y+Te*((.106+.17*X)*me+.064*D);const se=S===U;j=rt(j,U*.05,u),Y=rt(Y,se?-.25:.23,u),q=rt(q,se?-.34-.12*wt(-R.vy/4,0,1):-.495,u);const re=U*z*me;s.set(rt(j,U*(.089+.053*re),w),rt(q,-.024+.052*Te*me,w),rt(Y,.684-.072*re,w)),c.set(U*(.11+.22*ie+.9*w)+.34*v*$,-.07*w,-1+.91*w);const ye=rt(-(.22+.31*X)*Te*me*(1-1.4*Be)-.29*u,-1.12,w);_(be,ye,-U*(.086+.13*ie+.23*w)-v*$*.23,I);const te=-U*z*$*(.32+.36*X)*(g+.22*v)-.13-.26*X+.17*ie+.09*L+u*(se?-.5:.45),_e=.35+X*.89+.48*ie+.32*ue+.52*u;je.rotation.x=rt(je.rotation.x,rt(te,1.61-.28*re,w),I),je.rotation.z=rt(je.rotation.z,U*(.146+.19*ue+.32*u+.17*L+.21*w)-.16*z*v*me,I),Ce.rotation.x=rt(Ce.rotation.x,rt(_e,1.22+.29*re,w),I),Ce.rotation.z=rt(Ce.rotation.z,-U*(.065+.16*ie+.27*w),I)}}}const ei=(...e)=>new ge(...e),{sin:xo,cos:So,PI:kr}=Math,In="#b2b8b6",Mo="#191d22",zh="#e9642f",An="#243038",hc="#ffa329",Wh=ei(0,1,0);function Bi(e){const n=new xn,t=[];e.add(n);function i(c,l,p){c.clearGroups();const f=new Float32Array(c.attributes.position.count*3),d=new Re(l);for(let m=0;m<f.length;m+=3)d.toArray(f,m);c.setAttribute("color",new on(f,3)),c.translate(...p),t.push(c)}function o(c,l,p,f=zh,d=8){const m=ei(...l).sub(ei(...c)),g=ei(...c).lerp(ei(...l),.5),v=new Ti(p,p,m.length(),d);v.applyQuaternion(new Sn().setFromUnitVectors(Wh,m.normalize())),i(v,f,g.toArray())}function r(c,l,p,f=[0,0,0],d=36){i(new qi(c,l,7,d).rotateY(kr/2),p,f)}function a(c,l,p){i(new Ri(...l),p,c)}function s(){const c=new ct(Gr(t),new fi({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const l of t)l.dispose();return n}return{group:n,tube:o,torus:r,box:a,put:i,finish:s}}function ls(e,n){const t=Bi(e);t.torus(.317,.028,Mo),t.torus(.289,.014,In),t.torus(.283,.007,An),t.tube([-.079,0,0],[.079,0,0],.024,In),t.torus(.071,.006,In,[-.041,0,0],18);for(let o=0;o<22;o++){const r=2*kr*o/22;t.tube([o%2?.036:-.036,0,0],[0,.286*So(r),.286*xo(r)],.00165,"#929da4",4)}for(const o of[-1,1])t.box([0,o*.224,0],[.024,.046,.087],hc);const i=t.finish();return i.position.set(0,.345,n),i}function Xh(e){const n=new xn;e.add(n);const t=Bi(n),i=[0,.304,.052],o=[0,.745,.168],r=[0,.789,-.397];t.tube(i,[0,.693,-.437],.038),t.tube(o,r,.026),t.tube(i,o,.03),t.tube(o,[0,.85,.19],.019,In),t.tube([0,.666,-.438],[0,.85,-.38],.034),t.tube([-.07,.304,.052],[.07,.304,.052],.041,An),t.torus(.096,.009,An,[.063,.304,.052],26),t.torus(.048,.008,In,[.063,.345,.55],20);for(const _ of[-1,1]){const x=[_*.062,.345,.55];t.tube([_*.037,.304,.052],x,.016),t.tube(o,x,.014),t.tube([.066,.304+_*.095,.052],[.066,.345+_*.048,.55],.005,An,5)}t.put(new Bt(1,14,7).scale(.084,.032,.123),Mo,[0,.851,.19]),t.box([0,.845,.1],[.074,.038,.133],Mo),t.box([0,.795,.223],[.063,.035,.024],"#ea2316"),t.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),t.finish();const a=Bi(n);a.group.position.z=-.535;for(const _ of[-1,1])a.tube([.059*_,.345,0],[.047*_,.676,.095],.018,An),a.tube([.047*_,.676,.095],[0,.691,.1],.019,An),a.tube([0,.98,.065],[.203*_,1.011,.083],.014,In),a.tube([.194*_,1.01,.083],[.315*_,1.01,.101],.021,Mo),a.tube([.184*_,1.011,.072],[.274*_,.99,.024],.008,An);a.tube([0,.808,.145],[0,.951,.167],.018,In),a.tube([0,.951,.167],[0,.98,.065],.021,An),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=ls(a.group,0),c=ls(n,.55),l=[-1,1].map(_=>{const x=Bi(n);x.box([0,0,0],[.112,.024,.088],An),x.box([0,0,.046],[.079,.012,.005],hc);const R=Bi(n);return R.tube([0,0,0],[0,.164,0],.012,In),R.group.position.set(_*.081,.304,.052),{s:_,foot:x.finish(),lever:R.finish()}}),p=_=>e.getObjectByName(_),f=p("Pelvis"),d=p("Chest"),m=p("Head"),g=l.map(({s:_})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(x=>p(x+(_<0?"L":"R")))),v=new ge;function h(_,x,R,C,T,P,E){const M=E*Math.acos(Fn.clamp((T*T+P*P-R*R-C*C)/(2*R*C),-1,1)),w=Math.atan2(P,T)-Math.atan2(C*xo(M),R+C*So(M));return _.rotation.set(w,0,0),x.rotation.set(M,0,0),w+M}let u=1;function S(_,x){if(n.visible=_.riding,!_.riding){u=1;return}u+=((_.speed<.22?1:0)-u)*(1-Math.exp(-x*13));const R=_.pedalPhase,C=Math.min(1,_.speed/2.4),T=.012*C*xo(R);s.rotation.x=c.rotation.x=-_.odometer/.345,a.group.rotation.y=-_.steering*.41,f.position.set(T-.024*u,.955+.006*C*So(R*2)-.079*u,.177-.069*u),f.rotation.set(0,0,T*1.2);const P=-.5-.11*C;d.rotation.set(P,T*1.8,-T*1.8),m.rotation.set(-P*.92,-_.steering*.28,T);for(let E=0;E<2;E++){const{s:M,foot:w,lever:L}=l[E],[D,N,I,B,z]=g[E],O=R+(M===1?0:kr);L.rotation.x=-O,w.position.set(.114*M,.304+.164*So(O),.052-.164*xo(O));const X=E===0?u:0,ne=f.position.y-.008-Fn.lerp(w.position.y+.126,.113,X),ue=Fn.lerp(f.position.z-w.position.z-.081,.061,X),me=h(D,N,.39,.377,ne,ue,-1);D.rotation.z=(.034+.147*X)*M,I.rotation.set(-me,0,-D.rotation.z),v.set(.254*M,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(f.position).applyAxisAngle(ei(0,0,1),-f.rotation.z).sub(d.position).applyAxisAngle(ei(1,0,0),-P).sub(B.position),h(B,z,.288,.308,-v.y,-v.z,1),B.rotation.z=M*.088}}return{animate:S,vehicle:n}}const co=[[.012,.018,-.068,-.022,612,35,1060],[.018,.031,-.088,-.009,606,55,1056],[.028,.043,-.096,.003,588,82,1032],[.042,.055,-.098,.017,561,101,990],[.052,.062,-.096,.033,541,111,949],[.06,.066,-.099,.045,526,119,918],[.068,.069,-.097,.059,510,126,889],[.081,.073,-.094,.072,484,135,847],[.088,.076,-.094,.081,470,141,818],[.096,.079,-.095,.088,454,145,788],[.105,.081,-.095,.095,436,148,754],[.118,.083,-.095,.099,409,151,706],[.132,.083,-.093,.103,380,151,657],[.141,.082,-.093,.105,361,152,627],[.152,.082,-.097,.106,338,153,593],[.163,.083,-.1,.104,316,154,546],[.187,.085,-.098,.101,267,163,462],[.214,.083,-.092,.092,207,168,373],[.236,.078,-.074,.079,161,165,291],[.254,.065,-.051,.055,123,130,214],[.269,.042,-.032,.042,87,88,151],[.277,.001,.002,.003,69,2,117]],{sin:Ze,cos:kt,PI:Un,exp:Kh}=Math,ln=(e,n)=>Kh(-(e*e)/(n*n));function Yh(e){e.clear();const n=Ot("wajah"),t=Ot("profil"),i=[],o=new xn;e.add(o);function r(u,S,_,x,R,C,T=.84){const P=[],E=[],M=[],w=[];for(let I=0;I<=x;I++)for(let B=0;B<=_;B++){const[z,O,X,ne,ue,me=1]=R(B/_,I/x,I);P.push(z,O,X),E.push(ne,1-ue),w.push(me,me,me);const Be=I*(_+1)+B;B<_&&I<x&&M.push(Be,Be+_+1,Be+1,Be+1,Be+_+1,Be+_+2)}const L=new an;for(const[I,B,z]of[["position",P,3],["uv",E,2],["color",w,3]])L.setAttribute(I,new Pn(B,z));L.setIndex(M),L.computeVertexNormals();const D=new Dr({map:S,side:Ct,vertexColors:!0});D.emissiveMap=S;const N=new ct(L,D);N.name=C,N.receiveShadow=!0,i.push([D,T,N]),u.add(N)}function a(u,S,_){const[x,R,C,T,P,E,M]=S,w=kt(u),L=Ze(u)*R,D=Math.abs(L),N=(T+C)*.5-(T-C)*.5*(w>0?w**.76:w),I=ln(L,.013)*(.024*ln(x-.098,.016)+.012*ln(x-.119,.028))+.009*ln(D-.013,.009)*ln(x-.093,.009),B=.007*ln(D-.034,.018)*ln(x-.137,.012),z=.006*ln(D-.045,.023)*ln(x-.114,.02),O=N+(B-I-z)*Math.max(0,w);if(_){const X=Fn.clamp(694+O*3660,440,928);return[L,x,O,X/1152,M/2048,w<0?.52:.94]}return[L,x,O,(321-E*Ze(u)*(1-.19*ln(x-.048,.052)))/639,(P+Ze(u)*16-12*ln(x-.037,.036))/1137,1.16]}r(e.parent,n,30,7,(u,S)=>{const _=2*Un*(u-.5),x=.057+.027*(1-S)**3+.003*S*S;return[Ze(_)*x,.495+.117*S,-.015+.005*S-kt(_)*x*.96,(319-60*Ze(_))/639,(675-58*S)/1137,.95-.24*S]},"Leher",.75);const s=new Ki;s.colorSpace=Ln;const c=Promise.all(wo.slice(-2)).then(()=>{const u=document.createElement("canvas"),S=u.width=1024,_=u.height=560,x=u.getContext("2d"),R=x.createImageData(S,_);function C({image:M}){const w=document.createElement("canvas");w.width=M.width,w.height=M.height;const L=w.getContext("2d");L.drawImage(M,0,0);const D=L.getImageData(0,0,w.width,w.height).data;return(N,I,B)=>D[((N*w.width|0)+(I*w.height|0)*w.width)*4+B]}const T=C(n),P=C(t),E=co.length-1;for(let M=0;M<S;M++){const w=((M+.5)/S-.5)*Un*2,L=Fn.smoothstep(Math.abs(w),.88,1.53),D=co.map(N=>{const I=a(w,N,!1),B=a(w,N,!0);return[I[3],I[4],B[3],B[4]]});for(let N=0;N<_;N++){const I=(1-(N+.5)/_)*E,B=I|0,z=D[B],O=D[B+1],X=I-B,ne=z[0]+X*(O[0]-z[0]),ue=z[1]+X*(O[1]-z[1]),me=z[2]+X*(O[2]-z[2]),Be=z[3]+X*(O[3]-z[3]),$=4*(N*S+M);for(let ee=0;ee<3;ee++)R.data[$+ee]=(1-L)*T(ne,ue,ee)+L*P(me,Be,ee);R.data[$+3]=255}}x.putImageData(R,0,0),s.image=u,s.needsUpdate=!0});wo.push(c),r(e,s,88,co.length-1,(u,S,_)=>{const x=(u-.5)*Un*2,[R,C,T]=a(x,co[_],!1);return[R,C,T,u,1-S,.56+.56*Fn.smoothstep(kt(x),-.42,.48)]},"Wajah");for(const u of[-1,1])r(e,t,12,10,(S,_)=>{const x=(S-.5)*Un,R=Math.sin(Un*_)**.58,C=.004+.022*Ze(x)*R+.006*(_-.5);return[u*(.076+.02*kt(x)*R),.07+.065*_,C,(736+79*Ze(x)*R)/1152,(854-205*_)/2048,.9]},"Telinga");r(e,t,40,12,(u,S)=>{const _=u*Un*2,x=kt(_),R=(1-S)*(1.72-1.08*x),C=Ze(R)*(1+.032*Ze(_*9+S*6)+.017*Ze(_*17-S*4)),T=.011-.12*C*x;return[Ze(_)*C*.106,.16+.13*kt(R),T,(710+T*1470)/1152,(108+330*(1-S))/2048,.71]},"Rambut");const l=[],p=[],f=[],d=[];function m(u,S,_,x=.53){const R=new Kl(u.map(M=>new ge(...M))),C=14,T=7,P=l.length/3,E=R.computeFrenetFrames(C,!1);for(let M=0;M<=C;M++){const w=M/C,L=R.getPointAt(w),D=S*(.03+Math.sin(Math.PI*(.21+.79*w))**.86)*(1-.38*w);for(let N=0;N<T;N++){const I=N*2*Un/T,B=L.clone().addScaledVector(E.normals[M],D*kt(I)).addScaledVector(E.binormals[M],x*D*Ze(I));l.push(...B.toArray()),f.push(...new Re(_).multiplyScalar((.62+.32*Ze(w*Un))*(N===1?1.4:1)).toArray()),d.push(N/T,w);const z=P+M*T+N,O=P+M*T+(N+1)%T;M<C&&p.push(z,O,z+T,z+T,O,O+T)}}}const g=["#252328","#191a20","#2c2c31","#121317","#35333a"];for(const u of[-1,1]){for(let S=0;S<14;S++){const _=S/13,x=u*(.012+.028*_),R=.013+.006*Ze(2.4*S);m([[x,.269,-.046+.09*_],[u*(.042+.013*Ze(S)),.275+.015*Ze(4*S+.9*u),-.051+.11*_],[u*(.083+.016*kt(3.4*S+u)),.241+.015*Ze(S),-.041+.12*_],[u*(.096+.012*Ze(S)),.194+.008*kt(S+2*u),-.017+.103*_],[u*(.093+.012*kt(1.8*S)),.124+.035*Ze(5*S),.029+.068*_]],R,g[S%5])}for(let S=0;S<9;S++){const _=S/9,x=S<3;m([[u*(.006+.005*S),.25,-.085+.006*S],[u*(.021+_*.043+.006*Ze(S+u)),.224+.03*_,-.103+.036*_],[u*(.041+.044*_+.007*Ze(S+2*u)),.18+.021*_+.004*u,-.095+.034*_],[u*(.071+.019*_+.011*Ze(S)),.147+.031*_+.006*Ze(S*6+u),-.068+.038*_],[u*(.101+.005*Ze(S)),.135+.032*_,-.014+.021*_]],x?.0017:.0085,x?["#bebcc0","#686973","#96949c"][S]:g[S%5],.44)}for(let S=0;S<6;S++){const _=u*(.075+.005*S);m([[_,.158,.038],[_,.091,.058],[_*.97,.03,.045],[_*1.11,-.025,.035],[_*1.21,-.037-.011*kt(S),.041]],.011,S===2?"#77767b":g[S%5])}}for(const u of[-1,1])for(let S=0;S<13;S++){const _=S/13;m([[u*.009,.257,-.056+.07*_],[u*(.03+.021*_),.279+.016*Ze(S*5+u),-.05+.096*_],[u*(.09+.014*Ze(S*3+u)),.245+.017*Ze(S*8),-.031+.081*_],[u*(.105+.01*Ze(S*4+u)),.182+.028*kt(S),.008+.083*_],[u*(.094+.019*Ze(S)),.132+.033*kt(S),.039+.07*_]],S%3===0?.0014:.0027,S===2?"#6e6762":g[S%5],.6)}for(let u=0;u<26;u++){const S=2*u/25-1,_=.095*S,x=.104-.044*S*S;m([[_*.81,.208,x*.92],[_,.117,x+.018],[_*.89,.019,x+.014],[_*1.16,-.08+.022*kt(u*3),x+.045],[_*1.05+.009*Ze(u),-.147+.047*Math.abs(S)+.027*Ze(7*u),x+.061]],.012+.006*Ze(u*4)**2,u===5||u===21?"#62636e":g[u%5])}const v=new an;for(const[u,S,_]of[["position",l,3],["color",f,3],["uv",d,2]])v.setAttribute(u,new Pn(S,_));v.setIndex(p),v.computeVertexNormals();const h=new ct(v,new fi({vertexColors:!0,side:Ct,roughness:.55}));return o.add(h),(u,S,_,x)=>{o.rotation.x=.026*S*Ze(u*2-.7),o.rotation.z=.021*S*kt(u-.3);for(const[R,C,T]of i){const P=T.name!=="Rambut";T.receiveShadow=!(P&&x),R.emissive.setRGB(1,.925,.85).multiplyScalar((.022+(P&&x?.49:.33)*_)*C)}}}class qh extends Yl{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jh(t)}),this.register(function(t){return new em(t)}),this.register(function(t){return new lm(t)}),this.register(function(t){return new fm(t)}),this.register(function(t){return new um(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new im(t)}),this.register(function(t){return new om(t)}),this.register(function(t){return new rm(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new tm(t)}),this.register(function(t){return new cm(t)}),this.register(function(t){return new sm(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new dm(t)}),this.register(function(t){return new pm(t)})}load(n,t,i,o){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Gi.extractUrlBase(n);a=Gi.resolveURL(l,this.path)}else a=Gi.extractUrlBase(n);this.manager.itemStart(n);const s=function(l){o?o(l):console.error(l),r.manager.itemError(n),r.manager.itemEnd(n)},c=new Xs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(l){try{r.parse(l,a,function(p){t(p),r.manager.itemEnd(n)},s)}catch(p){s(p)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,o){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===mc){try{a[Ke.KHR_BINARY_GLTF]=new hm(n)}catch(f){o&&o(f);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new wm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const f=this.pluginCallbacks[p](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let p=0;p<r.extensionsUsed.length;++p){const f=r.extensionsUsed[p],d=r.extensionsRequired||[];switch(f){case Ke.KHR_MATERIALS_UNLIT:a[f]=new Zh;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[f]=new mm(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[f]=new gm;break;case Ke.KHR_MESH_QUANTIZATION:a[f]=new _m;break;default:d.indexOf(f)>=0&&s[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(s),l.parse(i,o)}parseAsync(n,t){const i=this;return new Promise(function(o,r){i.parse(n,t,o,r)})}}function jh(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $h{constructor(n){this.parser=n,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,o=t.length;i<o;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let o=t.cache.get(i);if(o)return o;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let l;const p=new Re(16777215);c.color!==void 0&&p.setRGB(c.color[0],c.color[1],c.color[2],Zt);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ir(p),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _r(p),l.distance=f;break;case"spot":l=new ql(p),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Rn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+n),o=Promise.resolve(l),t.cache.add(i,o),o}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(t.cache,s,c)})}}class Zh{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(n,t,i){const o=[];n.color=new Re(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],Zt),n.opacity=a[3]}r.baseColorTexture!==void 0&&o.push(i.assignTexture(n,"map",r.baseColorTexture,Ln))}return Promise.all(o)}}class Qh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Jh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new yt(s,s)}return Promise.all(r)}}class em{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class tm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class nm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=o.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Zt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ln)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class im{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class om{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(s[0],s[1],s[2],Zt),Promise.all(r)}}class rm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class am{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(s[0],s[1],s[2],Zt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Ln)),Promise.all(r)}}class sm{constructor(n){this.parser=n,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class cm{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Mn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class lm{constructor(n){this.parser=n,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,o=i.textures[n];if(!o.extensions||!o.extensions[this.name])return null;const r=o.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,a)}}class fm{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}}class um{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}}class dm{constructor(n){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const o=i.extensions[this.name],r=this.parser.getDependency("buffer",o.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=o.byteOffset||0,l=o.byteLength||0,p=o.count,f=o.byteStride,d=new Uint8Array(s,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(p,f,d,o.mode,o.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(p*f);return a.decodeGltfBuffer(new Uint8Array(m),p,f,d,o.mode,o.filter),m})})}else return null}}class pm{constructor(n){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const o=t.meshes[i.mesh];for(const l of o.primitives)if(l.mode!==tn.TRIANGLES&&l.mode!==tn.TRIANGLE_STRIP&&l.mode!==tn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],c={};for(const l in a)s.push(this.parser.getDependency("accessor",a[l]).then(p=>(c[l]=p,c[l])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(l=>{const p=l.pop(),f=p.isGroup?p.children:[p],d=l[0].count,m=[];for(const g of f){const v=new hn,h=new ge,u=new Sn,S=new ge(1,1,1),_=new jl(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&u.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,v.compose(h,u,S));for(const x in c)if(x==="_COLOR_0"){const R=c[x];_.instanceColor=new $l(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Ks.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),m.push(_)}return p.isGroup?(p.clear(),p.add(...m),p):m[0]}))}}const mc="glTF",Ui=12,fs={JSON:1313821514,BIN:5130562};class hm{constructor(n){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Ui),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-Ui,r=new DataView(n,Ui);let a=0;for(;a<o;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===fs.JSON){const l=new Uint8Array(n,Ui+a,s);this.content=i.decode(l)}else if(c===fs.BIN){const l=Ui+a;this.body=n.slice(l,l+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class mm{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,o=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},l={};for(const p in a){const f=Er[p]||p.toLowerCase();s[f]=a[p]}for(const p in n.attributes){const f=Er[p]||p.toLowerCase();if(a[p]!==void 0){const d=i.accessors[n.attributes[p]],m=Si[d.componentType];l[f]=m.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(p){return new Promise(function(f,d){o.decodeDracoFile(p,function(m){for(const g in m.attributes){const v=m.attributes[g],h=c[g];h!==void 0&&(v.normalized=h)}f(m)},s,l,Zt,d)})})}}class gm{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class _m{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class gc extends uf{constructor(n,t,i,o){super(n,t,i,o)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,o=this.valueSize,r=n*o*3+o;for(let a=0;a!==o;a++)t[a]=i[r+a];return t}interpolate_(n,t,i,o){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,l=s*3,p=o-t,f=(i-t)/p,d=f*f,m=d*f,g=n*l,v=g-l,h=-2*m+3*d,u=m-d,S=1-h,_=u-d+f;for(let x=0;x!==s;x++){const R=a[v+x+s],C=a[v+x+c]*p,T=a[g+x+s],P=a[g+x]*p;r[x]=S*R+_*C+h*T+u*P}return r}}const vm=new Sn;class xm extends gc{interpolate_(n,t,i,o){const r=super.interpolate_(n,t,i,o);return vm.fromArray(r).normalize().toArray(r),r}}const tn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Si={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},us={9728:ii,9729:yn,9984:Rs,9985:ho,9986:Ii,9987:Zn},ds={33071:As,33648:bs,10497:Xi},nr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Er={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Dn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sm={CUBICSPLINE:void 0,LINEAR:qs,STEP:lf},ir={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mm(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new fi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),e.DefaultMaterial}function Xn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Rn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Em(e,n,t){let i=!1,o=!1,r=!1;for(let l=0,p=n.length;l<p;l++){const f=n[l];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(o=!0),f.COLOR_0!==void 0&&(r=!0),i&&o&&r)break}if(!i&&!o&&!r)return Promise.resolve(e);const a=[],s=[],c=[];for(let l=0,p=n.length;l<p;l++){const f=n[l];if(i){const d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):e.attributes.position;a.push(d)}if(o){const d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):e.attributes.normal;s.push(d)}if(r){const d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):e.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(l){const p=l[0],f=l[1],d=l[2];return i&&(e.morphAttributes.position=p),o&&(e.morphAttributes.normal=f),r&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function Tm(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,o=t.length;i<o;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bm(e){let n;const t=e.extensions&&e.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+or(t.attributes):n=e.indices+":"+or(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,o=e.targets.length;i<o;i++)n+=":"+or(e.targets[i]);return n}function or(e){let n="";const t=Object.keys(e).sort();for(let i=0,o=t.length;i<o;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Tr(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Am(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Rm=new hn;class wm{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new jh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,o=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);o=i&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&o<17||r&&a<98?this.textureLoader=new ks(this.options.manager):this.textureLoader=new Zl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,o=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][o.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:o.asset,parser:i,userData:{}};return Xn(r,s,o),Rn(s,o),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let o=0,r=t.length;o<r;o++){const a=t[o].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let o=0,r=n.length;o<r;o++){const a=n[o];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const o=i.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[l,p]of a.children.entries())r(p,s.children[l])};return r(i,o),o.name+="_instance_"+n.uses[t]++,o}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const o=n(t[i]);if(o)return o}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let o=0;o<t.length;o++){const r=n(t[o]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let o=this.cache.get(i);if(!o){switch(n){case"scene":o=this.loadScene(t);break;case"node":o=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":o=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":o=this.loadAccessor(t);break;case"bufferView":o=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":o=this.loadBuffer(t);break;case"material":o=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":o=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":o=this.loadSkin(t);break;case"animation":o=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":o=this.loadCamera(t);break;default:if(o=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!o)throw new Error("Unknown type: "+n);break}this.cache.add(i,o)}return o}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,o=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(o.map(function(r,a){return i.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(r,a){i.load(Gi.resolveURL(t.uri,o.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const o=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+o)})}loadAccessor(n){const t=this,i=this.json,o=this.json.accessors[n];if(o.bufferView===void 0&&o.sparse===void 0){const a=nr[o.type],s=Si[o.componentType],c=o.normalized===!0,l=new s(o.count*a);return Promise.resolve(new on(l,a,c))}const r=[];return o.bufferView!==void 0?r.push(this.getDependency("bufferView",o.bufferView)):r.push(null),o.sparse!==void 0&&(r.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=nr[o.type],l=Si[o.componentType],p=l.BYTES_PER_ELEMENT,f=p*c,d=o.byteOffset||0,m=o.bufferView!==void 0?i.bufferViews[o.bufferView].byteStride:void 0,g=o.normalized===!0;let v,h;if(m&&m!==f){const u=Math.floor(d/m),S="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+u+":"+o.count;let _=t.cache.get(S);_||(v=new l(s,u*m,o.count*m/p),_=new Ql(v,m/p),t.cache.add(S,_)),h=new ff(_,c,d%m/p,g)}else s===null?v=new l(o.count*c):v=new l(s,d,o.count*c),h=new on(v,c,g);if(o.sparse!==void 0){const u=nr.SCALAR,S=Si[o.sparse.indices.componentType],_=o.sparse.indices.byteOffset||0,x=o.sparse.values.byteOffset||0,R=new S(a[1],_,o.sparse.count*u),C=new l(a[2],x,o.sparse.count*c);s!==null&&(h=new on(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let T=0,P=R.length;T<P;T++){const E=R[T];if(h.setX(E,C[T*c]),c>=2&&h.setY(E,C[T*c+1]),c>=3&&h.setZ(E,C[T*c+2]),c>=4&&h.setW(E,C[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,a=t.images[r];let s=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,i){const o=this,r=this.json,a=r.textures[n],s=r.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(p){p.flipY=!1,p.name=a.name||s.name||"",p.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(p.name=s.uri);const d=(r.samplers||{})[a.sampler]||{};return p.magFilter=us[d.magFilter]||yn,p.minFilter=us[d.minFilter]||Zn,p.wrapS=ds[d.wrapS]||Xi,p.wrapT=ds[d.wrapT]||Xi,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==ii&&p.minFilter!==yn,o.associations.set(p,{textures:n}),p}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(n,t){const i=this,o=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(f=>f.clone());const a=o.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const d=new Blob([f],{type:a.mimeType});return c=s.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const p=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){const h=new Ki(v);h.needsUpdate=!0,d(h)}),t.load(Gi.resolveURL(f,r.path),g,void 0,m)})}).then(function(f){return l===!0&&s.revokeObjectURL(c),Rn(f,a),f.userData.mimeType=a.mimeType||Am(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[n]=p,p}assignTexture(n,t,i,o){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return o!==void 0&&(a.colorSpace=o),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const o=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new Jl,Xo.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new ef,Xo.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(o||r||a){let s="ClonedMaterial:"+i.uuid+":";o&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),o&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return fi}loadMaterial(n){const t=this,i=this.json,o=this.extensions,r=i.materials[n];let a;const s={},c=r.extensions||{},l=[];if(c[Ke.KHR_MATERIALS_UNLIT]){const f=o[Ke.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(s,r,t))}else{const f=r.pbrMetallicRoughness||{};if(s.color=new Re(1,1,1),s.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;s.color.setRGB(d[0],d[1],d[2],Zt),s.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(s,"map",f.baseColorTexture,Ln)),s.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,s.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(s,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(n)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=Ct);const p=r.alphaMode||ir.OPAQUE;if(p===ir.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,p===ir.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Gt&&(l.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new yt(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;s.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Gt&&(l.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Gt){const f=r.emissiveFactor;s.emissive=new Re().setRGB(f[0],f[1],f[2],Zt)}return r.emissiveTexture!==void 0&&a!==Gt&&l.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,Ln)),Promise.all(l).then(function(){const f=new a(s);return r.name&&(f.name=r.name),Rn(f,r),t.associations.set(f,{materials:n}),r.extensions&&Xn(o,f,r),f})}createUniqueName(n){const t=tf.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,o=this.primitiveCache;function r(s){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return ps(c,s,t)})}const a=[];for(let s=0,c=n.length;s<c;s++){const l=n[s],p=bm(l),f=o[p];if(f)a.push(f.promise);else{let d;l.extensions&&l.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ps(new an,l,t),o[p]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(n){const t=this,i=this.json,o=this.extensions,r=i.meshes[n],a=r.primitives,s=[];for(let c=0,l=a.length;c<l;c++){const p=a[c].material===void 0?Mm(this.cache):this.getDependency("material",a[c].material);s.push(p)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(c){const l=c.slice(0,c.length-1),p=c[c.length-1],f=[];for(let m=0,g=p.length;m<g;m++){const v=p[m],h=a[m];let u;const S=l[m];if(h.mode===tn.TRIANGLES||h.mode===tn.TRIANGLE_STRIP||h.mode===tn.TRIANGLE_FAN||h.mode===void 0)u=r.isSkinnedMesh===!0?new nf(v,S):new ct(v,S),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),h.mode===tn.TRIANGLE_STRIP?u.geometry=ss(u.geometry,zs):h.mode===tn.TRIANGLE_FAN&&(u.geometry=ss(u.geometry,mr));else if(h.mode===tn.LINES)u=new Nr(v,S);else if(h.mode===tn.LINE_STRIP)u=new of(v,S);else if(h.mode===tn.LINE_LOOP)u=new rf(v,S);else if(h.mode===tn.POINTS)u=new af(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(u.geometry.morphAttributes).length>0&&Tm(u,r),u.name=t.createUniqueName(r.name||"mesh_"+n),Rn(u,r),h.extensions&&Xn(o,u,h),t.assignFinalMaterial(u),f.push(u)}for(let m=0,g=f.length;m<g;m++)t.associations.set(f[m],{meshes:n,primitives:m});if(f.length===1)return r.extensions&&Xn(o,f[0],r),f[0];const d=new xn;r.extensions&&Xn(o,d,r),t.associations.set(d,{meshes:n});for(let m=0,g=f.length;m<g;m++)d.add(f[m]);return d})}loadCamera(n){let t;const i=this.json.cameras[n],o=i[i.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ni(Fn.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):i.type==="orthographic"&&(t=new Hs(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Rn(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let o=0,r=t.joints.length;o<r;o++)i.push(this._loadNodeShallow(t.joints[o]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(o){const r=o.pop(),a=o,s=[],c=[];for(let l=0,p=a.length;l<p;l++){const f=a[l];if(f){s.push(f);const d=new hn;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new sf(s,c)})}loadAnimation(n){const t=this.json,i=this,o=t.animations[n],r=o.name?o.name:"animation_"+n,a=[],s=[],c=[],l=[],p=[];for(let f=0,d=o.channels.length;f<d;f++){const m=o.channels[f],g=o.samplers[m.sampler],v=m.target,h=v.node,u=o.parameters!==void 0?o.parameters[g.input]:g.input,S=o.parameters!==void 0?o.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",h)),s.push(this.getDependency("accessor",u)),c.push(this.getDependency("accessor",S)),l.push(g),p.push(v))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(l),Promise.all(p)]).then(function(f){const d=f[0],m=f[1],g=f[2],v=f[3],h=f[4],u=[];for(let S=0,_=d.length;S<_;S++){const x=d[S],R=m[S],C=g[S],T=v[S],P=h[S];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=i._createAnimationTracks(x,R,C,T,P);if(E)for(let M=0;M<E.length;M++)u.push(E[M])}return new Ys(r,void 0,u)})}createNodeMesh(n){const t=this.json,i=this,o=t.nodes[n];return o.mesh===void 0?null:i.getDependency("mesh",o.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,o.mesh,r);return o.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,l=o.weights.length;c<l;c++)s.morphTargetInfluences[c]=o.weights[c]}),a})}loadNode(n){const t=this.json,i=this,o=t.nodes[n],r=i._loadNodeShallow(n),a=[],s=o.children||[];for(let l=0,p=s.length;l<p;l++)a.push(i.getDependency("node",s[l]));const c=o.skin===void 0?Promise.resolve(null):i.getDependency("skin",o.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const p=l[0],f=l[1],d=l[2];d!==null&&p.traverse(function(m){m.isSkinnedMesh&&m.bind(d,Rm)});for(let m=0,g=f.length;m<g;m++)p.add(f[m]);return p})}_loadNodeShallow(n){const t=this.json,i=this.extensions,o=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],a=r.name?o.createUniqueName(r.name):"",s=[],c=o._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(o.getDependency("camera",r.camera).then(function(l){return o._getNodeRef(o.cameraCache,r.camera,l)})),o._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(n)}).forEach(function(l){s.push(l)}),this.nodeCache[n]=Promise.all(s).then(function(l){let p;if(r.isBone===!0?p=new cf:l.length>1?p=new xn:l.length===1?p=l[0]:p=new Ks,p!==l[0])for(let f=0,d=l.length;f<d;f++)p.add(l[f]);if(r.name&&(p.userData.name=r.name,p.name=a),Rn(p,r),r.extensions&&Xn(i,p,r),r.matrix!==void 0){const f=new hn;f.fromArray(r.matrix),p.applyMatrix4(f)}else r.translation!==void 0&&p.position.fromArray(r.translation),r.rotation!==void 0&&p.quaternion.fromArray(r.rotation),r.scale!==void 0&&p.scale.fromArray(r.scale);return o.associations.has(p)||o.associations.set(p,{}),o.associations.get(p).nodes=n,p}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],o=this,r=new xn;i.name&&(r.name=o.createUniqueName(i.name)),Rn(r,i),i.extensions&&Xn(t,r,i);const a=i.nodes||[],s=[];for(let c=0,l=a.length;c<l;c++)s.push(o.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let p=0,f=c.length;p<f;p++)r.add(c[p]);const l=p=>{const f=new Map;for(const[d,m]of o.associations)(d instanceof Xo||d instanceof Ki)&&f.set(d,m);return p.traverse(d=>{const m=o.associations.get(d);m!=null&&f.set(d,m)}),f};return o.associations=l(r),r})}_createAnimationTracks(n,t,i,o,r){const a=[],s=n.name?n.name:n.uuid,c=[];Dn[r.path]===Dn.weights?n.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(s);let l;switch(Dn[r.path]){case Dn.weights:l=ya;break;case Dn.rotation:l=Pa;break;case Dn.translation:case Dn.scale:l=Ca;break;default:switch(i.itemSize){case 1:l=ya;break;case 2:case 3:default:l=Ca;break}break}const p=o.interpolation!==void 0?Sm[o.interpolation]:qs,f=this._getArrayFromAccessor(i);for(let d=0,m=c.length;d<m;d++){const g=new l(c[d]+"."+Dn[r.path],t.array,f,p);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Tr(t.constructor),o=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)o[r]=t[r]*i;t=o}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const o=this instanceof Pa?xm:gc;return new o(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Cm(e,n,t){const i=n.attributes,o=new df;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],c=s.min,l=s.max;if(c!==void 0&&l!==void 0){if(o.set(new ge(c[0],c[1],c[2]),new ge(l[0],l[1],l[2])),s.normalized){const p=Tr(Si[s.componentType]);o.min.multiplyScalar(p),o.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new ge,c=new ge;for(let l=0,p=r.length;l<p;l++){const f=r[l];if(f.POSITION!==void 0){const d=t.json.accessors[f.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){const v=Tr(Si[d.componentType]);c.multiplyScalar(v)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(s)}e.boundingBox=o;const a=new pf;o.getCenter(a.center),a.radius=o.min.distanceTo(o.max)/2,e.boundingSphere=a}function ps(e,n,t){const i=n.attributes,o=[];function r(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(const a in i){const s=Er[a]||a.toLowerCase();s in e.attributes||o.push(r(i[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});o.push(a)}return xt.workingColorSpace!==Zt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Rn(e,n),Cm(e,n,t),Promise.all(o).then(function(){return n.targets!==void 0?Em(e,n.targets,t):e})}async function ym(){const e=new AbortController,n=setTimeout(()=>e.abort(),18e3);try{let t=function(Q,ae,ke){xe=.16+.84*ke,N.material.opacity=.38*ae;const Ae=Q.x/Math.max(.85,Q.y),be=Q.z/Math.max(.85,Q.y);Ae===ne&&be===ue||(ne=Ae,ue=be,N.position.set(-.88*Ae,.019-.88*(Ae*T.x+be*T.z),-.88*be),X=-1,i())},i=function(){if(!(ee<.02&&X>=0&&X<.02&&!me)){X=ee,L.updateMatrixWorld(!0),I.clearRect(0,0,128,128),I.strokeStyle="#121924",I.lineCap="round",I.lineJoin="round";for(const{nodes:Q,size:ae}of z)I.beginPath(),I.lineWidth=ae,Q.forEach((ke,Ae)=>{O.setFromMatrixPosition(ke.matrixWorld).sub(L.position);const be=ke.name==="Head"?.155:0,U=64+40*(O.x-ne*(O.y+$+be-.88)),je=64+40*(O.z-ue*(O.y+$+be-.88));Ae?I.lineTo(U,je):(I.moveTo(U,je),I.lineTo(U+.1,je))}),I.stroke();if(d.vehicle.visible){I.lineWidth=1.9;const Q=(ae,ke,Ae=!1)=>{O.set(0,ae,ke).applyMatrix4(d.vehicle.matrixWorld).sub(L.position);const be=64+40*(O.x-ne*(O.y-.88)),U=64+40*(O.z-ue*(O.y-.88));Ae?I.moveTo(be,U):I.lineTo(be,U)};I.beginPath();for(const ae of[-.535,.55])for(let ke=0;ke<=24;ke++){const Ae=ke*Math.PI/12;Q(.345+.317*Math.sin(Ae),ae+.317*Math.cos(Ae),!ke)}Q(.345,.55,!0),Q(.306,.05),Q(.69,-.43),Q(.345,-.535),Q(.345,.55,!0),Q(.74,.16),Q(.78,-.4),Q(.96,-.43),I.stroke()}D.needsUpdate=!0}},o=function(Q,ae,ke){if((L.position.x!==Q.x||L.position.z!==Q.z)&&(T=Ro(Q.x,Q.z),T.x=wt(T.x,-.18,.18),T.z=wt(T.z,-.18,.18),w.quaternion.setFromUnitVectors(x,R.set(-T.x,1,-T.z).normalize()),h.setFromUnitVectors(v,R),N.quaternion.copy(w.quaternion),N.position.set(-.88*ne,.019-.88*(ne*T.x+ue*T.z),-.88*ue)),L.position.set(Q.x,Q.y+.003,Q.z),u.setFromAxisAngle(v,-Q.facing),s.quaternion.copy(h).multiply(u),Q.riding){const je=Math.sin(Q.facing),Ce=-Math.cos(Q.facing),Ue=Vt(Q.x+je*.535,Q.z+Ce*.535),Se=Vt(Q.x-je*.55,Q.z-Ce*.55),Ye=Math.atan2(Ue-Se,1.085);L.position.y=Math.max(L.position.y-.04,(Ue+Se)*.5+.003),s.quaternion.copy(u),s.rotateX(Ye),s.rotateZ(Q.lean)}s.visible=!ke,$=Q.lift;const Ae=Q.facing+Q.duck+2*Q.prone+Q.lift+Q.landing+Q.peekX;me=Math.abs(Ae-Be)>5e-4,Be=Ae,w.position.y=.013-$,w.material.opacity=1-.88*$,w.scale.y=1+Q.prone*.68,w.scale.x=1+Q.prone*.44,N.position.y=.019-.88*(ne*T.x+ue*T.z)-$,ee+=(Q.speed-ee)*(1-Math.exp(-ae*23));const be=wt(ee/.48,0,1),U=wt((ee-1.8)/1.9,0,1);P.weight=1-be,E.weight=be*(1-U),M.weight=be*U,le=Q.stride,E.timeScale=M.timeScale=0,E.time=le*E.getClip().duration,M.time=le*M.getClip().duration;for(const{bone:je,q:Ce,pos:Ue}of C)je.quaternion.copy(Ce),je.position.copy(Ue);c.update(ae);for(const{bone:je,q:Ce,pos:Ue}of C)Ce.copy(je.quaternion),Ue.copy(je.position);m(Q,ae),S.copy(u).invert().multiply(h).multiply(u).invert(),_.quaternion.premultiply(S),ie+=(Q.turning-ie)*(1-Math.exp(-ae*10)),_.rotateZ(-ie*.022*be),_.rotateX(-.04*wt((Q.speed-ee)*3,-1,1)),l.rotateY(-.085*ie),Q.riding!==d.vehicle.visible&&(X=-1),d.animate(Q,ae),f(Q.riding?Q.pedalPhase:le*Math.PI*2,be,xe,Q.portrait),i()};const r=await fetch(mf("penjelajah.glb"),{signal:e.signal});if(!r.ok)throw Error();const a=await new qh().parseAsync(await r.arrayBuffer(),""),s=a.scene,c=new hf(s),l=s.getObjectByName("Head"),p=s.clone(!0),f=Yh(l),d=Xh(s),m=Vh(s),g=Ot("kain");s.traverse(Q=>{Q instanceof ct&&(Q.receiveShadow=!0,Q.material.name==="Kain"&&(Q.material.map=g,Q.material.needsUpdate=!0))});const v=new ge(0,1,0),h=new Sn,u=new Sn,S=new Sn,_=s.getObjectByName("Chest"),x=new ge(0,0,1),R=new ge,C=["Pelvis","Chest","Head",...["L","R"].flatMap(Q=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(ae=>ae+Q))].map(Q=>{const ae=s.getObjectByName(Q);return{bone:ae,q:ae.quaternion.clone(),pos:ae.position.clone()}});let T=Ro(0,0);const[P,E,M]=["Idle","Walk","Run"].map(Q=>c.clipAction(Ys.findByName(a.animations,Q)).play()),w=new ct(new mn(1.26,1.07),new Gt({map:gn(96,96,Q=>{const ae=Q.createRadialGradient(48,48,0,48,48,48);ae.addColorStop(0,"#151323cc"),ae.addColorStop(.52,"#211d2c66"),ae.addColorStop(1,"#16132200"),Q.fillStyle=ae,Q.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));w.quaternion.setFromUnitVectors(new ge(0,0,1),new ge(-T.x,1,-T.z).normalize());const L=new xn;L.add(s,w);const D=gn(128,128,()=>{});D.name="cast";const N=new ct(new mn(3.2,3.2),new Gt({map:D,transparent:!0,depthWrite:!1,opacity:.38}));N.quaternion.copy(w.quaternion),N.position.set(-.7,.019-.7*T.x-.35*T.z,-.35),L.add(N);const I=D.image.getContext("2d",{willReadFrequently:!0}),B=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const Q of["L","R"])B.push([["Thigh"+Q,"Calf"+Q,"Shoe"+Q],6.5],[["UpperArm"+Q,"Forearm"+Q],6]);const z=B.map(([Q,ae])=>({nodes:Q.map(ke=>s.getObjectByName(ke)),size:ae})),O=new ge;let X=-1,ne=.84,ue=.4,me=!0,Be=0,$=0,ee=0,le=0,ie=0,xe=1;return{root:L,pedestrian:p,update:o,shadows:t,dispose(){c.stopAllAction(),c.uncacheRoot(s)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(n)}}const Tn="#191a1c",Di="#a6a9aa",Kn="#525657",Pm="#f5efc6",Lm="#303033";function lo(e,n,t,i,o=!1){const r=new tt(e,n,t),a=(p,f,d,m=Kn,g=6)=>r.rod(p,f,d,d,m,g,"vehicle"),s=(p,f,d,m,g,v,h)=>r.box(p,f,d,m,g,v,h,"vehicle");r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049);function c(p,f,d=12){let m;for(const[g,v,h,u,S=0]of p){const _=Array.from({length:d},(x,R)=>[g,v+h*st(R*nn/d),S+u*et(R*nn/d)]);if(m)for(let x=0;x<d;x++){const R=(x+1)%d,C=He(f,.79+.32*st(x*nn/d)),T=He(f,.79+.32*st(R*nn/d));r.face(m[x],m[R],_[R],_[x],[C,T,T,C],"vehicle")}m=_}}function l(p,f,d,m,g,v=22){for(let h=0;h<v;h++){const u=nn*h/v,S=nn*(h+1)/v;for(const _ of[-1,1]){const x=(R,C,T)=>[p+st(R)*C,.328+et(R)*C,_*T];r.face(x(u,f-m,d*.82),x(S,f-m,d*.82),x(S,f,d),x(u,f,d),g,"vehicle"),r.face(x(u,f,d),x(S,f,d),x(S,f+m*.31,0),x(u,f+m*.31,0),g,"vehicle")}}}for(const p of[-.624,.624]){r.ao(p,0,.42,.31,.05),l(p,.269,.057,.069,Tn),l(p,.21,.039,.019,Di),a([p,.328,-.084],[p,.328,.084],.056,Kn,10);for(let f=0;f<10;f++){const d=f*nn/10;a([p,.328,0],[p+.205*st(d),.328+.205*et(d),0],.01,Di,4)}for(const f of[-1,1])s(p,.329,f*.087,.035,.038,.016,Di),p>0?a([p,.33,f*.078],[.442,.846,f*.079],.027,Di):(a([p,.33,f*.082],[-.42,.664,f*.113],.031,"#814536"),a([p,.33,f*.086],[-.089,.319,f*.091],.039,Kn))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],i),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],Lm),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],i),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],i,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],i,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],Pm,10),a([.373,.487,0],[.437,1.009,0],.055,Tn),a([.482,1,0],[.342,.983,-.384],.025,Tn),a([.482,1,0],[.342,.983,.384],.025,Tn),a([-.205,.389,-.144],[-.205,.389,.144],.121,Kn,12),s(-.222,.326,0,.33,.147,.289,Tn),a([-.84,.349,.153],[-.123,.254,.153],.061,Kn,12),a([-.802,.352,.185],[-.276,.285,.185],.048,Di,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,Kn),s(-.844,.557,0,.036,.146,.245,Tn),s(.62,.828,0,.043,.097,.275,Tn);for(const p of[-1,1]){const f=p*.182;a([.426,1.052,f],[.417,1.261,f*1.83],.009,Kn),c([[.38,1.27,0,0,f*1.85],[.397,1.27,.052,.087,f*1.85],[.441,1.27,.043,.076,f*1.85],[.451,1.27,0,0,f*1.85]],Tn,8),a([.52,1.01,f],[.577,1.01,f],.038,"#db932e"),a([-.682,.699,f*.76],[-.23,.615,f*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,f*1.35],.019,Tn,5)}o&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function Um(){lo(-8.12,at(-8.12)+1.118,-.173,"#394857",!0),lo(Ge(-124)+4.8,-124,Le*.48,"#853326"),lo(Ge(39)-2.72,39,-Le*.62,"#283333",!0),lo(-34.6,at(-34.6)+1.91,-.58,"#873836")}function Dm(e,n,t){const i=new ge(0,1,0),o=new Cs().setFromNormalAndCoplanarPoint(i,new ge(0,.038,0)),r=new ni,a=new ge,s=new ge,c=new ge,l=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid"]);for(const g of n.children)(g.isLight||g===t||l.has(g.name))&&g.layers.enable(1);r.layers.set(1);let p,f="",d=-10;function m(g,v,h,u,S){if(!e||u==="Rendah"||S<.76||v.water<.07){un.reflection.value=0;return}const _=u==="Tinggi"?512:320,x=v.key+":"+_+":"+g.aspect+":"+g.fov;if(g.getWorldDirection(a),p&&f===x&&h-d<.95&&(h-d<(u==="Tinggi"?.088:.142)||s.distanceToSquared(g.position)<.006&&a.distanceToSquared(c)<7e-5))return;f=x,d=h,c.copy(a),s.copy(g.position),p||(p=new si(_,Math.round(_*.67)),un.sheet.value=p.texture),p.setSize(_,Math.round(_*.67));const R=s.x+c.x*6,C=s.z+c.z*6,T=Ro(R,C);i.set(-T.x,1,-T.z).normalize(),o.setFromNormalAndCoplanarPoint(i,new ge(R,Rt(R,C)+.038,C)),r.position.copy(s).addScaledVector(i,-2*o.distanceToPoint(s)),r.up.set(0,1,0).applyQuaternion(g.quaternion).reflect(i),r.lookAt(a.reflect(i).add(r.position)),r.projectionMatrix.copy(g.projectionMatrix),r.projectionMatrixInverse.copy(g.projectionMatrixInverse),r.updateMatrixWorld(),un.mirrorProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const P=e.getRenderTarget(),E=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(p),e.render(n,r),un.reflection.value=.94}finally{e.setRenderTarget(P),e.shadowMap.needsUpdate=E}}return{update:m,dispose(){un.sheet.value=null,p?.dispose()}}}function Im(e){const t=new an,i=new Float32Array(8500*6),o=new Float32Array(8500*2);for(let f=0;f<8500;f++){const d=Math.random(),m=Math.random(),g=Math.random();i.set([d,m,g,d,m,g],6*f),o[2*f+1]=1}t.setAttribute("position",new on(i,3)),t.setAttribute("tip",new on(o,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new Re}},a=new Gn({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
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
    }`}),s=new Nr(t,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",e.add(s);let c=0,l=0,p=0;return(f,d,m,g)=>{const v=Math.min(.25,Math.max(0,d-p));if(p=d,s.visible=f.rain>.001,!s.visible)return;const h=m==="Rendah"?3100:m==="Sedang"?6400:8500;t.setDrawRange(0,2*Math.floor(h*f.rain*(g?.36:1))),c+=v,l+=v*f.wind*(.86+.14*Math.sin(d*.57)),r.tick.value=c,r.wind.value=f.wind,r.drift.value=l,r.strength.value=f.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*f.day)}}const mi=(e,n,t)=>new Re(e).lerp(new Re(n),t),ji=e=>Math.max(0,Math.min(1,e)),br=2*Math.PI,Ar={seconds:{value:0},strength:{value:.14}},hs=["foliage","fronds","meadow","verge"];function Nm(e){e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",ze.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),Object.assign(e.uniforms,Ar),e.vertexShader=`uniform float seconds; uniform float strength;
`+e.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.71+.29*sin(dot(position.xz,vec2(.13,.19))+.83*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function Om(e){const n=e.material.map,t=gn(1536,768,()=>{}),i=t.image,o=i.getContext("2d"),r=i.width,a=i.height;t.name="liveSky",e.material.color.set(16777215),ht.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:t},c.uniforms.skyYaw={value:e.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const l=c.key+"-"+!!n.image;if(l===s)return;s=l;const{gold:p,day:f,night:d,cloud:m,fog:g,dir:v}=c,h=1-f,u=mi(1334714,10266808,m).lerp(new Re(330788),h),S=c.mist.clone().lerp(new Re(16751698),p*.76).lerp(new Re(2635863),d*.6),_=o.createLinearGradient(0,0,0,.56*a);if(_.addColorStop(0,u.getStyle()),_.addColorStop(.53,u.clone().lerp(S,.21).getStyle()),_.addColorStop(.89,S.getStyle()),_.addColorStop(1,c.mist.getStyle()),o.fillStyle=_,o.fillRect(0,0,r,a),n.image?.width>4&&(o.globalAlpha=(.83-.32*p)*(.13+f*.87)*(1-.72*g),o.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12+m*.17-.46*c.rain)+")",o.drawImage(n.image,0,0,r,a),o.filter="none",o.globalAlpha=1),d>.1&&m<.8)for(let T=1;T<720;T++){const P=Math.sin(T*78.298)*5261.133;o.fillStyle="rgba(234,243,255,"+d*(1-m)*(.23+.65*(P-Math.floor(P)))+")",o.fillRect(T*271.147%r,Math.abs(Math.cos(T*31.181))*a*.449,T%7?1:1.74,T%7?1:1.74)}const x=v.clone().applyAxisAngle(new ge(0,1,0),-e.rotation.y),R=(Math.atan2(x.z,-x.x)/br+1)%1*r,C=a*(.5-Math.asin(x.y)/Math.PI);o.globalAlpha=(1-m*.99)*(1-g)*ji(f+d+.1);for(const T of[R-r,R,R+r]){const P=o.createRadialGradient(T,C,1,T,C,d>.6?64:170);P.addColorStop(0,d>.6?"#f8faff":"#fff8da"),P.addColorStop(.11,d>.6?"#9abced87":"#ffdc867d"),P.addColorStop(1,d>.6?"#73a5fc00":"#ffab4700"),o.fillStyle=P,o.fillRect(T-180,C-180,360,360),o.fillStyle=d>.6?"#e1edff":"#fff7d9",o.beginPath(),o.ellipse(T,C,5.4/Math.max(.23,Math.hypot(v.x,v.z)),5.4,0,0,br),o.fill()}o.globalAlpha=1,t.needsUpdate=!0,e.material.map=t}}function Fm(e){const{altitude:n,cloud:t,day:i,gold:o,night:r,fog:a,rain:s,sun:c,heat:l}=e,p=n<-.09?-1:1,f=new ge(p*Math.cos(e.a),Math.max(.07,n*p),.145+.14*Math.cos(e.a)).normalize(),d=mi(13623519,9871268,t).lerp(new Re(16758147),o*.75).lerp(new Re(2373199),1-i),m=mi(15200255,14147309,t).lerp(new Re(16763301),o*.47).lerp(new Re(9547483),1-i),g=mi(16047300,12963796,t).lerp(new Re(7834802),1-i),v=mi(16774375,16747335,o).lerp(new Re(10865407),1-i),h=i*c*3.12*l+r*.32*(1-t*.79),u=.625+i*(.675+t*.74-.55*s-.2*o),S=mi(16185847,14936303,t).lerp(new Re(16623477),o*.66).lerp(new Re(8560083),1-i).multiplyScalar(.16+i*(.91-.25*t-.22*s)*l);return{...e,dir:f,mist:d,hemi:u,power:h,tint:S,ambient:m,ground:g,sun:v,glow:Math.max(r,1-i),shadow:ji(h/2.4)}}function Bm(e,n,t,i){const o=Om(n);let r="",a,s="";const c=gn(96,96,(g,v,h)=>{const u=g.createRadialGradient(48,48,1,48,48,48);u.addColorStop(0,"#fffcef"),u.addColorStop(.14,"#ffde9ca1"),u.addColorStop(.38,"#ffae5d3b"),u.addColorStop(1,"#ff993300"),g.fillStyle=u,g.fillRect(0,0,v,h)}),l=Array.from({length:7},()=>{const g=new ct(new mn(3.85,3.85),new Gt({map:c,transparent:!0,blending:Ao,depthWrite:!1}));return g.visible=!1,e.add(g),g}),p=new _r(16759402,0,12,1.87),f=new _r(16760692,0,11,1.78);i&&e.add(f,p);for(const g of hs)ht[g].onBeforeCompile=Nm;const d=Gm(i?Im(e):null);return(g,v,h,u,S)=>{const _=S?"ref":Math.floor(Qi.minute)+Qi.preset+Qi.values.join("/"),x=_!==r||u!==s;if(x){r=_,s=u,a=Fm(gf(S?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:Qi)),e.userData.weather=a,e.fog.near=1.2+25*(1-a.fog)**2;const R=u==="Rendah"?93:u==="Sedang"?115:139;e.fog.far=18+(R-18)*(1-a.fog)**1.5,e.fog.color.copy(a.mist),e.background.copy(a.mist),ht.far.color.copy(a.mist).multiplyScalar(1.23),ht.far.color.r*=1.24;for(const C of hs){const T=ht[C];T.isMeshBasicMaterial?T.color.copy(a.tint).multiplyScalar(.86):T.color.setRGB(.86,.98,1.19).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}ht.asphalt.roughness=1-.39*a.water,ht.asphalt.normalScale.setScalar(.57-.27*a.water),ht.asphalt.color.setScalar(1-.16*a.water),un.water.value=a.water,un.haze.value.copy(a.mist),ht.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.12+.85*a.glow),ht.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),ht.pools.opacity=a.glow*(i?.38:.68),ht.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),Ar.strength.value=a.wind}if(o(a),t(g.x,g.z,a,x),a.glow>.015){const R=[];for(const[C,T,P]of Fr){const E=Math.hypot(C-g.x,T-g.z);E<58&&R.push({x:C,z:T,y:Rt(C,T)+P,d:E})}R.sort((C,T)=>C.d-T.d);for(let C=0;C<l.length;C++){const T=l[C],P=R[C];if(T.visible=!!P,P&&(T.position.set(P.x,P.y-.066,P.z),T.quaternion.copy(v.quaternion),T.material.opacity=a.glow*.81*ji((58-P.d)/22)),C>1||!i)continue;const E=C===0?f:p;P?(E.position.set(P.x,P.y-.18,P.z),E.intensity=a.glow*(C?50:55)*ji((27-P.d)/7)):E.intensity=0}}else{f.intensity=p.intensity=0;for(const R of l)R.visible=!1}return un.rainClock.value.set(h,a.rain),Ar.seconds.value=h,d(a,h,u,v),a}}function Gm(e){const n=document.getElementById("weatherFX"),t=n.getContext("2d"),i=matchMedia("(prefers-reduced-motion:reduce)").matches,o=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,l,p,f)=>{if(e&&e(c,l,p,i),c.rain<=0){s||t.clearRect(0,0,n.width,n.height),s=!0,r=l+5,La(c);return}const d=Math.min(p==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*d),g=Math.ceil(innerHeight*d);(n.width!==m||n.height!==g)&&(n.width=m,n.height=g),t.clearRect(0,0,m,g),s=!1;let v=!1;if(c.storm&&l>r&&(r=l+6+Math.random()*9,a=l,v=!0),c.storm&&!i&&l-a<.29&&(t.fillStyle="rgba(204,220,255,"+.19*(1-(l-a)/.29)+")",t.fillRect(0,0,m,g)),La(c,v),e)return;const h=Math.min(o.length,(p==="Rendah"?344:p==="Sedang"?584:850)*(i?.52:1)*c.rain),u=c.wind*.47*(.85+.15*Math.sin(l*.56));t.lineCap="round";for(let _=0;_<3;_++){t.lineWidth=(.62+.35*_)*d,t.strokeStyle="rgba(209,227,243,"+(.16+_*.084)*(.68+c.day*.32)+")",t.beginPath();for(let x=_;x<h;x+=3){const[R,C,T,P]=o[x],E=.64+_*.63+.48*T,M=l*E+C,w=M%1,L=(R+u*M*g/(m+80)+Math.floor(M)*.431)%1*(m+80)-40,D=w*(g+60)-30,N=(5+5.4*_+7*P)*(c.rain*.57+.62)*d;t.moveTo(L,D),t.lineTo(L+u*N,D+N)}t.stroke()}const S=ji(.53+f.matrixWorld.elements[9]*f.projectionMatrix.elements[5]*.5);t.lineWidth=d,t.strokeStyle="rgba(218,231,242,.24)",t.beginPath();for(let _=0;_<h*.16;_++){const[x,R,C,T]=o[_],P=l*2.8+x,E=P%1;if(E>.57)continue;const M=g*(S+(1-S)*(.21+C*.79)),w=m*((R+Math.floor(P)*.192)%1);Math.abs(w-m*.5)<m*.084&&M<g*.91||(t.moveTo(w+E*12*C,M),t.ellipse(w,M,E*12*C,E*2.7*C,0,0,br))}t.stroke()}}function Hm(e){const{x:n,z:t,w:i,d:o,yaw:r}=e,a=new tt(n,t,r);a.levelHouse(i,o,.4);const s=o/2,c=i/2,l=3.39,p=s-1.8;a.box(0,.2,0,i,.4,o,"#827769","cement",2),a.box(0,1.81,-.91,i,2.98,o-1.8,"#afa79a","cement",3),dt(a,0,.4,p+.02,i,2.94,!1,[.63,1.68,1.24]);const f=a.at(0,p+.08);f.box(0,1.55,0,1.28,2.32,.12,"#38251f");for(const h of[-1,1]){f.box(h*.517,1.56,.071,.096,2.22,.05,"#684135"),a.box(h*(c-.29),1.73,s-.16,.23,2.91,.23,"#60b08a");const u=a.at(h*c,-.91,h*Le/2);dt(u,0,.43,.012,o-1.82,2.87,!1,[1.67,1.64,1.53]),u.box(0,.54,.045,o-1.8,.24,.07,"#746d62");for(const S of[-1.85,-.42,.86,2.13])u.box(S,2.83,.061,.84,.28,.062,"#3d3b37")}const d=c+.45,m=s+.47,g=5.5;for(const h of[-1,1])a.face([-c,l,h*s],[c,l,h*s],[0,g,h*s],null,"#57bd96"),a.face([0,g,-m],[0,g,m],[h*d,l,m],[h*d,l,-m],"#ad8f7e","roof",[4,2]),a.rod([h*d,l,m],[0,g,m],.095,.09,"#544135",5);a.face([-d,2.91,m+.36],[d,2.91,m+.36],[d,3.47,p],[-d,3.47,p],"#7a6555"),a.box(0,2.89,m+.34,2*d,.13,.137,"#4b3729");const v=a.at(-i*.26,s+.03);v.box(0,1.64,0,i*.48,2.78,.15,"#c4bdaf","cement",2);for(const h of[-.76,.64])v.box(h,2.62,.092,.73,.23,.061,"#373731");v.box(0,2.98,.08,i*.49,.14,.25,"#604c3c"),a.box(0,g,0,.24,.15,2*m,"#754f40")}function km(){for(let r=0;r<7;r++){const a=-62+(r+.5)*17.700000000000003/7,s=(-44.3- -62)/7*1.008+.01,c=new tt(Ge(a)-3.59,a,Le/2+Math.atan((Ge(a+1)-Ge(a-1))/2));c.box(0,.15,0,s,.56,.245,"#716e64","cement",1.5),dt(c,0,.005,.132,s,.43,!0,[.77,.81,.71]),c.box(0,.735,0,s,.62,.154,"#e8e7df"),c.box(0,1.055,0,s,.046,.19,"#d3d0be");for(const l of r===6?[-s/2,s/2]:[-s/2])c.box(l,.7,0,.265,1.25,.284,"#f1f0e9"),c.box(l,.183,.011,.29,.41,.29,"#8d897b","cement",1.6);c.block(0,0,s,.3,1.32)}const t=new tt(Ge(81.8)+3.53,81.8,Le/2-.148);for(let r=0;r<6;r++){const a=t.at(-4.1+1.64*r,0,Le);a.box(0,.27,0,1.65,.77,.27,"#676656","cement",1.6),dt(a,0,.005,.14,1.65,.647,!0,[.8,.87,.73]),a.box(0,.66,0,1.65,.046,.32,"#ada494"),a.block(0,0,1.65,.3,.68)}const i=t.at(-4.93,2.72,-Le/2);i.box(0,.26,0,5.8,.76,.32,"#777263","cement",2),dt(i,0,0,.17,5.79,.64,!0,[.89,.89,.83]),i.block(0,0,5.8,.34,.68);for(let r=0;r<10;r++){const a=86.9+r*.25;new tt(Ge(a)+3.64,a,-.149).ground(0,0,2.7,.266,[1.23,1.14,.96],"gravel",.039,2)}const o=new tt(Ge(-44.1)-3.12,-44.1);o.box(.12,2.44,.04,.345,.51,.24,"#bdbfba");for(let r=0;r<3;r++)o.box(.14,2.27+.154*r,.165,.051,.05,.02,"#444645")}const{sin:dn,cos:Rr,PI:yo}=Math;function _c(e,n,t,i,o,r=0){const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[l,p]=a[c-1],[f,d]=a[c];e.rod([n,t+l*o,i],[n,t+f*o,i],p*o,d*o,He(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}e.rod([n,t+.86*o,i],[n,t+.87*o,i],.43*o,.003,"#392a20",16);for(let c=0;c<17;c++){const l=c*2.399+r,p=o*(.49+.72*c/16),f=o*(2.77-1.03*c/16+.24*dn(c*23)),d=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(g,v)=>{const h=v*o*Math.pow(Math.sin(yo*g),.63)*.135,u=g*p;return[n+u*Rr(l)-h*dn(l),t+.86*o+f*(g-.48*g*g)-.8*p*g**4+.27*Math.abs(h),i+u*dn(l)+h*Rr(l)]};for(let g=0;g<5;g++)for(const v of[-1,1]){const h=g/5,u=(g+1)/5;e.face(m(h,0),m(u,0),m(u,v),m(h,v),[He(d,.55+h),He(d,.55+u),He(d,1.12+.48*u),He(d,1.02+.38*h)],"leaf")}}}function Vm(){const e=gn(512,512,(n,t,i)=>{const o=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=o[r],n.fillRect(0,0,t,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,t,2),n.fillRect(0,57,t,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=o[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*dn(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});bt("wrap",{map:e,emissiveMap:e})}function ms(e,n,t,i,o,r,a){const s=[1.15,1.13,1.05],c=(l,p)=>[n+(l-.5)*o,t+p*r,i+.019*dn(l*yo)+.015*dn(p*yo)];for(let l=0;l<3;l++){const p=l/3,f=(l+1)/3;e.face(c(p,0),c(f,0),c(f,1),c(p,1),s,"wrap",null,[[p,0],[f,0],[f,1],[p,1]].map(([d,m])=>[.003+.24*d,1-(a+.97-.94*m)/8]))}}function gs(e,n,t,i,o,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let l=1;l<c.length;l++){const[p,f]=c[l-1],[d,m]=c[l];e.rod([n,t+r*p,i],[n,t+r*d,i],o*f,o*m,l>5?s:a,9)}e.rod([n,t+.21*r,i],[n,t+.59*r,i],o*1.023,o*1.023,"#e1ddbf",9),e.rod([n,t+.28*r,i],[n,t+.44*r,i],o*1.032,o*1.032,s,9),e.rod([n,t+r,i],[n,t+r+.002,i],o*.47,3e-4,s,9)}function zm(e){Vm(),Eh("tokoBanner",[["TOKO GP",.55,.37,"#fff3de"]],"#962934","#fff0d9",4.9,(o,r,a)=>{o.fillStyle="#73252e",o.fillRect(0,.78*a,r,.22*a),o.fillStyle="#c14642",o.beginPath(),o.moveTo(0,0),o.lineTo(.26*r,0),o.lineTo(.14*r,.78*a),o.lineTo(0,.78*a),o.fill(),o.fillStyle="#eed7b1",o.fillRect(0,.014*a,r,.035*a)});for(let o=0;o<32;o++){const r=f=>[-2.58+5.16*f,3.26-.055*dn(f*yo),5.185+.024*dn(f*24)],a=o/32,s=(o+1)/32,c=r(a),l=r(s),p=f=>[f[0],f[1]-.923,f[2]+.078];e.face(p(c),p(l),l,c,"#ffffff","tokoBanner",null,[[a,0],[s,0],[s,1],[a,1]])}for(const o of[-1,1])e.rod([2.58*o,.23,4.74],[2.58*o,3.31,4.74],.045,.048,"#473f36",12),e.rod([2.58*o,2.01,4.74],[2.58*o,3.22,5.12],.019,.022,"#3d3631"),_c(e,o*2.21,.232,3.77,.395,o+1);const n=e.at(2.31,4.37);n.box(0,4.19,0,1.436,.929,.033,"#326579");for(const o of[3.79,4.59])n.box(0,o,.026,1.32,.03,.012,"#e8e4cd");for(let o=0;o<4;o++)for(let r=0;r<9;r++)ms(e,-1.99+r*.206,.641+.49*o,2.346,.181,.218+.06*(.5+.5*dn(r+o)),(o*3+r)%8);for(let o=0;o<6;o++)for(let r=0;r<7;r++)ms(e,-1.89+o*.154,2.61-r*.145+.011*dn(o*2),3.91+.04*dn(r*.48+o),.147,.141,(o+1)%8);for(let o=0;o<11;o++)gs(e,.31+o*.135,1.385,3.17,.051,.28+.06*Rr(o),["#6a913f","#824b21","#6fadb4"][o%3],["#933723","#247867","#b87922"][o%3]),e.box(.27+o*.15,.806,3.51,.136,.9,.038,o%2?"#92633d":"#724b32");for(let o=0;o<3;o++)gs(e,-1.61+o*.349,.245,3.38,.152,.53,"#47819a","#2f526c");dt(e,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let o=0;o<Nn.steps;o++){const r=e.at(.14,4.06+(o+.5)*Nn.tread);r.level=Nn.floor-(o+1)*Nn.rise-.136,r.box(0,.068,0,3.26,.136,.295,[1.29,1.23,1.11],"cement",1.52),r.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const t=e.at(0,0);for(const o of[-1,1])t.box(o*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);e.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),e.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),Fr.push([...e.xz(.35,4.48),e.level+2.08-.45]);const i=e.at(.23,5.81);i.level=void 0,i.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function Wm(){const e=new tt(Nn.x,Nn.z,Nn.yaw);e.level=Nn.floor-.24,e.block(0,-.55,5.56,6.94,4.4),e.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),e.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const t of[-1,1]){const i=e.at(t*2.76,-.5,t*Math.PI/2);for(let o=0;o<4;o++){i.box(-3+o*2,2.08,.025,.115,3.89,.078,"#adada7");for(let r=0;r<4;r++)i.box(-2.64+o*2+r*.22,3.39,.032,.12,.145,.08,"#565651")}dt(i,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),i.box(0,.43,.034,7,.54,.08,"#8d8779"),i.box(0,3.81,.034,7,.105,.08,"#a19b90")}e.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const t of[-1,1]){e.box(t*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),e.block(t*2.6,4.75,.12,.12,3.22),e.box(t*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let i=0;i<8;i++)e.box(t*(2.41-.054*i),1.75,3.94,.036,3,.06,"#54504d")}for(let t=0;t<4;t++){e.box(-1.17,.61+.49*t,2.22,1.94,.05,.46,"#84624a");for(let i=0;i<9;i++)e.box(-1.99+i*.206,.763+.49*t,2.25,.154,.235+.07*Math.sin(i+t),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(i+3*t)%5])}e.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),e.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),e.box(0,4,0,5.85,.18,8.31,"#7e8081"),e.box(0,3.88,4.02,5.74,1.19,.24,"#8e9092"),dt(e,0,3.32,4.15,5.71,1.12,!1,[.96,1.08,1.22]),e.box(0,4.51,4.02,5.92,.105,.35,"#575c60"),e.box(0,3.35,4.175,5.87,.096,.15,"#383939");for(const t of[-2.66,2.66])e.box(t,2.31,4.16,.144,4.36,.17,"#626569");e.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let t=0;t<26;t++)e.box(-2.84+t*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");e.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),zm(e),e.rod([2.51,4.4,4.05],[3.42,4.84,4.52],.032,.032,"#454644"),e.bulb(3.47,4.78,4.53,.19,.11,.13,"#4b5051"),e.ao(0,3.65,5.48,.72,.244);const n=new tt(3.23,-9.26,-.13);for(let t=-12;t<12;t++)for(let i=-10;i<16;i++){const o=t*.25,r=i*.25;n.face([o,.041,r+.25],[o+.25,.041,r+.25],[o+.25,.041,r],[o,.041,r],[1.75,1.6,1.48],"gravel",null,[[o,r+.25],[o+.25,r+.25],[o+.25,r],[o,r]].map(([a,s])=>[a/3,s/3]))}}function fo(e,n,t,i){const o=Math.ceil((n-e)/2.1);for(let r=0;r<o;r++){const a=e+(n-e)*r/o,s=e+(n-e)*(r+1)/o,c=(a+s)/2,l=Ge(s)-Ge(a),p=new tt(Ge(c)+t*3.03,c,Math.PI/2+Math.atan2(l,s-a)),f=Math.hypot(l,s-a)+.012,d=.65;p.box(0,d/2,0,f,d,.27,"#77786e","cement",1.8),dt(p,0,0,-t*.141,f,d,!0,[.82,.85,.84]),p.box(0,d+.035,0,f,.07,.33,"#c0b8a6"),p.block(0,0,f,.27,d)}}function Xm(){const e=new tt(70,-464.6,-.096),n="#d5ddbe",t="#47765a",i="#767362";for(let o=-17;o<6;o++)e.ground(0,o*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const o of[-1,1]){const r=o*2.79;e.block(r,0,.88,.84,4.51),e.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){e.box(r,a,0,.89,1.4,.88,i,"cement",1.6);for(let s=0;s<8;s++)e.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}e.box(r,2.22,.405,.16,1.08,.05,t),e.box(5.84*o,.31,0,5.36,.62,.32,t),e.box(5.84*o,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)e.box(o*(3.33+a*.45),.82,0,.26,.51,.21,n);e.block(5.84*o,0,5.36,.34,1.18);for(let a=0;a<7;a++)e.box(o*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])e.box(o*1.92,a,0,.82,.049,.07,"#302f2e");e.block(o*1.92,0,.83,.08,1.7)}e.box(0,4.51,0,6.73,.24,1.02,t),e.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let o=0;o<40;o++)e.box(-3.47+o*.178,4.92,0,.14,.18,1.5,"#434640");e.box(5.4,1.82,0,3.29,1.1,.16,t),e.box(5.4,2.42,0,3.46,.13,.32,"#426047"),e.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),e.block(-5.46,-8.74,14.36,2.84,4);for(let o=0;o<6;o++){const r=-11.7+o*2.39;e.box(r,1.99,-5.91,.19,3.98,.21,t),Bn(e,r+.78,1.02,-7.29,1.36,1.83,1)}e.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),e.box(-5.5,3.96,-5.56,15,.2,.2,t)}function Km(){Wm(),Ym()}function Ym(){km(),fo(-210,-195,-1),fo(-208,-194,1),fo(-330,-309,-1),fo(98,117,1),Xm()}function vc(e){if(!e.outline)return!1;const n=e.points.map(([f,d])=>[f-e.x,d-e.z]);_f(n)<0&&n.reverse();const t=new tt(e.x,e.z),i=3.32+.147*(e.id%4),o=.32;t.level=Math.max(...e.points.map(([f,d])=>Rt(f,d)))-.126;const r=He(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][e.id%5],1.281),a=n.map(([f,d],m)=>{const[g,v]=n[(m+1)%n.length],h=Math.hypot(g-f,v-d),u=t.at((f+g)*.5,(d+v)*.5,Math.atan2(v-d,f-g)),S=h<2.1?1e5:It(...u.xz(0,1.64))-.105*Math.min(h,13);return{q:u,L:h,score:S}}),s=a.reduce((f,d)=>d.score<f.score?d:f);for(const f of a){const{q:d,L:m}=f;dt(d,0,0,0,m,o,!0,[.89,.88,.79]),dt(d,0,o,0,m,i-o,!1,r),d.box(0,i-.08,.064,m+.12,.172,.246,"#674937");const g=Math.floor(m/2.64)||1;if(!(m<1.63))for(let v=0;v<g;v++){const h=m*((v+.5)/g-.5),u=f===s&&v===Math.floor(g/2);if(!u&&f!==s&&v%2===1)continue;const S=Math.min(1.488,m/g-.416),_=u?2.309:1.438,x=u?o:o+.728;d.box(h,x+_/2,.022,S+.115,_+.13,.074,"#714e3b"),Bn(d,h,x,.064,S,_,u?0:1),u&&(d.face([h-1.017,2.789,.71],[h+1.017,2.789,.71],[h+1.017,3.142,0],[h-1.017,3.142,0],"#bd9480","roof",[.71,.33]),d.box(h,2.75,.683,2.047,.076,.108,"#735340"))}}const c=vf.triangulateShape(n.map(([f,d])=>new yt(f,d)),[]),l=Math.max(5,Math.min(13,Math.ceil(Math.max(e.w,e.d)/1.9))),p=["#c3a790","#bd9183","#ddc0aa","#cda190"][e.id%4];for(const[f,d,m]of c){let S=function(_,x,R){t.face(_,x,R,null,p,"roof",null,[_,x,R].map(([C,,T])=>[C/3.63,T/3.63]))};const g=n[f],v=n[d],h=n[m],u=[];for(let _=0;_<=l;_++){const x=[];for(let R=0;R<=l-_;R++){const C=(g[0]*(l-_-R)+v[0]*_+h[0]*R)/l,T=(g[1]*(l-_-R)+v[1]*_+h[1]*R)/l,P=Math.min(3.65,Math.abs(xf(n,C,T))*.534);x.push([C,i+P,T])}u.push(x)}for(let _=0;_<l;_++)for(let x=0;x<l-_;x++){const R=u[_],C=u[_+1];S(R[x],R[x+1],C[x]),x<l-_-1&&S(C[x],R[x+1],C[x+1])}}return!0}const li="#65412c",qm="#989588",jm="#f0e8d2";function Ai(e,n,t,i,o,r){e.box(0,i/2,0,n+.09,i,t+.09,"#868071","cement",1.6),e.box(0,(o+i)/2,0,n,o-i,t,r);for(const[a,s,c]of[[0,t/2,n],[Le,t/2,n],[Le/2,n/2,t],[-Le/2,n/2,t]]){const l=e.at(0,0,a);dt(l,0,i,s+.012,c,o-i,!1,He(r,1.48)),dt(l,0,0,s+.058,c+.08,i,!0,[.93,.88,.81])}}function pn(e,n,t,i,o,r,a=1,s=li,c=!1){e.box(n,i+r/2,t+.038,o+.13,r+.13,.088,s);const l=o/a;for(let p=0;p<a;p++){const f=n+l*(p+.5-a/2);e.box(f,i+r/2,t+.085,l-.052,r,.031,"#252425"),c?Bn(e,f,i+.018,t+.104,l-.06,r-.29,0,[.91,.73,.62]):(e.box(f,i+.435*r,t+.105,l-.098,.81*r,.024,"#34413e"),e.box(f,i+.445*r,t+.121,l-.062,.036,.029,s),e.box(f,i+.81*r,t+.126,l-.09,.027,.02,"#887a61")),e.box(f,i+r-.236,t+.122,l,.056,.056,s),e.box(f,i+r-.118,t+.124,.03,.214,.023,s)}e.box(n,i-.042,t+.109,o+.21,.074,.18,s)}function Po(e,n,t,i,o,r,a="#bda392",s=0,c=0){const l=-n/2,p=n/2,f=i+o,d=t/2+.52;for(const m of[-1,1]){const g=m<0?l:p,v=i-(m>0?c:0),h=g+.46*m,u=v-(f-v)*.46/Math.abs(g-s),S=d*m;e.face([h,u,S],[h,u,-S],[s,f,-S],[s,f,S],He(a,1.29),"roof",[2*d/3.6,Math.hypot(s-h,f-u)/3.6]),e.box(h,u-.075,0,.095,.17,d*2+.05,"#50372b");for(const x of[-d,d])e.rod([h,u-.04,x],[s,f-.04,x],.102,.102,li,6),e.rod([h,u+.04,x],[s,f+.04,x],.05,.064,"#986047",7);const _=e.at(0,m*t/2,m<0?Le:0);_.face([m*l,i-c,0],[m*p,i-c,0],[s*m,f,0],null,r),c&&_.face([m*l,i-c,0],[s*m,f,0],[m*l,i,0],null,r),e.box(0,i-c-.015,m*t/2,n,.115,.11,li)}e.rod([s,f,-d-.11],[s,f,d+.11],.112,.112,"#995338",8)}function Lo(e,n,t,i,o,r,a,s=!0){const c=e.at(n,t),l=o/2,p=r+a;c.face([-l,r,i],[l,r,i],[l,p,0],[-l,p,0],s?qm:"#d4ad99",s?"solid":"roof",[o/3.1,i/3.1]),c.box(0,r-.064,i,o+.06,.123,.097,s?"#898578":"#764533");const f=Math.ceil(o/(s?.135:.44));for(let d=0;d<=f;d++){const m=o*(d/f-.5),g=s?.006:-.094;c.rod([m,p+g,0],[m,r+g,i],s?.017:.05,s?.017:.05,s?"#b5b3a9":li,4)}c.box(0,r-.128,i-.49,o-.15,.145,.102,"#514436")}function Uo(e,n,t,i,o,r=.19,a=jm){e.box(n,(o+i)/2,t,r,o-i,r,a);for(const[s,c,l]of[[i+.17,.34,.095],[i+.368,.056,.123],[o-.169,.162,.062],[o-.058,.057,.138]])e.box(n,s,t,r+l,c,r+l,a)}function $m(e,n,t,i){const a=t/2,s=2.14,c=a-s,l=e.at(0,-s/2);Ai(l,n,t-s,.36,3.58,"#e2c597"),i(l,3.58,n,t-s,1.95,"#b29582");const p=e.at(-n/2,-s/2,-Le/2),f=t-s;p.box(0,.36+.2,.034,f,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const g=(m+.5)/77-.5;p.box(f*g,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])pn(p,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])pn(e,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,li,m===-1.05);e.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),e.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),e.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),e.block(-n/2+.91,a+.207,1.871,.404,.144),e.block(-.97,a+.22,1.83,.423,.18);const d=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,g]of d.entries()){if(Uo(e,g,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const v=(g+d[m-1])/2,h=g-d[m-1];e.box(v,.36+.378,a-.12,h,.756,.18,"#e6dfcc"),e.box(v,.36+.78,a-.12,h,.088,.218,"#9b8064")}e.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),e.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),Lo(e,0,c-.035,2.79,n+1.06,3.05,.51)}function Zm(e,n,t){const i=t/2,o=.29,r=-.89,a=i-1.43,s=n-1.72,c=e.at(.86,(a+r)/2);Ai(c,s,a-r,o,3.03,"#c14d36");const l=e.at(.86,a);Po(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),l.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let d=0;d<8;d++)l.box(-.98,3.76+d*.145,.047,5.1-.45*d,.052,.058,"#785636");for(const[d,m,g,v]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])l.rod([d,m,.102],[g,v,.102],.055,.055,"#c19665",4);l.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),pn(l,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),pn(l,.42,.018,o+.033,1.02,2.31,1,"#824526",!0),pn(l,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const d of[-3.69,1.491,3.691])l.box(d,1.681,.031,.075,2.719,.089,"#8e3c29");l.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),l.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),l.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const d of[-3.556,1.37])Uo(l,d,1.283,o,2.777,.181,"#f6ebd8");Lo(l,-1.062,-.083,1.97,6.011,2.883,.543,!1);const p=e.at(-.156,(r-i)/2);Ai(p,n-.312,i+r,.203,3.058,"#e3ab86"),Po(p,n-.312,i+r,3.058,1.69,"#b66f53");const f=p.at(0,(i+r)/2);pn(f,-3.81,.015,.91,1.31,1.52,2,"#964333"),pn(f,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),Lo(f,-2.78,0,1.41,4.23,2.694,.358),Uo(f,-4.18,1.04,.205,2.65,.125),f.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),f.block(-3.55,.566,1.89,1.196,.214);for(const d of[2.89,4.53])l.rod([d,0,4.15],[d+.065,2.25,4.15],.041,.029,li),l.block(d,4.15,.08,.08,2.25);l.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function Qm(e,n,t){const o=n-2.38,r=t/2,a=3.52,s=e.at(2.38/2,0);Ai(s,o,t,.44,a,"#b7694a"),Po(s.at(0,0,Le/2),t,o,a,2.49,"#ac5e40","#b6937e");const c=s.at(o/2,0,Le/2);for(let p=0;p<55;p++){const f=.47+p*.099,d=Math.min(t,Math.max(0,(6-f)/2.49*t));c.box(0,f,.025,d,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const g=m*.891+p%2*.448;Math.abs(g)<d/2&&c.box(g,f+.045,.027,.012,.089,.009,"#a57e61")}}for(const p of[-5.738,-2.69,.34,3.326,5.738])c.box(p,1.82,.06,.145,3.64,.162,"#a29683");for(const p of[.98,3.96])pn(c,p,.061,1.491,.78,1.196,1,"#6d513b");dt(s,0,.44,r+.032,o,a-.44,!1,[1.48,1.21,.85]);for(let p=-3.43;p<3.8;p+=.66)s.box(p,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const p of[-2.03,-.27])s.box(p,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),pn(s,2.05,r+.041,1.131,1.609,1.532,2);const l=e.at(-o/2,-.4);Ai(l,2.38,t-.8,.313,3.071,"#d5b995"),Po(l.at(0,0,Le/2),t-.8,2.38,3.071,1.823,"#b88963"),pn(l,0,r-.4,.985,1.31,1.47,2)}function Jm(e,n,t,i,o=!1){const r=o?1.707:2.321,a=t/2,s=a-r,c=o?3.89:3.348,l=.29,p=e.at(0,-r/2);Ai(p,n,t-r,l,c,o?"#faf6e8":"#b2d7bd"),i(p,c,n,t-r,o?2.311:2.14,o?"#cba893":"#a28a78"),e.box(0,l/2,a-r/2,n,l,r,"#898277");for(let f=-2;f<=2;f++){const d=f*n/5;f===0?e.box(0,l+1.154,s+.039,1.049,2.31,.106,"#352e29"):(pn(e,d,s,.914,1.223,1.59,2,li),e.box(d,.642,a-.144,n/5,.701,.153,o?"#ccc9b6":"#88877d"),e.box(d,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let f=0;f<6;f++)Uo(e,(f/5-.5)*(n-.223),a-.147,l,2.843,.132);Lo(e,0,s-.03,r+.573,n+.904,2.943,.485,!o)}function e1(e,n){if(![12,14,15,16,28].includes(e.id))return!1;const t=new tt(e.x,e.z,e.yaw);return t.levelHouse(e.w,e.d,.29),t.ao(0,0,e.w*1.32,e.d*1.24),e.id===28?$m(t,e.w,e.d,n):e.id===14?Zm(t,e.w,e.d):e.id===15?Qm(t,e.w,e.d):Jm(t,e.w,e.d,n,e.id===12),!0}const _s="#c7bca8",t1="#78412b",xc=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function wr(e,n,t,i,o,r,a=!1){const s=t/2+.55,c=i/2+.56,l=[-s,n,c],p=[s,n,c],f=[s,n,-c],d=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),g=[-m,n+o,0],v=[m,n+o,0],h=2*s/3.7,u=2*c/3.7,S=(s-m)/3.7,_=Math.hypot(c,o)/3.7,x=Math.hypot(s-m,o)/3.7,R=He(r,1.35);if(e.face(l,p,v,g,R,"roof",null,[[0,0],[h,0],[h-S,_],[S,_]]),e.face(f,d,g,v,R,"roof",null,[[0,0],[h,0],[h-S,_],[S,_]]),e.face(p,f,v,null,R,"roof",null,[[0,0],[u,0],[u/2,x]]),e.face(d,l,g,null,R,"roof",null,[[0,0],[u,0],[u/2,x]]),a){e.box(0,n-.095,0,s*2,.2,c*2,_s);return}for(const[C,T]of[[l,g],[p,v],[f,v],[d,g],[g,v]])e.rod(C,T,.099,.098,"#854e3e");e.box(0,n-.102,0,s*2,.205,c*2,"#714630"),e.box(0,n-.09,0,s*2+.04,.085,c*2+.04,_s)}function vs(e,n,t,i,o,r,a){e.box(n,t,i+.027,o+.13,r+.14,.13,"#574233"),Bn(e,n,t-r/2,i+.103,o,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])e.box(n+s*(o/2+.017),t,i+.1,.065,r+.08,.083,a);e.box(n,t-r/2-.064,i+.112,o+.28,.098,.23,"#b3a698"),e.box(n,t+r/2+.056,i+.083,o+.18,.08,.157,a)}function n1(e){if(e.osm==851182190)return Hm(e);if(e1(e,wr)||vc(e))return;const{x:n,z:t,yaw:i,w:o,d:r,id:a}=e,s=new tt(n,t,i),c=Sf.includes(a),l=r/2,p=Tt(n,t)<51,f=V(.19,.47),d=f+(c?3.48:V(2.83,3.47)),m=Math.min(r*.25,V(1.24,2.13)),g=l-m;s.levelHouse(o,r,f);const v=c?"#edcc92":zt(xc),h=c?"#447260":zt([t1,"#5b473c","#876348","#607772","#4c564a"]),u=He(v,1.17);s.box(0,(d+f)/2-.059,-m/2,o,d-f-.08,r-m,"#bdb4a1"),s.box(0,f/2,0,o+.27,f,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,f-.045,0,o+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,o*1.6,r*1.5);const S=d-.18;dt(s,0,f,g+.014,o,S-f,!1,He(u,.68)),f>.3&&dt(s,0,0,l+.104,o+.245,f-.098,!0);const _=s.at(0,-l,Le);dt(_,0,f,.014,o,S-f,!1,u);for(const T of[-1,1]){const P=s.at(T*o/2,-m/2,T*Le/2);if(dt(P,0,f,.014,r-m,S-f,!1,u),p&&dt(P,T*-m/2,0,.14,r+.185,f-.088,!0),p||r>13)for(const E of[-1,1])vs(P,E*(r-m)*.226,f+1.585,.021,1.47,1.53,h);a%2===0&&P.box(0,f+.19,.027,r-m,.38,.056,"#807465")}if(wr(s,d,o,r,Math.min(3.28,Math.min(o,r)*V(.21,.32)),zt(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),Tt(n,t)>112)return;const x=Math.max(2,Math.round(o/3.5)),R=c?"#538471":zt(["#dad1bc","#a6987c","#d7c8b0","#786459"]),C=c?"#4e8065":"#877461";for(let T=0;T<=x;T++){const P=(o-.45)*(T/x-.5);if(a%3!==2)for(const[M,w,L,D]of[[f+.66,f+.81,.146,.106],[f+.81,d-.45,.106,.092],[d-.45,d-.37,.092,.133],[d-.37,d-.29,.134,.14]])s.rod([P,M,l-.16],[P,w,l-.16],L,D,R,14);else s.box(P,(f+d)/2-.08,l-.16,.2,d-f-.09,.22,R);if(s.box(P,f+.34,l-.16,.28,.68,.3,C),s.box(P,f+.697,l-.16,.32,.095,.36,"#d7c9b4"),s.box(P,d-.36,l-.16,.28,.24,.34,h),p&&T!==0&&(T+a)%2===0&&_c(s,P-.49,f+.02,l-.47,.365,a%4),T===x)continue;const E=(o-.45)*((T+.5)/x-.5);if(p){const M=d-.52;if(M-.165>f+2.45){s.box(E,M,g+.03,1.28,.235,.063,"#3a322a");for(let w=-1;w<=1;w++)s.box(E,M+.082*w,g+.074,1.32,.039,.08,h)}}if(T===Math.floor(x/2)||c&&T%2===1){s.box(E,f+1.225,g+.044,1.67,2.45,.151,"#514339"),Bn(s,E,f+.01,g+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const w of[-1,1])s.box(E+w*.124,f+1.14,g+.154,.032,.188,.056,"#af9155");if(p){const w=l-.7;s.rod([E,d-.16,w],[E,d-.47,w],.014,.014,"#39382e",5),s.rod([E,d-.55,w],[E,d-.43,w],.179,.046,"#475142",10),s.bulb(E,d-.574,w,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(E,g+.48,1.03,.55,"#8e643d","solid",f+.023);for(const L of[-1,1])s.ground(E+.39*L,g+.48,.041,.54,"#443927","solid",f+.027)}const M=Math.max(1,Math.ceil(f/.18)-1);for(let w=1;w<=M;w++){const L=f*(1-w/(M+1));s.box(E,L/2,l+.12+w*.274,2.06,L,.287,[1.08,1.06,1.02],"cement",1.55),s.box(E,L-.016,l+.134+w*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(E,l+.23+M*.138,2.09,.29*M+.16,f)}else if(vs(s,E,f+1.54,g+.02,Math.min(o/x-.6,2.04),1.66,h),p&&T%2===0){const M=f+.021,w=l-.52;for(const L of[-1,1]){const D=E+L*.59,N=w,I=s.at(D,N,.14*T),B=L===-1?"#9a5540":"#77543a";I.rod([0,M,0],[0,M+.247,0],.109,.163,B,9),I.rod([0,M+.212,0],[0,M+.26,0],.177,.177,"#b56f4d",9),I.bulb(0,M+.24,0,.16,.039,.16,"#332e20","solid",0);const z=.59+.126*Math.sin(T+a+L);for(let O=0;O<3;O++)I.at(0,0,O*Le/3).face([-z*.66,M+.15,0],[z*.66,M+.15,0],[z*.66,M+.15+z,.035],[-z*.66,M+.15+z,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(p){s.box(0,d-.29,l-.13,o+.14,.22,.25,C);for(let P=-o/2;P<o/2;P+=.53)s.box(P,d-.235,l-m/2,.082,.124,m+.81,"#5d4b3a");const T=s.at(0,l+.4);T.rod([-o/2-.54,d-.133,0],[o/2+.56,d-.133,0],.054,.054,"#746d62"),T.rod([o/2-.15,0,-.51],[o/2-.15,d-.13,0],.051,.051,"#7a756e")}c||s.ground(0,l+1.37,o+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function xs(e,n,t,i,o,r=!1){const a=new tt(e,n,t);a.box(0,o/2-.03,0,i,o+.06,.32,"#6e695d");for(const s of[0,Le])dt(a.at(0,0,s),0,0,.166,i,o,!0,[.916,.978,.93]);for(const s of[-1,1])dt(a.at(s*(i/2+.003),0,s*Le/2),0,0,0,.324,o,!0,[.82,.865,.87]);r&&a.box(0,o,0,i+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,i,.326,o+.04)}function i1(){const e=-Math.atan2(19.354,111.79);xs(-3.156,at(-3.156)+2.087,e,17.605,.473);for(let o=0;o<127;o++){const r=V(-11.34,5.44),a=V(.043,.111);Xe.bulb(r,V(.043,.427),at(r)+1.94,a*1.27,a,.087,zt(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}xs(-21.98,at(-21.98)-2.93,e,11.53,.52,!0);const n=Le/2-.132;for(const o of[-101])for(const r of o===-101?[1,-1]:[1]){const a=new tt(Ge(o)-2.547*r,o,n),s=o===-101?2.18:1.71;a.level=Ua(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[o,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-o)/1.34);for(let s=0;s<a;s++){const c=o+(s+.5)/a*(r-o),l=Ge(c)-3.18,p=Le/2-Math.atan((Ge(c-.56)-Ge(c+.56))/1.12),f=new tt(l,c,p),d=(c<0?.917:.55)+V(-.018,.021),m=(r-o)*1.015/a;f.level=Ua(l,c),f.box(0,d/2,0,m,d,.372,"#79694e"),dt(f,0,0,.194,m,d,!0,[.99,.931,.779]);for(let g=0;g<9;g++)f.bulb(V(-.57,.57),V(.085,d-.061),.17,V(.093,.173),V(.071,.121),.081,zt(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);f.block(0,0,m,.401,d)}}for(let o=0;o<102;o++){const r=-14.6+.197*o,a=new tt(r,at(r)-2.369,e);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),o%3===0&&a.bulb(0,.038,V(-.29,.27),.089,.057,.071,"#6e654c")}const t=new tt(-.594,-26.62,-.116);for(let o=0;o<40;o++){const r=(o-19.5)*.465;t.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let o=0;o<36;o++){const r=26.004+.38*o,a=Ge(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+V(-.24,.24)),s=r<32?21.93:14.23,c=new tt((s+a)/2,r),l=(s-a)/2;c.face([-l,.016,-.19],[l,.016,-.19],[l,.016,.19],[-l,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[o,r]of[[9.38,10.26],[21.28,9.85]])new tt(13.73,o,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const i=new tt(-13.69,at(-13.69)+2.43,e);for(const o of[-1.41,1.41])i.box(o,1.06,0,.38,2.12,.38,"#965338"),i.box(o,2.075,0,.54,.139,.52,"#815034"),i.box(o,2.207,0,.47,.135,.47,"#c99771"),i.block(o,0,.41,.41,2.3)}function o1(){const e=new tt(-36,at(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let t=0;t<12;t++){if(t===5)continue;const i=(t-5.5)*3.18;e.box(i,.31,0,3.18,.62,.19,"#777c70"),e.box(i,.807,0,3.18,.38,.169,n[t%5]),e.box(i,1.03,0,3.22,.07,.213,"#72795a"),e.box(i-1.54,.556,0,.175,1.11,.257,"#977155"),e.block(i,0,3.18,.18,1.08)}}function r1(e=a1){js.slice($s).forEach(e)}function a1(e){{if(vc(e))return;const{x:n,z:t,w:i,d:o,yaw:r,id:a}=e,s=new tt(n,t,r),c=V(.16,.5),l=c+V(2.95,3.62),p=o/2,f=Math.min(o*.23,1.38),d=p-f;s.levelHouse(i,o,c);const m=He(zt(xc),1.04);s.box(0,c/2,0,i+.19,c,o+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,i*1.52,o*1.5),dt(s,0,c,d,i,l-c,!1,He(m,.74)),dt(s.at(0,0,Le),0,c,p,i,l-c,!1,m),Bn(s,0,c,d+.023,Math.min(1.55,i*.45),2.36,0);for(const g of[-1,1]){const v=s.at(g*i/2,-f/2,g*Le/2);dt(v,0,c,0,o-f,l-c,!1,m),o>4.5&&Bn(v,0,c+.71,.026,1.48,1.49,1),i>5.5&&Bn(s,g*i*.304,c+.71,d+.027,Math.min(1.85,i*.236),1.49,1),s.box(g*(i/2-.21),l/2,p-.14,.19,l,.19,a%3===0?"#8e7250":"#e8ddc2")}wr(s,l,i,o,Math.min(3.18,Math.min(i,o)*V(.21,.35)),zt(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function s1(e=n1){js.slice(0,$s).forEach(e),o1(),i1(),Km()}function c1(){const e=[[-145,-111,-81,-44.1,-18,18,42,66,96,120,143].map(n=>[Ge(n)-2.87,n]),[-117,-93,-63,-39].map(n=>[n,at(n)+2.37])];for(const n of e)n.forEach(([t,i],o)=>{const r=new tt(t,i);if(r.post(0,0,i===-44.1?.09:.13,7.42,i===-44.1?"#373937":"#756f63",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),r.box(0,5.41,0,.38,.42,.33,"#5a5851"),Math.abs(i)>100)for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===e[1];if(o%2===1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),lc(s,1.852,0,c+.401)}if(o)for(let s=0;s<4;s++){const c=(s-1.5)*.264,l=s<3?7.03:5.43;r.box(c,l,0,.085,.196,.093,"#362f2e");const[p,f]=n[o-1];let d;for(let m=0;m<=7;m++){const g=m/7,v=[p+(t-p)*g+c,l-(s===3?3.8:2.17)*g*(1-g),f+(i-f)*g];d&&Xe.rod(d,v,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),d=v}}})}function Sc(e,n,t,i){const[o,r]=Tf(e,n,t);return[o,i-ri(o,r),r]}function Ss(e,n=!1){const t=Math.ceil((e.end-e.start)/(n?.45:1.19)),i=(o,r,a)=>Sc(e,o,r,a);for(let o=0;o<t;o++){let m=function(h,u,S,_,x,R,C,T="solid",P=[1,1]){const[E,M]=d(h,u,S),[w,L]=d(_,x,R);Xe.face(E,M,L,w,C,T,P)};const r=e.start+(e.end-e.start)*o/t,a=e.start+(e.end-e.start)*(o+1)/t,s=Da(e,r),c=Da(e,a),l=n?.128:.184,p=-e.depth*.55*s+.012,f=-e.depth*.55*c+.012,d=(h,u,S)=>[i(r,h,u),i(a,h,S)],g=He(n?"#302e21":"#233733",V(.81,1.07)),v=He(n?"#4f513c":"#5b7872",V(.82,1.15));if(m(-l,p,f,0,p+.004,f+.004,[g,g,v,v],"stream"),m(0,p+.004,f+.004,l,p,f,[v,v,g,g],"stream"),s*c>.5&&V()>.18){const h=r+V(.1,.7)*(a-r),u=p+(f-p)*(h-r)/(a-r)+.008;Xe.face(i(h,-l*.62,u),i(h+.013,-.01,u),i(h+.04,l*.47,u),null,"#8ba195")}if(n){for(const h of[-1,1])m(h*.11,p-.018,f-.018,h*.4,.005,.005,[[.16,.12,.076],[.18,.13,.09],[.72,.64,.46],[.69,.63,.46]],"gravel",[.45,.39]);continue}for(const h of[-1,1]){const u=.045+.006*Math.sin(r*.74+h),S=.045+.006*Math.sin(a*.74+h),_=V(.8,1.07),x=He([1.2,1.15,1.07],_),R=He([.48,.54,.38],_);m(h*.116,p-.07,f-.07,h*.302,u,S,[[.095,.12,.1],[.092,.11,.1],R,R],"cement",[.64,.29]),m(h*.302,u,S,h*.443,u-.007,S-.007,[R,R,x,x],"cement",[.69,.115]),m(h*.443,u-.007,S-.007,h*.48,-.042,-.042,[x,x,R,R],"cement",[.72,.09]),o%2===0&&Xe.face(i(r,h*.302,u+.002),i(r+.016,h*.302,u+.002),i(r+.018,h*.443,u-.004),i(r,h*.443,u-.004),"#524f41")}}}function l1(){const e=bt("stream");e.onBeforeCompile=n=>{n.uniforms.rainClock=un.rainClock,n.uniforms.haze=un.haze,n.vertexShader=`varying vec3 riverPos;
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
        #include <opaque_fragment>`)},Mf.forEach(n=>Ss(n,!n.lane)),Ss({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t,half:i,grate:o}of Ef){const r=t-i,a=t+i,s=(l,p,f)=>Sc(n,l,p,f),c=(l,p,f,d,m,g,v="solid")=>Xe.face(s(l,f,m),s(p,f,m),s(p,d,m),s(l,d,m),g,v,[(p-l)/1.8,(d-f)/1.8]);if(o){for(const l of[-1,1])c(r,a,.237*l,.387*l,.065,"#302f29");for(let l=r;l<a;l+=.088)c(l,l+.038,-.354,.354,.072,"#706c5b"),Xe.face(s(l,-.354,.072),s(l,.354,.072),s(l,.354,.033),s(l,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(t-.012,t+.012,-.492,.492,.074,"#45453e");for(const l of[r,a])Xe.face(s(l,-.505,.072),s(l,.505,.072),s(l,.505,-.04),s(l,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function mt(e,n,t,i,o,r,a,s,c,l=0,p="foliage"){const f=new tt(e,t,r),d=s%2*.5,m=s<2?.5:0,g=He(c,s===0?.76:.48),v=He(c,1.19),h=l?2:1;for(let u=0;u<h;u++){const S=u/h,_=(u+1)/h,x=(T,P)=>[(T-.5)*i,n+P*o,l*(1-Math.abs(2*T-1))+P*a],R=d+.006+.488*S,C=d+.006+.488*_;f.face(x(S,0),x(_,0),x(_,1),x(S,1),[g,g,v,v],p,null,[[R,m+.006],[C,m+.006],[C,m+.494],[R,m+.494]])}}function Mt(e,n,t,i=!1,o=0){Th(e,n,t,i,o);const r=V(0,Le),a=t*V(1.09,1.49);Zs(e,n,.334*a,o+t),o<.08&&t>.65&&Xe.ao(e,n,a*1.22,a*.95,.025);const s=i?[1.17,1.11,1.23]:zt([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const l=r+c*Le/2;mt(e,o-.056,n,a*.83,t*.81,l,V(-.26,.26)*t,i?2:3,He(s,.8),t>.95?.15*t:0)}}function ti(e,n,t){fc(e,n,t,"banana",0),Oo(e,n,t*.85,.75),Zs(e,n,t*.524,t);const i=V(0,Le);for(let o=0;o<2;o++){const r=i+o*Le/2,a=t*V(.81,1.13),s=t*V(.91,1.06),c=V(-.094,.094)*t;Tt(e,n)>18&&mt(e,0,n,a*.67,s*.8,r,c,1,[.87,.85,.78],.05*t)}Xe.rod([e,0,n],[e+.07,1.19,n],.125,.076,"#a59856",6,"palm"),Xe.ao(e,n,t*.77,t*.82),Xe.block(e,n,.21,.21,1.6)}function qn(e,n,t,i=!0){const o=e+V(-.56,.56),r=n+V(-.6,.62),a=t*V(.34,.458),s=t*V(.017,.027)*(Tt(e,n)<26?.648:1);Oo(o,r,t*.55,1.4);const c=zt([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(Xe.rod([e,-.05,n],[o,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),Xe.block(e,n,s*1.87,s*1.87,a),i&&(Xe.ao(e,n,4.5,4.5),Tt(e,n)<32))for(let d=0;d<5;d++)Xe.rod([e+et(d*2.4)*s*2.84,.014,n+st(d*2.4)*s*2.84],[e,s*3.8,n],.026,.121,"#574b35",5);const l=i?5:3,p=V()>.41,f=p?[.587,.61,.6]:[.861,.828,.786];for(let d=0;d<l;d++){const m=d*2.4,g=t*(d?V(.13,.269):.02),v=t*(d?V(.53,.74):.84),h=o+g*et(m),u=r+g*st(m),S=t*V(.365,.514),_=.52+.2*et(d*7.91+e),x=a*_,R=x+(v-x)*.69,C=[e+(o-e)*_,x,n+(r-n)*_],T=[o+(h-o)*.68+.422*et(e+d*4.811),R,r+(u-r)*.59+.3*st(n+d)],P=[.746,.648,.568];if(i&&Tt(e,n)<55){if(Xe.rod(C,T,s*.706,s*.39,P,6,"palm",1.56),Xe.rod(T,[h,v,u],s*.39,s*.085,P,5,"palm"),d%2===1){const M=[T[0]+.86*st(m),R+1.07,T[2]-.62*et(m)];Xe.rod(T,M,s*.25,.023,P,4,"palm"),mt(M[0],M[1]-.77,M[2],S*.6,S*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else Xe.rod([o,a-.12,r],[h,v,u],s*.61,s*.115,P,4,"palm");const E=2;for(let M=0;M<E;M++){const w=m+M*Le/E,L=S*V(-.18,.2),D=p||d===0;mt(h+L*et(w),v-.31*S,u+L*st(w),S*(i?1.04:1.5),S*V(.83,1.22),w,V(-.38,.38)*S,D?d%2?1:3:0,D?He(f,V(.71,1.11)):He(c,.774),0,D?"fronds":"foliage")}}}function uo(e,n,t){const i=V(-.13,.13)*t,o=V(-.11,.11)*t,r=e+i,a=n+o;Xe.block(e,n,.33,.33,t);const s=[e+i*.62,t*.56,n+o*.62];Xe.rod([e,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",t*.28),Xe.rod(s,[r,t,a],.16,.121,"#c1b7ae",8,"palm",t*.23);const c=Math.min(8.75,t*.79);fc(r,a,t+Rt(e,n)-Rt(r,a),"palm",c),Oo(r,a,c*.68,.88);for(let l=0;l<3;l++){const p=Le*l/3;mt(r,t-c*.32,a,c*.62,c*.61,p,0,0,[.62,.69,.56],0,"fronds")}for(let l=0;l<4;l++)Xe.bulb(r+et(l*2)*.17,t-.26,a+st(l*2)*.15,.14,.185,.14,"#677142")}function f1(e,n,t){const i=t*.44;for(let o=0;o<4;o++){const r=e+V(-.31,.28),a=n+V(-.32,.31);Xe.rod([r,0,a],[r+V(-.13,.19),i+.28,a+.065],.025,.019,"#887557",4)}Mt(e,n,t-i,!1,i-.117),mt(e,i-.191,n,t*.64,t*.61,Le*.44,.083,0,[.74,.87,.58],.117)}const Cr=(e,n)=>n>=-103&&n<=103&&Math.abs(e-Ge(n))<11.5,rn=(e,n)=>Cr(e,n)||e>3.8&&e<8.4&&Math.abs(n-at(e))<1.93||ri(e,n)<-.05||e>0&&e<8.4&&n<-5.1&&n>-21||e>65&&e<75&&n<-459&&n>-476||n>26&&n<39.5&&e>Ge(n)+2.3&&e<22;function rr(e,n,t){Xe.rod([e,0,n],[e+.067,t*.82,n+.25],.059,.013,"#7d7355",5);for(let i=0;i<7;i++){const o=i*2.4,r=t*(.59+.059*i),a=e+.73*et(o),s=n+.71*st(o);Xe.rod([e+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),mt(a,r-.27,s,1.46,.89,o,.1,0,[.77,.86,.54],.125)}Xe.block(e,n,.084,.094,t*.9)}function u1(){const e=(i,o,r=1)=>!rn(i,o)&&It(i,o)>r&&!Dt(i,o,Math.min(.97,r)),n=(i,o,r,a)=>{(!Cr(i,o)&&e(i,o,.39)||Cr(i,o)&&o<46&&o>-39&&It(i,o)>.69&&!Dt(i,o,.33))&&a(i,o,r)};for(const[i,o,r]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(i,o,r,qn);for(const[i,o,r]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(i,o,r,uo);for(const[i,o,r]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(i,o,r,ti);rr(-3.61,at(-3.61)-3.8,4.561),rr(-1.52,at(-1.52)-3.774,4.396);for(let i=0;i<26;i++){const o=-9.77+.39*i,r=at(o)-3.09;Mt(o,r,V(.26,.595))}for(let i=0;i<195;i++){const o=-11.84+i%65*.2,r=at(o)-(2.91+.58*Math.floor(i/65)),a=V(.225,.61),s=V(0,Le),c=.81+.19*et(1.86*o-.96*r);mt(o,-.035,r,a*1.68,a*c,s,.15*st(i*2.4),2,[.51*c,.72*c,.62*c],.084,"meadow"),i%3===0&&mt(o,-.035,r,a*1.32,a*.83,s+Le/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let i=0;i<26;i++){const o=V(-8.8,5.28);Mt(o,at(o)+V(2.08,2.45),V(.57,1.126),!1,V(.186,.332))}for(const i of[-.33,1.23,1.91,2.84])Mt(i,at(i)+2.16,V(.89,1.319),!0,.341);for(let i=-24;i<-21.4;i+=.776)Mt(Ge(i)-4.64,i,V(1.46,2.227),!1,.345),Mt(Ge(i)-3.59,i,V(.312,.688));for(let i=38;i<45;i+=.87)Mt(10.8,i,V(1.13,2.224));for(let i=0;i<11;i++)Mt(28+.64*i,31.235,V(1.05,2.244));rr(11.49,26.256,4.47);for(let i=0;i<7;i++)Mt(4.44+.57*st(i),-1.117+.85*et(i),1.157,!1,.129);for(let i=26.7;i<39.2;i+=.615)i>28.6&&i<36.7||Mt(Ge(i)+4.293,i,.47);for(let i=-11.79;i<4.39;i+=.88)Mt(i,at(i)+V(2.51,2.89),V(.91,1.53),!1,.358),i>-5&&f1(i,at(i)+V(3.53,3.97),V(1.99,2.93));for(const i of[3.75,-3.79,-8.76])Mt(i,at(i)+2.25,V(.71,1.255),!0,.326);for(let i=-18;i<5;i+=.773)(i<-6.19||i>2.15)&&Mt(i,at(i)-V(3.81,4.07),V(.412,1.186)),i<3.3&&Mt(i,at(i)-V(2.741,3.28),V(.23,.517));for(const[i,o,r]of[[2,4.5,4.2],[-39.4,5,3.5],[86.5,7,4.4]])ti(Ge(i)+o,i,r);for(const[i,o,r]of[[85,-6,2.25],[83.7,-6.3,1.8],[84,-4.8,1.63],[-1.2,-4.3,1.45],[-.5,-4,1.44],[.3,-4.35,1.17],[1,-4,1.05],[-39.5,-4.1,1.81],[-40.2,4,1.84],[-43.8,4.5,1.34]])Mt(Ge(i)+o,i,r,i===-.5);for(let i=87.8;i<91;i+=.48)Mt(Ge(i)-5.9,i,.93,!1,.045);for(let i=77.4;i<86.4;i+=.56)Mt(Ge(i)+4.44,i,1.14,!1,.34);const t=(i,o,r,a)=>{const s=Ge(o)+r;Dt(s,o,.23)||i(s,o,a)};for(const[i,o,r]of[[3.9,6.9,10.6],[-12,7.8,10],[-45,7.4,8.6],[-53,-5.6,9.9],[87.9,8,11],[82,6,8.3],[75,-6,8],[72,6,10],[61,5,8],[52,-6,9.6],[47,7,12],[-5.3,5.4,9],[-14,5.9,9.3],[-26,5.5,11],[-35,6.4,9.7],[-44.5,5,11.2],[-50.6,5.3,9.6],[-56,6,9.4],[-68,5,12],[-76,-7,11],[-86,4.9,9],[-95,-6,9]])t(qn,i,o,r);for(const[i,o]of[[79.2,7.2],[71,-8],[54,6],[-47,-6],[-69,7],[-78,8],[-97,-6]])t(uo,i,o,12.8);for(const[i,o,r]of[[1.1,4.7,4.3],[-48.8,5,4.7],[84,7,4.2],[72,4.9,4],[57,-4,4.5],[-2.8,4.3,4.7],[-11,4.5,4],[-23,4.8,4.9],[-28,-4.5,4.1],[-45.2,-5,5.3],[-46.3,6.7,3.6],[-53,-5,4.8],[-59,-6,4.1],[-71,5.6,4.3],[-98,6,4.9]])t(ti,i,o,r);for(const[i,o,r,a]of[[84,88,-6.1,.75],[68,80,-4.6,1.12],[51,76,4.2,1.42],[47,61,-4.5,1.3],[-24,3,4.38,2.15],[-42,-24,4.73,1.41],[-90,-42,4.3,1.94],[-97,-68,-4.1,1.6],[-43,-36,-4,1.55],[-65,-45,-5.17,2.35],[-35,-25,-5.2,1.42],[2,14,-3.9,1.5],[23,35,-3.9,1.5]])for(let s=i;s<=o;s+=.72){const c=Ge(s)+r;Dt(c,s,.11)||Mt(c,s,a*(.99+.17*st(s*1.8)+.13*et(s*.84)),!1,0)}for(let i=-99;i<=99;i+=.38)for(const o of[-1,1]){if(o<0&&i>-22&&i<1||o>0&&i>85&&i<91)continue;const r=Ge(i)+o*2.72;It(r,i)>.22&&!Dt(r,i,.12)&&mt(r,-.021,i,.64,.155+.065*st(i*3),1.14+1.7*et(i*6.8),.08,2,[.6,.76,.54],.06,"meadow")}for(let i=0;i<176;i++){const o=V(-124,61),r=V(-123,124);!e(o,r,3.4)||o>-25&&o<26&&r>-42&&r<45||(i%4===0?uo(o,r,V(8,15)):qn(o,r,V(7,14),Tt(o,r)<78))}for(let i=0;i<82;i++){const o=i*2.4,r=V(113,144);e(et(o)*r,st(o)*r,1.4)&&qn(et(o)*r,st(o)*r,V(10,19),!1)}for(const i of[!1,!0])for(let o=-107;o<(i?109:-16);o+=1.56)for(const r of[-1,1]){if(i&&o>-41&&o<47)continue;const a=i?Ge(o)+r*V(3.44,6.37):o,s=i?o:at(o)+r*V(2.43,5.41);if(!e(a,s,.74))continue;const c=V();c<.113?qn(a,s,V(6.5,11.81)):c<.158?uo(a,s,V(7,14)):c<.266?ti(a,s,V(2.9,4.76)):c<.88&&Mt(a,s,V(.77,1.87),c<.321)}for(let i=-76;i<-38;i+=4.6)for(const o of[-1,1]){const r=at(i)+o*3.05;e(i,r,.51)&&qn(i,r,8.32+1.72*st(i),!1),Mt(i,at(i)+o*2.71,1.93)}for(let i=0;i<83;i++){const o=5-i*.365;for(const r of[-1,1]){const a=at(o)+r*(1.702+.185*et(i*4.251+r));rn(o,a)||mt(o,-.016,a,.384+.13*st(i*5),.168+.08*et(i*2),Le*(.4+.354*st(i*7.6+r)),.015,2,[.48,.53,.45],0,"meadow")}}for(let i=0;i<1710;i++){const o=V()<.61,r=i<668?V(-21,5):o?V(-108,108):V(-110,4),a=zt([-1,1])*(V(.13,1.73)+(o?2.25:1.24)),s=o?Ge(r)+a:r,c=o?r:at(r)+a;if(rn(s,c)||It(s,c)<.13)continue;const l=V(.103,.387),p=V(0,Le);mt(s,-.026,c,.47,l,p,.023,2,[.55,.7,.53],0,"meadow"),i<360&&mt(s,-.015,c,.51,l,p+Le/2,0,2,[.51,.58,.47],0,"meadow")}for(const i of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const o of[-1,1]){const r=at(i)+o*3.12;mt(i,0,r,6.81,6.62,Le/2+.22*o,.4,0,[.7,.82,.73],0),mt(i,0,r,4.75,3.81,Le/2-.27*o,.15,3,[.78,.8,.73],0)}}function d1(){function e(i,o,r){const a=.017*r,s=V(0,Le),c=V()>.78,l=r*(c?.54:.34),p=r*(c?.68:.85);Xe.rod([i,0,o],[i,l+.18*r,o],a,a*.62,[.79,.73,.65],5,"palm",r/4),Xe.block(i,o,a*1.9,a*1.9,l+.12*r),Xe.ao(i,o,3.1,3.1,.024);const f=c?0:zt([1,3]),d=He([.61,.64,.57],V(.88,1.27));for(let m=0;m<3;m++)mt(i,l-r*.08,o,p,r-l,s+m*Le/3,V(-.46,.46),f,d,0,"fronds");c||mt(i,l-r*.16,o,p*.77,r*.53,s+Le*.57,.47,0,[.74,.81,.74])}function n(i,o){return o<-457&&o>-475&&Math.abs(i-70)<8?!1:Tt(i,o)>114&&Tt(i,o)<563&&!Dt(i,o,1.45)&&It(i,o)>1.5}for(let i=0;i<1300;i++){const o=V(-555,555),r=V(-555,555);n(o,r)&&(e(o,r,V(5.8,14.7)),i%4===0&&n(o+4,r+3)&&e(o+4,r+3,V(6,12)))}for(const{x:i,z:o,len:r,dx:a,dz:s,half:c}of vr)for(let l=.32;l<r;l+=V(.65,1.63)){const p=i+a*l/r,f=o+s*l/r;if(!(Tt(p,f)<106||Tt(p,f)>536))for(const d of[-1,1]){const m=x=>[p-s*x*d/r,f+a*x*d/r],[g,v]=m(c+V(.23,1.57));if(rn(g,v)||It(g,v)<.15||Dt(g,v,.13))continue;const h=V(0,Le);mt(g,-.01,v,V(.58,1.56),V(.15,.65),h,.18,2,[.6,.68,.54],0,"meadow");const[u,S]=m(c+V(2.2,5.67));if(!n(u,S))continue;const _=V();if(_<.066)e(u,S,V(6.7,13.5));else if(_<.087)ti(u,S,V(3.5,4.8));else if(_<.36){const x=V(.77,1.84);for(let R=0;R<2;R++)mt(u,0,S,x*1.68,x,h+Le*.5*R,.05,3,[.85,1,.87])}}}const t=new Set;for(const{x:i,z:o,dx:r,dz:a,len:s,half:c,idx:l}of vr)for(const p of[-1,1])for(let f=0;f<(l<2?5:4);f++){const d=[4.3,5.4,6.3,7.8,9.1][f];for(let m=V(.1,d);m<s;m+=d*V(.76,1.15)){const g=m/s,v=p*(c+[4.4,9.9,16.8,25.6,37][f]+V(-1.7,1.7))/s,h=i+r*g-a*v,u=o+a*g+r*v;if(Tt(h,u)>539||rn(h,u)||It(h,u)<2.42||Dt(h,u,1.48)||h>-25&&h<23&&u>-32&&u<39&&f===0)continue;const S=Math.floor(h/3.88)*4096+Math.floor(u/3.88);if(t.has(S))continue;t.add(S);const _=V(6.9,12.4)+f*1.16;f<2&&V()<.26?ti(h,u,V(3.2,5.6)):(e(h,u,_),Tt(h,u)<137&&Oo(h,u,_*.45,.57));const x=f===0?3:2;for(let R=0;R<x;R++){const C=h+V(-2.41,2.41),T=u+V(-2.41,2.41);if(rn(C,T)||Dt(C,T,.59)||It(C,T)<1.48)continue;const P=V(0,Le),E=V(1.5,3.2)+.5*f,M=He([.73,.86,.73],V(.67,1.06)),w=zt([0,1,3,3]);for(const L of[P,P+Le/2])mt(C,-.067,T,E*1.45,E,L,.16,w,M,f===0?.16:0)}}}}function p1(){for(let e=-536;e<536;e+=9)for(let n=-536;n<536;n+=9){const t=e+V(-3.5,3.5),i=n+V(-3.5,3.5);if(Tt(t,i)>540||rn(t,i)||It(t,i)<26||Dt(t,i,1.7))continue;const o=V(0,Le),r=V(4.7,9.1),a=He([.63,.75,.68],V(.83,1.14)),s=V()<.31?1:0;for(const p of[o,o+Le/2])mt(t,-.09,i,r*1.28,r,p,.27,s,a);const c=t+3.6,l=i+V(-4,4);if(!Dt(c,l,.64)&&!rn(c,l))for(const p of[o,o+Le/2])mt(c,-.075,l,5.3,r*.45,p,.19,3,[.71,.79,.69])}}function h1(){for(const[e,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let t=e;t<n;t+=.88)for(const i of[-1,1]){const o=Ge(t)+i*V(3.57,4.42);rn(o,t)||Dt(o,t,.48)||It(o,t)<1.08||(V()<.06?qn(o,t,V(7.1,11.9),!1):V()<.09?ti(o,t,V(2.69,4.7)):Mt(o,t,V(.72,1.85)))}}function m1(){h1();for(const{x:e,z:n,len:t,dx:i,dz:o,half:r}of vr){const a=Math.atan2(-o,i);for(let s=0;s<t;s+=V(1.27,2.37)){const c=e+i*s/t,l=n+o*s/t;if(Tt(c,l)>528)continue;const p=Tt(c,l)<132;for(const f of[-1,1]){const d=new tt(c,l,a),m=r+V(.23,.56),[g,v]=d.xz(0,m*f);if(rn(g,v)||It(g,v)<.14||Dt(g,v,.18))continue;const h=V(.14,.54),u=V();if(u>.56&&ri(...d.xz(0,f*(m+.48)))>-.025){const S=V(.68,1.56),_=m*f;d.face([-S*.55,.022,_+f*.54],[S*.5,.019,_+f*.47],[S*.36,.021,_-f*.21],[-S*.23,.019,_-f*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[S*.42,.41])}for(let S=0;S<(p?5:3);S++){const _=m+.53*S/3,[x,R]=d.xz(V(-.61,.61),f*_);if(rn(x,R)||It(x,R)<.12||Dt(x,R,.17))continue;const[C,T]=d.xz(0,f*(_+.3)),[P,E]=d.xz(0,f*(_-.3));if(ri(C,T)<-.025||ri(P,E)<-.025)continue;const M=h*V(.67,1.28)*(S===0?.68:1),w=S>0&&u<.27;mt(x,-M*(w?.15:.061),R,M*(w?1.21:1.06),M*.71,a+V(-1.34,1.34),M*V(-.13,.12),w?2:1,He([.74,.79,.84],V(.53,.99)),0,"verge")}if(u>.83){const[S,_]=d.xz(0,f*V(r+1.26,r+2.27));if(rn(S,_)||It(S,_)<.95||Dt(S,_,.79))continue;const x=V(.94,2.12);Xe.ao(S,_,x*.87,x*.83,.022);for(let R=0;R<2;R++)mt(S,-.099*x,_,x,x,a+R*Le*.5,.08,3,[.52,.64,.67],.06,"verge")}if(p&&u>.4)for(let S=0;S<5;S++){const _=V(-.9,.91),x=f*(r+V(-.29,.26)),R=d.at(_,x,V(0,Le)),C=V(.03,.097),T=zt(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);R.face([-C,.047,0],[0,.048,.48*C],[C,.054,0],[.15*C,.053,-.31*C],[T,T,He(T,.63),He(T,.48)],"leaf")}}}}}function g1(e){const n=new ct(new Bt(490,64,42),new Gt({map:Ot("kloofendal_48d_partly_cloudy_puresky"),side:$t,fog:!1,depthWrite:!1,color:new Re(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,e.add(n),e.background=new Re(10935802),e.fog=new Qs(13161421,31,103),bt("far",{fog:!1},!0),bf.ridges.forEach((t,i)=>{const o=326-i*53;let r;for(let a=0;a<=t.length;a++){const s=nn*a/t.length,c=et(s)*o,l=-st(s)*o,p=t[a%t.length]*o/1e4-Rt(c,l),f=[[c,-95-Rt(c,l),l],[c,p,l]];if(r){const d=["#a7bac8","#849eac","#678b86"][i],m=t[(a+1)%t.length]-t[(a+t.length-1)%t.length],g=He(d,1+Math.max(-.11,Math.min(.11,m*.0016)));Xe.face(r[0],f[0],f[1],r[1],["#f2f0dc","#f2f0dc",g,g],"far")}r=f}}),n}function _1({path:e,width:n},t){const i=n/2;let o=0,r;const a=e.slice(1).map(([m,g],v)=>{const[h,u]=e[v],S=Tt(m-h,g-u);return{x:(u-g)/S,z:(m-h)/S,len:S}}),s=t===0?.34:.52,c=[-i-s,-i,-i+.135,-i*.69,-i*.52,-i*.32,0,i*.34,i*.52,i*.69,i-.135,i,i+s],l=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],p=t===0?.042:t===1?.039:.034-t*34e-5,f=t===1?[1.85,1.623,1.392]:[1.57,1.34,1.08];let d=19;for(let m=0;m<a.length;m++){const[g,v]=e[m],h=a[m],u=Math.ceil(h.len/(t===1?.38:t===0?.89:1.89));for(let S=m?1:0;S<=u;S++){const _=S/u,x=o+h.len*_;let R=h.x,C=h.z;if(S===u&&a[m+1]){const L=a[m+1],D=Math.max(.8,1+h.x*L.x+h.z*L.z);R=(R+L.x)/D,C=(C+L.z)/D}const T=g+h.z*h.len*_,P=v-h.x*h.len*_,E=Pf(t,i,T,P),M=(L,D=0,N=p)=>[T+R*L+h.z*D,N-yf(t,L,E),P+C*L-h.x*D],w=c.map((L,D)=>{const N=D<=2||D>=10,I=D===0||D===12,B=t===0&&Math.abs(P)<190&&(D===1||D===11)?Math.sign(L)*E:L+(E-i)*Math.max(-1,Math.min(1,L/i))+V(-1,1)*(I?.064:N?.024:.031)+.023*et(x*.91+D*.065)+(I?Math.sign(L)*.056*st(x*.57+D):0),z=(.98+.055*et(.86*x+L)+.041*st(x*.36-L*3.9)+V(-.034,.034))*l[D];return{u:B,l:x,point:M(B),color:He(f,z)}});if(r)for(let L=0;L<w.length-1;L++){const D=L===0||L===w.length-2,N=D&&t===0,I=[r[L],r[L+1],w[L+1],w[L]],B=I.map(({point:[O,X,ne]})=>[O,D?.016:X,ne]),z=D?2.2:5.6;Xe.face(...B,I.map(O=>N?He([1.36,1.27,1.16],.96+.08*et(x*.68)):D?He([1.32,1.13,.97],V(.94,1.05)):O.color),N?"cement":D?"gravel":"asphalt",null,I.map(O=>[O.u/z,O.l/z]))}if(r&&Tt(T,P)<121)for(const L of[-1,1]){const D=L*E;for(let N=0;N<7;N++){const I=-N*h.len/(u*7),B=V(.02,.105),z=D+L*(.032*et(x*5.73+N)+V(-.034,.03)),O=z-L*B,X=z+L*V(.02,.15);Xe.face(M(O,I,p+.002),M(X,I+.08,p+.002),M(X,I-.179,p+.002),M(z,I-.084,p+.002),He([.82,.76,.64],V(.8,1.38)),"gravel",[.13,.162])}}if(V()<(t===0?.021:.105)&&S>0){let L=V(-.72,.72)*i,D=-.65;const N=V(-.4,.4);for(let I=0;I<10;I++){const B=Math.min(i-.07,Math.max(-i+.07,L+V(-.126,.13)+N*.23)),z=D+V(.055,.214),O=V(.003,.014);Xe.face(M(L-O,D,p+.002),M(L+O,D,p+.002),M(B+O,z,p+.002),M(B-O,z,p+.002),"#383839","cracks"),L=B,D=z}}if(t<2||S%2===0)for(let L=0;L<(t<2?5:2);L++){const D=(V()>.5?-1:1)*(i+V(-.22,.58)),[N,I,B]=M(D,V(-.54,.54),p+.008),z=V(.008,.046);It(N,B)<-.28||Xe.face([N-z,I,B],[N,I+.005,B+z*.6],[N+z,I,B-z*.55],null,zt(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(x>d&&(d=x+36,Tt(T,P)>137)){const[L,,D]=M(E+1.42);if(It(L,D)>.28&&!Dt(L,D,.4)){const N=new tt(L,D,Math.atan2(-h.x,-h.z));N.post(0,0,.102,6.2,"#928473",6),N.block(0,0,.19,.19,6.2),N.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),N.box(0,5.99,1.8,.43,.12,.62,"#494b49"),lc(N,0,1.8,5.9)}}r=w}o+=h.len}}function v1(e){const t=56/Yo;for(let i=-Ji;i<Ji;i+=56)for(let o=-Ji;o<Ji;o+=56){if(Tt(i+56/2,o+56/2)>697)continue;const r=[],a=[],s=[],c=[],l=[];for(let d=0;d<=t;d++)for(let m=0;m<=t;m++){const g=i+m*Yo,v=o+d*Yo,h=Ro(g,v),u=1/Math.hypot(h.x,1,h.z),S=.86+.14*st(.123*g+.059*v)+.06*et(.33*v)*et(.22*g);r.push(g,Rt(g,v),v),a.push(1.18*S,1.33*S,.97*S),s.push(g/6.08,-v/6.08),l.push(-h.x*u,u,-h.z*u);const _=m+d*(t+1);m<t&&d<t&&!Cf(g,v)&&c.push(_,_+t+1,_+1,_+t+1,_+t+2,_+1)}const p=new an;for(const[d,m,g]of[["position",r,3],["normal",l,3],["color",a,3],["uv",s,2]])p.setAttribute(d,new Pn(m,g));p.setIndex(c),p.computeBoundingSphere();const f=new ct(p,ht.grass);f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.name="grass",e.add(f),Jn.push([f,"grass"])}}function x1(e){bt("cracks"),v1(e);const n=new Map;for(const{x:i,z:o,n:r,step:a}of Rf){const s=Math.floor(i/16)*2048+Math.floor(o/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:l,uv:p,index:f}=n.get(s),d=c.length/3;for(let m=0;m<=r;m++)for(let g=0;g<=r;g++){const v=i+g*a,h=o+m*a,u=ri(v,h),S=Math.min(1,-Math.min(0,u)*4),_=Math.min(1,Math.max(0,u)*2);c.push(v,Rt(v,h),h),p.push(v/6.08,-h/6.08);const x=.86+.14*st(.123*v+.059*h)+.06*et(.33*h)*et(.22*v);l.push(x*(1.18-S*.94+_*.14),x*(1.33-S*.94-_*.26),x*(.97-S*.56-_*.06));const R=d+m*(r+1)+g;g<r&&m<r&&f.push(R,R+r+1,R+1,R+r+1,R+r+2,R+1)}}for(const{v:i,color:o,uv:r,index:a}of n.values()){const s=new an;for(const[l,p,f]of[["position",i,3],["color",o,3],["uv",r,2]])s.setAttribute(l,new Pn(p,f));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new ct(s,ht.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",e.add(c),Jn.push([c,"grass"])}wf.forEach(_1);const t=Math.ceil(Ko*nn/2.32);for(let i=0;i<t;i++){const o=i*nn/t;new tt((Ko-.18)*et(o),(Ko-.18)*st(o),o).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function S1(e,n,t){const i=new Af(15199999,15850176,1.26),o=new Ir(16773082,3.15);e.add(i,o,o.target),o.castShadow=!0;const r=19;Object.assign(o.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),o.shadow.mapSize.setScalar(1024),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-25e-5,o.shadow.normalBias=.025,o.shadow.radius=2,n.shadowMap.type=Ur,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,l,p,f=!1)=>{i.color.copy(p.ambient),i.groundColor.copy(p.ground),i.intensity=p.hemi,o.color.copy(p.sun),o.intensity=p.power,!(!f&&Tt(c-a,l-s)<5)&&(a=c,s=l,o.position.set(c,Rt(c,l),l).addScaledVector(p.dir,57),o.target.position.set(c,Rt(c,l),l),n.shadowMap.needsUpdate=!0)}}function M1(e,n=qt.maps,t=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":e?t?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function Ms(e){return e===401||e===403||e===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":e===429?"Kuota Google Maps habis.":e===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function E1(e,n,t,i,o){const r=()=>new Promise(A=>requestAnimationFrame(()=>A())),a=async A=>{i(A),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),l=c?.getExtension("WEBGL_debug_renderer_info"),p=l&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(l.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const f=p&&qt.maps.source!=="google"?null:e.getContext("webgl2",s),d=f?new _h({canvas:e,context:f,...s}):null,m=d??(await Ia(async()=>{const{software:A}=await import("./cpu-BaTvt6Vr.js");return{software:A}},__vite__mapDeps([0,1,2]),import.meta.url)).software(e),g=new Lf,v=new ni(55,1,.045,650);await a("Membentuk jalan dan permukaan tanah…"),Uf();const h=g1(g),u=S1(g,m);x1(g),pi(10876),l1(),Wn(g),await a("Menempatkan bangunan dan penghalang…"),pi(126483),s1(),c1(),Um(),Wn(g),pi(84679),await a("Menata pohon pisang, kelapa dan semak…"),u1(),Wn(g),await a("Menyiapkan jalan dan rumah hingga 500 m…"),pi(81481),r1(),Wn(g),await a("Menyiapkan kebun dan lampu jalan…"),pi(42361),d1(),Wn(g),await a("Merapikan bahu jalan dan rumput…"),m1(),Wn(g),pi(19771),p1(),Wn(g),kh(Jn);const S=Bm(g,h,u,d),_=Rh(g,d),x=Df(d),R=Dm(d,g,h),C=Jn.filter(([,A])=>A==="far").map(([A])=>A);await a("Memuat karakter dan animasi…");const T=await ym(),P=Fh(g,T.pedestrian);g.add(T.root);const E=g.children.find(A=>A instanceof Ir);let M=1,w=60,L=1/0,D=1/0,N=-1,I=!1,B=0,z=0;const O=matchMedia("(prefers-reduced-motion: reduce)");let X,ne=4/3;function ue(A,b=4/3){const G=!!X!=!!A||b!==ne;X=A,ne=b,G&&(L=1/0,xe())}function me(){const A=v.aspect<=1,b=X?ne<1?75:ne>1.55?52:X.fov:!I&&n.portrait?A?47:33:I?A?77:Math.min(76,360/Math.PI*Math.atan(1.072/v.aspect)):n.firstPerson?(A?81:69)+(n.zoom-qt.camera.distance)*5:A?64:55;v.fov!==b&&(v.fov=b,v.updateProjectionMatrix())}let Be=qt.reference.junction,$=qt.reference.heading,ee=qt.reference.tilt;function le(A,b){I&&($-=A*.13,ee=Math.max(-62,Math.min(64,ee+b*.117)))}function ie(A,b=qt.reference){Be=b.junction,$=b.heading,ee=b.tilt,I=A,L=1/0,xe()}function xe(){if(X){const q=document.getElementById("stage").getBoundingClientRect(),se=Math.min(q.width,q.height*ne);for(const re of[e,document.getElementById("weatherFX")])Object.assign(re.style,{inset:"auto",left:q.left+(q.width-se)/2+"px",top:q.top+(q.height-se/ne)/2+"px",width:se+"px",height:se/ne+"px"})}else for(const q of[e,document.getElementById("weatherFX")])for(const se of["inset","left","top","width","height"])q.style.removeProperty(se);const A=e.clientWidth||innerWidth,b=e.clientHeight||innerHeight;v.aspect=A/b,me(),v.updateProjectionMatrix();const G=qt.quality[t];"setMotionBudget"in m&&m.setMotionBudget(t==="Tinggi"?282e3:t==="Sedang"?76e3:73500);const j=d&&gr.natural?Math.min(devicePixelRatio,Math.max(G.ratio,1.13)):M,Y=d&&t==="Tinggi"&&A>=1920?8294400:G.pixels;m.setPixelRatio(Math.min(j,Math.sqrt(Y/(A*b)))),m.setSize(A,b,!1)}function Q(A){L=1/0,t=A;const b=qt.quality[A];if(M=Math.min(devicePixelRatio,b.ratio),w=d?b.detail:Math.min(b.detail,36),d){for(const[j,Y]of Object.entries({roof:.023,cement:.009,palm:.016,teras:.006,gravel:.014})){const q=Reflect.get(ht,j);q.bumpMap=A==="Rendah"?null:q.map,q.bumpScale=Y}const G=E.shadow;G.map?.dispose(),G.map=null,G.mapSize.setScalar(b.shadow||512),d.shadowMap.enabled=!0,d.shadowMap.type=A==="Rendah"?Pr:Ur,d.shadowMap.needsUpdate=!0,g.traverse(j=>{j instanceof ct&&(j.material.needsUpdate=!0)})}g.fog instanceof Qs&&(g.fog.far=A==="Rendah"?98:A==="Sedang"?122:139),xe()}Q(t),addEventListener("resize",xe);const ae=Jn.filter(([,A])=>A!=="far");function ke(A){if(!(Math.hypot(L-A.x,D-A.z)<2)){L=A.x,D=A.z;for(const[b,G]of ae){const j=b.geometry.boundingSphere,Y=G==="verge"||G==="litter"?Math.min(w,d?t==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(G)?w:d?t==="Rendah"?98:t==="Sedang"?122:146:91;b.visible=Math.hypot(j.center.x-A.x,j.center.z-A.z)<Y+j.radius}}}let Ae;const be=M1(!!d,qt.maps,navigator.onLine);function U(A){g.add(T.root),Ae?.dispose(),Ae=void 0,o(A+" Menggunakan rekonstruksi.")}if(be)U(be);else if(qt.maps.source==="google"&&d){await a("Menghubungkan Google Maps…");try{Ae=(await Ia(async()=>{const{createStream:A}=await import("./tiles-C3HA4wig.js");return{createStream:A}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(d,v,i),Ae.scene.add(T.root)}catch{U(Ms())}}const je=()=>{Ae&&U("Koneksi terputus.")};addEventListener("offline",je);let Ce=0,Ue=0;function Se(A,b){me();const G=X??(I?Be:n);if(T.root.visible=!I&&!X,X){const Y=(X.heading+(ne<1?X.portraitOffset:0))*Math.PI/180;v.position.set(X.x,X.y,X.z),v.lookAt(X.x+Math.sin(Y),X.y+Math.tan(X.tilt*Math.PI/180),X.z-Math.cos(Y))}else if(I){const Y=$*Math.PI/180;v.position.set(G.x,Vt(G.x,G.z)+2.26,G.z),v.lookAt(G.x+Math.sin(Y),v.position.y+Math.tan(ee*Math.PI/180),G.z-Math.cos(Y))}else if(n.portrait){T.update(n,A,!1);const Y=n.facing+n.orbit,q=n.y+(n.riding?1.628:1.596),se=n.portraitZoom;v.position.set(n.x+Math.sin(Y)*se,q+n.portraitTilt*se,n.z-Math.cos(Y)*se),v.lookAt(n.x,q,n.z)}else if(n.firstPerson){B=n.stride*Math.PI*2,z+=(Math.min(1,n.speed/1.55)-z)*(1-Math.exp(-16*A));const Y=n.eyePose(B,O.matches||z<.01?0:z);v.position.set(Y.x,Y.y,Y.z),v.lookAt(Y.tx,Y.ty,Y.tz),T.update(n,A,!0)}else{const Y=n.camera(A,v.aspect);if(v.position.set(Y.x,Y.y,Y.z),!O.matches&&!Y.hide){const q=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),se=n.stride*Math.PI*2,re=.024*Math.sin(se)*q+(n.cinema?.008*Math.sin(b*2.83):0);v.position.x+=Math.cos(n.lookYaw)*re,v.position.z+=Math.sin(n.lookYaw)*re,v.position.y+=.019*q*Math.sin(2*se)+(n.cinema?.008*Math.sin(b*2.1):0)}v.lookAt(Y.tx,Y.target,Y.tz),T.update(n,A,Y.hide)}if(Ae){try{if(Ae.update())return m.render(Ae.scene,v),!0}catch(Y){U(Y instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(Y.message)?Y.message:Ms())}if(Ae)return!1}ke(G);for(const Y of C)Y.position.copy(v.position),Y.updateMatrix();v.updateMatrixWorld();const j=S(G,v,b,t,I);return _(G,b,j,t),P(n,v,A,j,I||!!X),T.shadows(j.dir,j.shadow,j.day),d&&t!=="Rendah"&&b-N>(t==="Tinggi"?.1:.24)&&(d.shadowMap.needsUpdate=!0,N=b),h.position.copy(v.position),R.update(v,j,b,t,M),x&&gr.natural?x.draw(g,v,j,t,M,O.matches?0:n.turning):m.render(g,v),!X&&!I&&n.speed>.15&&(Ce+=A,Ue++,Ce>2.4&&(d&&Ue/Ce>46&&M<Math.min(qt.quality[t].ratio,devicePixelRatio)?(M=Math.min(qt.quality[t].ratio,devicePixelRatio,M+.08),xe()):d&&Ue/Ce<27&&M>.64&&(M=Math.max(.64,M*.84),xe()),Ce=0,Ue=0)),!0}await a("Memeriksa material dan jalur awal…");let Ye;const Te=await Promise.race([Promise.all(wo).then(()=>!0),new Promise(A=>Ye=window.setTimeout(()=>A(!1),9500))]);for(clearTimeout(Ye),(!Te||oc.length)&&o("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!Se(.016,0);)await r();return n.ready(),{draw:Se,studyView:ie,filmView:ue,panStudy:le,change:Q,get mode(){return Ae?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return Ae?.credits()},backend:d?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:A}=If();return{blocked:A,obstacles:Nf.length,ground:Vt(n.x,n.z)}},dispose(){removeEventListener("resize",xe),removeEventListener("offline",je),T.dispose(),g.add(T.root),Ae?.dispose(),g.traverse(A=>{(A instanceof ct||A instanceof Nr)&&(A.geometry.dispose(),A.material.map?.dispose(),A.material.normalMap?.dispose(),A.material.roughnessMap?.dispose(),A.material.dispose())}),Jn.length=0,x?.dispose(),R.dispose(),E.shadow.dispose(),d?.dispose(),g.clear()}}}const A1=Object.freeze(Object.defineProperty({__proto__:null,createWorld:E1},Symbol.toStringTag,{value:"Module"}));export{qh as G,_h as W,b1 as e,Ms as m,A1 as w};
