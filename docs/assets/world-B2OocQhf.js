const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-BNx-8k7u.js","./index-4AFjsMnF.js","./index-bLKWqDQB.css","./tiles-34JzM2kw.js"])))=>i.map(i=>d[i]);
import{c as Tc,N as Pn,S as Un,C as we,R as bc,V as zt,w as ao,M as fn,F as gs,W as ei,a as _t,L as Wn,H as wo,U as ti,D as Ut,B as jt,b as mi,t as Ac,d as Rc,e as ve,f as $t,p as wc,g as Cc,E as yc,h as wt,P as qn,A as Pc,i as Do,j as bn,k as go,l as Er,m as Gi,n as Hi,o as _s,q as Lc,r as Vn,s as _o,u as Uc,v as Dc,x as bi,O as Ic,y as Nc,z as Oc,G as Fc,I as Bc,J as Gc,K as Hc,Q as kc,T as Vc,X as zc,Y as Wc,Z as Xc,_ as Kc,$ as Yc,a0 as qc,a1 as vs,a2 as xs,a3 as ki,a4 as so,a5 as An,a6 as yi,a7 as Ss,a8 as jn,a9 as jc,aa as $c,ab as Zc,ac as Qc,ad as Ms,ae as Jc,af as el,ag as tl,ah as Es,ai as $e,aj as Ts,ak as bs,al as nl,am as Dn,an as gn,ao as nn,ap as at,aq as Tr,ar as $n,as as Sn,at as vo,au as As,av as Rs,aw as xo,ax as un,ay as il,az as ol,aA as rl,aB as ws,aC as Xn,aD as al,aE as sl,aF as cl,aG as Cs,aH as ll,aI as ys,aJ as Ps,aK as Io,aL as No,aM as Oo,aN as Fo,aO as lt,aP as kr,aQ as Vr,aR as zr,aS as Wr,aT as Xr,aU as Kr,aV as Yr,aW as qr,aX as jr,aY as $r,aZ as Zr,a_ as Qr,a$ as Jr,b0 as ea,b1 as ta,b2 as na,b3 as ia,b4 as oa,b5 as ra,b6 as aa,b7 as sa,b8 as Bo,b9 as ca,ba as la,bb as fl,bc as fa,bd as ua,be as da,bf as tr,bg as nr,bh as ir,bi as or,bj as rr,bk as ar,bl as sr,bm as ul,bn as pa,bo as dl,bp as co,bq as pl,br as ha,bs as ma,bt as So,bu as cr,bv as lr,bw as hl,bx as Ls,by as ml,bz as Co,bA as gl,bB as _l,bC as Us,bD as Si,bE as ga,bF as br,bG as _a,bH as Ds,bI as Vi,bJ as gi,bK as Is,bL as Nt,bM as vl,bN as xl,bO as Sl,bP as va,bQ as Vt,bR as Ml,bS as Ar,bT as El,bU as Tl,bV as bl,bW as Al,bX as Rl,bY as wl,bZ as Cl,b_ as yl,b$ as Pl,c0 as Ll,c1 as Ul,c2 as Dl,c3 as Il,c4 as Nl,c5 as Ol,c6 as Zn,c7 as Ns,c8 as Os,c9 as At,ca as Fl,cb as Fs,cc as Bl,cd as Mi,ce as Rn,cf as Bt,cg as Ot,ch as Qn,ci as Wt,cj as Gl,ck as Hl,cl as Rt,cm as kl,cn as fr,co as Bs,cp as Je,cq as zi,cr as _i,cs as Gs,ct as It,cu as nt,cv as ur,cw as xa,cx as mn,cy as Ii,cz as Vl,cA as Ni,cB as Hs,cC as _n,cD as zl,cE as dr,cF as Rr,cG as Wl,cH as Xl,cI as ks,cJ as Kl,cK as Yl,cL as ql,cM as Go,cN as jl,cO as $l,cP as Zl,cQ as wr,cR as Ql,cS as Jl,cT as ef,cU as tf,cV as Vs,cW as nf,cX as of,cY as zs,cZ as rf,c_ as Sa,c$ as Ma,d0 as Ea,d1 as af,d2 as sf,d3 as cf,d4 as Mo,d5 as lf,d6 as ff,d7 as Ta,d8 as ji,d9 as uf,da as yn,db as df,dc as pf,dd as hf,de as Ws,df as Xs,dg as St,dh as ba,di as mf,dj as gf,dk as _f,dl as Aa,dm as vf,dn as pr,dp as Ks,dq as Ys,dr as xf,ds as Sf,dt as Mf,du as Ef,dv as Ho,dw as $i,dx as Tf,dy as ko,dz as bf,dA as Af,dB as Kt,dC as Ra,dD as Rf,dE as wf,dF as Cf,dG as yf,dH as Pf}from"./index-4AFjsMnF.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qs(){let t=null,n=!1,e=null,i=null;function o(r,a){e(r,a),i=t.requestAnimationFrame(o)}return{start:function(){n!==!0&&e!==null&&(i=t.requestAnimationFrame(o),n=!0)},stop:function(){t.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){e=r},setContext:function(r){t=r}}}function Lf(t){const n=new WeakMap;function e(s,c){const f=s.array,d=s.usage,l=f.byteLength,u=t.createBuffer();t.bindBuffer(c,u),t.bufferData(c,f,d),s.onUploadCallback();let m;if(f instanceof Float32Array)m=t.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=t.SHORT;else if(f instanceof Uint32Array)m=t.UNSIGNED_INT;else if(f instanceof Int32Array)m=t.INT;else if(f instanceof Int8Array)m=t.BYTE;else if(f instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:l}}function i(s,c,f){const d=c.array,l=c.updateRanges;if(t.bindBuffer(f,s),l.length===0)t.bufferSubData(f,0,d);else{l.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<l.length;m++){const g=l[u],_=l[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,l[u]=_)}l.length=u+1;for(let m=0,g=l.length;m<g;m++){const _=l[m];t.bufferSubData(f,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(t.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=n.get(s);(!d||d.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,e(s,c));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,s,c),f.version=s.version}}return{get:o,remove:r,update:a}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tu=`#define PI 3.141592653589793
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
} // validated`,nu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iu=`vec3 transformedNormal = objectNormal;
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
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ru=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,su=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fu=`#ifdef USE_ENVMAP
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
#endif`,uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,du=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xu=`#ifdef USE_GRADIENTMAP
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
}`,Su=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tu=`uniform bool receiveShadow;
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
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,Au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yu=`PhysicalMaterial material;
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
#endif`,Pu=`struct PhysicalMaterial {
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
}`,Lu=`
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ou=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ku=`#if defined( USE_POINTS_UV )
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
#endif`,Vu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ku=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yu=`#ifdef USE_MORPHTARGETS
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
#endif`,qu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ju=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ed=`#ifdef USE_NORMALMAP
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
#endif`,td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,od=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ad=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gd=`float getShadowMask() {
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
}`,_d=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vd=`#ifdef USE_SKINNING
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
#endif`,xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sd=`#ifdef USE_SKINNING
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
#endif`,Md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ad=`#ifdef USE_TRANSMISSION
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
#endif`,Rd=`#ifdef USE_TRANSMISSION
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
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ld=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ud=`uniform sampler2D t2D;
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fd=`#include <common>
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
}`,Bd=`#if DEPTH_PACKING == 3200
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
}`,Gd=`#define DISTANCE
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
}`,Hd=`#define DISTANCE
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
}`,kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`uniform float scale;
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Xd=`#include <common>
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
}`,Kd=`uniform vec3 diffuse;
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
}`,Yd=`#define LAMBERT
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
}`,qd=`#define LAMBERT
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
}`,jd=`#define MATCAP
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
}`,$d=`#define MATCAP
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
}`,Zd=`#define NORMAL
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
}`,Qd=`#define NORMAL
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
}`,Jd=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,o0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Uf,alphahash_pars_fragment:Df,alphamap_fragment:If,alphamap_pars_fragment:Nf,alphatest_fragment:Of,alphatest_pars_fragment:Ff,aomap_fragment:Bf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:kf,begin_vertex:Vf,beginnormal_vertex:zf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:$f,color_fragment:Zf,color_pars_fragment:Qf,color_pars_vertex:Jf,color_vertex:eu,common:tu,cube_uv_reflection_fragment:nu,defaultnormal_vertex:iu,displacementmap_pars_vertex:ou,displacementmap_vertex:ru,emissivemap_fragment:au,emissivemap_pars_fragment:su,colorspace_fragment:cu,colorspace_pars_fragment:lu,envmap_fragment:fu,envmap_common_pars_fragment:uu,envmap_pars_fragment:du,envmap_pars_vertex:pu,envmap_physical_pars_fragment:bu,envmap_vertex:hu,fog_vertex:mu,fog_pars_vertex:gu,fog_fragment:_u,fog_pars_fragment:vu,gradientmap_pars_fragment:xu,lightmap_pars_fragment:Su,lights_lambert_fragment:Mu,lights_lambert_pars_fragment:Eu,lights_pars_begin:Tu,lights_toon_fragment:Au,lights_toon_pars_fragment:Ru,lights_phong_fragment:wu,lights_phong_pars_fragment:Cu,lights_physical_fragment:yu,lights_physical_pars_fragment:Pu,lights_fragment_begin:Lu,lights_fragment_maps:Uu,lights_fragment_end:Du,logdepthbuf_fragment:Iu,logdepthbuf_pars_fragment:Nu,logdepthbuf_pars_vertex:Ou,logdepthbuf_vertex:Fu,map_fragment:Bu,map_pars_fragment:Gu,map_particle_fragment:Hu,map_particle_pars_fragment:ku,metalnessmap_fragment:Vu,metalnessmap_pars_fragment:zu,morphinstance_vertex:Wu,morphcolor_vertex:Xu,morphnormal_vertex:Ku,morphtarget_pars_vertex:Yu,morphtarget_vertex:qu,normal_fragment_begin:ju,normal_fragment_maps:$u,normal_pars_fragment:Zu,normal_pars_vertex:Qu,normal_vertex:Ju,normalmap_pars_fragment:ed,clearcoat_normal_fragment_begin:td,clearcoat_normal_fragment_maps:nd,clearcoat_pars_fragment:id,iridescence_pars_fragment:od,opaque_fragment:rd,packing:ad,premultiplied_alpha_fragment:sd,project_vertex:cd,dithering_fragment:ld,dithering_pars_fragment:fd,roughnessmap_fragment:ud,roughnessmap_pars_fragment:dd,shadowmap_pars_fragment:pd,shadowmap_pars_vertex:hd,shadowmap_vertex:md,shadowmask_pars_fragment:gd,skinbase_vertex:_d,skinning_pars_vertex:vd,skinning_vertex:xd,skinnormal_vertex:Sd,specularmap_fragment:Md,specularmap_pars_fragment:Ed,tonemapping_fragment:Td,tonemapping_pars_fragment:bd,transmission_fragment:Ad,transmission_pars_fragment:Rd,uv_pars_fragment:wd,uv_pars_vertex:Cd,uv_vertex:yd,worldpos_vertex:Pd,background_vert:Ld,background_frag:Ud,backgroundCube_vert:Dd,backgroundCube_frag:Id,cube_vert:Nd,cube_frag:Od,depth_vert:Fd,depth_frag:Bd,distanceRGBA_vert:Gd,distanceRGBA_frag:Hd,equirect_vert:kd,equirect_frag:Vd,linedashed_vert:zd,linedashed_frag:Wd,meshbasic_vert:Xd,meshbasic_frag:Kd,meshlambert_vert:Yd,meshlambert_frag:qd,meshmatcap_vert:jd,meshmatcap_frag:$d,meshnormal_vert:Zd,meshnormal_frag:Qd,meshphong_vert:Jd,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:o0,points_vert:r0,points_frag:a0,shadow_vert:s0,shadow_frag:c0,sprite_vert:l0,sprite_frag:f0},ce={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},pn={basic:{uniforms:Vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new we(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Vt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Vt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Vt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new we(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Vt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Vt([ce.points,ce.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Vt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Vt([ce.common,ce.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Vt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Vt([ce.sprite,ce.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Vt([ce.common,ce.displacementmap,{referencePosition:{value:new ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Vt([ce.lights,ce.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};pn.physical={uniforms:Vt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Zi={r:0,b:0,g:0},On=new br,u0=new fn;function d0(t,n,e,i,o,r,a){const s=new we(0);let c=r===!0?0:1,f,d,l=null,u=0,m=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:n).get(v)),v}function _(S){let v=!1;const w=g(S);w===null?p(s,c):w&&w.isColor&&(p(w,1),v=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function h(S,v){const w=g(v);w&&(w.isCubeTexture||w.mapping===Co)?(d===void 0&&(d=new at(new Si(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:ga(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),On.copy(v.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(On)),d.material.toneMapped=_t.getTransfer(w.colorSpace)!==lt,(l!==w||u!==w.version||m!==t.toneMapping)&&(d.material.needsUpdate=!0,l=w,u=w.version,m=t.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new at(new un(2,2),new Dn({name:"BackgroundMaterial",uniforms:ga(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.toneMapped=_t.getTransfer(w.colorSpace)!==lt,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(l!==w||u!==w.version||m!==t.toneMapping)&&(f.material.needsUpdate=!0,l=w,u=w.version,m=t.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null))}function p(S,v){S.getRGB(Zi,Us(t)),i.buffers.color.setClear(Zi.r,Zi.g,Zi.b,v,a)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,v=1){s.set(S),c=v,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(s,c)},render:_,addToRenderList:h,dispose:M}}function p0(t,n){const e=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},o=u(null);let r=o,a=!1;function s(x,C,U,D,N){let G=!1;const V=l(D,U,C);r!==V&&(r=V,f(r.object)),G=m(x,D,U,N),G&&g(x,D,U,N),N!==null&&n.update(N,t.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(x,C,U,D),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(N).buffer))}function c(){return t.createVertexArray()}function f(x){return t.bindVertexArray(x)}function d(x){return t.deleteVertexArray(x)}function l(x,C,U){const D=U.wireframe===!0;let N=i[x.id];N===void 0&&(N={},i[x.id]=N);let G=N[C.id];G===void 0&&(G={},N[C.id]=G);let V=G[D];return V===void 0&&(V=u(c()),G[D]=V),V}function u(x){const C=[],U=[],D=[];for(let N=0;N<e;N++)C[N]=0,U[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:D,object:x,attributes:{},index:null}}function m(x,C,U,D){const N=r.attributes,G=C.attributes;let V=0;const z=U.getAttributes();for(const k in z)if(z[k].location>=0){const re=N[k];let xe=G[k];if(xe===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(xe=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(xe=x.instanceColor)),re===void 0||re.attribute!==xe||xe&&re.data!==xe.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function g(x,C,U,D){const N={},G=C.attributes;let V=0;const z=U.getAttributes();for(const k in z)if(z[k].location>=0){let re=G[k];re===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));const xe={};xe.attribute=re,re&&re.data&&(xe.data=re.data),N[k]=xe,V++}r.attributes=N,r.attributesNum=V,r.index=D}function _(){const x=r.newAttributes;for(let C=0,U=x.length;C<U;C++)x[C]=0}function h(x){p(x,0)}function p(x,C){const U=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;U[x]=1,D[x]===0&&(t.enableVertexAttribArray(x),D[x]=1),N[x]!==C&&(t.vertexAttribDivisor(x,C),N[x]=C)}function M(){const x=r.newAttributes,C=r.enabledAttributes;for(let U=0,D=C.length;U<D;U++)C[U]!==x[U]&&(t.disableVertexAttribArray(U),C[U]=0)}function S(x,C,U,D,N,G,V){V===!0?t.vertexAttribIPointer(x,C,U,N,G):t.vertexAttribPointer(x,C,U,D,N,G)}function v(x,C,U,D){_();const N=D.attributes,G=U.getAttributes(),V=C.defaultAttributeValues;for(const z in G){const k=G[z];if(k.location>=0){let Q=N[z];if(Q===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){const re=Q.normalized,xe=Q.itemSize,Se=n.get(Q);if(Se===void 0)continue;const We=Se.buffer,K=Se.type,te=Se.bytesPerElement,le=K===t.INT||K===t.UNSIGNED_INT||Q.gpuType===ws;if(Q.isInterleavedBufferAttribute){const oe=Q.data,Y=oe.stride,fe=Q.offset;if(oe.isInstancedInterleavedBuffer){for(let me=0;me<k.locationSize;me++)p(k.location+me,oe.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let me=0;me<k.locationSize;me++)h(k.location+me);t.bindBuffer(t.ARRAY_BUFFER,We);for(let me=0;me<k.locationSize;me++)S(k.location+me,xe/k.locationSize,K,re,Y*te,(fe+xe/k.locationSize*me)*te,le)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe,Q.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<k.locationSize;oe++)h(k.location+oe);t.bindBuffer(t.ARRAY_BUFFER,We);for(let oe=0;oe<k.locationSize;oe++)S(k.location+oe,xe/k.locationSize,K,re,xe*te,xe/k.locationSize*oe*te,le)}}else if(V!==void 0){const re=V[z];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(k.location,re);break;case 3:t.vertexAttrib3fv(k.location,re);break;case 4:t.vertexAttrib4fv(k.location,re);break;default:t.vertexAttrib1fv(k.location,re)}}}}M()}function w(){P();for(const x in i){const C=i[x];for(const U in C){const D=C[U];for(const N in D)d(D[N].object),delete D[N];delete C[U]}delete i[x]}}function R(x){if(i[x.id]===void 0)return;const C=i[x.id];for(const U in C){const D=C[U];for(const N in D)d(D[N].object),delete D[N];delete C[U]}delete i[x.id]}function b(x){for(const C in i){const U=i[C];if(U[x.id]===void 0)continue;const D=U[x.id];for(const N in D)d(D[N].object),delete D[N];delete U[x.id]}}function P(){E(),a=!0,r!==o&&(r=o,f(r.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:P,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:h,disableUnusedAttributes:M}}function h0(t,n,e){let i;function o(f){i=f}function r(f,d){t.drawArrays(i,f,d),e.update(d,i,1)}function a(f,d,l){l!==0&&(t.drawArraysInstanced(i,f,d,l),e.update(d,i,l))}function s(f,d,l){if(l===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,d,0,l);let m=0;for(let g=0;g<l;g++)m+=d[g];e.update(m,i,1)}function c(f,d,l,u){if(l===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)a(f[g],d[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(i,f,0,d,0,u,0,l);let g=0;for(let _=0;_<l;_++)g+=d[_]*u[_];e.update(g,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function m0(t,n,e,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const b=n.get("EXT_texture_filter_anisotropic");o=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(b){return!(b!==bn&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(b){const P=b===wo&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(b!==ti&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Xn&&!P)}function c(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const d=c(f);d!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);const l=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),h=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:h,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:w,maxSamples:R}}function g0(t){const n=this;let e=null,i=0,o=!1,r=!1;const a=new Es,s=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const m=l.length!==0||u||i!==0||o;return o=u,i=l.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,u){e=d(l,u,0)},this.setState=function(l,u,m){const g=l.clippingPlanes,_=l.clipIntersection,h=l.clipShadows,p=t.get(l);if(!o||g===null||g.length===0||r&&!h)r?d(null):f();else{const M=r?0:i,S=M*4;let v=p.clippingState||null;c.value=v,v=d(g,u,S,m);for(let w=0;w!==S;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function d(l,u,m,g){const _=l!==null?l.length:0;let h=null;if(_!==0){if(h=c.value,g!==!0||h===null){const p=m+_*4,M=u.matrixWorldInverse;s.getNormalMatrix(M),(h===null||h.length<p)&&(h=new Float32Array(p));for(let S=0,v=m;S!==_;++S,v+=4)a.copy(l[S]).applyMatrix4(M,s),a.normal.toArray(h,v),h[v+3]=a.constant}c.value=h,c.needsUpdate=!0}return n.numPlanes=_,n.numIntersection=0,h}}function _0(t){let n=new WeakMap;function e(a,s){return s===cr?a.mapping=Vi:s===lr&&(a.mapping=gi),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===cr||s===lr)if(n.has(a)){const c=n.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const f=new hl(c.height);return f.fromEquirectangularTexture(t,a),n.set(a,f),a.addEventListener("dispose",o),e(f.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const fi=4,wa=[.125,.215,.35,.446,.526,.582],zn=20,Vo=new Is,Ca=new we;let zo=null,Wo=0,Xo=0,Ko=!1;const kn=(1+Math.sqrt(5))/2,oi=1/kn,ya=[new ve(-kn,oi,0),new ve(kn,oi,0),new ve(-oi,0,kn),new ve(oi,0,kn),new ve(0,kn,-oi),new ve(0,kn,oi),new ve(-1,1,-1),new ve(1,1,-1),new ve(-1,1,1),new ve(1,1,1)],v0=new ve;class Pa{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,e=0,i=.1,o=100,r={}){const{size:a=256,position:s=v0}=r;zo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,o,c,s),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,e=null){return this._fromTexture(n,e)}fromCubemap(n,e=null){return this._fromTexture(n,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Da(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ua(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(zo,Wo,Xo),this._renderer.xr.enabled=Ko,n.scissorTest=!1,Qi(n,0,0,n.width,n.height)}_fromTexture(n,e){n.mapping===Vi||n.mapping===gi?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),zo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:wo,format:bn,colorSpace:$t,depthBuffer:!1},o=La(n,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=La(n,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=S0(r,n,e)}return o}_compileMaterial(n){const e=new at(this._lodPlanes[0],n);this._renderer.compile(e,Vo)}_sceneToCubeUV(n,e,i,o,r){const c=new qn(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,m=l.toneMapping;l.getClearColor(Ca),l.toneMapping=Pn,l.autoClear=!1;const g=new Nt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),_=new at(new Si,g);let h=!1;const p=n.background;p?p.isColor&&(g.color.copy(p),n.background=null,h=!0):(g.color.copy(Ca),h=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(c.up.set(0,f[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[M],r.y,r.z)):S===1?(c.up.set(0,0,f[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[M],r.z)):(c.up.set(0,f[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[M]));const v=this._cubeSize;Qi(o,S*v,M>2?v:0,v,v),l.setRenderTarget(o),h&&l.render(_,c),l.render(n,c)}_.geometry.dispose(),_.material.dispose(),l.toneMapping=m,l.autoClear=u,n.background=p}_textureToCubeUV(n,e){const i=this._renderer,o=n.mapping===Vi||n.mapping===gi;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Da()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ua());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;Qi(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Vo)}_applyPMREM(n){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=ya[(o-r-1)%ya.length];this._blur(n,r-1,r,a,s)}e.autoClear=i}_blur(n,e,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,e,i,o,"latitudinal",r),this._halfBlur(a,n,i,i,o,"longitudinal",r)}_halfBlur(n,e,i,o,r,a,s){const c=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,l=new at(this._lodPlanes[o],f),u=f.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zn-1),_=r/g,h=isFinite(r)?1+Math.floor(d*_):zn;h>zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${zn}`);const p=[];let M=0;for(let b=0;b<zn;++b){const P=b/_,E=Math.exp(-P*P/2);p.push(E),b===0?M+=E:b<h&&(M+=2*E)}for(let b=0;b<p.length;b++)p[b]=p[b]/M;u.envMap.value=n.texture,u.samples.value=h,u.weights.value=p,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-i;const v=this._sizeLods[o],w=3*v*(o>S-fi?o-S+fi:0),R=4*(this._cubeSize-v);Qi(e,w,R,3*v,2*v),c.setRenderTarget(e),c.render(l,Vo)}}function x0(t){const n=[],e=[],i=[];let o=t;const r=t-fi+1+wa.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);e.push(s);let c=1/s;a>t-fi?c=wa[a-t+fi-1]:a===0&&(c=0),i.push(c);const f=1/(s-2),d=-f,l=1+f,u=[d,d,l,d,l,l,d,d,l,l,d,l],m=6,g=6,_=3,h=2,p=1,M=new Float32Array(_*g*m),S=new Float32Array(h*g*m),v=new Float32Array(p*g*m);for(let R=0;R<m;R++){const b=R%3*2/3-1,P=R>2?0:-1,E=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];M.set(E,_*g*R),S.set(u,h*g*R);const x=[R,R,R,R,R,R];v.set(x,p*g*R)}const w=new gn;w.setAttribute("position",new nn(M,_)),w.setAttribute("uv",new nn(S,h)),w.setAttribute("faceIndex",new nn(v,p)),n.push(w),o>fi&&o--}return{lodPlanes:n,sizeLods:e,sigmas:i}}function La(t,n,e){const i=new ei(t,n,e);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qi(t,n,e,i,o){t.viewport.set(n,e,i,o),t.scissor.set(n,e,i,o)}function S0(t,n,e){const i=new Float32Array(zn),o=new ve(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Cr(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Ua(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cr(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Da(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Cr(){return`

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
	`}function M0(t){let n=new WeakMap,e=null;function i(s){if(s&&s.isTexture){const c=s.mapping,f=c===cr||c===lr,d=c===Vi||c===gi;if(f||d){let l=n.get(s);const u=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return e===null&&(e=new Pa(t)),l=f?e.fromEquirectangular(s,l):e.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),l.texture;if(l!==void 0)return l.texture;{const m=s.image;return f&&m&&m.height>0||d&&m&&o(m)?(e===null&&(e=new Pa(t)),l=f?e.fromEquirectangular(s):e.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),s.addEventListener("dispose",r),l.texture):null}}}return s}function o(s){let c=0;const f=6;for(let d=0;d<f;d++)s[d]!==void 0&&c++;return c===f}function r(s){const c=s.target;c.removeEventListener("dispose",r);const f=n.get(c);f!==void 0&&(n.delete(c),f.dispose())}function a(){n=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function E0(t){const n={};function e(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(i)}return n[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function T0(t,n,e,i){const o={},r=new WeakMap;function a(l){const u=l.target;u.index!==null&&n.remove(u.index);for(const g in u.attributes)n.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete o[u.id];const m=r.get(u);m&&(n.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function s(l,u){return o[u.id]===!0||(u.addEventListener("dispose",a),o[u.id]=!0,e.memory.geometries++),u}function c(l){const u=l.attributes;for(const m in u)n.update(u[m],t.ARRAY_BUFFER)}function f(l){const u=[],m=l.index,g=l.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let S=0,v=M.length;S<v;S+=3){const w=M[S+0],R=M[S+1],b=M[S+2];u.push(w,R,R,b,b,w)}}else if(g!==void 0){const M=g.array;_=g.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const w=S+0,R=S+1,b=S+2;u.push(w,R,R,b,b,w)}}else return;const h=new(Sl(u)?vl:xl)(u,1);h.version=_;const p=r.get(l);p&&n.remove(p),r.set(l,h)}function d(l){const u=r.get(l);if(u){const m=l.index;m!==null&&u.version<m.version&&f(l)}else f(l);return r.get(l)}return{get:s,update:c,getWireframeAttribute:d}}function b0(t,n,e){let i;function o(u){i=u}let r,a;function s(u){r=u.type,a=u.bytesPerElement}function c(u,m){t.drawElements(i,m,r,u*a),e.update(m,i,1)}function f(u,m,g){g!==0&&(t.drawElementsInstanced(i,m,r,u*a,g),e.update(m,i,g))}function d(u,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,g);let h=0;for(let p=0;p<g;p++)h+=m[p];e.update(h,i,1)}function l(u,m,g,_){if(g===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<u.length;p++)f(u[p]/a,m[p],_[p]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=m[M]*_[M];e.update(p,i,1)}}this.setMode=o,this.setIndex=s,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function A0(t){const n={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(e.calls++,a){case t.TRIANGLES:e.triangles+=s*(r/3);break;case t.LINES:e.lines+=s*(r/2);break;case t.LINE_STRIP:e.lines+=s*(r-1);break;case t.LINE_LOOP:e.lines+=s*r;break;case t.POINTS:e.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:n,render:e,programs:null,autoReset:!0,reset:o,update:i}}function R0(t,n,e){const i=new WeakMap,o=new zt;function r(a,s,c){const f=a.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=d!==void 0?d.length:0;let u=i.get(s);if(u===void 0||u.count!==l){let E=function(){b.dispose(),i.delete(s),s.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,_=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let S=0;m===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=s.attributes.position.count*S,w=1;v>n.maxTextureSize&&(w=Math.ceil(v/n.maxTextureSize),v=n.maxTextureSize);const R=new Float32Array(v*w*4*l),b=new Ls(R,v,w,l);b.type=Xn,b.needsUpdate=!0;const P=S*4;for(let x=0;x<l;x++){const C=h[x],U=p[x],D=M[x],N=v*w*4*x;for(let G=0;G<C.count;G++){const V=G*P;m===!0&&(o.fromBufferAttribute(C,G),R[N+V+0]=o.x,R[N+V+1]=o.y,R[N+V+2]=o.z,R[N+V+3]=0),g===!0&&(o.fromBufferAttribute(U,G),R[N+V+4]=o.x,R[N+V+5]=o.y,R[N+V+6]=o.z,R[N+V+7]=0),_===!0&&(o.fromBufferAttribute(D,G),R[N+V+8]=o.x,R[N+V+9]=o.y,R[N+V+10]=o.z,R[N+V+11]=D.itemSize===4?o.w:1)}}u={count:l,texture:b,size:new wt(v,w)},i.set(s,u),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<f.length;_++)m+=f[_];const g=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",f)}c.getUniforms().setValue(t,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function w0(t,n,e,i){let o=new WeakMap;function r(c){const f=i.render.frame,d=c.geometry,l=n.get(c,d);if(o.get(l)!==f&&(n.update(l),o.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),o.get(c)!==f&&(e.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,t.ARRAY_BUFFER),o.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;o.get(u)!==f&&(u.update(),o.set(u,f))}return l}function a(){o=new WeakMap}function s(c){const f=c.target;f.removeEventListener("dispose",s),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:a}}const js=new xo,Ia=new _s(1,1),$s=new Ls,Zs=new Pl,Qs=new yl,Na=[],Oa=[],Fa=new Float32Array(16),Ba=new Float32Array(9),Ga=new Float32Array(4);function Ei(t,n,e){const i=t[0];if(i<=0||i>0)return t;const o=n*e;let r=Na[o];if(r===void 0&&(r=new Float32Array(o),Na[o]=r),n!==0){i.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=e,t[a].toArray(r,s)}return r}function Ct(t,n){if(t.length!==n.length)return!1;for(let e=0,i=t.length;e<i;e++)if(t[e]!==n[e])return!1;return!0}function yt(t,n){for(let e=0,i=n.length;e<i;e++)t[e]=n[e]}function yo(t,n){let e=Oa[n];e===void 0&&(e=new Int32Array(n),Oa[n]=e);for(let i=0;i!==n;++i)e[i]=t.allocateTextureUnit();return e}function C0(t,n){const e=this.cache;e[0]!==n&&(t.uniform1f(this.addr,n),e[0]=n)}function y0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2f(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(Ct(e,n))return;t.uniform2fv(this.addr,n),yt(e,n)}}function P0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3f(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else if(n.r!==void 0)(e[0]!==n.r||e[1]!==n.g||e[2]!==n.b)&&(t.uniform3f(this.addr,n.r,n.g,n.b),e[0]=n.r,e[1]=n.g,e[2]=n.b);else{if(Ct(e,n))return;t.uniform3fv(this.addr,n),yt(e,n)}}function L0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4f(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(Ct(e,n))return;t.uniform4fv(this.addr,n),yt(e,n)}}function U0(t,n){const e=this.cache,i=n.elements;if(i===void 0){if(Ct(e,n))return;t.uniformMatrix2fv(this.addr,!1,n),yt(e,n)}else{if(Ct(e,i))return;Ga.set(i),t.uniformMatrix2fv(this.addr,!1,Ga),yt(e,i)}}function D0(t,n){const e=this.cache,i=n.elements;if(i===void 0){if(Ct(e,n))return;t.uniformMatrix3fv(this.addr,!1,n),yt(e,n)}else{if(Ct(e,i))return;Ba.set(i),t.uniformMatrix3fv(this.addr,!1,Ba),yt(e,i)}}function I0(t,n){const e=this.cache,i=n.elements;if(i===void 0){if(Ct(e,n))return;t.uniformMatrix4fv(this.addr,!1,n),yt(e,n)}else{if(Ct(e,i))return;Fa.set(i),t.uniformMatrix4fv(this.addr,!1,Fa),yt(e,i)}}function N0(t,n){const e=this.cache;e[0]!==n&&(t.uniform1i(this.addr,n),e[0]=n)}function O0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2i(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(Ct(e,n))return;t.uniform2iv(this.addr,n),yt(e,n)}}function F0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3i(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(Ct(e,n))return;t.uniform3iv(this.addr,n),yt(e,n)}}function B0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4i(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(Ct(e,n))return;t.uniform4iv(this.addr,n),yt(e,n)}}function G0(t,n){const e=this.cache;e[0]!==n&&(t.uniform1ui(this.addr,n),e[0]=n)}function H0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2ui(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(Ct(e,n))return;t.uniform2uiv(this.addr,n),yt(e,n)}}function k0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3ui(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(Ct(e,n))return;t.uniform3uiv(this.addr,n),yt(e,n)}}function V0(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(Ct(e,n))return;t.uniform4uiv(this.addr,n),yt(e,n)}}function z0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o);let r;this.type===t.SAMPLER_2D_SHADOW?(Ia.compareFunction=Ms,r=Ia):r=js,e.setTexture2D(n||r,o)}function W0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(n||Zs,o)}function X0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(n||Qs,o)}function K0(t,n,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(n||$s,o)}function Y0(t){switch(t){case 5126:return C0;case 35664:return y0;case 35665:return P0;case 35666:return L0;case 35674:return U0;case 35675:return D0;case 35676:return I0;case 5124:case 35670:return N0;case 35667:case 35671:return O0;case 35668:case 35672:return F0;case 35669:case 35673:return B0;case 5125:return G0;case 36294:return H0;case 36295:return k0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return K0}}function q0(t,n){t.uniform1fv(this.addr,n)}function j0(t,n){const e=Ei(n,this.size,2);t.uniform2fv(this.addr,e)}function $0(t,n){const e=Ei(n,this.size,3);t.uniform3fv(this.addr,e)}function Z0(t,n){const e=Ei(n,this.size,4);t.uniform4fv(this.addr,e)}function Q0(t,n){const e=Ei(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function J0(t,n){const e=Ei(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function ep(t,n){const e=Ei(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function tp(t,n){t.uniform1iv(this.addr,n)}function np(t,n){t.uniform2iv(this.addr,n)}function ip(t,n){t.uniform3iv(this.addr,n)}function op(t,n){t.uniform4iv(this.addr,n)}function rp(t,n){t.uniform1uiv(this.addr,n)}function ap(t,n){t.uniform2uiv(this.addr,n)}function sp(t,n){t.uniform3uiv(this.addr,n)}function cp(t,n){t.uniform4uiv(this.addr,n)}function lp(t,n,e){const i=this.cache,o=n.length,r=yo(e,o);Ct(i,r)||(t.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==o;++a)e.setTexture2D(n[a]||js,r[a])}function fp(t,n,e){const i=this.cache,o=n.length,r=yo(e,o);Ct(i,r)||(t.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==o;++a)e.setTexture3D(n[a]||Zs,r[a])}function up(t,n,e){const i=this.cache,o=n.length,r=yo(e,o);Ct(i,r)||(t.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==o;++a)e.setTextureCube(n[a]||Qs,r[a])}function dp(t,n,e){const i=this.cache,o=n.length,r=yo(e,o);Ct(i,r)||(t.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==o;++a)e.setTexture2DArray(n[a]||$s,r[a])}function pp(t){switch(t){case 5126:return q0;case 35664:return j0;case 35665:return $0;case 35666:return Z0;case 35674:return Q0;case 35675:return J0;case 35676:return ep;case 5124:case 35670:return tp;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return op;case 5125:return rp;case 36294:return ap;case 36295:return sp;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return dp}}class hp{constructor(n,e,i){this.id=n,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}}class mp{constructor(n,e,i){this.id=n,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pp(e.type)}}class gp{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,e,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(n,e[s.id],i)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function Ha(t,n){t.seq.push(n),t.map[n.id]=n}function _p(t,n,e){const i=t.name,o=i.length;for(Yo.lastIndex=0;;){const r=Yo.exec(i),a=Yo.lastIndex;let s=r[1];const c=r[2]==="]",f=r[3];if(c&&(s=s|0),f===void 0||f==="["&&a+2===o){Ha(e,f===void 0?new hp(s,t,n):new mp(s,t,n));break}else{let l=e.map[s];l===void 0&&(l=new gp(s),Ha(e,l)),e=l}}}class lo{constructor(n,e){this.seq=[],this.map={};const i=n.getProgramParameter(e,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=n.getActiveUniform(e,o),a=n.getUniformLocation(e,r.name);_p(r,a,this)}}setValue(n,e,i,o){const r=this.map[e];r!==void 0&&r.setValue(n,i,o)}setOptional(n,e,i){const o=e[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,e,i,o){for(let r=0,a=e.length;r!==a;++r){const s=e[r],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,o)}}static seqWithValue(n,e){const i=[];for(let o=0,r=n.length;o!==r;++o){const a=n[o];a.id in e&&i.push(a)}return i}}function ka(t,n,e){const i=t.createShader(n);return t.shaderSource(i,e),t.compileShader(i),i}const vp=37297;let xp=0;function Sp(t,n){const e=t.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,e.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${e[a]}`)}return i.join(`
`)}const Va=new $e;function Mp(t){_t._getMatrix(Va,_t.workingColorSpace,t);const n=`mat3( ${Va.elements.map(e=>e.toFixed(4))} )`;switch(_t.getTransfer(t)){case Ds:return[n,"LinearTransferOETF"];case lt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function za(t,n,e){const i=t.getShaderParameter(n,t.COMPILE_STATUS),o=t.getShaderInfoLog(n).trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Sp(t.getShaderSource(n),a)}else return o}function Ep(t,n){const e=Mp(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tp(t,n){let e;switch(n){case Cl:e="Linear";break;case wl:e="Reinhard";break;case Rl:e="Cineon";break;case Al:e="ACESFilmic";break;case bl:e="AgX";break;case Tl:e="Neutral";break;case El:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ji=new ve;function bp(){_t.getLuminanceCoefficients(Ji);const t=Ji.x.toFixed(4),n=Ji.y.toFixed(4),e=Ji.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ap(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pi).join(`
`)}function Rp(t){const n=[];for(const e in t){const i=t[e];i!==!1&&n.push("#define "+e+" "+i)}return n.join(`
`)}function wp(t,n){const e={},i=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=t.getActiveAttrib(n,o),a=r.name;let s=1;r.type===t.FLOAT_MAT2&&(s=2),r.type===t.FLOAT_MAT3&&(s=3),r.type===t.FLOAT_MAT4&&(s=4),e[a]={type:r.type,location:t.getAttribLocation(n,a),locationSize:s}}return e}function Pi(t){return t!==""}function Wa(t,n){const e=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Xa(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function hr(t){return t.replace(Cp,Pp)}const yp=new Map;function Pp(t,n){let e=Ve[n];if(e===void 0){const i=yp.get(n);if(i!==void 0)e=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return hr(e)}const Lp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ka(t){return t.replace(Lp,Up)}function Up(t,n,e,i){let o="";for(let r=parseInt(n);r<parseInt(e);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Ya(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`),n}function Dp(t){let n="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Tr?n="SHADOWMAP_TYPE_PCF":t.shadowMapType===Ar?n="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Sn&&(n="SHADOWMAP_TYPE_VSM"),n}function Ip(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Vi:case gi:n="ENVMAP_TYPE_CUBE";break;case Co:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Np(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case gi:n="ENVMAP_MODE_REFRACTION";break}return n}function Op(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Il:n="ENVMAP_BLENDING_MULTIPLY";break;case Dl:n="ENVMAP_BLENDING_MIX";break;case Ul:n="ENVMAP_BLENDING_ADD";break}return n}function Fp(t){const n=t.envMapCubeUVHeight;if(n===null)return null;const e=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Bp(t,n,e,i){const o=t.getContext(),r=e.defines;let a=e.vertexShader,s=e.fragmentShader;const c=Dp(e),f=Ip(e),d=Np(e),l=Op(e),u=Fp(e),m=Ap(e),g=Rp(r),_=o.createProgram();let h,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pi).join(`
`),h.length>0&&(h+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pi).join(`
`),p.length>0&&(p+=`
`)):(h=[Ya(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pi).join(`
`),p=[Ya(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?Ve.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Tp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Ep("linearToOutputTexel",e.outputColorSpace),bp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pi).join(`
`)),a=hr(a),a=Wa(a,e),a=Xa(a,e),s=hr(s),s=Wa(s,e),s=Xa(s,e),a=Ka(a),s=Ka(s),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+h+a,v=M+p+s,w=ka(o,o.VERTEX_SHADER,S),R=ka(o,o.FRAGMENT_SHADER,v);o.attachShader(_,w),o.attachShader(_,R),e.index0AttributeName!==void 0?o.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function b(C){if(t.debug.checkShaderErrors){const U=o.getProgramInfoLog(_).trim(),D=o.getShaderInfoLog(w).trim(),N=o.getShaderInfoLog(R).trim();let G=!0,V=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(o,_,w,R);else{const z=za(o,w,"vertex"),k=za(o,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+z+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||N==="")&&(V=!1);V&&(C.diagnostics={runnable:G,programLog:U,vertexShader:{log:D,prefix:h},fragmentShader:{log:N,prefix:p}})}o.deleteShader(w),o.deleteShader(R),P=new lo(o,_),E=wp(o,_)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=o.getProgramParameter(_,vp)),x},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xp++,this.cacheKey=n,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}let Gp=0;class Hp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const e=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const e=this.materialCache.get(n);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const e=this.materialCache;let i=e.get(n);return i===void 0&&(i=new Set,e.set(n,i)),i}_getShaderStage(n){const e=this.shaderCache;let i=e.get(n);return i===void 0&&(i=new kp(n),e.set(n,i)),i}}class kp{constructor(n){this.id=Gp++,this.code=n,this.usedTimes=0}}function Vp(t,n,e,i,o,r,a){const s=new Ml,c=new Hp,f=new Set,d=[],l=o.logarithmicDepthBuffer,u=o.vertexTextures;let m=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return f.add(E),E===0?"uv":`uv${E}`}function h(E,x,C,U,D){const N=U.fog,G=D.geometry,V=E.isMeshStandardMaterial?U.environment:null,z=(E.isMeshStandardMaterial?e:n).get(E.envMap||V),k=z&&z.mapping===Co?z.image.height:null,Q=g[E.type];E.precision!==null&&(m=o.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xe=re!==void 0?re.length:0;let Se=0;G.morphAttributes.position!==void 0&&(Se=1),G.morphAttributes.normal!==void 0&&(Se=2),G.morphAttributes.color!==void 0&&(Se=3);let We,K,te,le;if(Q){const et=pn[Q];We=et.vertexShader,K=et.fragmentShader}else We=E.vertexShader,K=E.fragmentShader,c.update(E),te=c.getVertexShaderID(E),le=c.getFragmentShaderID(E);const oe=t.getRenderTarget(),Y=t.state.buffers.depth.getReversed(),fe=D.isInstancedMesh===!0,me=D.isBatchedMesh===!0,Be=!!E.map,Ne=!!E.matcap,Ae=!!z,L=!!E.aoMap,ot=!!E.lightMap,Pe=!!E.bumpMap,He=!!E.normalMap,j=!!E.displacementMap,be=!!E.emissiveMap,ae=!!E.metalnessMap,y=!!E.roughnessMap,T=E.anisotropy>0,H=E.clearcoat>0,$=E.dispersion>0,ee=E.iridescence>0,Z=E.sheen>0,Te=E.transmission>0,se=T&&!!E.anisotropyMap,Ce=H&&!!E.clearcoatMap,Le=H&&!!E.clearcoatNormalMap,ne=H&&!!E.clearcoatRoughnessMap,ge=ee&&!!E.iridescenceMap,Ue=ee&&!!E.iridescenceThicknessMap,Oe=Z&&!!E.sheenColorMap,Me=Z&&!!E.sheenRoughnessMap,Ye=!!E.specularMap,ze=!!E.specularColorMap,st=!!E.specularIntensityMap,I=Te&&!!E.transmissionMap,de=Te&&!!E.thicknessMap,q=!!E.gradientMap,J=!!E.alphaMap,he=E.alphaTest>0,pe=!!E.alphaHash,ke=!!E.extensions;let ht=Pn;E.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ht=t.toneMapping);const Dt={shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:We,fragmentShader:K,defines:E.defines,customVertexShaderID:te,customFragmentShaderID:le,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:me,batchingColor:me&&D._colorsTexture!==null,instancing:fe,instancingColor:fe&&D.instanceColor!==null,instancingMorph:fe&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:$t,alphaToCoverage:!!E.alphaToCoverage,map:Be,matcap:Ne,envMap:Ae,envMapMode:Ae&&z.mapping,envMapCubeUVHeight:k,aoMap:L,lightMap:ot,bumpMap:Pe,normalMap:He,displacementMap:u&&j,emissiveMap:be,normalMapObjectSpace:He&&E.normalMapType===_l,normalMapTangentSpace:He&&E.normalMapType===gl,metalnessMap:ae,roughnessMap:y,anisotropy:T,anisotropyMap:se,clearcoat:H,clearcoatMap:Ce,clearcoatNormalMap:Le,clearcoatRoughnessMap:ne,dispersion:$,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:Ue,sheen:Z,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:Ye,specularColorMap:ze,specularIntensityMap:st,transmission:Te,transmissionMap:I,thicknessMap:de,gradientMap:q,opaque:E.transparent===!1&&E.blending===co&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:he,alphaHash:pe,combine:E.combine,mapUv:Be&&_(E.map.channel),aoMapUv:L&&_(E.aoMap.channel),lightMapUv:ot&&_(E.lightMap.channel),bumpMapUv:Pe&&_(E.bumpMap.channel),normalMapUv:He&&_(E.normalMap.channel),displacementMapUv:j&&_(E.displacementMap.channel),emissiveMapUv:be&&_(E.emissiveMap.channel),metalnessMapUv:ae&&_(E.metalnessMap.channel),roughnessMapUv:y&&_(E.roughnessMap.channel),anisotropyMapUv:se&&_(E.anisotropyMap.channel),clearcoatMapUv:Ce&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Le&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(E.sheenRoughnessMap.channel),specularMapUv:Ye&&_(E.specularMap.channel),specularColorMapUv:ze&&_(E.specularColorMap.channel),specularIntensityMapUv:st&&_(E.specularIntensityMap.channel),transmissionMapUv:I&&_(E.transmissionMap.channel),thicknessMapUv:de&&_(E.thicknessMap.channel),alphaMapUv:J&&_(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(He||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Be||J),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Se,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:ht,decodeVideoTexture:Be&&E.map.isVideoTexture===!0&&_t.getTransfer(E.map.colorSpace)===lt,decodeVideoTextureEmissive:be&&E.emissiveMap.isVideoTexture===!0&&_t.getTransfer(E.emissiveMap.colorSpace)===lt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ut,flipSided:E.side===jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ke&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&E.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Dt.vertexUv1s=f.has(1),Dt.vertexUv2s=f.has(2),Dt.vertexUv3s=f.has(3),f.clear(),Dt}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)x.push(C),x.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(M(x,E),S(x,E),x.push(t.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function M(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function S(E,x){s.disableAll(),x.supportsVertexTextures&&s.enable(0),x.instancing&&s.enable(1),x.instancingColor&&s.enable(2),x.instancingMorph&&s.enable(3),x.matcap&&s.enable(4),x.envMap&&s.enable(5),x.normalMapObjectSpace&&s.enable(6),x.normalMapTangentSpace&&s.enable(7),x.clearcoat&&s.enable(8),x.iridescence&&s.enable(9),x.alphaTest&&s.enable(10),x.vertexColors&&s.enable(11),x.vertexAlphas&&s.enable(12),x.vertexUv1s&&s.enable(13),x.vertexUv2s&&s.enable(14),x.vertexUv3s&&s.enable(15),x.vertexTangents&&s.enable(16),x.anisotropy&&s.enable(17),x.alphaHash&&s.enable(18),x.batching&&s.enable(19),x.dispersion&&s.enable(20),x.batchingColor&&s.enable(21),E.push(s.mask),s.disableAll(),x.fog&&s.enable(0),x.useFog&&s.enable(1),x.flatShading&&s.enable(2),x.logarithmicDepthBuffer&&s.enable(3),x.reverseDepthBuffer&&s.enable(4),x.skinning&&s.enable(5),x.morphTargets&&s.enable(6),x.morphNormals&&s.enable(7),x.morphColors&&s.enable(8),x.premultipliedAlpha&&s.enable(9),x.shadowMapEnabled&&s.enable(10),x.doubleSided&&s.enable(11),x.flipSided&&s.enable(12),x.useDepthPacking&&s.enable(13),x.dithering&&s.enable(14),x.transmission&&s.enable(15),x.sheen&&s.enable(16),x.opaque&&s.enable(17),x.pointsUvs&&s.enable(18),x.decodeVideoTexture&&s.enable(19),x.decodeVideoTextureEmissive&&s.enable(20),x.alphaToCoverage&&s.enable(21),E.push(s.mask)}function v(E){const x=g[E.type];let C;if(x){const U=pn[x];C=ml.clone(U.uniforms)}else C=E.uniforms;return C}function w(E,x){let C;for(let U=0,D=d.length;U<D;U++){const N=d[U];if(N.cacheKey===x){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Bp(t,x,E,r),d.push(C)),C}function R(E){if(--E.usedTimes===0){const x=d.indexOf(E);d[x]=d[d.length-1],d.pop(),E.destroy()}}function b(E){c.remove(E)}function P(){c.dispose()}return{getParameters:h,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:R,releaseShaderCache:b,programs:d,dispose:P}}function zp(){let t=new WeakMap;function n(a){return t.has(a)}function e(a){let s=t.get(a);return s===void 0&&(s={},t.set(a,s)),s}function i(a){t.delete(a)}function o(a,s,c){t.get(a)[s]=c}function r(){t=new WeakMap}return{has:n,get:e,remove:i,update:o,dispose:r}}function Wp(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.material.id!==n.material.id?t.material.id-n.material.id:t.z!==n.z?t.z-n.z:t.id-n.id}function qa(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.z!==n.z?n.z-t.z:t.id-n.id}function ja(){const t=[];let n=0;const e=[],i=[],o=[];function r(){n=0,e.length=0,i.length=0,o.length=0}function a(l,u,m,g,_,h){let p=t[n];return p===void 0?(p={id:l.id,object:l,geometry:u,material:m,groupOrder:g,renderOrder:l.renderOrder,z:_,group:h},t[n]=p):(p.id=l.id,p.object=l,p.geometry=u,p.material=m,p.groupOrder=g,p.renderOrder=l.renderOrder,p.z=_,p.group=h),n++,p}function s(l,u,m,g,_,h){const p=a(l,u,m,g,_,h);m.transmission>0?i.push(p):m.transparent===!0?o.push(p):e.push(p)}function c(l,u,m,g,_,h){const p=a(l,u,m,g,_,h);m.transmission>0?i.unshift(p):m.transparent===!0?o.unshift(p):e.unshift(p)}function f(l,u){e.length>1&&e.sort(l||Wp),i.length>1&&i.sort(u||qa),o.length>1&&o.sort(u||qa)}function d(){for(let l=n,u=t.length;l<u;l++){const m=t[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:o,init:r,push:s,unshift:c,finish:d,sort:f}}function Xp(){let t=new WeakMap;function n(i,o){const r=t.get(i);let a;return r===void 0?(a=new ja,t.set(i,[a])):o>=r.length?(a=new ja,r.push(a)):a=r[o],a}function e(){t=new WeakMap}return{get:n,dispose:e}}function Kp(){const t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let e;switch(n.type){case"DirectionalLight":e={direction:new ve,color:new we};break;case"SpotLight":e={position:new ve,direction:new ve,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ve,color:new we,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ve,skyColor:new we,groundColor:new we};break;case"RectAreaLight":e={color:new we,position:new ve,halfWidth:new ve,halfHeight:new ve};break}return t[n.id]=e,e}}}function Yp(){const t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let e;switch(n.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[n.id]=e,e}}}let qp=0;function jp(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function $p(t){const n=new Kp,e=Yp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new ve);const o=new ve,r=new fn,a=new fn;function s(f){let d=0,l=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,_=0,h=0,p=0,M=0,S=0,v=0,w=0,R=0,b=0;f.sort(jp);for(let E=0,x=f.length;E<x;E++){const C=f[E],U=C.color,D=C.intensity,N=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=U.r*D,l+=U.g*D,u+=U.b*D;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],D);b++}else if(C.isDirectionalLight){const V=n.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,k=e.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=C.shadow.matrix,M++}i.directional[m]=V,m++}else if(C.isSpotLight){const V=n.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(U).multiplyScalar(D),V.distance=N,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[_]=V;const z=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,z.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[_]=z.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=G,v++}_++}else if(C.isRectAreaLight){const V=n.get(C);V.color.copy(U).multiplyScalar(D),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[h]=V,h++}else if(C.isPointLight){const V=n.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const z=C.shadow,k=e.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=V,g++}else if(C.isHemisphereLight){const V=n.get(C);V.skyColor.copy(C.color).multiplyScalar(D),V.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[p]=V,p++}}h>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=l,i.ambient[2]=u;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==h||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==w||P.numLightProbes!==b)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=h,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=h,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=w,P.numLightProbes=b,i.version=qp++)}function c(f,d){let l=0,u=0,m=0,g=0,_=0;const h=d.matrixWorldInverse;for(let p=0,M=f.length;p<M;p++){const S=f[p];if(S.isDirectionalLight){const v=i.directional[l];v.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(h),l++}else if(S.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(h),v.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(h),m++}else if(S.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(h),u++}else if(S.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(h),_++}}}return{setup:s,setupView:c,state:i}}function $a(t){const n=new $p(t),e=[],i=[];function o(d){f.camera=d,e.length=0,i.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function s(){n.setup(e)}function c(d){n.setupView(e,d)}const f={lightsArray:e,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function Zp(t){let n=new WeakMap;function e(o,r=0){const a=n.get(o);let s;return a===void 0?(s=new $a(t),n.set(o,[s])):r>=a.length?(s=new $a(t),a.push(s)):s=a[r],s}function i(){n=new WeakMap}return{get:e,dispose:i}}const Qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jp=`uniform sampler2D shadow_pass;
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
}`;function eh(t,n,e){let i=new gs;const o=new wt,r=new wt,a=new zt,s=new Ts({depthPacking:bs}),c=new nl,f={},d=e.maxTextureSize,l={[mi]:jt,[jt]:mi,[Ut]:Ut},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Qp,fragmentShader:Jp}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new gn;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new at(g,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let p=this.type;this.render=function(R,b,P){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||R.length===0)return;const E=t.getRenderTarget(),x=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),U=t.state;U.setBlending($n),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=p!==Sn&&this.type===Sn,N=p===Sn&&this.type!==Sn;for(let G=0,V=R.length;G<V;G++){const z=R[G],k=z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;o.copy(k.mapSize);const Q=k.getFrameExtents();if(o.multiply(Q),r.copy(k.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(r.x=Math.floor(d/Q.x),o.x=r.x*Q.x,k.mapSize.x=r.x),o.y>d&&(r.y=Math.floor(d/Q.y),o.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||D===!0||N===!0){const xe=this.type!==Sn?{minFilter:jn,magFilter:jn}:{};k.map!==null&&k.map.dispose(),k.map=new ei(o.x,o.y,xe),k.map.texture.name=z.name+".shadowMap",k.camera.updateProjectionMatrix()}t.setRenderTarget(k.map),t.clear();const re=k.getViewportCount();for(let xe=0;xe<re;xe++){const Se=k.getViewport(xe);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),U.viewport(a),k.updateMatrices(z,xe),i=k.getFrustum(),v(b,P,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===Sn&&M(k,P),k.needsUpdate=!1}p=this.type,h.needsUpdate=!1,t.setRenderTarget(E,x,C)};function M(R,b){const P=n.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ei(o.x,o.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(b,null,P,u,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(b,null,P,m,_,null)}function S(R,b,P,E){let x=null;const C=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)x=C;else if(x=P.isPointLight===!0?c:s,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const U=x.uuid,D=b.uuid;let N=f[U];N===void 0&&(N={},f[U]=N);let G=N[D];G===void 0&&(G=x.clone(),N[D]=G,b.addEventListener("dispose",w)),x=G}if(x.visible=b.visible,x.wireframe=b.wireframe,E===Sn?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:l[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=t.properties.get(x);U.light=P}return x}function v(R,b,P,E,x){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Sn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const D=n.update(R),N=R.material;if(Array.isArray(N)){const G=D.groups;for(let V=0,z=G.length;V<z;V++){const k=G[V],Q=N[k.materialIndex];if(Q&&Q.visible){const re=S(R,Q,E,x);R.onBeforeShadow(t,R,b,P,D,re,k),t.renderBufferDirect(P,null,D,re,R,k),R.onAfterShadow(t,R,b,P,D,re,k)}}}else if(N.visible){const G=S(R,N,E,x);R.onBeforeShadow(t,R,b,P,D,G,null),t.renderBufferDirect(P,null,D,G,R,null),R.onAfterShadow(t,R,b,P,D,G,null)}}const U=R.children;for(let D=0,N=U.length;D<N;D++)v(U[D],b,P,E,x)}function w(R){R.target.removeEventListener("dispose",w);for(const P in f){const E=f[P],x=R.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const th={[sr]:ar,[rr]:nr,[or]:tr,[_o]:ir,[ar]:sr,[nr]:rr,[tr]:or,[ir]:_o};function nh(t,n){function e(){let I=!1;const de=new zt;let q=null;const J=new zt(0,0,0,0);return{setMask:function(he){q!==he&&!I&&(t.colorMask(he,he,he,he),q=he)},setLocked:function(he){I=he},setClear:function(he,pe,ke,ht,Dt){Dt===!0&&(he*=ht,pe*=ht,ke*=ht),de.set(he,pe,ke,ht),J.equals(de)===!1&&(t.clearColor(he,pe,ke,ht),J.copy(de))},reset:function(){I=!1,q=null,J.set(-1,0,0,0)}}}function i(){let I=!1,de=!1,q=null,J=null,he=null;return{setReversed:function(pe){if(de!==pe){const ke=n.get("EXT_clip_control");pe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),de=pe;const ht=he;he=null,this.setClear(ht)}},getReversed:function(){return de},setTest:function(pe){pe?oe(t.DEPTH_TEST):Y(t.DEPTH_TEST)},setMask:function(pe){q!==pe&&!I&&(t.depthMask(pe),q=pe)},setFunc:function(pe){if(de&&(pe=th[pe]),J!==pe){switch(pe){case sr:t.depthFunc(t.NEVER);break;case ar:t.depthFunc(t.ALWAYS);break;case rr:t.depthFunc(t.LESS);break;case _o:t.depthFunc(t.LEQUAL);break;case or:t.depthFunc(t.EQUAL);break;case ir:t.depthFunc(t.GEQUAL);break;case nr:t.depthFunc(t.GREATER);break;case tr:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}J=pe}},setLocked:function(pe){I=pe},setClear:function(pe){he!==pe&&(de&&(pe=1-pe),t.clearDepth(pe),he=pe)},reset:function(){I=!1,q=null,J=null,he=null,de=!1}}}function o(){let I=!1,de=null,q=null,J=null,he=null,pe=null,ke=null,ht=null,Dt=null;return{setTest:function(et){I||(et?oe(t.STENCIL_TEST):Y(t.STENCIL_TEST))},setMask:function(et){de!==et&&!I&&(t.stencilMask(et),de=et)},setFunc:function(et,rn,vn){(q!==et||J!==rn||he!==vn)&&(t.stencilFunc(et,rn,vn),q=et,J=rn,he=vn)},setOp:function(et,rn,vn){(pe!==et||ke!==rn||ht!==vn)&&(t.stencilOp(et,rn,vn),pe=et,ke=rn,ht=vn)},setLocked:function(et){I=et},setClear:function(et){Dt!==et&&(t.clearStencil(et),Dt=et)},reset:function(){I=!1,de=null,q=null,J=null,he=null,pe=null,ke=null,ht=null,Dt=null}}}const r=new e,a=new i,s=new o,c=new WeakMap,f=new WeakMap;let d={},l={},u=new WeakMap,m=[],g=null,_=!1,h=null,p=null,M=null,S=null,v=null,w=null,R=null,b=new we(0,0,0),P=0,E=!1,x=null,C=null,U=null,D=null,N=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,z=0;const k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=z>=2);let Q=null,re={};const xe=t.getParameter(t.SCISSOR_BOX),Se=t.getParameter(t.VIEWPORT),We=new zt().fromArray(xe),K=new zt().fromArray(Se);function te(I,de,q,J){const he=new Uint8Array(4),pe=t.createTexture();t.bindTexture(I,pe),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ke=0;ke<q;ke++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(de,0,t.RGBA,1,1,J,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(de+ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return pe}const le={};le[t.TEXTURE_2D]=te(t.TEXTURE_2D,t.TEXTURE_2D,1),le[t.TEXTURE_CUBE_MAP]=te(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[t.TEXTURE_2D_ARRAY]=te(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),le[t.TEXTURE_3D]=te(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),oe(t.DEPTH_TEST),a.setFunc(_o),Pe(!1),He(pa),oe(t.CULL_FACE),L($n);function oe(I){d[I]!==!0&&(t.enable(I),d[I]=!0)}function Y(I){d[I]!==!1&&(t.disable(I),d[I]=!1)}function fe(I,de){return l[I]!==de?(t.bindFramebuffer(I,de),l[I]=de,I===t.DRAW_FRAMEBUFFER&&(l[t.FRAMEBUFFER]=de),I===t.FRAMEBUFFER&&(l[t.DRAW_FRAMEBUFFER]=de),!0):!1}function me(I,de){let q=m,J=!1;if(I){q=u.get(de),q===void 0&&(q=[],u.set(de,q));const he=I.textures;if(q.length!==he.length||q[0]!==t.COLOR_ATTACHMENT0){for(let pe=0,ke=he.length;pe<ke;pe++)q[pe]=t.COLOR_ATTACHMENT0+pe;q.length=he.length,J=!0}}else q[0]!==t.BACK&&(q[0]=t.BACK,J=!0);J&&t.drawBuffers(q)}function Be(I){return g!==I?(t.useProgram(I),g=I,!0):!1}const Ne={[bi]:t.FUNC_ADD,[Dc]:t.FUNC_SUBTRACT,[Uc]:t.FUNC_REVERSE_SUBTRACT};Ne[Nl]=t.MIN,Ne[Ol]=t.MAX;const Ae={[qc]:t.ZERO,[Yc]:t.ONE,[Kc]:t.SRC_COLOR,[Xc]:t.SRC_ALPHA,[Wc]:t.SRC_ALPHA_SATURATE,[zc]:t.DST_COLOR,[Vc]:t.DST_ALPHA,[kc]:t.ONE_MINUS_SRC_COLOR,[Hc]:t.ONE_MINUS_SRC_ALPHA,[Gc]:t.ONE_MINUS_DST_COLOR,[Bc]:t.ONE_MINUS_DST_ALPHA,[Fc]:t.CONSTANT_COLOR,[Oc]:t.ONE_MINUS_CONSTANT_COLOR,[Nc]:t.CONSTANT_ALPHA,[Ic]:t.ONE_MINUS_CONSTANT_ALPHA};function L(I,de,q,J,he,pe,ke,ht,Dt,et){if(I===$n){_===!0&&(Y(t.BLEND),_=!1);return}if(_===!1&&(oe(t.BLEND),_=!0),I!==pl){if(I!==h||et!==E){if((p!==bi||v!==bi)&&(t.blendEquation(t.FUNC_ADD),p=bi,v=bi),et)switch(I){case co:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case So:t.blendFunc(t.ONE,t.ONE);break;case ma:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ha:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case co:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case So:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case ma:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ha:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,S=null,w=null,R=null,b.set(0,0,0),P=0,h=I,E=et}return}he=he||de,pe=pe||q,ke=ke||J,(de!==p||he!==v)&&(t.blendEquationSeparate(Ne[de],Ne[he]),p=de,v=he),(q!==M||J!==S||pe!==w||ke!==R)&&(t.blendFuncSeparate(Ae[q],Ae[J],Ae[pe],Ae[ke]),M=q,S=J,w=pe,R=ke),(ht.equals(b)===!1||Dt!==P)&&(t.blendColor(ht.r,ht.g,ht.b,Dt),b.copy(ht),P=Dt),h=I,E=!1}function ot(I,de){I.side===Ut?Y(t.CULL_FACE):oe(t.CULL_FACE);let q=I.side===jt;de&&(q=!q),Pe(q),I.blending===co&&I.transparent===!1?L($n):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;s.setTest(J),J&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),be(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):Y(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(I){x!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),x=I)}function He(I){I!==ul?(oe(t.CULL_FACE),I!==C&&(I===pa?t.cullFace(t.BACK):I===dl?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Y(t.CULL_FACE),C=I}function j(I){I!==U&&(V&&t.lineWidth(I),U=I)}function be(I,de,q){I?(oe(t.POLYGON_OFFSET_FILL),(D!==de||N!==q)&&(t.polygonOffset(de,q),D=de,N=q)):Y(t.POLYGON_OFFSET_FILL)}function ae(I){I?oe(t.SCISSOR_TEST):Y(t.SCISSOR_TEST)}function y(I){I===void 0&&(I=t.TEXTURE0+G-1),Q!==I&&(t.activeTexture(I),Q=I)}function T(I,de,q){q===void 0&&(Q===null?q=t.TEXTURE0+G-1:q=Q);let J=re[q];J===void 0&&(J={type:void 0,texture:void 0},re[q]=J),(J.type!==I||J.texture!==de)&&(Q!==q&&(t.activeTexture(q),Q=q),t.bindTexture(I,de||le[I]),J.type=I,J.texture=de)}function H(){const I=re[Q];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{t.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{t.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{t.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{t.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{t.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Le(){try{t.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{t.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{t.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ue(){try{t.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Oe(I){We.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),We.copy(I))}function Me(I){K.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),K.copy(I))}function Ye(I,de){let q=f.get(de);q===void 0&&(q=new WeakMap,f.set(de,q));let J=q.get(I);J===void 0&&(J=t.getUniformBlockIndex(de,I.name),q.set(I,J))}function ze(I,de){const J=f.get(de).get(I);c.get(de)!==J&&(t.uniformBlockBinding(de,J,I.__bindingPointIndex),c.set(de,J))}function st(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},Q=null,re={},l={},u=new WeakMap,m=[],g=null,_=!1,h=null,p=null,M=null,S=null,v=null,w=null,R=null,b=new we(0,0,0),P=0,E=!1,x=null,C=null,U=null,D=null,N=null,We.set(0,0,t.canvas.width,t.canvas.height),K.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:oe,disable:Y,bindFramebuffer:fe,drawBuffers:me,useProgram:Be,setBlending:L,setMaterial:ot,setFlipSided:Pe,setCullFace:He,setLineWidth:j,setPolygonOffset:be,setScissorTest:ae,activeTexture:y,bindTexture:T,unbindTexture:H,compressedTexImage2D:$,compressedTexImage3D:ee,texImage2D:ge,texImage3D:Ue,updateUBOMapping:Ye,uniformBlockBinding:ze,texStorage2D:Le,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:Te,compressedTexSubImage2D:se,compressedTexSubImage3D:Ce,scissor:Oe,viewport:Me,reset:st}}function ih(t,n,e,i,o,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new wt,d=new WeakMap;let l;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,T){return m?new OffscreenCanvas(y,T):Ll("canvas")}function _(y,T,H){let $=1;const ee=ae(y);if((ee.width>H||ee.height>H)&&($=H/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const Z=Math.floor($*ee.width),Te=Math.floor($*ee.height);l===void 0&&(l=g(Z,Te));const se=T?g(Z,Te):l;return se.width=Z,se.height=Te,se.getContext("2d").drawImage(y,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Te+")."),se}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),y;return y}function h(y){return y.generateMipmaps}function p(y){t.generateMipmap(y)}function M(y){return y.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?t.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(y,T,H,$,ee=!1){if(y!==null){if(t[y]!==void 0)return t[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Z=T;if(T===t.RED&&(H===t.FLOAT&&(Z=t.R32F),H===t.HALF_FLOAT&&(Z=t.R16F),H===t.UNSIGNED_BYTE&&(Z=t.R8)),T===t.RED_INTEGER&&(H===t.UNSIGNED_BYTE&&(Z=t.R8UI),H===t.UNSIGNED_SHORT&&(Z=t.R16UI),H===t.UNSIGNED_INT&&(Z=t.R32UI),H===t.BYTE&&(Z=t.R8I),H===t.SHORT&&(Z=t.R16I),H===t.INT&&(Z=t.R32I)),T===t.RG&&(H===t.FLOAT&&(Z=t.RG32F),H===t.HALF_FLOAT&&(Z=t.RG16F),H===t.UNSIGNED_BYTE&&(Z=t.RG8)),T===t.RG_INTEGER&&(H===t.UNSIGNED_BYTE&&(Z=t.RG8UI),H===t.UNSIGNED_SHORT&&(Z=t.RG16UI),H===t.UNSIGNED_INT&&(Z=t.RG32UI),H===t.BYTE&&(Z=t.RG8I),H===t.SHORT&&(Z=t.RG16I),H===t.INT&&(Z=t.RG32I)),T===t.RGB_INTEGER&&(H===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),H===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),H===t.UNSIGNED_INT&&(Z=t.RGB32UI),H===t.BYTE&&(Z=t.RGB8I),H===t.SHORT&&(Z=t.RGB16I),H===t.INT&&(Z=t.RGB32I)),T===t.RGBA_INTEGER&&(H===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),H===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),H===t.UNSIGNED_INT&&(Z=t.RGBA32UI),H===t.BYTE&&(Z=t.RGBA8I),H===t.SHORT&&(Z=t.RGBA16I),H===t.INT&&(Z=t.RGBA32I)),T===t.RGB&&H===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),T===t.RGBA){const Te=ee?Ds:_t.getTransfer($);H===t.FLOAT&&(Z=t.RGBA32F),H===t.HALF_FLOAT&&(Z=t.RGBA16F),H===t.UNSIGNED_BYTE&&(Z=Te===lt?t.SRGB8_ALPHA8:t.RGBA8),H===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),H===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&n.get("EXT_color_buffer_float"),Z}function v(y,T){let H;return y?T===null||T===Hi||T===Gi?H=t.DEPTH24_STENCIL8:T===Xn?H=t.DEPTH32F_STENCIL8:T===vo&&(H=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===Gi?H=t.DEPTH_COMPONENT24:T===Xn?H=t.DEPTH_COMPONENT32F:T===vo&&(H=t.DEPTH_COMPONENT16),H}function w(y,T){return h(y)===!0||y.isFramebufferTexture&&y.minFilter!==jn&&y.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?T.mipmaps.length:1}function R(y){const T=y.target;T.removeEventListener("dispose",R),P(T),T.isVideoTexture&&d.delete(T)}function b(y){const T=y.target;T.removeEventListener("dispose",b),x(T)}function P(y){const T=i.get(y);if(T.__webglInit===void 0)return;const H=y.source,$=u.get(H);if($){const ee=$[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(y),Object.keys($).length===0&&u.delete(H)}i.remove(y)}function E(y){const T=i.get(y);t.deleteTexture(T.__webglTexture);const H=y.source,$=u.get(H);delete $[T.__cacheKey],a.memory.textures--}function x(y){const T=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let ee=0;ee<T.__webglFramebuffer[$].length;ee++)t.deleteFramebuffer(T.__webglFramebuffer[$][ee]);else t.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)t.deleteFramebuffer(T.__webglFramebuffer[$]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=y.textures;for(let $=0,ee=H.length;$<ee;$++){const Z=i.get(H[$]);Z.__webglTexture&&(t.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(H[$])}i.remove(y)}let C=0;function U(){C=0}function D(){const y=C;return y>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+o.maxTextures),C+=1,y}function N(y){const T=[];return T.push(y.wrapS),T.push(y.wrapT),T.push(y.wrapR||0),T.push(y.magFilter),T.push(y.minFilter),T.push(y.anisotropy),T.push(y.internalFormat),T.push(y.format),T.push(y.type),T.push(y.generateMipmaps),T.push(y.premultiplyAlpha),T.push(y.flipY),T.push(y.unpackAlignment),T.push(y.colorSpace),T.join()}function G(y,T){const H=i.get(y);if(y.isVideoTexture&&j(y),y.isRenderTargetTexture===!1&&y.version>0&&H.__version!==y.version){const $=y.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,y,T);return}}e.bindTexture(t.TEXTURE_2D,H.__webglTexture,t.TEXTURE0+T)}function V(y,T){const H=i.get(y);if(y.version>0&&H.__version!==y.version){K(H,y,T);return}e.bindTexture(t.TEXTURE_2D_ARRAY,H.__webglTexture,t.TEXTURE0+T)}function z(y,T){const H=i.get(y);if(y.version>0&&H.__version!==y.version){K(H,y,T);return}e.bindTexture(t.TEXTURE_3D,H.__webglTexture,t.TEXTURE0+T)}function k(y,T){const H=i.get(y);if(y.version>0&&H.__version!==y.version){te(H,y,T);return}e.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+T)}const Q={[ki]:t.REPEAT,[xs]:t.CLAMP_TO_EDGE,[vs]:t.MIRRORED_REPEAT},re={[jn]:t.NEAREST,[Ss]:t.NEAREST_MIPMAP_NEAREST,[yi]:t.NEAREST_MIPMAP_LINEAR,[An]:t.LINEAR,[so]:t.LINEAR_MIPMAP_NEAREST,[Wn]:t.LINEAR_MIPMAP_LINEAR},xe={[tl]:t.NEVER,[el]:t.ALWAYS,[Jc]:t.LESS,[Ms]:t.LEQUAL,[Qc]:t.EQUAL,[Zc]:t.GEQUAL,[$c]:t.GREATER,[jc]:t.NOTEQUAL};function Se(y,T){if(T.type===Xn&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===so||T.magFilter===yi||T.magFilter===Wn||T.minFilter===An||T.minFilter===so||T.minFilter===yi||T.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(y,t.TEXTURE_WRAP_S,Q[T.wrapS]),t.texParameteri(y,t.TEXTURE_WRAP_T,Q[T.wrapT]),(y===t.TEXTURE_3D||y===t.TEXTURE_2D_ARRAY)&&t.texParameteri(y,t.TEXTURE_WRAP_R,Q[T.wrapR]),t.texParameteri(y,t.TEXTURE_MAG_FILTER,re[T.magFilter]),t.texParameteri(y,t.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(t.texParameteri(y,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(y,t.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jn||T.minFilter!==yi&&T.minFilter!==Wn||T.type===Xn&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const H=n.get("EXT_texture_filter_anisotropic");t.texParameterf(y,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function We(y,T){let H=!1;y.__webglInit===void 0&&(y.__webglInit=!0,T.addEventListener("dispose",R));const $=T.source;let ee=u.get($);ee===void 0&&(ee={},u.set($,ee));const Z=N(T);if(Z!==y.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[Z].usedTimes++;const Te=ee[y.__cacheKey];Te!==void 0&&(ee[y.__cacheKey].usedTimes--,Te.usedTimes===0&&E(T)),y.__cacheKey=Z,y.__webglTexture=ee[Z].texture}return H}function K(y,T,H){let $=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=t.TEXTURE_3D);const ee=We(y,T),Z=T.source;e.bindTexture($,y.__webglTexture,t.TEXTURE0+H);const Te=i.get(Z);if(Z.version!==Te.__version||ee===!0){e.activeTexture(t.TEXTURE0+H);const se=_t.getPrimaries(_t.workingColorSpace),Ce=T.colorSpace===Vn?null:_t.getPrimaries(T.colorSpace),Le=T.colorSpace===Vn||se===Ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ne=_(T.image,!1,o.maxTextureSize);ne=be(T,ne);const ge=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type);let Oe=S(T.internalFormat,ge,Ue,T.colorSpace,T.isVideoTexture);Se($,T);let Me;const Ye=T.mipmaps,ze=T.isVideoTexture!==!0,st=Te.__version===void 0||ee===!0,I=Z.dataReady,de=w(T,ne);if(T.isDepthTexture)Oe=v(T.format===go,T.type),st&&(ze?e.texStorage2D(t.TEXTURE_2D,1,Oe,ne.width,ne.height):e.texImage2D(t.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ge,Ue,null));else if(T.isDataTexture)if(Ye.length>0){ze&&st&&e.texStorage2D(t.TEXTURE_2D,de,Oe,Ye[0].width,Ye[0].height);for(let q=0,J=Ye.length;q<J;q++)Me=Ye[q],ze?I&&e.texSubImage2D(t.TEXTURE_2D,q,0,0,Me.width,Me.height,ge,Ue,Me.data):e.texImage2D(t.TEXTURE_2D,q,Oe,Me.width,Me.height,0,ge,Ue,Me.data);T.generateMipmaps=!1}else ze?(st&&e.texStorage2D(t.TEXTURE_2D,de,Oe,ne.width,ne.height),I&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Ue,ne.data)):e.texImage2D(t.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ge,Ue,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ze&&st&&e.texStorage3D(t.TEXTURE_2D_ARRAY,de,Oe,Ye[0].width,Ye[0].height,ne.depth);for(let q=0,J=Ye.length;q<J;q++)if(Me=Ye[q],T.format!==bn)if(ge!==null)if(ze){if(I)if(T.layerUpdates.size>0){const he=_a(Me.width,Me.height,T.format,T.type);for(const pe of T.layerUpdates){const ke=Me.data.subarray(pe*he/Me.data.BYTES_PER_ELEMENT,(pe+1)*he/Me.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,pe,Me.width,Me.height,1,ge,ke)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ne.depth,ge,Me.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,q,Oe,Me.width,Me.height,ne.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?I&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ne.depth,ge,Ue,Me.data):e.texImage3D(t.TEXTURE_2D_ARRAY,q,Oe,Me.width,Me.height,ne.depth,0,ge,Ue,Me.data)}else{ze&&st&&e.texStorage2D(t.TEXTURE_2D,de,Oe,Ye[0].width,Ye[0].height);for(let q=0,J=Ye.length;q<J;q++)Me=Ye[q],T.format!==bn?ge!==null?ze?I&&e.compressedTexSubImage2D(t.TEXTURE_2D,q,0,0,Me.width,Me.height,ge,Me.data):e.compressedTexImage2D(t.TEXTURE_2D,q,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?I&&e.texSubImage2D(t.TEXTURE_2D,q,0,0,Me.width,Me.height,ge,Ue,Me.data):e.texImage2D(t.TEXTURE_2D,q,Oe,Me.width,Me.height,0,ge,Ue,Me.data)}else if(T.isDataArrayTexture)if(ze){if(st&&e.texStorage3D(t.TEXTURE_2D_ARRAY,de,Oe,ne.width,ne.height,ne.depth),I)if(T.layerUpdates.size>0){const q=_a(ne.width,ne.height,T.format,T.type);for(const J of T.layerUpdates){const he=ne.data.subarray(J*q/ne.data.BYTES_PER_ELEMENT,(J+1)*q/ne.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ge,Ue,he)}T.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ue,ne.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,Oe,ne.width,ne.height,ne.depth,0,ge,Ue,ne.data);else if(T.isData3DTexture)ze?(st&&e.texStorage3D(t.TEXTURE_3D,de,Oe,ne.width,ne.height,ne.depth),I&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ue,ne.data)):e.texImage3D(t.TEXTURE_3D,0,Oe,ne.width,ne.height,ne.depth,0,ge,Ue,ne.data);else if(T.isFramebufferTexture){if(st)if(ze)e.texStorage2D(t.TEXTURE_2D,de,Oe,ne.width,ne.height);else{let q=ne.width,J=ne.height;for(let he=0;he<de;he++)e.texImage2D(t.TEXTURE_2D,he,Oe,q,J,0,ge,Ue,null),q>>=1,J>>=1}}else if(Ye.length>0){if(ze&&st){const q=ae(Ye[0]);e.texStorage2D(t.TEXTURE_2D,de,Oe,q.width,q.height)}for(let q=0,J=Ye.length;q<J;q++)Me=Ye[q],ze?I&&e.texSubImage2D(t.TEXTURE_2D,q,0,0,ge,Ue,Me):e.texImage2D(t.TEXTURE_2D,q,Oe,ge,Ue,Me);T.generateMipmaps=!1}else if(ze){if(st){const q=ae(ne);e.texStorage2D(t.TEXTURE_2D,de,Oe,q.width,q.height)}I&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,Ue,ne)}else e.texImage2D(t.TEXTURE_2D,0,Oe,ge,Ue,ne);h(T)&&p($),Te.__version=Z.version,T.onUpdate&&T.onUpdate(T)}y.__version=T.version}function te(y,T,H){if(T.image.length!==6)return;const $=We(y,T),ee=T.source;e.bindTexture(t.TEXTURE_CUBE_MAP,y.__webglTexture,t.TEXTURE0+H);const Z=i.get(ee);if(ee.version!==Z.__version||$===!0){e.activeTexture(t.TEXTURE0+H);const Te=_t.getPrimaries(_t.workingColorSpace),se=T.colorSpace===Vn?null:_t.getPrimaries(T.colorSpace),Ce=T.colorSpace===Vn||Te===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Le=T.isCompressedTexture||T.image[0].isCompressedTexture,ne=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Le&&!ne?ge[J]=_(T.image[J],!0,o.maxCubemapSize):ge[J]=ne?T.image[J].image:T.image[J],ge[J]=be(T,ge[J]);const Ue=ge[0],Oe=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),Ye=S(T.internalFormat,Oe,Me,T.colorSpace),ze=T.isVideoTexture!==!0,st=Z.__version===void 0||$===!0,I=ee.dataReady;let de=w(T,Ue);Se(t.TEXTURE_CUBE_MAP,T);let q;if(Le){ze&&st&&e.texStorage2D(t.TEXTURE_CUBE_MAP,de,Ye,Ue.width,Ue.height);for(let J=0;J<6;J++){q=ge[J].mipmaps;for(let he=0;he<q.length;he++){const pe=q[he];T.format!==bn?Oe!==null?ze?I&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,Oe,pe.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,Ye,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?I&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,Oe,Me,pe.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,Ye,pe.width,pe.height,0,Oe,Me,pe.data)}}}else{if(q=T.mipmaps,ze&&st){q.length>0&&de++;const J=ae(ge[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,de,Ye,J.width,J.height)}for(let J=0;J<6;J++)if(ne){ze?I&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Oe,Me,ge[J].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,ge[J].width,ge[J].height,0,Oe,Me,ge[J].data);for(let he=0;he<q.length;he++){const ke=q[he].image[J].image;ze?I&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,ke.width,ke.height,Oe,Me,ke.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,Ye,ke.width,ke.height,0,Oe,Me,ke.data)}}else{ze?I&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Oe,Me,ge[J]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,Oe,Me,ge[J]);for(let he=0;he<q.length;he++){const pe=q[he];ze?I&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Oe,Me,pe.image[J]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,Ye,Oe,Me,pe.image[J])}}}h(T)&&p(t.TEXTURE_CUBE_MAP),Z.__version=ee.version,T.onUpdate&&T.onUpdate(T)}y.__version=T.version}function le(y,T,H,$,ee,Z){const Te=r.convert(H.format,H.colorSpace),se=r.convert(H.type),Ce=S(H.internalFormat,Te,se,H.colorSpace),Le=i.get(T),ne=i.get(H);if(ne.__renderTarget=T,!Le.__hasExternalTextures){const ge=Math.max(1,T.width>>Z),Ue=Math.max(1,T.height>>Z);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?e.texImage3D(ee,Z,Ce,ge,Ue,T.depth,0,Te,se,null):e.texImage2D(ee,Z,Ce,ge,Ue,0,Te,se,null)}e.bindFramebuffer(t.FRAMEBUFFER,y),He(T)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,$,ee,ne.__webglTexture,0,Pe(T)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,$,ee,ne.__webglTexture,Z),e.bindFramebuffer(t.FRAMEBUFFER,null)}function oe(y,T,H){if(t.bindRenderbuffer(t.RENDERBUFFER,y),T.depthBuffer){const $=T.depthTexture,ee=$&&$.isDepthTexture?$.type:null,Z=v(T.stencilBuffer,ee),Te=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=Pe(T);He(T)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se,Z,T.width,T.height):H?t.renderbufferStorageMultisample(t.RENDERBUFFER,se,Z,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Z,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,y)}else{const $=T.textures;for(let ee=0;ee<$.length;ee++){const Z=$[ee],Te=r.convert(Z.format,Z.colorSpace),se=r.convert(Z.type),Ce=S(Z.internalFormat,Te,se,Z.colorSpace),Le=Pe(T);H&&He(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Ce,T.width,T.height):He(T)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Le,Ce,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Ce,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Y(y,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,y),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(T.depthTexture);$.__renderTarget=T,(!$.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);const ee=$.__webglTexture,Z=Pe(T);if(T.depthTexture.format===Er)He(T)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0);else if(T.depthTexture.format===go)He(T)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function fe(y){const T=i.get(y),H=y.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==y.depthTexture){const $=y.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){const ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=$}if(y.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const $=y.texture.mipmaps;$&&$.length>0?Y(T.__webglFramebuffer[0],y):Y(T.__webglFramebuffer,y)}else if(H){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=t.createRenderbuffer(),oe(T.__webglDepthbuffer[$],y,!1);else{const ee=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[$];t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,Z)}}else{const $=y.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),oe(T.__webglDepthbuffer,y,!1);else{const ee=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,Z)}}e.bindFramebuffer(t.FRAMEBUFFER,null)}function me(y,T,H){const $=i.get(y);T!==void 0&&le($.__webglFramebuffer,y,y.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),H!==void 0&&fe(y)}function Be(y){const T=y.texture,H=i.get(y),$=i.get(T);y.addEventListener("dispose",b);const ee=y.textures,Z=y.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=t.createTexture()),$.__version=T.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[se]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)H.__webglFramebuffer[se][Ce]=t.createFramebuffer()}else H.__webglFramebuffer[se]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)H.__webglFramebuffer[se]=t.createFramebuffer()}else H.__webglFramebuffer=t.createFramebuffer();if(Te)for(let se=0,Ce=ee.length;se<Ce;se++){const Le=i.get(ee[se]);Le.__webglTexture===void 0&&(Le.__webglTexture=t.createTexture(),a.memory.textures++)}if(y.samples>0&&He(y)===!1){H.__webglMultisampledFramebuffer=t.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let se=0;se<ee.length;se++){const Ce=ee[se];H.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,H.__webglColorRenderbuffer[se]);const Le=r.convert(Ce.format,Ce.colorSpace),ne=r.convert(Ce.type),ge=S(Ce.internalFormat,Le,ne,Ce.colorSpace,y.isXRRenderTarget===!0),Ue=Pe(y);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue,ge,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,H.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),y.depthBuffer&&(H.__webglDepthRenderbuffer=t.createRenderbuffer(),oe(H.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Z){e.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture),Se(t.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)le(H.__webglFramebuffer[se][Ce],y,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce);else le(H.__webglFramebuffer[se],y,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);h(T)&&p(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Te){for(let se=0,Ce=ee.length;se<Ce;se++){const Le=ee[se],ne=i.get(Le);e.bindTexture(t.TEXTURE_2D,ne.__webglTexture),Se(t.TEXTURE_2D,Le),le(H.__webglFramebuffer,y,Le,t.COLOR_ATTACHMENT0+se,t.TEXTURE_2D,0),h(Le)&&p(t.TEXTURE_2D)}e.unbindTexture()}else{let se=t.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(se=y.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(se,$.__webglTexture),Se(se,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)le(H.__webglFramebuffer[Ce],y,T,t.COLOR_ATTACHMENT0,se,Ce);else le(H.__webglFramebuffer,y,T,t.COLOR_ATTACHMENT0,se,0);h(T)&&p(se),e.unbindTexture()}y.depthBuffer&&fe(y)}function Ne(y){const T=y.textures;for(let H=0,$=T.length;H<$;H++){const ee=T[H];if(h(ee)){const Z=M(y),Te=i.get(ee).__webglTexture;e.bindTexture(Z,Te),p(Z),e.unbindTexture()}}}const Ae=[],L=[];function ot(y){if(y.samples>0){if(He(y)===!1){const T=y.textures,H=y.width,$=y.height;let ee=t.COLOR_BUFFER_BIT;const Z=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=i.get(y),se=T.length>1;if(se)for(let Le=0;Le<T.length;Le++)e.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Ce=y.texture.mipmaps;Ce&&Ce.length>0?e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Le=0;Le<T.length;Le++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);const ne=i.get(T[Le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ne,0)}t.blitFramebuffer(0,0,H,$,0,0,H,$,ee,t.NEAREST),c===!0&&(Ae.length=0,L.length=0,Ae.push(t.COLOR_ATTACHMENT0+Le),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Ae.push(Z),L.push(Z),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,L)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let Le=0;Le<T.length;Le++){e.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);const ne=i.get(T[Le]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,ne,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){const T=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Pe(y){return Math.min(o.maxSamples,y.samples)}function He(y){const T=i.get(y);return y.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function j(y){const T=a.render.frame;d.get(y)!==T&&(d.set(y,T),y.update())}function be(y,T){const H=y.colorSpace,$=y.format,ee=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||H!==$t&&H!==Vn&&(_t.getTransfer(H)===lt?($!==bn||ee!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function ae(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(f.width=y.naturalWidth||y.width,f.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(f.width=y.displayWidth,f.height=y.displayHeight):(f.width=y.width,f.height=y.height),f}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=z,this.setTextureCube=k,this.rebindTextures=me,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=He}function oh(t,n){function e(i,o=Vn){let r;const a=_t.getTransfer(o);if(i===ti)return t.UNSIGNED_BYTE;if(i===As)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Rs)return t.UNSIGNED_SHORT_5_5_5_1;if(i===il)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ol)return t.BYTE;if(i===rl)return t.SHORT;if(i===vo)return t.UNSIGNED_SHORT;if(i===ws)return t.INT;if(i===Hi)return t.UNSIGNED_INT;if(i===Xn)return t.FLOAT;if(i===wo)return t.HALF_FLOAT;if(i===al)return t.ALPHA;if(i===sl)return t.RGB;if(i===bn)return t.RGBA;if(i===Er)return t.DEPTH_COMPONENT;if(i===go)return t.DEPTH_STENCIL;if(i===cl)return t.RED;if(i===Cs)return t.RED_INTEGER;if(i===ll)return t.RG;if(i===ys)return t.RG_INTEGER;if(i===Ps)return t.RGBA_INTEGER;if(i===Io||i===No||i===Oo||i===Fo)if(a===lt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kr||i===Vr||i===zr||i===Wr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xr||i===Kr||i===Yr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xr||i===Kr)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yr)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qr||i===jr||i===$r||i===Zr||i===Qr||i===Jr||i===ea||i===ta||i===na||i===ia||i===oa||i===ra||i===aa||i===sa)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qr)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jr)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$r)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zr)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qr)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jr)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ra)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===aa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===ca||i===la)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Bo)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===la)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===fa||i===ua||i===da)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gi?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:e}}const rh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ah=`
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

}`;class sh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,e,i){if(this.texture===null){const o=new xo,r=n.properties.get(o);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){const e=n.cameras[0].viewport,i=new Dn({vertexShader:rh,fragmentShader:ah,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ch extends yc{constructor(n,e){super();const i=this;let o=null,r=1,a=null,s="local-floor",c=1,f=null,d=null,l=null,u=null,m=null,g=null;const _=new sh,h=e.getContextAttributes();let p=null,M=null;const S=[],v=[],w=new wt;let R=null;const b=new qn;b.viewport=new zt;const P=new qn;P.viewport=new zt;const E=[b,P],x=new Pc;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=S[K];return te===void 0&&(te=new Do,S[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=S[K];return te===void 0&&(te=new Do,S[K]=te),te.getGripSpace()},this.getHand=function(K){let te=S[K];return te===void 0&&(te=new Do,S[K]=te),te.getHandSpace()};function D(K){const te=v.indexOf(K.inputSource);if(te===-1)return;const le=S[te];le!==void 0&&(le.update(K.inputSource,K.frame,f||a),le.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){o.removeEventListener("select",D),o.removeEventListener("selectstart",D),o.removeEventListener("selectend",D),o.removeEventListener("squeeze",D),o.removeEventListener("squeezestart",D),o.removeEventListener("squeezeend",D),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",G);for(let K=0;K<S.length;K++){const te=v[K];te!==null&&(v[K]=null,S[K].disconnect(te))}C=null,U=null,_.reset(),n.setRenderTarget(p),m=null,u=null,l=null,o=null,M=null,We.stop(),i.isPresenting=!1,n.setPixelRatio(R),n.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(K){f=K},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return l},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(p=n.getRenderTarget(),o.addEventListener("select",D),o.addEventListener("selectstart",D),o.addEventListener("selectend",D),o.addEventListener("squeeze",D),o.addEventListener("squeezestart",D),o.addEventListener("squeezeend",D),o.addEventListener("end",N),o.addEventListener("inputsourceschange",G),h.xrCompatible!==!0&&await e.makeXRCompatible(),R=n.getPixelRatio(),n.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,oe=null,Y=null;h.depth&&(Y=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,le=h.stencil?go:Er,oe=h.stencil?Gi:Hi);const fe={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};l=new XRWebGLBinding(o,e),u=l.createProjectionLayer(fe),o.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),M=new ei(u.textureWidth,u.textureHeight,{format:bn,type:ti,depthTexture:new _s(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:h.stencil,colorSpace:n.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const le={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(o,e,le),o.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ei(m.framebufferWidth,m.framebufferHeight,{format:bn,type:ti,colorSpace:n.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await o.requestReferenceSpace(s),We.setContext(o),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(K){for(let te=0;te<K.removed.length;te++){const le=K.removed[te],oe=v.indexOf(le);oe>=0&&(v[oe]=null,S[oe].disconnect(le))}for(let te=0;te<K.added.length;te++){const le=K.added[te];let oe=v.indexOf(le);if(oe===-1){for(let fe=0;fe<S.length;fe++)if(fe>=v.length){v.push(le),oe=fe;break}else if(v[fe]===null){v[fe]=le,oe=fe;break}if(oe===-1)break}const Y=S[oe];Y&&Y.connect(le)}}const V=new ve,z=new ve;function k(K,te,le){V.setFromMatrixPosition(te.matrixWorld),z.setFromMatrixPosition(le.matrixWorld);const oe=V.distanceTo(z),Y=te.projectionMatrix.elements,fe=le.projectionMatrix.elements,me=Y[14]/(Y[10]-1),Be=Y[14]/(Y[10]+1),Ne=(Y[9]+1)/Y[5],Ae=(Y[9]-1)/Y[5],L=(Y[8]-1)/Y[0],ot=(fe[8]+1)/fe[0],Pe=me*L,He=me*ot,j=oe/(-L+ot),be=j*-L;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(j),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Y[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const ae=me+j,y=Be+j,T=Pe-be,H=He+(oe-be),$=Ne*Be/y*ae,ee=Ae*Be/y*ae;K.projectionMatrix.makePerspective(T,H,$,ee,ae,y),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let te=K.near,le=K.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(le=_.depthFar)),x.near=P.near=b.near=te,x.far=P.far=b.far=le,(C!==x.near||U!==x.far)&&(o.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,U=x.far),b.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,x.layers.mask=b.layers.mask|P.layers.mask;const oe=K.parent,Y=x.cameras;Q(x,oe);for(let fe=0;fe<Y.length;fe++)Q(Y[fe],oe);Y.length===2?k(x,b,P):x.projectionMatrix.copy(b.projectionMatrix),re(K,x,oe)};function re(K,te,le){le===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(le.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Lc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let xe=null;function Se(K,te){if(d=te.getViewerPose(f||a),g=te,d!==null){const le=d.views;m!==null&&(n.setRenderTargetFramebuffer(M,m.framebuffer),n.setRenderTarget(M));let oe=!1;le.length!==x.cameras.length&&(x.cameras.length=0,oe=!0);for(let me=0;me<le.length;me++){const Be=le[me];let Ne=null;if(m!==null)Ne=m.getViewport(Be);else{const L=l.getViewSubImage(u,Be);Ne=L.viewport,me===0&&(n.setRenderTargetTextures(M,L.colorTexture,L.depthStencilTexture),n.setRenderTarget(M))}let Ae=E[me];Ae===void 0&&(Ae=new qn,Ae.layers.enable(me),Ae.viewport=new zt,E[me]=Ae),Ae.matrix.fromArray(Be.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Be.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),me===0&&(x.matrix.copy(Ae.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),oe===!0&&x.cameras.push(Ae)}const Y=o.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&l){const me=l.getDepthInformation(le[0]);me&&me.isValid&&me.texture&&_.init(n,me,o.renderState)}}for(let le=0;le<S.length;le++){const oe=v[le],Y=S[le];oe!==null&&Y!==void 0&&Y.update(oe,te,f||a)}xe&&xe(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const We=new qs;We.setAnimationLoop(Se),this.setAnimationLoop=function(K){xe=K},this.dispose=function(){}}}const Fn=new br,lh=new fn;function fh(t,n){function e(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function i(h,p){p.color.getRGB(h.fogColor.value,Us(t)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function o(h,p,M,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(h,p):p.isMeshToonMaterial?(r(h,p),l(h,p)):p.isMeshPhongMaterial?(r(h,p),d(h,p)):p.isMeshStandardMaterial?(r(h,p),u(h,p),p.isMeshPhysicalMaterial&&m(h,p,v)):p.isMeshMatcapMaterial?(r(h,p),g(h,p)):p.isMeshDepthMaterial?r(h,p):p.isMeshDistanceMaterial?(r(h,p),_(h,p)):p.isMeshNormalMaterial?r(h,p):p.isLineBasicMaterial?(a(h,p),p.isLineDashedMaterial&&s(h,p)):p.isPointsMaterial?c(h,p,M,S):p.isSpriteMaterial?f(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,e(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,e(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,e(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===jt&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,e(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===jt&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,e(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,e(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);const M=n.get(p),S=M.envMap,v=M.envMapRotation;S&&(h.envMap.value=S,Fn.copy(v),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),h.envMapRotation.value.setFromMatrix4(lh.makeRotationFromEuler(Fn)),h.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap&&(h.lightMap.value=p.lightMap,h.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,h.lightMapTransform)),p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,h.aoMapTransform))}function a(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,e(p.map,h.mapTransform))}function s(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function c(h,p,M,S){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*M,h.scale.value=S*.5,p.map&&(h.map.value=p.map,e(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,e(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function f(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,e(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,e(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function d(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function l(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function u(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,h.roughnessMapTransform)),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function m(h,p,M){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&h.clearcoatNormalScale.value.negate())),p.dispersion>0&&(h.dispersion.value=p.dispersion),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,p){p.matcap&&(h.matcap.value=p.matcap)}function _(h,p){const M=n.get(p).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function uh(t,n,e,i){let o={},r={},a=[];const s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const v=S.program;i.uniformBlockBinding(M,v)}function f(M,S){let v=o[M.id];v===void 0&&(g(M),v=d(M),o[M.id]=v,M.addEventListener("dispose",h));const w=S.program;i.updateUBOMapping(M,w);const R=n.render.frame;r[M.id]!==R&&(u(M),r[M.id]=R)}function d(M){const S=l();M.__bindingPointIndex=S;const v=t.createBuffer(),w=M.__size,R=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,w,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,v),v}function l(){for(let M=0;M<s;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const S=o[M.id],v=M.uniforms,w=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let R=0,b=v.length;R<b;R++){const P=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,x=P.length;E<x;E++){const C=P[E];if(m(C,R,E,w)===!0){const U=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let G=0;G<D.length;G++){const V=D[G],z=_(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,t.bufferSubData(t.UNIFORM_BUFFER,U+N,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,U,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(M,S,v,w){const R=M.value,b=S+"_"+v;if(w[b]===void 0)return typeof R=="number"||typeof R=="boolean"?w[b]=R:w[b]=R.clone(),!0;{const P=w[b];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return w[b]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(M){const S=M.uniforms;let v=0;const w=16;for(let b=0,P=S.length;b<P;b++){const E=Array.isArray(S[b])?S[b]:[S[b]];for(let x=0,C=E.length;x<C;x++){const U=E[x],D=Array.isArray(U.value)?U.value:[U.value];for(let N=0,G=D.length;N<G;N++){const V=D[N],z=_(V),k=v%w,Q=k%z.boundary,re=k+Q;v+=Q,re!==0&&w-re<z.storage&&(v+=w-re),U.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=z.storage}}}const R=v%w;return R>0&&(v+=w-R),M.__size=v,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function h(M){const S=M.target;S.removeEventListener("dispose",h);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),t.deleteBuffer(o[S.id]),delete o[S.id],delete r[S.id]}function p(){for(const M in o)t.deleteBuffer(o[M]);a=[],o={},r={}}return{bind:c,update:f,dispose:p}}class dh{constructor(n={}){const{canvas:e=Tc(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:u=!1}=n;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let h=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=Un;let R=0,b=0,P=null,E=-1,x=null;const C=new zt,U=new zt;let D=null;const N=new we(0);let G=0,V=e.width,z=e.height,k=1,Q=null,re=null;const xe=new zt(0,0,V,z),Se=new zt(0,0,V,z);let We=!1;const K=new gs;let te=!1,le=!1;const oe=new fn,Y=new fn,fe=new ve,me=new zt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function Ae(){return P===null?k:1}let L=i;function ot(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",pe,!1),L===null){const F="webgl2";if(L=ot(F,A),L===null)throw ot(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Pe,He,j,be,ae,y,T,H,$,ee,Z,Te,se,Ce,Le,ne,ge,Ue,Oe,Me,Ye,ze,st,I;function de(){Pe=new E0(L),Pe.init(),ze=new oh(L,Pe),He=new m0(L,Pe,n,ze),j=new nh(L,Pe),He.reverseDepthBuffer&&u&&j.buffers.depth.setReversed(!0),be=new A0(L),ae=new zp,y=new ih(L,Pe,j,ae,He,ze,be),T=new _0(v),H=new M0(v),$=new Lf(L),st=new p0(L,$),ee=new T0(L,$,be,st),Z=new w0(L,ee,$,be),Oe=new R0(L,He,y),ne=new g0(ae),Te=new Vp(v,T,H,Pe,He,st,ne),se=new fh(v,ae),Ce=new Xp,Le=new Zp(Pe),Ue=new d0(v,T,H,j,Z,m,c),ge=new eh(v,Z,He),I=new uh(L,be,He,j),Me=new h0(L,Pe,be),Ye=new b0(L,Pe,be),be.programs=Te.programs,v.capabilities=He,v.extensions=Pe,v.properties=ae,v.renderLists=Ce,v.shadowMap=ge,v.state=j,v.info=be}de();const q=new ch(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=Pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(V,z,!1))},this.getSize=function(A){return A.set(V,z)},this.setSize=function(A,F,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,z=F,e.width=Math.floor(A*k),e.height=Math.floor(F*k),W===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(V*k,z*k).floor()},this.setDrawingBufferSize=function(A,F,W){V=A,z=F,k=W,e.width=Math.floor(A*W),e.height=Math.floor(F*W),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(xe)},this.setViewport=function(A,F,W,X){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,F,W,X),j.viewport(C.copy(xe).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,F,W,X){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,F,W,X),j.scissor(U.copy(Se).multiplyScalar(k).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(A){j.setScissorTest(We=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,W=!0){let X=0;if(A){let B=!1;if(P!==null){const ie=P.texture.format;B=ie===Ps||ie===ys||ie===Cs}if(B){const ie=P.texture.type,ue=ie===ti||ie===Hi||ie===vo||ie===Gi||ie===As||ie===Rs,_e=Ue.getClearColor(),Ee=Ue.getClearAlpha(),Fe=_e.r,De=_e.g,Re=_e.b;ue?(g[0]=Fe,g[1]=De,g[2]=Re,g[3]=Ee,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Fe,_[1]=De,_[2]=Re,_[3]=Ee,L.clearBufferiv(L.COLOR,0,_))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",pe,!1),Ue.dispose(),Ce.dispose(),Le.dispose(),ae.dispose(),T.dispose(),H.dispose(),Z.dispose(),st.dispose(),I.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ir),q.removeEventListener("sessionend",Nr),In.stop()};function J(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=be.autoReset,F=ge.enabled,W=ge.autoUpdate,X=ge.needsUpdate,B=ge.type;de(),be.autoReset=A,ge.enabled=F,ge.autoUpdate=W,ge.needsUpdate=X,ge.type=B}function pe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ke(A){const F=A.target;F.removeEventListener("dispose",ke),ht(F)}function ht(A){Dt(A),ae.remove(A)}function Dt(A){const F=ae.get(A).programs;F!==void 0&&(F.forEach(function(W){Te.releaseProgram(W)}),A.isShaderMaterial&&Te.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,W,X,B,ie){F===null&&(F=Be);const ue=B.isMesh&&B.matrixWorld.determinant()<0,_e=_c(A,F,W,X,B);j.setMaterial(X,ue);let Ee=W.index,Fe=1;if(X.wireframe===!0){if(Ee=ee.getWireframeAttribute(W),Ee===void 0)return;Fe=2}const De=W.drawRange,Re=W.attributes.position;let qe=De.start*Fe,Ze=(De.start+De.count)*Fe;ie!==null&&(qe=Math.max(qe,ie.start*Fe),Ze=Math.min(Ze,(ie.start+ie.count)*Fe)),Ee!==null?(qe=Math.max(qe,0),Ze=Math.min(Ze,Ee.count)):Re!=null&&(qe=Math.max(qe,0),Ze=Math.min(Ze,Re.count));const Et=Ze-qe;if(Et<0||Et===1/0)return;st.setup(B,X,_e,W,Ee);let mt,je=Me;if(Ee!==null&&(mt=$.get(Ee),je=Ye,je.setIndex(mt)),B.isMesh)X.wireframe===!0?(j.setLineWidth(X.wireframeLinewidth*Ae()),je.setMode(L.LINES)):je.setMode(L.TRIANGLES);else if(B.isLine){let ye=X.linewidth;ye===void 0&&(ye=1),j.setLineWidth(ye*Ae()),B.isLineSegments?je.setMode(L.LINES):B.isLineLoop?je.setMode(L.LINE_LOOP):je.setMode(L.LINE_STRIP)}else B.isPoints?je.setMode(L.POINTS):B.isSprite&&je.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ao("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))je.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ye=B._multiDrawStarts,Lt=B._multiDrawCounts,Qe=B._multiDrawCount,an=Ee?$.get(Ee).bytesPerElement:1,ii=ae.get(X).currentProgram.getUniforms();for(let Xt=0;Xt<Qe;Xt++)ii.setValue(L,"_gl_DrawID",Xt),je.render(ye[Xt]/an,Lt[Xt])}else if(B.isInstancedMesh)je.renderInstances(qe,Et,B.count);else if(W.isInstancedBufferGeometry){const ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Lt=Math.min(W.instanceCount,ye);je.renderInstances(qe,Et,Lt)}else je.render(qe,Et)};function et(A,F,W){A.transparent===!0&&A.side===Ut&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,qi(A,F,W),A.side=mi,A.needsUpdate=!0,qi(A,F,W),A.side=Ut):qi(A,F,W)}this.compile=function(A,F,W=null){W===null&&(W=A),p=Le.get(W),p.init(F),S.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==W&&A.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ie=B.material;if(ie)if(Array.isArray(ie))for(let ue=0;ue<ie.length;ue++){const _e=ie[ue];et(_e,W,B),X.add(_e)}else et(ie,W,B),X.add(ie)}),p=S.pop(),X},this.compileAsync=function(A,F,W=null){const X=this.compile(A,F,W);return new Promise(B=>{function ie(){if(X.forEach(function(ue){ae.get(ue).currentProgram.isReady()&&X.delete(ue)}),X.size===0){B(A);return}setTimeout(ie,10)}Pe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let rn=null;function vn(A){rn&&rn(A)}function Ir(){In.stop()}function Nr(){In.start()}const In=new qs;In.setAnimationLoop(vn),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(A){rn=A,q.setAnimationLoop(A),A===null?In.stop():In.start()},q.addEventListener("sessionstart",Ir),q.addEventListener("sessionend",Nr),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,P),p=Le.get(A,S.length),p.init(F),S.push(p),Y.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(Y),le=this.localClippingEnabled,te=ne.init(this.clippingPlanes,le),h=Ce.get(A,M.length),h.init(),M.push(h),q.enabled===!0&&q.isPresenting===!0){const ie=v.xr.getDepthSensingMesh();ie!==null&&Lo(ie,F,-1/0,v.sortObjects)}Lo(A,F,0,v.sortObjects),h.finish(),v.sortObjects===!0&&h.sort(Q,re),Ne=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ne&&Ue.addToRenderList(h,A),this.info.render.frame++,te===!0&&ne.beginShadows();const W=p.state.shadowsArray;ge.render(W,A,F),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=h.opaque,B=h.transmissive;if(p.setupLights(),F.isArrayCamera){const ie=F.cameras;if(B.length>0)for(let ue=0,_e=ie.length;ue<_e;ue++){const Ee=ie[ue];Fr(X,B,A,Ee)}Ne&&Ue.render(A);for(let ue=0,_e=ie.length;ue<_e;ue++){const Ee=ie[ue];Or(h,A,Ee,Ee.viewport)}}else B.length>0&&Fr(X,B,A,F),Ne&&Ue.render(A),Or(h,A,F);P!==null&&b===0&&(y.updateMultisampleRenderTarget(P),y.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,F),st.resetDefaultState(),E=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],te===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function Lo(A,F,W,X){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){X&&me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Y);const ue=Z.update(A),_e=A.material;_e.visible&&h.push(A,ue,_e,W,me.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const ue=Z.update(A),_e=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),me.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),me.copy(ue.boundingSphere.center)),me.applyMatrix4(A.matrixWorld).applyMatrix4(Y)),Array.isArray(_e)){const Ee=ue.groups;for(let Fe=0,De=Ee.length;Fe<De;Fe++){const Re=Ee[Fe],qe=_e[Re.materialIndex];qe&&qe.visible&&h.push(A,ue,qe,W,me.z,Re)}}else _e.visible&&h.push(A,ue,_e,W,me.z,null)}}const ie=A.children;for(let ue=0,_e=ie.length;ue<_e;ue++)Lo(ie[ue],F,W,X)}function Or(A,F,W,X){const B=A.opaque,ie=A.transmissive,ue=A.transparent;p.setupLightsView(W),te===!0&&ne.setGlobalState(v.clippingPlanes,W),X&&j.viewport(C.copy(X)),B.length>0&&Yi(B,F,W),ie.length>0&&Yi(ie,F,W),ue.length>0&&Yi(ue,F,W),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Fr(A,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ei(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?wo:ti,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const ie=p.state.transmissionRenderTarget[X.id],ue=X.viewport||C;ie.setSize(ue.z*v.transmissionResolutionScale,ue.w*v.transmissionResolutionScale);const _e=v.getRenderTarget();v.setRenderTarget(ie),v.getClearColor(N),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Ne&&Ue.render(W);const Ee=v.toneMapping;v.toneMapping=Pn;const Fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),te===!0&&ne.setGlobalState(v.clippingPlanes,X),Yi(A,W,X),y.updateMultisampleRenderTarget(ie),y.updateRenderTargetMipmap(ie),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Re=0,qe=F.length;Re<qe;Re++){const Ze=F[Re],Et=Ze.object,mt=Ze.geometry,je=Ze.material,ye=Ze.group;if(je.side===Ut&&Et.layers.test(X.layers)){const Lt=je.side;je.side=jt,je.needsUpdate=!0,Br(Et,W,X,mt,je,ye),je.side=Lt,je.needsUpdate=!0,De=!0}}De===!0&&(y.updateMultisampleRenderTarget(ie),y.updateRenderTargetMipmap(ie))}v.setRenderTarget(_e),v.setClearColor(N,G),Fe!==void 0&&(X.viewport=Fe),v.toneMapping=Ee}function Yi(A,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ie=A.length;B<ie;B++){const ue=A[B],_e=ue.object,Ee=ue.geometry,Fe=ue.group;let De=ue.material;De.allowOverride===!0&&X!==null&&(De=X),_e.layers.test(W.layers)&&Br(_e,F,W,Ee,De,Fe)}}function Br(A,F,W,X,B,ie){A.onBeforeRender(v,F,W,X,B,ie),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,F,W,X,A,ie),B.transparent===!0&&B.side===Ut&&B.forceSinglePass===!1?(B.side=jt,B.needsUpdate=!0,v.renderBufferDirect(W,F,X,B,A,ie),B.side=mi,B.needsUpdate=!0,v.renderBufferDirect(W,F,X,B,A,ie),B.side=Ut):v.renderBufferDirect(W,F,X,B,A,ie),A.onAfterRender(v,F,W,X,B,ie)}function qi(A,F,W){F.isScene!==!0&&(F=Be);const X=ae.get(A),B=p.state.lights,ie=p.state.shadowsArray,ue=B.state.version,_e=Te.getParameters(A,B.state,ie,F,W),Ee=Te.getProgramCacheKey(_e);let Fe=X.programs;X.environment=A.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(A.isMeshStandardMaterial?H:T).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",ke),Fe=new Map,X.programs=Fe);let De=Fe.get(Ee);if(De!==void 0){if(X.currentProgram===De&&X.lightsStateVersion===ue)return Hr(A,_e),De}else _e.uniforms=Te.getUniforms(A),A.onBeforeCompile(_e,v),De=Te.acquireProgram(_e,Ee),Fe.set(Ee,De),X.uniforms=_e.uniforms;const Re=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=ne.uniform),Hr(A,_e),X.needsLights=xc(A),X.lightsStateVersion=ue,X.needsLights&&(Re.ambientLightColor.value=B.state.ambient,Re.lightProbe.value=B.state.probe,Re.directionalLights.value=B.state.directional,Re.directionalLightShadows.value=B.state.directionalShadow,Re.spotLights.value=B.state.spot,Re.spotLightShadows.value=B.state.spotShadow,Re.rectAreaLights.value=B.state.rectArea,Re.ltc_1.value=B.state.rectAreaLTC1,Re.ltc_2.value=B.state.rectAreaLTC2,Re.pointLights.value=B.state.point,Re.pointLightShadows.value=B.state.pointShadow,Re.hemisphereLights.value=B.state.hemi,Re.directionalShadowMap.value=B.state.directionalShadowMap,Re.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Re.spotShadowMap.value=B.state.spotShadowMap,Re.spotLightMatrix.value=B.state.spotLightMatrix,Re.spotLightMap.value=B.state.spotLightMap,Re.pointShadowMap.value=B.state.pointShadowMap,Re.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=De,X.uniformsList=null,De}function Gr(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=lo.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Hr(A,F){const W=ae.get(A);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function _c(A,F,W,X,B){F.isScene!==!0&&(F=Be),y.resetTextureUnits();const ie=F.fog,ue=X.isMeshStandardMaterial?F.environment:null,_e=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$t,Ee=(X.isMeshStandardMaterial?H:T).get(X.envMap||ue),Fe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,De=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!W.morphAttributes.position,qe=!!W.morphAttributes.normal,Ze=!!W.morphAttributes.color;let Et=Pn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Et=v.toneMapping);const mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,je=mt!==void 0?mt.length:0,ye=ae.get(X),Lt=p.state.lights;if(te===!0&&(le===!0||A!==x)){const Ft=A===x&&X.id===E;ne.setState(X,A,Ft)}let Qe=!1;X.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==Lt.state.version||ye.outputColorSpace!==_e||B.isBatchedMesh&&ye.batching===!1||!B.isBatchedMesh&&ye.batching===!0||B.isBatchedMesh&&ye.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ye.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ye.instancing===!1||!B.isInstancedMesh&&ye.instancing===!0||B.isSkinnedMesh&&ye.skinning===!1||!B.isSkinnedMesh&&ye.skinning===!0||B.isInstancedMesh&&ye.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ye.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ye.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ye.instancingMorph===!1&&B.morphTexture!==null||ye.envMap!==Ee||X.fog===!0&&ye.fog!==ie||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==ne.numPlanes||ye.numIntersection!==ne.numIntersection)||ye.vertexAlphas!==Fe||ye.vertexTangents!==De||ye.morphTargets!==Re||ye.morphNormals!==qe||ye.morphColors!==Ze||ye.toneMapping!==Et||ye.morphTargetsCount!==je)&&(Qe=!0):(Qe=!0,ye.__version=X.version);let an=ye.currentProgram;Qe===!0&&(an=qi(X,F,B));let ii=!1,Xt=!1,Ti=!1;const ut=an.getUniforms(),Zt=ye.uniforms;if(j.useProgram(an.program)&&(ii=!0,Xt=!0,Ti=!0),X.id!==E&&(E=X.id,Xt=!0),ii||x!==A){j.buffers.depth.getReversed()?(oe.copy(A.projectionMatrix),Ac(oe),Rc(oe),ut.setValue(L,"projectionMatrix",oe)):ut.setValue(L,"projectionMatrix",A.projectionMatrix),ut.setValue(L,"viewMatrix",A.matrixWorldInverse);const kt=ut.map.cameraPosition;kt!==void 0&&kt.setValue(L,fe.setFromMatrixPosition(A.matrixWorld)),He.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,Xt=!0,Ti=!0)}if(B.isSkinnedMesh){ut.setOptional(L,B,"bindMatrix"),ut.setOptional(L,B,"bindMatrixInverse");const Ft=B.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ut.setValue(L,"boneTexture",Ft.boneTexture,y))}B.isBatchedMesh&&(ut.setOptional(L,B,"batchingTexture"),ut.setValue(L,"batchingTexture",B._matricesTexture,y),ut.setOptional(L,B,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",B._indirectTexture,y),ut.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",B._colorsTexture,y));const Qt=W.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&Oe.update(B,W,an),(Xt||ye.receiveShadow!==B.receiveShadow)&&(ye.receiveShadow=B.receiveShadow,ut.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Zt.envMap.value=Ee,Zt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Zt.envMapIntensity.value=F.environmentIntensity),Xt&&(ut.setValue(L,"toneMappingExposure",v.toneMappingExposure),ye.needsLights&&vc(Zt,Ti),ie&&X.fog===!0&&se.refreshFogUniforms(Zt,ie),se.refreshMaterialUniforms(Zt,X,k,z,p.state.transmissionRenderTarget[A.id]),lo.upload(L,Gr(ye),Zt,y)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(lo.upload(L,Gr(ye),Zt,y),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(L,"center",B.center),ut.setValue(L,"modelViewMatrix",B.modelViewMatrix),ut.setValue(L,"normalMatrix",B.normalMatrix),ut.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ft=X.uniformsGroups;for(let kt=0,Uo=Ft.length;kt<Uo;kt++){const Nn=Ft[kt];I.update(Nn,an),I.bind(Nn,an)}}return an}function vc(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function xc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,F,W){const X=ae.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ae.get(A.texture).__webglTexture=F,ae.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const W=ae.get(A);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const Sc=L.createFramebuffer();this.setRenderTarget=function(A,F=0,W=0){P=A,R=F,b=W;let X=!0,B=null,ie=!1,ue=!1;if(A){const Ee=ae.get(A);if(Ee.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Ee.__webglFramebuffer===void 0)y.setupRenderTarget(A);else if(Ee.__hasExternalTextures)y.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Re=A.depthTexture;if(Ee.__boundDepthTexture!==Re){if(Re!==null&&ae.has(Re)&&(A.width!==Re.image.width||A.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ue=!0);const De=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[F])?B=De[F][W]:B=De[F],ie=!0):A.samples>0&&y.useMultisampledRTT(A)===!1?B=ae.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[W]:B=De,C.copy(A.viewport),U.copy(A.scissor),D=A.scissorTest}else C.copy(xe).multiplyScalar(k).floor(),U.copy(Se).multiplyScalar(k).floor(),D=We;if(W!==0&&(B=Sc),j.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&j.drawBuffers(A,B),j.viewport(C),j.scissor(U),j.setScissorTest(D),ie){const Ee=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,W)}else if(ue){const Ee=ae.get(A.texture),Fe=F;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,W,Fe)}else if(A!==null&&W!==0){const Ee=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(A,F,W,X,B,ie,ue){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){j.bindFramebuffer(L.FRAMEBUFFER,_e);try{const Ee=A.texture,Fe=Ee.format,De=Ee.type;if(!He.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-X&&W>=0&&W<=A.height-B&&L.readPixels(F,W,X,B,ze.convert(Fe),ze.convert(De),ie)}finally{const Ee=P!==null?ae.get(P).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(A,F,W,X,B,ie,ue){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e)if(F>=0&&F<=A.width-X&&W>=0&&W<=A.height-B){j.bindFramebuffer(L.FRAMEBUFFER,_e);const Ee=A.texture,Fe=Ee.format,De=Ee.type;if(!He.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),L.readPixels(F,W,X,B,ze.convert(Fe),ze.convert(De),0);const qe=P!==null?ae.get(P).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,qe);const Ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wc(L,Ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie),L.deleteBuffer(Re),L.deleteSync(Ze),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,W=0){const X=Math.pow(2,-W),B=Math.floor(A.image.width*X),ie=Math.floor(A.image.height*X),ue=F!==null?F.x:0,_e=F!==null?F.y:0;y.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,ue,_e,B,ie),j.unbindTexture()};const Mc=L.createFramebuffer(),Ec=L.createFramebuffer();this.copyTextureToTexture=function(A,F,W=null,X=null,B=0,ie=null){ie===null&&(B!==0?(ao("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=B,B=0):ie=0);let ue,_e,Ee,Fe,De,Re,qe,Ze,Et;const mt=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(W!==null)ue=W.max.x-W.min.x,_e=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,De=W.min.y,Re=W.isBox3?W.min.z:0;else{const Qt=Math.pow(2,-B);ue=Math.floor(mt.width*Qt),_e=Math.floor(mt.height*Qt),A.isDataArrayTexture?Ee=mt.depth:A.isData3DTexture?Ee=Math.floor(mt.depth*Qt):Ee=1,Fe=0,De=0,Re=0}X!==null?(qe=X.x,Ze=X.y,Et=X.z):(qe=0,Ze=0,Et=0);const je=ze.convert(F.format),ye=ze.convert(F.type);let Lt;F.isData3DTexture?(y.setTexture3D(F,0),Lt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(y.setTexture2DArray(F,0),Lt=L.TEXTURE_2D_ARRAY):(y.setTexture2D(F,0),Lt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const Qe=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ii=L.getParameter(L.UNPACK_SKIP_PIXELS),Xt=L.getParameter(L.UNPACK_SKIP_ROWS),Ti=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,De),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Re);const ut=A.isDataArrayTexture||A.isData3DTexture,Zt=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const Qt=ae.get(A),Ft=ae.get(F),kt=ae.get(Qt.__renderTarget),Uo=ae.get(Ft.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,kt.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Uo.__webglFramebuffer);for(let Nn=0;Nn<Ee;Nn++)ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,B,Re+Nn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(F).__webglTexture,ie,Et+Nn)),L.blitFramebuffer(Fe,De,ue,_e,qe,Ze,ue,_e,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||ae.has(A)){const Qt=ae.get(A),Ft=ae.get(F);j.bindFramebuffer(L.READ_FRAMEBUFFER,Mc),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ec);for(let kt=0;kt<Ee;kt++)ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.__webglTexture,B,Re+kt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qt.__webglTexture,B),Zt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ft.__webglTexture,ie,Et+kt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ft.__webglTexture,ie),B!==0?L.blitFramebuffer(Fe,De,ue,_e,qe,Ze,ue,_e,L.COLOR_BUFFER_BIT,L.NEAREST):Zt?L.copyTexSubImage3D(Lt,ie,qe,Ze,Et+kt,Fe,De,ue,_e):L.copyTexSubImage2D(Lt,ie,qe,Ze,Fe,De,ue,_e);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Zt?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Lt,ie,qe,Ze,Et,ue,_e,Ee,je,ye,mt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,ie,qe,Ze,Et,ue,_e,Ee,je,mt.data):L.texSubImage3D(Lt,ie,qe,Ze,Et,ue,_e,Ee,je,ye,mt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,qe,Ze,ue,_e,je,ye,mt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,qe,Ze,mt.width,mt.height,je,mt.data):L.texSubImage2D(L.TEXTURE_2D,ie,qe,Ze,ue,_e,je,ye,mt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ii),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ti),ie===0&&F.generateMipmaps&&L.generateMipmap(Lt),j.unbindTexture()},this.copyTextureToTexture3D=function(A,F,W=null,X=null,B=0){return ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,W,X,B)},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?y.setTextureCube(A,0):A.isData3DTexture?y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?y.setTexture2DArray(A,0):y.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){R=0,b=0,P=null,j.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const e=this.getContext();e.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(n),e.unpackColorSpace=_t._getUnpackColorSpace()}}let fo=71979;function ri(t){fo=t}function O(t=0,n=1){return fo=Math.imul(fo,1664525)+1013904223>>>0,t+(n-t)*fo/4294967296}const Gt=t=>t[Math.floor(O(0,t.length))],Ie=Math.PI,tn=Ie*2,it=Math.sin,rt=Math.cos;function dn(t,n,e){const i=document.createElement("canvas");i.width=t,i.height=n;const o=i.getContext("2d");e(o,t,n);const r=new Bl(i);return r.colorSpace=Un,r.anisotropy=4,r}const ph=new Ns,Js=[],ec=[];function Ht(t){let n;Js.push(new Promise(i=>n=i));const e=ph.load("./assets/"+t+".webp",n,void 0,()=>{ec.push(t);const i=document.createElement("canvas");i.width=i.height=1;const o=i.getContext("2d");o.fillStyle="#ccc",o.fillRect(0,0,1,1),e.image=i,e.needsUpdate=!0,n()});return e.colorSpace=Un,e.anisotropy=4,e.wrapS=e.wrapT=ki,e}const dt={};function Mt(t,n={},e=!1){const i=e?Nt:Os;return dt[t]=new i({side:Ut,vertexColors:!0,...n})}Mt("solid");Mt("cement",{map:Ht("beton")});Mt("litter",{map:Ht("serasah")});const tc=Ht("pematang");tc.anisotropy=1;Mt("verge",{map:tc,alphaTest:.46},!0);Mt("teras",{map:Ht("teras")});for(const[t,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const e=t==="meadow"?dt.fronds.map:Ht(n);e.anisotropy=1,Mt(t,{map:e,alphaTest:t==="meadow"?.72:.52},t==="meadow")}function Ln(t,n,e,i,o,r,a,s="#fff"){const c=a%2*.5,f=a<2?.5:0,d=c+.006,l=c+.494,u=f+.006,m=f+.494;t.face([n-o/2,e,i],[n+o/2,e,i],[n+o/2,e+r,i],[n-o/2,e+r,i],s,a===1?"windows":"teras",null,[[d,u],[l,u],[l,m],[d,m]])}function bt(t,n,e,i,o,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(o/(a?1.44:3.3))),f=a?0:.5;for(let d=0;d<c;d++){const l=n+o*(d/c-.5),u=l+o/c,m=f+(d%2?.494:.006),g=f+(d%2?.006:.494),_=.006+Math.min(.488,r*(a?.32:.135)),h=Ge(s,.61);t.face([l,e,i],[u,e,i],[u,e+r,i],[l,e+r,i],[h,h,s,s],"teras",null,[[m,.006],[g,.006],[g,_],[m,_]])}}Mt("leaf");Mt("vehicle");Mt("grass",{map:Ht("grass_ground")});Mt("windows",{map:dt.teras.map,emissiveMap:dt.teras.map});Mt("bulbs",{},!0);Mt("pools",{map:dn(96,96,(t,n,e)=>{const i=t.createRadialGradient(48,48,1,48,48,48);i.addColorStop(0,"rgba(255,191,110,.73)"),i.addColorStop(.44,"rgba(255,159,76,.36)"),i.addColorStop(1,"rgba(254,171,78,0)"),t.fillStyle=i,t.fillRect(0,0,n,e)}),transparent:!0,depthWrite:!1,blending:So,opacity:0},!0);const nc=Ht("worn_asphalt_nor_gl"),ic=Ht("worn_asphalt_rough");nc.colorSpace=ic.colorSpace=Vn;const cn={sheet:{value:null},mirrorProjection:{value:new fn},reflection:{value:0},water:{value:0},rainClock:{value:new wt},haze:{value:new we},aggregate:{value:Ht("worn_asphalt")}},oc=dt.asphalt=new Mi({map:Ht("aerial_asphalt_01"),normalMap:nc,normalScale:new wt(.52,.52),roughnessMap:ic,roughness:1,vertexColors:!0,side:Ut});oc.map.anisotropy=8;oc.onBeforeCompile=t=>{Object.assign(t.uniforms,cn),t.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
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
 `)};function rc(t,n,e,i=5.86){t.bulb(n,i,e,.264,.076,.145,"#fff7d6","bulbs",0),t.face([n-4.9,.061,e+5.4],[n+4.9,.061,e+5.4],[n+4.9,.061,e-5.4],[n-4.9,.061,e-5.4],"#fff","pools"),yr.push([...t.xz(n,e),i])}const yr=[];Mt("gravel",{map:Ht("brown_mud_dry")});Mt("roof",{map:Ht("roof_tiles")});Mt("palm",{map:Ht("palm_tree_bark")});Mt("shadow",{map:dn(128,128,(t,n,e)=>{const i=t.createRadialGradient(64,64,3,64,64,64);i.addColorStop(0,"#1b1720b0"),i.addColorStop(.55,"#1b17204a"),i.addColorStop(1,"#1b172000"),t.fillStyle=i,t.fillRect(0,0,n,e)}),transparent:!0,depthWrite:!1},!0);const qo=new Map;function Ge(t,n=1){if(typeof t!="string")return n===1?t:t.map(i=>i*n);qo.has(t)||qo.set(t,new we(t).toArray());const e=qo.get(t);return n===1?e:[e[0]*n,e[1]*n,e[2]*n]}const Oi=new Si,hh=new Fs(1,0),mh=new Fs(1,1),gh=(()=>{const t=Oi.attributes.position,n=Oi.attributes.normal,e=Array.from(Oi.index.array),i=[],o=[];for(let a=0;a<24;a++){const s=new ve().fromBufferAttribute(t,a),c=new ve().fromBufferAttribute(n,a),f=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(o[f]??=[]).push(a),i.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const f=i[a],d=i[s].clone().sub(f),l=i[c].clone().sub(f);d.cross(l).dot(f)<0?e.push(a,c,s):e.push(a,s,c)}for(let a=0;a<8;a++){r(...o[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>o[m].filter(g=>!n.getComponent(g,s)),[f,d]=c(a),[l,u]=c(a|1<<s);r(f,d,u),r(f,u,l)}}return e})(),Kn=[],Fi=new Map;function Bn(t){for(const[n,e]of Fi){const i=new gn;i.setAttribute("position",new Zn(e.v,3)),i.setAttribute("color",new Zn(e.col,3)),i.setAttribute("uv",new Zn(e.uv,2)),i.setIndex(e.i),i.computeVertexNormals(),i.computeBoundingSphere();const o=new at(i,dt[e.name]);o.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(e.name),o.receiveShadow=!0,o.name=e.name,o.matrixAutoUpdate=!1,t.add(o),Kn.push([o,e.name]),Fi.delete(n)}}function Ai(t,n,e){const i=t==="verge"||t==="litter"?23:t==="far"?999:Math.abs(n)>125||Math.abs(e)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(t)?21:73,o=t+Math.floor(n/i+.5)+"_"+Math.floor(e/i+.5);return Fi.has(o)||Fi.set(o,{name:t,v:[],col:[],uv:[],i:[]}),Fi.get(o)}class ct{constructor(n=0,e=0,i=0){this.x=n,this.z=e,this.yaw=i,this.c=rt(i),this.s=it(i)}xz(n,e){return[this.x+n*this.c+e*this.s,this.z+e*this.c-n*this.s]}at(n,e,i=0){const o=new ct(...this.xz(n,e),this.yaw+i);return o.level=this.level,o}levelHouse(n,e,i){this.level=At(this.x,this.z);for(const o of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,At(...this.xz(o*n/2,r*e/2))-i+.16)}block(n,e,i,o,r=4){Fl(...this.xz(n,e),i,o,this.yaw,r)}vertex(n,e,i,o,r,a,s){const c=this.x+e*this.c+o*this.s,f=this.z+o*this.c-e*this.s,d=this.level!==void 0&&!["shadow","gravel"].includes(n.name),l=d&&i>.009?this.level:At(c,f)-(d?.07:0);n.v.push(c,i+l,f),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,e,i,o,r,a="solid",s=[1,1],c){const f=Ai(a,...this.xz(n[0],n[2])),d=f.v.length/3,[l,u]=s||[1,1],m=c||[[0,0],[l,0],[l,u],[0,u]],g=Array.isArray(r)&&typeof r[0]!="number",_=o?[n,e,i,o]:[n,e,i];for(let h=0;h<_.length;h++){const p=_[h];this.vertex(f,p[0],p[1],p[2],Ge(g?r[h]:r),m[h][0],m[h][1])}f.i.push(d,d+1,d+2),o&&f.i.push(d,d+2,d+3)}plane(n,e,i,o,r,a,s="solid",c){this.face([n-o/2,e-r/2,i],[n+o/2,e-r/2,i],[n+o/2,e+r/2,i],[n-o/2,e+r/2,i],a,s,c)}ground(n,e,i,o,r,a="solid",s=.012,c=1){this.face([n-i/2,s,e+o/2],[n+i/2,s,e+o/2],[n+i/2,s,e-o/2],[n-i/2,s,e-o/2],r,a,[i/c,o/c])}ao(n,e,i,o,r=.038){this.ground(n,e,i,o,"#ffffff","shadow",r,1),Ai("shadow",...this.xz(n-i/2,e+o/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,e,i,o,r,a,s,c="solid",f=1){const d=Ai(c,...this.xz(n,i)),l=d.v.length/3,u=Oi.attributes,m=Math.min(o,r,a),g=Math.abs(this.x)<132&&Math.abs(this.z)<142,_=m>.018&&(g||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,h=Ge(s),p=Ge(h,e<=r*.52?.64:.91);for(let M=0;M<24;M++){const S=u.position.getX(M),v=u.position.getY(M),w=u.position.getZ(M);this.vertex(d,n+S*(o-(M<8?0:2*_)),e+v*(r-(M>=8&&M<16?0:2*_)),i+w*(a-(M>=16?0:2*_)),v<0?p:h,u.uv.getX(M)*(M<8?a:o)/f,u.uv.getY(M)*(M>=8&&M<16?a:r)/f)}for(const M of _?gh:Oi.index.array)d.i.push(l+M)}bulb(n,e,i,o,r,a,s,c="leaf",f=.08){const d=Ai(c,...this.xz(n,i)),l=(Math.max(o,r,a)>.067&&Math.hypot(this.x+n,this.z+i)<102?mh:hh).attributes.position,u=d.v.length/3,m=Ge(s),g=O(-1,1);for(let _=0;_<l.count;_++){const h=l.getX(_),p=l.getY(_),M=l.getZ(_),S=1+f*it(21*h-56*p+93*M+5*g);this.vertex(d,n+h*o*S,e+p*r*S,i+M*a*S,Ge(m,.87+.28*p+.06*S),h,p),d.i.push(u+_)}}rod(n,e,i,o,r,a=6,s="solid",c=1){a>=5&&Math.max(i,o)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(i,o)>.085?14:10));const f=new ve(e[0]-n[0],e[1]-n[1],e[2]-n[2]).normalize(),d=new ve(Math.abs(f.x)<.8?1:0,Math.abs(f.x)<.8?0:1,0).cross(f).normalize(),l=new ve().crossVectors(f,d),u=Ai(s,...this.xz(n[0],n[2])),m=u.v.length/3,g=Ge(r),_=Ge(g,.86);for(let h=0;h<=a;h++){const p=rt(tn*h/a),M=it(tn*h/a),S=p*d.x+M*l.x,v=p*d.y+M*l.y,w=p*d.z+M*l.z;this.vertex(u,n[0]+S*i,n[1]+v*i,n[2]+w*i,_,h/a,0),this.vertex(u,e[0]+S*o,e[1]+v*o,e[2]+w*o,g,h/a,c);let R=m+h*2;h<a&&u.i.push(R,R+2,R+1,R+2,R+3,R+1)}}post(n,e,i,o,r,a=7,s="solid"){this.rod([n,0,e],[n,o,e],i,i*.88,r,a,s,Math.max(o/3,1))}}const Xe=new ct;function Za(t,n,e,i,o=3,r=null){const a=dn(1024,Math.round(1024/o),(s,c,f)=>{s.fillStyle=e,s.fillRect(0,0,c,f),s.strokeStyle=i,s.lineWidth=5,s.strokeRect(12,12,c-24,f-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=i;for(const[d,l,u,m]of n)s.fillStyle=m||i,s.font="bold "+Math.round(f*u)+"px sans-serif",s.fillText(d,c/2,f*l,c*.91);r&&r(s,c,f)});return Mt(t,{map:a}),t}const{sin:gt,cos:si,PI:eo,hypot:Qa}=Math,uo=new Map,mr=[],vi=4,Pr=(t,n)=>t*4096+n;function _h(t,n,e,i,o){const r=Pr(Math.floor(t/vi),Math.floor(n/vi));uo.has(r)||uo.set(r,[]),uo.get(r).push({x:t,z:n,h:e,red:i,base:o})}function ac(t,n,e,i,o){mr.push({x:t,z:n,h:e,kind:i,span:o})}function sc(t){let n=t|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const vh=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(t=>new we(t));class cc{constructor(n){this.rand=sc(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,e,i,o,r,a,s,c){const f=vh[o];this.xyz.push(n,e,i),this.uv.push(a,s),this.rgb.push(f.r*r,f.g*r,f.b*r),this.flex.push(c)}blade(n,e,i,o,r,a,s,c,f,d,l,u=0,m=1){const g=gt(o),_=si(o),h=(this.rand()-.5)*r*.22,p=l?3:2,M=(this.rand()-.5)*.79;for(let S=0;S<=d;S++){const v=S/d,w=r*v,R=h*v*v,b=a*(l?.05+.95*gt(eo*(.015+.975*v))**.64:.055+.945*(1-v*v)),P=e+s*v-c*v*v,E=m*(.43+.62*v+.19*gt(v*eo)),x=u+.32*v*(Math.abs(s)+r)*(.37+.63*v),C=this.flex.length;for(let U=0;U<p;U++){const D=2*U/(p-1)-1,N=R+b*D;if(this.vertex(n+g*w+_*N,P+b*(D*M-.24*Math.abs(D)*l),i+_*w-g*N,f,E*(D===0?1.28:D>0?.89:1.03),U/(p-1),v,x),S&&U){const G=C+U;this.ix.push(G-p-1,G-1,G,G-p-1,G,G-p)}}}}grass(n,e,i,o,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),f=.65+.46*a();for(let d=0;d<r;d++){const l=s+d*2.399+a()*.32,u=o*(.51+.65*a()),m=.05+.22*a(),g=a()<.055?12:(c+d)%8;this.blade(n+gt(l)*m*o,e-.012,i+si(l)*m*o,l,u*(.13+.64*a()),.004+.011*a(),u*(.98+.31*a()),u*(.13+.57*a()),g,3,!1,0,f)}}bush(n,e,i,o,r){const a=this.rand,s=5+(o>.9?2:0);for(let c=0;c<s;c++){const f=c*2.4+gt(n+i)*3,d=o*(.17+.31*a()),l=o*(.57+.45*a()),u=o*(.14+.12*a());this.blade(n,e,i,f,d,.009*o,l,0,12,2,!1);for(let m=0;m<6;m++){const g=.28+m*.142,_=n+gt(f)*d*g,h=e+l*g,p=i+si(f)*d*g,M=f+(m%2?-1:1)*(.29+a()*1.26),S=u*(.58+a()*.63);this.blade(_,h,p,M,S,S*(.135+a()*.17),S*(.45+.76*a()),S*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*g*(d+l),.7+.39*g)}}}banana(n){const e=this.rand,i=n*.57;for(let o=0;o<8;o++){const r=o*2.399+e()*.5,a=o/7,s=n*(.21+.27*a)*(.85+.26*e()),c=n*(.45+.23*e()),f=n*(.09+.73*a),d=o===7?12:o<3?3:[10,6,7,17][Math.floor(4*e())],l=n*(.05+.029*e()),u=i-.14*a,m=gt(r),g=si(r);for(const _ of[-1,1]){let h=-1;const p=18;for(let M=0;M<=p;M++){const S=M/p,v=.68+.46*S,w=l*(.04+.96*gt(S*eo)**.57)*(.94+.09*e()),R=s*S*m,b=s*S*g,P=u+c*S-f*S*S,E=S*s*.55,x=this.flex.length;this.vertex(R,P,b,d,v*1.37,.5,S,E);const C=M>3&&M<p-1&&e()<.22,U=_*w*(C?.22:1);this.vertex(R+g*U+.03*m,P-.22*w+_*w*.31*gt(S*4+o)+.014*gt(7*M),b-m*U+.03*g,d,v*(_>0?.78:.99),_>0?1:0,S,E),h>=0&&this.ix.push(h,x,x+1,x+1,h+1,h),h=x}}this.blade(0,u+.004,0,r,s,.013,c,f,11,16,!1,0,1.06)}for(let o=0;o<6;o++)this.blade(0,-.074,0,o*1.047,.06,.084,i+.12,0,o%2?12:7,3,!1,0,.72)}palm(n,e){const i=this.rand;for(let o=0;o<12;o++){const r=o*2.399+.45*i(),a=o/11,s=e*(.3+i()*.18),c=s*(.63+.7*a),f=s*(1.31-.77*a),d=o===11?12:Math.floor(7*i());this.blade(0,n,0,r,s,.057,f,c,5,12,!1);for(let l=1;l<=18;l++){const u=l/19,m=gt(r)*s*u,g=si(r)*s*u,_=n+f*u-c*u*u,h=s*(.087+.155*gt(eo*u))*(.82+.26*i());for(const p of[-1,1])this.blade(m,_,g,r+p*(1.19-.72*u),h,.036+.022*i(),.058,h*(.66+.33*i()),d,3,!1,u*s*.78,.62+.39*i())}}}geometry(){const n=new gn;for(const[e,i,o]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(e,new Zn(i,o));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function xh(t,n,e){const i=t*vi,o=n*vi,r=new cc(Math.imul(t,10939)^Math.imul(n,19081)^29317),a=r.rand,s=Ot(i+2,o+2);if(s>7||s<-3)return;const c=At(i,o);for(const f of uo.get(Pr(t,n))||[])r.bush(f.x-i,At(f.x,f.z)-c+Math.max(-.045,f.base-.13),f.z-o,f.h,f.red);for(let f=0;f<109;f++){const d=a()*4,l=a()*4,u=i+d,m=o+l,g=Ot(u,m);if(g<.12||g>3.4||Qn(u,m)<-.026||Wt(u,m,.08)||g<1.5&&Gl(u,m)||Number.isFinite(Hl(u,m)))continue;const _=.52+.21*gt(2.75*u+1.2*m)+.18*si(m*4.3-u)+.19*gt(m*7-u*3);if(_<.23||g>1.8&&a()>.33)continue;const h=(.07+_*.29)*Rt(g/.62,.47,1),p=Bt(u,m)-c;if(r.grass(d,p,l,h,e?8:5),_>.64&&a()>.74)for(let M=0;M<5;M++)r.blade(d,p,l,M*2.4,h*.98,.025+.024*a(),h*1.11,h*(.45+.52*a()),M%2?8:10,4,!0)}if(r.ix.length)return{x:i,y:c,z:o,flora:r}}function Sh(t,n){const e=new Rn;t.add(e);const i=dn(256,512,(_,h,p)=>{const M=sc(82),S=_.createImageData(h,p);for(let v=0;v<p;v++)for(let w=0;w<h;w++){const R=(w-128)/128,b=Math.abs(R),P=v/512,E=gt(451*P+71*b+1.7*gt(57*P)+2*gt(5*b)),x=(P*23+b*1.74+.12*gt(39*P)+.2*b*b)%1,C=Math.max(0,1-b*49),U=218+7*E+10*gt(58*P+28*b)+M()*13+(x<.093?19:0)-23*b**3-9*gt(b*13+P*51),D=(v*h+w)*4;S.data[D]=U+C*56,S.data[D+1]=U+6+C*38,S.data[D+2]=U-5+C*19,S.data[D+3]=255}_.putImageData(S,0,0)}),o=new Mi({side:Ut,map:i,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new ve},c=`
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
  `;function f(_){Object.assign(_.uniforms,{gust:r,seconds:a,feet:s}),_.vertexShader=`attribute float flex; uniform float seconds, gust; uniform vec3 feet;
`+_.vertexShader.replace("#include <begin_vertex>",c)}o.onBeforeCompile=_=>{f(_),_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float d=abs(vMapUv.x-.5);
      float veins=sin(145.*(vMapUv.y-.31*d));
      float ridge=1.-smoothstep(.004,.024,d);
      diffuseColor.rgb*=.94+.23*ridge+.036*veins*(1.-smoothstep(.003,.02,fwidth(vMapUv.y)));
    `).replace("#include <opaque_fragment>",`
      outgoingLight += diffuseColor.rgb*.07;
      #include <opaque_fragment>
    `)};const d=new Ts({depthPacking:bs});d.onBeforeCompile=f;const l=new Map;function u(_,h,p=!1){if(!_){l.set(h,null);return}const{x:M,y:S,z:v,flora:w}=_,R=w.geometry(),b=new at(R,o);b.name="botany",b.receiveShadow=!0,b.castShadow=p,p&&b.layers.enable(1),b.customDepthMaterial=d,b.position.set(M,S,v),e.add(b),b.userData.rest=n?null:R.attributes.position.array.slice(),b.userData.crown=p,l.set(h,b)}let m="",g=-1;return(_,h,p,M)=>{const S=Math.floor(_.x/vi),v=Math.floor(_.z/vi),w=S+"/"+v+"/"+M;if(w!==m){m=w;const R=new Set,b=n?M==="Rendah"?3:M==="Sedang"?4:5:2;for(let P=S-b;P<=S+b;P++)for(let E=v-b;E<=v+b;E++){if((P-S)**2+(E-v)**2>(b+.55)**2)continue;const x=Pr(P,E)+"/"+M;R.add(x),l.has(x)||u(xh(P,E,!!n&&M!=="Rendah"),x)}for(let P=0;P<mr.length;P++){const{x:E,z:x,h:C,kind:U,span:D}=mr[P];if(Qa(E-_.x,x-_.z)>(n?52:28))continue;const N="c"+P;if(R.add(N),!l.has(N)){const G=new cc(4201+P*17);U==="palm"?G.palm(C,D):G.banana(C),u({x:E,z:x,y:At(E,x),flora:G},N,!0)}}for(const[P,E]of l)R.has(P)||(E&&(e.remove(E),E.geometry.dispose()),l.delete(P))}if(r.value=.12+.52*p.wind,a.value=h,s.value.set(_.x,_.y??Bt(_.x,_.z),_.z),o.roughness=.82-.34*p.water,!(n||h-g<1/24)){g=h;for(const R of e.children){const b=R.geometry,P=b.attributes.position.array,E=R.userData.rest,x=b.attributes.flex.array,C=R.position.x,U=R.position.z,D=Qa(C+2-_.x,U+2-_.z);if(R.visible=D<(R.userData.crown?21:8.4),!R.visible||D>14)continue;const N=h*(1.24+r.value)+C*.78+U*.36,G=r.value*(.66*gt(N)+.19*gt(N*2.13));for(let V=0,z=0;z<P.length;z+=3,V++){const k=x[V]*G,Q=C+E[z]-_.x,re=U+E[z+2]-_.z,xe=R.userData.crown?0:Math.max(0,1-3.4*(Q*Q+re*re))*Math.min(1,x[V]*4);P[z]=E[z]+k*.66+Q*xe,P[z+1]=E[z+1]-.11*xe-.14*Math.abs(k),P[z+2]=E[z+2]+k*.25+re*xe}}}}}const Ri=new ve;function Jt(t,n,e,i,o,r){const a=2*Math.PI*o/4,s=Math.max(r-2*o,0),c=Math.PI/4;Ri.copy(n),Ri[i]=0,Ri.normalize();const f=.5*a/(a+s),d=1-Ri.angleTo(t)/c;return Math.sign(Ri[e])===1?d*f:s/(a+s)+f+f*(1-d)}class Mh extends Si{constructor(n=1,e=1,i=1,o=2,r=.1){if(o=o*2+1,r=Math.min(n/2,e/2,i/2,r),super(1,1,1,o,o,o),o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new ve,c=new ve,f=new ve(n,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,l=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,g=new ve,_=.5/o;for(let h=0,p=0;h<d.length;h+=3,p+=2)switch(s.fromArray(d,h),c.copy(s),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),d[h+0]=f.x*Math.sign(s.x)+c.x*r,d[h+1]=f.y*Math.sign(s.y)+c.y*r,d[h+2]=f.z*Math.sign(s.z)+c.z*r,l[h+0]=c.x,l[h+1]=c.y,l[h+2]=c.z,Math.floor(h/m)){case 0:g.set(1,0,0),u[p+0]=Jt(g,c,"z","y",r,i),u[p+1]=1-Jt(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Jt(g,c,"z","y",r,i),u[p+1]=1-Jt(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Jt(g,c,"x","z",r,n),u[p+1]=Jt(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),u[p+0]=1-Jt(g,c,"x","z",r,n),u[p+1]=1-Jt(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),u[p+0]=1-Jt(g,c,"x","y",r,n),u[p+1]=1-Jt(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Jt(g,c,"x","y",r,n),u[p+1]=1-Jt(g,c,"y","x",r,e);break}}}function Lr(t,n=!1){const e=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),o=new Set(Object.keys(t[0].morphAttributes)),r={},a={},s=t[0].morphTargetsRelative,c=new gn;let f=0;for(let d=0;d<t.length;++d){const l=t[d];let u=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(l.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(s!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(l.morphAttributes[m])}if(n){let m;if(e)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,m,d),f+=m}}if(e){let d=0;const l=[];for(let u=0;u<t.length;++u){const m=t[u].index;for(let g=0;g<m.count;++g)l.push(m.getX(g)+d);d+=t[u].attributes.position.count}c.setIndex(l)}for(const d in r){const l=Ja(r[d]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,l)}for(const d in a){const l=a[d][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<l;++u){const m=[];for(let _=0;_<a[d].length;++_)m.push(a[d][_][u]);const g=Ja(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function Ja(t){let n,e,i,o=-1,r=0;for(let f=0;f<t.length;++f){const d=t[f];if(n===void 0&&(n=d.array.constructor),n!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=d.gpuType),o!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}const a=new n(r),s=new nn(a,e,i);let c=0;for(let f=0;f<t.length;++f){const d=t[f];if(d.isInterleavedBufferAttribute){const l=c/e;for(let u=0,m=d.count;u<m;u++)for(let g=0;g<e;g++){const _=d.getComponent(u,g);s.setComponent(u+l,g,_)}}else a.set(d.array,c);c+=d.count*e}return o!==void 0&&(s.gpuType=o),s}function ug(t){let n=0;for(const i in t.attributes){const o=t.getAttribute(i);n+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}const e=t.getIndex();return n+=e?e.count*e.itemSize*e.array.BYTES_PER_ELEMENT:0,n}function es(t,n){if(n===kl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===fr||n===Bs){let e=t.getIndex();if(e===null){const a=[],s=t.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);t.setIndex(a),e=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}const i=e.count-2,o=[];if(n===fr)for(let a=1;a<=i;a++)o.push(e.getX(0)),o.push(e.getX(a)),o.push(e.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(o.push(e.getX(a)),o.push(e.getX(a+1)),o.push(e.getX(a+2))):(o.push(e.getX(a+2)),o.push(e.getX(a+1)),o.push(e.getX(a)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=t.clone();return r.setIndex(o),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}const{PI:Tn,sin:xt,cos:Li,hypot:gr}=Math,ui=(t,n=0,e=0,i=0)=>{const o=new Rn;return t.add(o),o.position.set(n,e,i),o},qt=(t,n=.7,e=0)=>new Mi({color:t,roughness:n,metalness:e}),Eo=t=>new Nt({color:t}),ft=(t,n,e,i=0,o=0,r=0)=>{const a=new at(n,e);return t.add(a),a.position.set(i,o,r),a.receiveShadow=!e.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function Pt(t,n,e,i,o,r,a,s,c=.025){return ft(t,new Mh(r,a,s,1,c),n,e,i,o)}function Ur(t,n,e){const i=ft(t,new un(n,e),dt.shadow,0,.017,0);return i.rotation.x=-Tn/2,i}function Eh(t){const n=ui(t),e=ui(n),i=[],o=qt(6589324,.28,.31),r=qt(2308420,.18,.28),a=qt(1383456),s=qt(1118998,.94),c=qt(13949143,.31,.59),f=Eo(16772027),d=Eo(14953234);function l(h,p){const M=[],S=[];h.forEach(([R,b,P,E],x)=>{for(let C=0;C<24;C++){const U=C*Tn*2/24,D=Math.sign(xt(U))*Math.abs(xt(U))**.42;M.push(b*(1-.12*Math.max(D,0))*Math.sign(Li(U))*Math.abs(Li(U))**.36,(P+E+(E-P)*D)/2,R);const N=24*x+C,G=x*24+(C+1)%24;x&&S.push(N-24,G-24,N,N,G-24,G),x===0&&C>=2&&S.push(0,C,C-1),x===h.length-1&&C>=2&&S.push(x*24,N-1,N)}});const w=new gn;w.setAttribute("position",new Zn(M,3)),w.setIndex(S),w.computeVertexNormals(),p.side=Ut,ft(e,w,p)}l([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],o),l([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),l([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],o),Pt(e,a,0,.497,2.008,1.22,.252,.103,.046),Pt(e,c,0,.6,2.064,1.13,.019,.012),Pt(e,a,0,.34,-1.99,1.46,.096,.11);for(const h of[-2.063,2.074])Pt(e,c,0,.476,h,.424,.13,.012);for(const h of[-1,1]){Pt(e,f,h*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*h,Pt(e,d,h*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*h,Pt(e,r,h*.849,.965,.759,.229,.11,.164,.052),Pt(e,a,h*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*h,Pt(e,o,h*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,Pt(e,o,h*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const p of[-.94,-.232])Pt(e,c,h*.818,.81,p,.043,.038,.16);for(const p of[-1.285,1.27]){const M=ui(n,.792*h,.323,p),S=ui(M),v=ft(S,new zi(.253,.072,8,26),s);v.rotation.y=Tn/2,ft(S,new _i(.209,.209,.152,22),a).rotation.z=Tn/2;const w=ft(S,new zi(.183,.013,6,22),c,.091*h,0,0);w.rotation.y=Tn/2;const R=Array.from({length:6},(b,P)=>new Si(.024,.181,.032).translate(.094*h,.091,0).rotateX(P*Tn/3));ft(S,Lr(R),c),R.forEach(b=>b.dispose()),i.push({axle:M,disk:S,z:p,s:h})}}const u=Ur(n,2.72,5.1);let m=0,g=0,_=0;return(h,p,M,S,v)=>{const{x:w,z:R,dir:b}=h,P=w-p.x,E=R-p.z,x=gr(P,E),C=(P*M.matrixWorld.elements[0]+E*M.matrixWorld.elements[2])/Math.max(.5,x);if(Gs(x<28?.93/(1+.06*x*x):0,C),n.visible=x<66&&gr(M.position.x-w,M.position.z-R)>1.21,!n.visible)return;const U=Math.atan2((Je(R+.75)-Je(R-.75))*b,1.5*b),D=Bt(w,R);n.position.set(w,D,R),n.rotation.y=U;let N=0,G=0,V=0;for(const Q of i){const re=w+Q.s*.765*Li(U)+Q.z*xt(U),xe=R+Q.z*Li(U)-Q.s*.765*xt(U),Se=Bt(re,xe)-D+.0045*xt(h.distance*3.31+Q.z);Q.axle.position.y=.325+Se,N+=Se*.25,G+=Math.sign(Q.z)*Se/5.1,V+=Q.s*Se/3.06,Q.disk.rotation.x=h.distance/.325}const z=_>h.speed+.008||h.speed<.1;_=h.speed;const k=N+.012*xt(h.distance*1.68)*Math.min(1,h.speed/3);for(let Q=S;Q>0;Q-=.01){const re=Math.min(.01,Q);g+=((k-m)*136-g*15)*re,m+=g*re}e.position.y=m,e.rotation.x+=(-G+(z?.029:0)-e.rotation.x)*(1-Math.exp(-S*9)),e.rotation.z+=(V-e.rotation.z)*(1-Math.exp(-S*7)),u.rotation.x=-Tn/2-G,d.color.setRGB(z?3.4:1.2,.034,.015),f.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+v.gold+v.glow)}}function Th(t){const n=ui(t,5.13,At(5.13,-8.93)+.048,-8.93);n.rotation.y=.29;const e=qt(8409910),i=qt(10002846,.4,.39),o=qt(8205863),r=Eo(16760427);for(const d of[-.57,.57])for(const l of[-.27,.27])Pt(n,e,d,1.02,l,.047,2.05,.047);Pt(n,o,0,.51,0,1.19,.773,.63),Pt(n,e,0,.91,0,1.34,.074,.71),Pt(n,o,0,2,0,1.55,.073,1.13).rotation.x=.09;const a=dn(512,116,(d,l,u)=>{d.fillStyle="#331f18",d.fillRect(0,0,l,u),d.strokeStyle="#ff895a",d.lineWidth=6,d.strokeRect(7,7,l-14,u-14),d.font="bold 73px sans-serif",d.textAlign="center",d.fillStyle="#ffda83",d.shadowColor="#fa6824",d.shadowBlur=11,d.fillText("BAKSO",256,84)}),s=new Nt({map:a,side:Ut});ft(n,new un(1.33,.301),s,0,1.818,.544),Pt(n,r,0,1.833,.189,1.11,.035,.058),ft(n,new _i(.202,.186,.295,20),i,.306,1.09,0),ft(n,new zi(.2,.012,6,22),i,.306,1.242,0).rotation.x=Tn/2;for(let d=0;d<4;d++)ft(n,new _i(.107,.062,.069,16),i,-.316,1+d*.046,0);const c=dn(64,64,d=>{const l=d.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffaf2dd"),l.addColorStop(1,"#fffaf200"),d.fillStyle=l,d.fillRect(0,0,64,64)}),f=Array.from({length:8},()=>ft(n,new un(1,1),new Nt({side:Ut,transparent:!0,depthWrite:!1,map:c,opacity:.15})));return Ur(n,2.1,1.16),(d,l,u)=>{const g=.68+Rt(l.gold+l.glow*2,0,1)*(.8+.05*xt(d*2.17));r.color.setRGB(1,.59,.32).multiplyScalar(g),s.color.setRGB(1,.96,.87).multiplyScalar(g),f.forEach((_,h)=>{const p=(h/8+d*.59)%1;_.position.set(.31+.14*p*xt(7*p+d)+l.wind*p*.31,1.25+.55*p,.066*xt(d*3+p*6)),_.scale.setScalar(.126+.32*p),_.material.opacity=.28*xt(p*Tn),_.lookAt(u.position)})}}function bh(t,n,e){const i=n.clone(!0),o=e===1,r=[2.28,3.42,3.98][e],a=[-9.65,-9.24,-8.08][e];t.add(i),i.scale.setScalar([.97,1.025,.935][e]),i.position.set(r,At(r,a)+.049,a),i.rotation.y=[-1.92,1.16,-.54][e];const s=p=>i.getObjectByName(p);i.traverse(p=>{p.isMesh&&(p.layers.enable(1),p.receiveShadow=!0,p.castShadow=!0,(p.parent.name==="Chest"||p.parent.name.startsWith("UpperArm")&&p.geometry.attributes.color.getZ(0)>p.geometry.attributes.color.getX(0))&&(p.material=p.material.clone(),p.material.color.set([10245442,4745845,13412184][e])))});const c=s("Head"),f=s("Chest"),d=s("Pelvis"),l=qt([9919806,11959894,13079664][e]),u=qt(2235160);c.clear(),ft(c,new _i(.061,.066,.16,10),l,0,.042,0),ft(c,new It(1,16,12),l,0,.151,-.009).scale.set(.093,.124,.101),ft(c,new It(1,14,10),u,0,.208,.015).scale.set(.104,.094,.112),ft(c,new It(1,10,7),l,0,.143,-.104).scale.set(.017,.025,.019);for(const p of[-1,1])ft(c,new It(1,8,5),u,.038*p,.164,-.101).scale.set(.013,.004,.004);const m=qt(9193273);ft(c,new It(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const p of[-1,1])ft(c,new It(1,9,7),l,.089*p,.15,.007).scale.set(.019,.032,.021),ft(c,new It(1,9,7),u,.037*p,.183,-.1).scale.set(.022,.005,.006);if(ft(c,new It(1,12,9),u,0,.169,.066).scale.set(.09,.101,.065),e===1){const p=qt(2108982);ft(c,new It(1,14,9),p,0,.236,-.003).scale.set(.114,.083,.128),ft(c,new It(1,13,7),p,0,.216,-.113).scale.set(.102,.009,.084)}e===2&&ft(c,new It(1,12,8),u,0,.218,.132).scale.set(.058,.068,.064);const g=s("UpperArmR"),_=s("ForearmR"),h=s("UpperArmL");return o&&(Pt(_,u,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,Pt(_,Eo(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),Ur(i,1,.8),(p,M)=>{if(i.visible=i.position.distanceTo(M.position)<20,!i.visible)return;const S=p+e*1.4;d.position.x=.019*xt(S),f.rotation.y=xt(.77*S)*.086,c.rotation.x=o?-.31+.13*xt(S):-.065+.06*xt(S*2.6),c.rotation.y=.19*Li(S*.88),g.rotation.x=o?.28:.12+.125*xt(S*1.82),_.rotation.x=o?1.95:.99+.55*xt(S*1.67),h.rotation.x=-.17+.1*xt(S)}}function Ah(t,n){const e=Eh(t),i=ui(t),o=Th(i),r=[0,1,2].map(c=>bh(i,n,c)),a=qt(12165756),s=Array.from({length:11},()=>ft(i,new un(.102,.061,2,1),a));return a.side=Ut,(c,f,d,l,u,m)=>{e(m,c,f,l,u),i.visible=gr(c.x-5,c.z+9)<31,i.visible&&(o(d,u,f),r.forEach(g=>g(d,f)),s.forEach((g,_)=>{const h=-12+_*1.54+.8*xt(_+d*.44),p=Je(h)+(_%2?1:-1)*(1.96+u.wind*xt(1.38*d+_)*1.28),M=Math.max(0,xt(d*2.44+_*1.263));g.position.set(p,Bt(p,h)+.017+u.wind*M*.12,h),g.rotation.set(-1.56+M*.33,_,.48*xt(_+d*1.9))}))}}function ts(){const t=[];for(const n of[1,-1])for(let e=0;e<6;e++){const i=(n===1?-42:33)+(e-3)*155,o=n*1.07,r=5.25+(e*11+(n+1)*7)%17*.145;t.push({auto:n===1&&e===3,z:i,x:Je(i)+o,speed:r,dir:n,desired:r,offset:o,distance:0})}return t}function Rh(t,n,e,i,o){for(const r of t){const{dir:a}=r,s=(i-r.z)*a,c=e-Je(i),f=Math.abs(c-r.offset),d=s>-.7&&s<15,l=a*(d&&!r.auto&&Math.abs(c)<.75?1.46:1.07);r.offset+=Rt(l-r.offset,-n*.82,n*.82);let u=d&&f<(r.auto?1.17:.91)?s-(r.auto?2.56:1.94):1/0;for(const _ of t){if(_===r||_.dir!==a)continue;const h=(_.z-r.z)*a;h>0&&(u=Math.min(u,h-(r.auto||_.auto?5.14:3.2)))}const m=Math.min(r.desired*(1-o*.29),Math.sqrt(Math.max(0,6.5*u)));r.speed+=Rt(m-r.speed,-n*6.45,n*2.18);const g=Math.min(n*r.speed,Math.max(0,u));r.distance+=g,r.z+=g*a,r.z>529&&(r.z-=1018),r.z<-489&&(r.z+=1018),r.x=Je(r.z)+r.offset}}const{PI:Bi,sin:vt,cos:sn,atan2:to,hypot:no}=Math,Ui=(...t)=>new ve(...t),wh=Ui(0,1,0);function hn(t,n=0,e=0,i=0){const o=new Rn;return t.add(o),o.position.set(n,e,i),o}function Jn(t){const n=[],e=(a,s,c,f,d)=>{const l=new Float32Array(a.attributes.position.count*3),u=new we(s);for(let m=0;m<l.length;m+=3)u.toArray(l,m);a.setAttribute("color",new nn(l,3)),a.clearGroups(),n.push(a.translate(c,f,d))};return{oval:(a,s,c,f,d,l,u,m=0,g=10)=>e(new It(1,g,Math.max(5,g/2|0)).scale(d,l,u).rotateX(m),a,s,c,f),rod:(a,s,c,f,d=f,l=7)=>{const u=Ui(...c).sub(Ui(...s)),m=new _i(d,f,u.length(),l);m.applyQuaternion(new mn().setFromUnitVectors(wh,u.normalize())),e(m,a,...Ui(...s).lerp(Ui(...c),.5).toArray())},add:e,done:()=>{const a=new at(Lr(n),new Os({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,t.add(a),n.forEach(s=>s.dispose()),a}}}function lc(t,n,e){const i=new at(new un(n,e),dt.shadow);i.rotation.x=-Bi/2,i.position.y=.016,t.add(i)}function Ch(t,n){const e=hn(t),i=hn(e),o="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],f=["#8b6744","#335657","#5a6578","#6d4741"][n%4],d=[];for(const h of[-.61,.608]){const p=hn(i,0,.295,h),M=Jn(p);for(const[S,v,w]of[[.242,.053,o],[.188,.021,a],[.112,.012,s]])M.add(new zi(S,v,7,28).rotateY(Bi/2),w,0,0,0);for(let S=0;S<7;S++){const v=S*Bi*2/7;M.rod(s,[0,0,0],[0,.185*vt(v),.185*sn(v)],.019,.008,5)}M.rod(s,[-.095,0,0],[.095,0,0],.054),M.done(),d.push(p)}const{rod:l,oval:u,done:m}=Jn(i);u(c,0,.62,-.403,.202,.171,.534,-.19,16),u(o,0,.765,-.359,.194,.077,.449,-.11,14),u(r,0,.335,-.255,.149,.153,.28,.04),u(r,0,.321,.164,.21,.059,.31),u(c,0,.644,.421,.225,.365,.113,.31,14),u(c,0,.601,.617,.102,.053,.242,.085),u(c,0,1.002,.51,.215,.116,.157,.13,14),u("#fdf4d7",0,1.006,.633,.14,.073,.05),u("#e74927",0,.723,-.886,.122,.055,.042),l(s,[0,.74,.47],[0,1,.439],.044),l(s,[-.39,.974,.329],[.39,.974,.329],.022),l(s,[.144,.21,-.787],[.145,.25,-.166],.063),u("#313436",0,.861,-.18,.19,.134,.18),u(f,0,1.142,-.12,.237,.33,.167,.17,14),u("#383c40",0,1.348,-.076,.188,.079,.138),u(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),u("#203038",0,1.544,.055,.15,.099,.101),u("#414348",0,1.434,.05,.125,.056,.093);for(const h of[-1,1]){l(s,[.083*h,.295,.608],[h*.061,.843,.414],.023),l(s,[.094*h,.295,-.61],[.09*h,.345,-.17],.022),l(a,[.265*h,.96,.367],[.345*h,1.206,.343],.008),u(r,.346*h,1.202,.34,.083,.042,.019);const p=[.121*h,.843,-.168],M=[.181*h,.713,.206],S=[.161*h,.444,.097];l("#344052",p,M,.104,.081),u("#344052",...M,.082,.084,.08),l("#324055",M,S,.078,.057),u("#29262b",h*.162,.402,.157,.069,.044,.127);const v=[h*.191,1.306,-.079],w=[h*.28,1.036,.046],R=[h*.313,.99,.322];u(f,...v,.08,.08,.08),l(f,v,w,.079,.061),u(f,...w,.06,.062,.068),l(f,w,R,.062,.042),u(r,...R,.049,.045,.061)}m();const g=new at(new It(1,10,6),new Nt({color:"#fff4be"}));g.scale.set(.114,.059,.036),g.position.set(0,1.01,.662),i.add(g),lc(e,1.05,2.82);const _=new at(new un(3.18,6.9),dt.pools.clone());return _.name="pools",_.material.color.setRGB(1,.99,.82),_.rotation.x=-Bi/2,_.position.set(0,.023,3.18),e.add(_),{root:e,body:i,wheels:d,lamp:g,beam:_}}function yh(t,n){const e=hn(t),i=hn(e,0,.201,0),o=hn(i,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=Jn(i),s=Jn(o);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const f of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",f*.078,0,-.027,.043,.083,.141,.17);for(let d=0;d<3;d++)a.oval(d%2?"#293a36":"#392820",(.026+d*.009)*f,.078+d*.019,-.159,.023,.029,.118,.53+.27*d);s.oval("#2f241f",f*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(f=>{const d=hn(e,f*.043,.144,0),l=Jn(d);l.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const u of[-1,1])l.rod("#b98241",[0,-.129,.004],[.021*u,-.133,.054],.006,.002);return l.done(),d});return lc(e,.42,.58),{root:e,bird:i,face:o,feet:c}}function Ph(t){const n=hn(t),e=Jn(n);e.oval("#2b3332",0,0,0,.032,.031,.136),e.done();const i=[-1,1].map(o=>{const r=hn(n),a=Jn(r);return a.rod("#29312e",[0,0,.031],[o*.12,.03,0],.031,.021,4),a.rod("#29312e",[o*.12,.03,0],[o*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:i}}function Lh(t,n){const e=hn(t),i=ts(),o=Array.from({length:4},(u,m)=>Ch(e,m)),r=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[3.21,-1],[4.17,-1],[-42,-1],[-63,1]].map(([u,m],g)=>{const _=yh(e,g);return g%3===1&&_.root.scale.setScalar(.73),{..._,x:u,z:g===4||g===5?-8.31:nt(u)+m*1.02,phase:3*g}}),a=Array.from({length:6},()=>Ph(e)),s=new Nt({color:16773016}),c=Array.from({length:29},(u,m)=>{const g=new at(new It(.013,5,4),s);e.add(g);const _=-27+35*Math.abs(vt(m*8.1)),h=nt(_)+(m%2?1:-1)*(2.8+1.3*vt(m));return{m:g,x:_,z:h,y:Bt(_,h)+1.41+vt(m*.78)*.75}}),f=Ah(e,n);let d=0,l=!1;return(u,m,g,_,h)=>{const p=(u.cinema||ur.life)&&!h;if(e.visible=p,!p){xa(0,0,0),Gs(0,0);return}d+=g;const M=d;u.cinema&&!l&&(d=0,i.splice(0,i.length,...ts()),i[3].z=-34,i[3].speed=i[3].desired=5.88),l=u.cinema,Rh(i,g,u.x,u.z,_.rain),u.autoX=i[3].x,u.autoZ=i[3].z,f(u,m,M,g,_,i[3]);let S=0,v=45,w=0,R=0;for(const b of i){if(b===i[3])continue;const{x:P,z:E,dir:x}=b,C=P-u.x,U=E-u.z,D=no(C,U);if(D>88||S>=o.length)continue;const{root:N,body:G,wheels:V,lamp:z,beam:k}=o[S++],Q=to((Je(E+.7)-Je(E-.7))*x,1.4*x),re=Bt(P+.6*vt(Q),E+.6*sn(Q))-Bt(P-.6*vt(Q),E-.6*sn(Q));N.visible=no(m.position.x-P,m.position.z-E)>.92,N.position.set(P,Bt(P,E)+.009,E),N.rotation.set(-to(re,1.2),Q,0,"YXZ"),G.rotation.z=.014*vt(2.2*M+x),z.material.color.setRGB(1,.88,.61).multiplyScalar(.85+_.glow*2.5),k.visible=_.glow>.04,k.material.opacity=_.glow*.65,V.forEach(xe=>xe.rotation.x=b.distance/.295),D<v&&(v=D,w=(C*m.matrixWorld.elements[0]+U*m.matrixWorld.elements[2])/Math.max(1,D),R=b.speed)}for(;S<o.length;S++)o[S].root.visible=!1;xa(v>=45?0:1/(1+.105*v*v),w,R),r.forEach(({root:b,bird:P,face:E,feet:x,x:C,z:U,phase:D},N)=>{const G=M*.68+D,V=sn(G),z=M*11+D,k=C-u.x,Q=U-u.z,re=no(k,Q);if(b.visible=re<31&&_.day>.18&&_.rain<.58,!b.visible)return;const xe=Rt(2.32-re,0,1);let Se=C+.72*vt(G)+xe*k/(re+.25),We=U+.19*vt(2*G)+xe*Q/(re+.25);Wt(Se,We,.095)&&(Se=C,We=U),b.position.set(Se,Bt(Se,We),We);const K=to(.72*V,.38*sn(G*2));b.rotation.y+=to(vt(K-b.rotation.y),sn(K-b.rotation.y))*(1-Math.exp(-g*7));const te=Math.max(0,1-Math.abs(V)*2.8)*(.5+.5*sn(13*M));P.rotation.x=te*1.03+.04*vt(z),P.position.y=.201+.009*Math.abs(vt(z)*V),E.rotation.x=.82*te+.1*vt(z),x.forEach((le,oe)=>le.rotation.x=(oe?1:-1)*.5*vt(z)*Math.abs(V))}),a.forEach(({obj:b,wings:P},E)=>{const x=.34*M+E*.19,C=9+22*vt(x)+E*1.3,U=-7+23*sn(x)-E*1.9;b.visible=_.day>.32&&_.rain<.45&&no(C-u.x,U-u.z)<75;const D=Rt((d-1.38-E*.102)/6,0,1),N=D*D*(3-2*D),G=6.78-.244*E,V=-5.3-.32*E,z=Bt(G,V)+.141;b.position.set(G+(C-G)*N,z+(12.3+.58*E+1.3*vt(x*3.1)-z)*D,V+(U-V)*N),b.rotation.set(-.13*sn(3.1*x),x+Bi/2,.21*vt(x*2),"YXZ"),P.forEach((k,Q)=>k.rotation.z=(Q?1:-1)*(.13+.82*sn(M*39+E)*Math.max(0,vt(M*2.9+E))))}),c.forEach(({m:b,x:P,y:E,z:x},C)=>{const U=vt(M*2.61+C*3.64);b.visible=_.night>.28&&_.rain<.27&&U>.02,b.visible&&(b.position.set(P+vt(M*.66+C),E+.3*vt(M*.93+C),x+.6*sn(M*.45+C)),b.scale.setScalar(U))})}}const pi=512,di=new Float32Array(pi*pi);function Po(t,n,e,i){const o=256+2*t,r=256+2*n,a=e*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let f=Math.max(0,Math.ceil(o-a));f<=Math.min(511,o+a);f++){const d=Math.max(0,1-((f-o)**2+(c-r)**2)*s);di[c*pi+f]+=i*d*d}}function Uh(t,n){const e=256+2*t,i=256+2*n,o=Math.floor(e),r=Math.floor(i),a=e-o,s=i-r,c=r*pi+o,f=(1-s)*(di[c]*(1-a)+di[c+1]*a)+s*(di[c+pi]*(1-a)+di[c+pi+1]*a);return Math.min(1,(127-Math.max(Math.abs(t),Math.abs(n)))/16)*f/(1+f)}const Dh=new Set(["far","shadow","bulbs","pools","meadow"]),Ih=new Set(["cement","teras","solid","palm"]);function Nh(t){for(const[n,e]of t){if(Dh.has(e))continue;const i=n.geometry,o=i.boundingSphere;if(Math.max(Math.abs(o.center.x),Math.abs(o.center.z))>127+o.radius)continue;const r=i.attributes.position.array,a=i.attributes.color.array,s=Ih.has(e);for(let c=0;c<r.length;c+=3){const f=r[c],d=r[c+2];if(Math.abs(f)>=127||Math.abs(d)>=127)continue;const l=Math.max(0,r[c+1]-At(f,d)),u=Uh(f,d)*Math.max(0,1-l/7),m=s?1-.27*Math.max(0,1-l/.85):1;a[c]*=m*(1-.52*u),a[c+1]*=m*(1-.44*u),a[c+2]*=m*(1-.32*u)}}di.fill(0)}const{sin:jo,cos:io,PI:oo}=Math,tt=Ii.lerp;function Oh(t){const n=v=>t.getObjectByName(v),e=n("Pelvis"),i=n("Chest"),o=n("Head"),r=["L","R"].map((v,w)=>({s:w?1:-1,upper:n("Thigh"+v),lower:n("Calf"+v),shoe:n("Shoe"+v),arm:n("UpperArm"+v),elbow:n("Forearm"+v)})),a=new ve(0,-1,0),s=new ve,c=new ve,f=new ve,d=new mn,l=new mn,u=new mn,m=new br;let g=0,_=0,h=0,p=0,M=1;function S(v,w,R,b){const P=-v.lower.position.y,E=-v.shoe.position.y,x=Rt(s.length(),.045,P+E-1e-4);s.normalize();const C=(P*P-E*E+x*x)/(2*x);c.addScaledVector(s,-c.dot(s)).normalize(),f.copy(s).multiplyScalar(C).addScaledVector(c,Math.sqrt(Math.max(0,P*P-C*C))),s.multiplyScalar(x).sub(f),d.setFromUnitVectors(a,f.normalize()),l.setFromUnitVectors(a,s.normalize()),u.setFromEuler(m.set(w,R,0)),v.upper.quaternion.slerp(d,b),v.lower.quaternion.slerp(d.invert().multiply(l),b),v.shoe.quaternion.slerp(l.invert().multiply(u),b)}return function(w,R){if(w.riding||w.portrait){g=_=h=p=0;return}const b=1-Math.exp(-R*19),P=Math.hypot(w.localRight,w.localForward);P>.09&&(_=tt(_,w.localRight/P,b),g=tt(g,w.localForward/P,b));const E=Rt(Math.abs(w.turning)*.32,0,1);h=tt(h,Rt(P/.84,0,1),b),w.airborne&&p<.03&&(M=io(w.stride*oo*2)>0?1:-1),p=tt(p,w.airborne?1:0,1-Math.exp(-R*(w.airborne?17:23)));const{duck:x,prone:C,landing:U}=w,D=E*(1-h)*(1-C),N=1-p,G=Math.max(h,D,x,C,p,U),V=w.stride*2*oo,z=io(V),k=jo(V),Q=Rt((w.speed-1.8)/1.9,0,1)*(1-x),re=_*_,xe=re*h,Se=N*h,We=Math.max(0,-g),K=Se*(1-C),te=Rt(w.peekX,-1.12,1.12)*(1-.64*C),le=-z*g*K*(.15+.08*Q);if(o.rotation.y-=te*.68,o.rotation.x-=Rt(w.lookPitch-.105,-.44,.7)*.36,G<.001){i.rotation.y-=te*.19;return}const oe=x*(1-C),Y=jo(V+Q*.45)**2,fe=.811+.048*Y-.062*Q-.035*xe,me=tt(tt(.862,fe,h),.556+.035*Y*Se,x);e.position.y=tt(e.position.y,tt(me,.157+.015*Se*io(2*V),C)-.119*U-.072*p,Math.min(1,G*1.6)),e.position.x=tt(e.position.x,.024*k*Se+.031*Se*C*z,G),e.position.z=.065*oe+.055*U,e.rotation.y=tt(e.rotation.y,-.25*le+.082*C*z*h,G);const Be=-.031-(.05+.17*Q)*g*h-.36*oe-.17*p-.26*U,Ne=tt(Be,-1.31,C);i.rotation.x=tt(i.rotation.x,Ne,G),i.rotation.z=tt(i.rotation.z,-_*Se*(.065+.1*Q)+.026*K*k,G),i.rotation.y=tt(i.rotation.y,le-.135*_*K-.115*C*z*h,G)-te*.19,o.rotation.x=tt(o.rotation.x,-Ne*.85-.32*Rt(w.lookPitch-.105,-.45,.58),G),o.rotation.y=tt(o.rotation.y,-le*.67+.09*_*K-te*.68,G);for(const Ae of r){const{s:L,arm:ot,elbow:Pe}=Ae,He=(w.stride+(L>0?0:.5))%1,j=.5-.172*Q,be=Math.max(0,(He-j)/(1-j)),ae=jo(oo*be)**2,y=be?-.5*io(oo*be):.5-He/j,T=(.7+.14*Q-.208*oe)*(1-.41*re),H=Se*T*y;let $=L*(.032+.052*oe+.029*xe)+_*H-.62*e.position.x;$=L*Math.max(-.035,L*$);let ee=-g*H+.057*_*Se*L-.043*L*(1-h)+D*.085*z*L*Math.sign(w.turning),Z=.112+.008-e.position.y+ae*((.106+.17*Q)*Se+.064*D);const Te=M===L;$=tt($,L*.05,p),ee=tt(ee,Te?-.25:.23,p),Z=tt(Z,Te?-.34-.12*Rt(-w.vy/4,0,1):-.495,p);const se=L*z*Se;s.set(tt($,L*(.089+.053*se),C),tt(Z,-.024+.052*ae*Se,C),tt(ee,.684-.072*se,C)),c.set(L*(.11+.22*oe+.9*C)+.34*_*K,-.07*C,-1+.91*C);const Ce=tt(-(.22+.31*Q)*ae*Se*(1-1.4*We)-.29*p,-1.12,C);S(Ae,Ce,-L*(.086+.13*oe+.23*C)-_*K*.23,G);const ne=-L*z*K*(.32+.36*Q)*(g+.22*_)-.13-.26*Q+.17*oe+.09*U+p*(Te?-.5:.45),ge=.35+Q*.89+.48*oe+.32*xe+.52*p;ot.rotation.x=tt(ot.rotation.x,tt(ne,1.61-.28*se,C),G),ot.rotation.z=tt(ot.rotation.z,L*(.146+.19*xe+.32*p+.17*U+.21*C)-.16*z*_*Se,G),Pe.rotation.x=tt(Pe.rotation.x,tt(ge,1.22+.29*se,C),G),Pe.rotation.z=tt(Pe.rotation.z,-L*(.065+.16*oe+.27*C),G)}}}const Yn=(...t)=>new ve(...t),{sin:po,cos:ho,PI:Dr}=Math,Cn="#b2b8b6",mo="#191d22",Fh="#e9642f",Mn="#243038",fc="#ffa329",Bh=Yn(0,1,0);function Di(t){const n=new Rn,e=[];t.add(n);function i(c,f,d){c.clearGroups();const l=new Float32Array(c.attributes.position.count*3),u=new we(f);for(let m=0;m<l.length;m+=3)u.toArray(l,m);c.setAttribute("color",new nn(l,3)),c.translate(...d),e.push(c)}function o(c,f,d,l=Fh,u=8){const m=Yn(...f).sub(Yn(...c)),g=Yn(...c).lerp(Yn(...f),.5),_=new _i(d,d,m.length(),u);_.applyQuaternion(new mn().setFromUnitVectors(Bh,m.normalize())),i(_,l,g.toArray())}function r(c,f,d,l=[0,0,0],u=36){i(new zi(c,f,7,u).rotateY(Dr/2),d,l)}function a(c,f,d){i(new Si(...f),d,c)}function s(){const c=new at(Lr(e),new Mi({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const f of e)f.dispose();return n}return{group:n,tube:o,torus:r,box:a,put:i,finish:s}}function ns(t,n){const e=Di(t);e.torus(.317,.028,mo),e.torus(.289,.014,Cn),e.torus(.283,.007,Mn),e.tube([-.079,0,0],[.079,0,0],.024,Cn),e.torus(.071,.006,Cn,[-.041,0,0],18);for(let o=0;o<22;o++){const r=2*Dr*o/22;e.tube([o%2?.036:-.036,0,0],[0,.286*ho(r),.286*po(r)],.00165,"#929da4",4)}for(const o of[-1,1])e.box([0,o*.224,0],[.024,.046,.087],fc);const i=e.finish();return i.position.set(0,.345,n),i}function Gh(t){const n=new Rn;t.add(n);const e=Di(n),i=[0,.304,.052],o=[0,.745,.168],r=[0,.789,-.397];e.tube(i,[0,.693,-.437],.038),e.tube(o,r,.026),e.tube(i,o,.03),e.tube(o,[0,.85,.19],.019,Cn),e.tube([0,.666,-.438],[0,.85,-.38],.034),e.tube([-.07,.304,.052],[.07,.304,.052],.041,Mn),e.torus(.096,.009,Mn,[.063,.304,.052],26),e.torus(.048,.008,Cn,[.063,.345,.55],20);for(const S of[-1,1]){const v=[S*.062,.345,.55];e.tube([S*.037,.304,.052],v,.016),e.tube(o,v,.014),e.tube([.066,.304+S*.095,.052],[.066,.345+S*.048,.55],.005,Mn,5)}e.put(new It(1,14,7).scale(.084,.032,.123),mo,[0,.851,.19]),e.box([0,.845,.1],[.074,.038,.133],mo),e.box([0,.795,.223],[.063,.035,.024],"#ea2316"),e.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),e.finish();const a=Di(n);a.group.position.z=-.535;for(const S of[-1,1])a.tube([.059*S,.345,0],[.047*S,.676,.095],.018,Mn),a.tube([.047*S,.676,.095],[0,.691,.1],.019,Mn),a.tube([0,.98,.065],[.203*S,1.011,.083],.014,Cn),a.tube([.194*S,1.01,.083],[.315*S,1.01,.101],.021,mo),a.tube([.184*S,1.011,.072],[.274*S,.99,.024],.008,Mn);a.tube([0,.808,.145],[0,.951,.167],.018,Cn),a.tube([0,.951,.167],[0,.98,.065],.021,Mn),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=ns(a.group,0),c=ns(n,.55),f=[-1,1].map(S=>{const v=Di(n);v.box([0,0,0],[.112,.024,.088],Mn),v.box([0,0,.046],[.079,.012,.005],fc);const w=Di(n);return w.tube([0,0,0],[0,.164,0],.012,Cn),w.group.position.set(S*.081,.304,.052),{s:S,foot:v.finish(),lever:w.finish()}}),d=S=>t.getObjectByName(S),l=d("Pelvis"),u=d("Chest"),m=d("Head"),g=f.map(({s:S})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(v=>d(v+(S<0?"L":"R")))),_=new ve;function h(S,v,w,R,b,P,E){const x=E*Math.acos(Ii.clamp((b*b+P*P-w*w-R*R)/(2*w*R),-1,1)),C=Math.atan2(P,b)-Math.atan2(R*po(x),w+R*ho(x));return S.rotation.set(C,0,0),v.rotation.set(x,0,0),C+x}let p=1;function M(S,v){if(n.visible=S.riding,!S.riding){p=1;return}p+=((S.speed<.22?1:0)-p)*(1-Math.exp(-v*13));const w=S.pedalPhase,R=Math.min(1,S.speed/2.4),b=.012*R*po(w);s.rotation.x=c.rotation.x=-S.odometer/.345,a.group.rotation.y=-S.steering*.41,l.position.set(b-.024*p,.955+.006*R*ho(w*2)-.079*p,.177-.069*p),l.rotation.set(0,0,b*1.2);const P=-.5-.11*R;u.rotation.set(P,b*1.8,-b*1.8),m.rotation.set(-P*.92,-S.steering*.28,b);for(let E=0;E<2;E++){const{s:x,foot:C,lever:U}=f[E],[D,N,G,V,z]=g[E],k=w+(x===1?0:Dr);U.rotation.x=-k,C.position.set(.114*x,.304+.164*ho(k),.052-.164*po(k));const Q=E===0?p:0,re=l.position.y-.008-Ii.lerp(C.position.y+.126,.113,Q),xe=Ii.lerp(l.position.z-C.position.z-.081,.061,Q),Se=h(D,N,.39,.377,re,xe,-1);D.rotation.z=(.034+.147*Q)*x,G.rotation.set(-Se,0,-D.rotation.z),_.set(.254*x,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(l.position).applyAxisAngle(Yn(0,0,1),-l.rotation.z).sub(u.position).applyAxisAngle(Yn(1,0,0),-P).sub(V.position),h(V,z,.288,.308,-_.y,-_.z,1),V.rotation.z=x*.088}}return{animate:M,vehicle:n}}class Hh extends Vl{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Xh(e)}),this.register(function(e){return new Kh(e)}),this.register(function(e){return new tm(e)}),this.register(function(e){return new nm(e)}),this.register(function(e){return new im(e)}),this.register(function(e){return new qh(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new $h(e)}),this.register(function(e){return new Zh(e)}),this.register(function(e){return new Wh(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new Yh(e)}),this.register(function(e){return new em(e)}),this.register(function(e){return new Jh(e)}),this.register(function(e){return new Vh(e)}),this.register(function(e){return new om(e)}),this.register(function(e){return new rm(e)})}load(n,e,i,o){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const f=Ni.extractUrlBase(n);a=Ni.resolveURL(f,this.path)}else a=Ni.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){o?o(f):console.error(f),r.manager.itemError(n),r.manager.itemEnd(n)},c=new Hs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(f){try{r.parse(f,a,function(d){e(d),r.manager.itemEnd(n)},s)}catch(d){s(d)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,e,i,o){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===uc){try{a[Ke.KHR_BINARY_GLTF]=new am(n)}catch(l){o&&o(l);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new xm(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const l=this.pluginCallbacks[d](f);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[l.name]=l,a[l.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const l=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(l){case Ke.KHR_MATERIALS_UNLIT:a[l]=new zh;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[l]=new sm(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[l]=new cm;break;case Ke.KHR_MESH_QUANTIZATION:a[l]=new lm;break;default:u.indexOf(l)>=0&&s[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}f.setExtensions(a),f.setPlugins(s),f.parse(i,o)}parseAsync(n,e){const i=this;return new Promise(function(o,r){i.parse(n,e,o,r)})}}function kh(){let t={};return{get:function(n){return t[n]},add:function(n,e){t[n]=e},remove:function(n){delete t[n]},removeAll:function(){t={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vh{constructor(n){this.parser=n,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,e=this.parser.json.nodes||[];for(let i=0,o=e.length;i<o;i++){const r=e[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const e=this.parser,i="light:"+n;let o=e.cache.get(i);if(o)return o;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let f;const d=new we(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],$t);const l=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new Rr(d),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new dr(d),f.distance=l;break;case"spot":f=new zl(d),f.distance=l,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),En(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=e.createUniqueName(c.name||"light_"+n),o=Promise.resolve(f),e.cache.add(i,o),o}getDependency(n,e){if(n==="light")return this._loadLight(e)}createNodeAttachment(n){const e=this,i=this.parser,r=i.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(e.cache,s,c)})}}class zh{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(n,e,i){const o=[];n.color=new we(1,1,1),n.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],$t),n.opacity=a[3]}r.baseColorTexture!==void 0&&o.push(i.assignTexture(n,"map",r.baseColorTexture,Un))}return Promise.all(o)}}class Wh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,e){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Xh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new wt(s,s)}return Promise.all(r)}}class Kh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Yh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class qh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new we(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=o.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],$t)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Un)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class jh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class $h{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return e.attenuationColor=new we().setRGB(s[0],s[1],s[2],$t),Promise.all(r)}}class Zh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Qh{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(e,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return e.specularColor=new we().setRGB(s[0],s[1],s[2],$t),a.specularColorTexture!==void 0&&r.push(i.assignTexture(e,"specularColorMap",a.specularColorTexture,Un)),Promise.all(r)}}class Jh{constructor(n){this.parser=n,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(r)}}class em{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:_n}extendMaterialParams(n,e){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class tm{constructor(n){this.parser=n,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(n){const e=this.parser,i=e.json,o=i.textures[n];if(!o.extensions||!o.extensions[this.name])return null;const r=o.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(n,r.source,a)}}class nm{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(n){const e=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(c=f)}return i.loadTextureImage(n,a.source,c)}}class im{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(n){const e=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(c=f)}return i.loadTextureImage(n,a.source,c)}}class om{constructor(n){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const e=this.parser.json,i=e.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const o=i.extensions[this.name],r=this.parser.getDependency("buffer",o.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=o.byteOffset||0,f=o.byteLength||0,d=o.count,l=o.byteStride,u=new Uint8Array(s,c,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,l,u,o.mode,o.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(d*l);return a.decodeGltfBuffer(new Uint8Array(m),d,l,u,o.mode,o.filter),m})})}else return null}}class rm{constructor(n){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const e=this.parser.json,i=e.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const o=e.meshes[i.mesh];for(const f of o.primitives)if(f.mode!==en.TRIANGLES&&f.mode!==en.TRIANGLE_STRIP&&f.mode!==en.TRIANGLE_FAN&&f.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],c={};for(const f in a)s.push(this.parser.getDependency("accessor",a[f]).then(d=>(c[f]=d,c[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const d=f.pop(),l=d.isGroup?d.children:[d],u=f[0].count,m=[];for(const g of l){const _=new fn,h=new ve,p=new mn,M=new ve(1,1,1),S=new Wl(g.geometry,g.material,u);for(let v=0;v<u;v++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&M.fromBufferAttribute(c.SCALE,v),S.setMatrixAt(v,_.compose(h,p,M));for(const v in c)if(v==="_COLOR_0"){const w=c[v];S.instanceColor=new Xl(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);ks.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),m.push(S)}return d.isGroup?(d.clear(),d.add(...m),d):m[0]}))}}const uc="glTF",wi=12,is={JSON:1313821514,BIN:5130562};class am{constructor(n){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(n,0,wi),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==uc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-wi,r=new DataView(n,wi);let a=0;for(;a<o;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===is.JSON){const f=new Uint8Array(n,wi+a,s);this.content=i.decode(f)}else if(c===is.BIN){const f=wi+a;this.body=n.slice(f,f+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class sm{constructor(n,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(n,e){const i=this.json,o=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},f={};for(const d in a){const l=_r[d]||d.toLowerCase();s[l]=a[d]}for(const d in n.attributes){const l=_r[d]||d.toLowerCase();if(a[d]!==void 0){const u=i.accessors[n.attributes[d]],m=hi[u.componentType];f[l]=m.name,c[l]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(d){return new Promise(function(l,u){o.decodeDracoFile(d,function(m){for(const g in m.attributes){const _=m.attributes[g],h=c[g];h!==void 0&&(_.normalized=h)}l(m)},s,f,$t,u)})})}}class cm{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(n,e){return(e.texCoord===void 0||e.texCoord===n.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(n=n.clone(),e.texCoord!==void 0&&(n.channel=e.texCoord),e.offset!==void 0&&n.offset.fromArray(e.offset),e.rotation!==void 0&&(n.rotation=e.rotation),e.scale!==void 0&&n.repeat.fromArray(e.scale),n.needsUpdate=!0),n}}class lm{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class dc extends af{constructor(n,e,i,o){super(n,e,i,o)}copySampleValue_(n){const e=this.resultBuffer,i=this.sampleValues,o=this.valueSize,r=n*o*3+o;for(let a=0;a!==o;a++)e[a]=i[r+a];return e}interpolate_(n,e,i,o){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,f=s*3,d=o-e,l=(i-e)/d,u=l*l,m=u*l,g=n*f,_=g-f,h=-2*m+3*u,p=m-u,M=1-h,S=p-u+l;for(let v=0;v!==s;v++){const w=a[_+v+s],R=a[_+v+c]*d,b=a[g+v+s],P=a[g+v]*d;r[v]=M*w+S*R+h*b+p*P}return r}}const fm=new mn;class um extends dc{interpolate_(n,e,i,o){const r=super.interpolate_(n,e,i,o);return fm.fromArray(r).normalize().toArray(r),r}}const en={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},os={9728:jn,9729:An,9984:Ss,9985:so,9986:yi,9987:Wn},rs={33071:xs,33648:vs,10497:ki},$o={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_r={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dm={CUBICSPLINE:void 0,LINEAR:zs,STEP:of},Zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pm(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new Mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),t.DefaultMaterial}function Gn(t,n,e){for(const i in e.extensions)t[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=e.extensions[i])}function En(t,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(t.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function hm(t,n,e){let i=!1,o=!1,r=!1;for(let f=0,d=n.length;f<d;f++){const l=n[f];if(l.POSITION!==void 0&&(i=!0),l.NORMAL!==void 0&&(o=!0),l.COLOR_0!==void 0&&(r=!0),i&&o&&r)break}if(!i&&!o&&!r)return Promise.resolve(t);const a=[],s=[],c=[];for(let f=0,d=n.length;f<d;f++){const l=n[f];if(i){const u=l.POSITION!==void 0?e.getDependency("accessor",l.POSITION):t.attributes.position;a.push(u)}if(o){const u=l.NORMAL!==void 0?e.getDependency("accessor",l.NORMAL):t.attributes.normal;s.push(u)}if(r){const u=l.COLOR_0!==void 0?e.getDependency("accessor",l.COLOR_0):t.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(f){const d=f[0],l=f[1],u=f[2];return i&&(t.morphAttributes.position=d),o&&(t.morphAttributes.normal=l),r&&(t.morphAttributes.color=u),t.morphTargetsRelative=!0,t})}function mm(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let e=0,i=n.weights.length;e<i;e++)t.morphTargetInfluences[e]=n.weights[e];if(n.extras&&Array.isArray(n.extras.targetNames)){const e=n.extras.targetNames;if(t.morphTargetInfluences.length===e.length){t.morphTargetDictionary={};for(let i=0,o=e.length;i<o;i++)t.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gm(t){let n;const e=t.extensions&&t.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(e?n="draco:"+e.bufferView+":"+e.indices+":"+Qo(e.attributes):n=t.indices+":"+Qo(t.attributes)+":"+t.mode,t.targets!==void 0)for(let i=0,o=t.targets.length;i<o;i++)n+=":"+Qo(t.targets[i]);return n}function Qo(t){let n="";const e=Object.keys(t).sort();for(let i=0,o=e.length;i<o;i++)n+=e[i]+":"+t[e[i]]+";";return n}function vr(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _m(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const vm=new fn;class xm{constructor(n={},e={}){this.json=n,this.extensions={},this.plugins={},this.options=e,this.cache=new kh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,o=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);o=i&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&o<17||r&&a<98?this.textureLoader=new Ns(this.options.manager):this.textureLoader=new Kl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,e){const i=this,o=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][o.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:o.asset,parser:i,userData:{}};return Gn(r,s,o),En(s,o),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(e)}_markDefs(){const n=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let o=0,r=e.length;o<r;o++){const a=e[o].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let o=0,r=n.length;o<r;o++){const a=n[o];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,e){e!==void 0&&(n.refs[e]===void 0&&(n.refs[e]=n.uses[e]=0),n.refs[e]++)}_getNodeRef(n,e,i){if(n.refs[e]<=1)return i;const o=i.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[f,d]of a.children.entries())r(d,s.children[f])};return r(i,o),o.name+="_instance_"+n.uses[e]++,o}_invokeOne(n){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const o=n(e[i]);if(o)return o}return null}_invokeAll(n){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let o=0;o<e.length;o++){const r=n(e[o]);r&&i.push(r)}return i}getDependency(n,e){const i=n+":"+e;let o=this.cache.get(i);if(!o){switch(n){case"scene":o=this.loadScene(e);break;case"node":o=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":o=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":o=this.loadAccessor(e);break;case"bufferView":o=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":o=this.loadBuffer(e);break;case"material":o=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":o=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":o=this.loadSkin(e);break;case"animation":o=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":o=this.loadCamera(e);break;default:if(o=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,e)}),!o)throw new Error("Unknown type: "+n);break}this.cache.add(i,o)}return o}getDependencies(n){let e=this.cache.get(n);if(!e){const i=this,o=this.json[n+(n==="mesh"?"es":"s")]||[];e=Promise.all(o.map(function(r,a){return i.getDependency(n,a)})),this.cache.add(n,e)}return e}loadBuffer(n){const e=this.json.buffers[n],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(r,a){i.load(Ni.resolveURL(e.uri,o.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(n){const e=this.json.bufferViews[n];return this.getDependency("buffer",e.buffer).then(function(i){const o=e.byteLength||0,r=e.byteOffset||0;return i.slice(r,r+o)})}loadAccessor(n){const e=this,i=this.json,o=this.json.accessors[n];if(o.bufferView===void 0&&o.sparse===void 0){const a=$o[o.type],s=hi[o.componentType],c=o.normalized===!0,f=new s(o.count*a);return Promise.resolve(new nn(f,a,c))}const r=[];return o.bufferView!==void 0?r.push(this.getDependency("bufferView",o.bufferView)):r.push(null),o.sparse!==void 0&&(r.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=$o[o.type],f=hi[o.componentType],d=f.BYTES_PER_ELEMENT,l=d*c,u=o.byteOffset||0,m=o.bufferView!==void 0?i.bufferViews[o.bufferView].byteStride:void 0,g=o.normalized===!0;let _,h;if(m&&m!==l){const p=Math.floor(u/m),M="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+p+":"+o.count;let S=e.cache.get(M);S||(_=new f(s,p*m,o.count*m/d),S=new Yl(_,m/d),e.cache.add(M,S)),h=new rf(S,c,u%m/d,g)}else s===null?_=new f(o.count*c):_=new f(s,u,o.count*c),h=new nn(_,c,g);if(o.sparse!==void 0){const p=$o.SCALAR,M=hi[o.sparse.indices.componentType],S=o.sparse.indices.byteOffset||0,v=o.sparse.values.byteOffset||0,w=new M(a[1],S,o.sparse.count*p),R=new f(a[2],v,o.sparse.count*c);s!==null&&(h=new nn(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let b=0,P=w.length;b<P;b++){const E=w[b];if(h.setX(E,R[b*c]),c>=2&&h.setY(E,R[b*c+1]),c>=3&&h.setZ(E,R[b*c+2]),c>=4&&h.setW(E,R[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(n){const e=this.json,i=this.options,r=e.textures[n].source,a=e.images[r];let s=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,e,i){const o=this,r=this.json,a=r.textures[n],s=r.images[e],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(e,i).then(function(d){d.flipY=!1,d.name=a.name||s.name||"",d.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(d.name=s.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=os[u.magFilter]||An,d.minFilter=os[u.minFilter]||Wn,d.wrapS=rs[u.wrapS]||ki,d.wrapT=rs[u.wrapT]||ki,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==jn&&d.minFilter!==An,o.associations.set(d,{textures:n}),d}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(n,e){const i=this,o=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(l=>l.clone());const a=o.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",f=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(l){f=!0;const u=new Blob([l],{type:a.mimeType});return c=s.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(l){return new Promise(function(u,m){let g=u;e.isImageBitmapLoader===!0&&(g=function(_){const h=new xo(_);h.needsUpdate=!0,u(h)}),e.load(Ni.resolveURL(l,r.path),g,void 0,m)})}).then(function(l){return f===!0&&s.revokeObjectURL(c),En(l,a),l.userData.mimeType=a.mimeType||_m(a.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),l});return this.sourceCache[n]=d,d}assignTexture(n,e,i,o){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return o!==void 0&&(a.colorSpace=o),n[e]=a,a})}assignFinalMaterial(n){const e=n.geometry;let i=n.material;const o=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new ql,Go.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new jl,Go.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(o||r||a){let s="ClonedMaterial:"+i.uuid+":";o&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),o&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return Mi}loadMaterial(n){const e=this,i=this.json,o=this.extensions,r=i.materials[n];let a;const s={},c=r.extensions||{},f=[];if(c[Ke.KHR_MATERIALS_UNLIT]){const l=o[Ke.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),f.push(l.extendParams(s,r,e))}else{const l=r.pbrMetallicRoughness||{};if(s.color=new we(1,1,1),s.opacity=1,Array.isArray(l.baseColorFactor)){const u=l.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],$t),s.opacity=u[3]}l.baseColorTexture!==void 0&&f.push(e.assignTexture(s,"map",l.baseColorTexture,Un)),s.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,s.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(f.push(e.assignTexture(s,"metalnessMap",l.metallicRoughnessTexture)),f.push(e.assignTexture(s,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=Ut);const d=r.alphaMode||Zo.OPAQUE;if(d===Zo.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,d===Zo.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nt&&(f.push(e.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new wt(1,1),r.normalTexture.scale!==void 0)){const l=r.normalTexture.scale;s.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&a!==Nt&&(f.push(e.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nt){const l=r.emissiveFactor;s.emissive=new we().setRGB(l[0],l[1],l[2],$t)}return r.emissiveTexture!==void 0&&a!==Nt&&f.push(e.assignTexture(s,"emissiveMap",r.emissiveTexture,Un)),Promise.all(f).then(function(){const l=new a(s);return r.name&&(l.name=r.name),En(l,r),e.associations.set(l,{materials:n}),r.extensions&&Gn(o,l,r),l})}createUniqueName(n){const e=$l.sanitizeNodeName(n||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(n){const e=this,i=this.extensions,o=this.primitiveCache;function r(s){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,e).then(function(c){return as(c,s,e)})}const a=[];for(let s=0,c=n.length;s<c;s++){const f=n[s],d=gm(f),l=o[d];if(l)a.push(l.promise);else{let u;f.extensions&&f.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?u=r(f):u=as(new gn,f,e),o[d]={primitive:f,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(n){const e=this,i=this.json,o=this.extensions,r=i.meshes[n],a=r.primitives,s=[];for(let c=0,f=a.length;c<f;c++){const d=a[c].material===void 0?pm(this.cache):this.getDependency("material",a[c].material);s.push(d)}return s.push(e.loadGeometries(a)),Promise.all(s).then(function(c){const f=c.slice(0,c.length-1),d=c[c.length-1],l=[];for(let m=0,g=d.length;m<g;m++){const _=d[m],h=a[m];let p;const M=f[m];if(h.mode===en.TRIANGLES||h.mode===en.TRIANGLE_STRIP||h.mode===en.TRIANGLE_FAN||h.mode===void 0)p=r.isSkinnedMesh===!0?new Zl(_,M):new at(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),h.mode===en.TRIANGLE_STRIP?p.geometry=es(p.geometry,Bs):h.mode===en.TRIANGLE_FAN&&(p.geometry=es(p.geometry,fr));else if(h.mode===en.LINES)p=new wr(_,M);else if(h.mode===en.LINE_STRIP)p=new Ql(_,M);else if(h.mode===en.LINE_LOOP)p=new Jl(_,M);else if(h.mode===en.POINTS)p=new ef(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(p.geometry.morphAttributes).length>0&&mm(p,r),p.name=e.createUniqueName(r.name||"mesh_"+n),En(p,r),h.extensions&&Gn(o,p,h),e.assignFinalMaterial(p),l.push(p)}for(let m=0,g=l.length;m<g;m++)e.associations.set(l[m],{meshes:n,primitives:m});if(l.length===1)return r.extensions&&Gn(o,l[0],r),l[0];const u=new Rn;r.extensions&&Gn(o,u,r),e.associations.set(u,{meshes:n});for(let m=0,g=l.length;m<g;m++)u.add(l[m]);return u})}loadCamera(n){let e;const i=this.json.cameras[n],o=i[i.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new qn(Ii.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):i.type==="orthographic"&&(e=new Is(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),En(e,i),Promise.resolve(e)}loadSkin(n){const e=this.json.skins[n],i=[];for(let o=0,r=e.joints.length;o<r;o++)i.push(this._loadNodeShallow(e.joints[o]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(o){const r=o.pop(),a=o,s=[],c=[];for(let f=0,d=a.length;f<d;f++){const l=a[f];if(l){s.push(l);const u=new fn;r!==null&&u.fromArray(r.array,f*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[f])}return new tf(s,c)})}loadAnimation(n){const e=this.json,i=this,o=e.animations[n],r=o.name?o.name:"animation_"+n,a=[],s=[],c=[],f=[],d=[];for(let l=0,u=o.channels.length;l<u;l++){const m=o.channels[l],g=o.samplers[m.sampler],_=m.target,h=_.node,p=o.parameters!==void 0?o.parameters[g.input]:g.input,M=o.parameters!==void 0?o.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",h)),s.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),f.push(g),d.push(_))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(f),Promise.all(d)]).then(function(l){const u=l[0],m=l[1],g=l[2],_=l[3],h=l[4],p=[];for(let M=0,S=u.length;M<S;M++){const v=u[M],w=m[M],R=g[M],b=_[M],P=h[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const E=i._createAnimationTracks(v,w,R,b,P);if(E)for(let x=0;x<E.length;x++)p.push(E[x])}return new Vs(r,void 0,p)})}createNodeMesh(n){const e=this.json,i=this,o=e.nodes[n];return o.mesh===void 0?null:i.getDependency("mesh",o.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,o.mesh,r);return o.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,f=o.weights.length;c<f;c++)s.morphTargetInfluences[c]=o.weights[c]}),a})}loadNode(n){const e=this.json,i=this,o=e.nodes[n],r=i._loadNodeShallow(n),a=[],s=o.children||[];for(let f=0,d=s.length;f<d;f++)a.push(i.getDependency("node",s[f]));const c=o.skin===void 0?Promise.resolve(null):i.getDependency("skin",o.skin);return Promise.all([r,Promise.all(a),c]).then(function(f){const d=f[0],l=f[1],u=f[2];u!==null&&d.traverse(function(m){m.isSkinnedMesh&&m.bind(u,vm)});for(let m=0,g=l.length;m<g;m++)d.add(l[m]);return d})}_loadNodeShallow(n){const e=this.json,i=this.extensions,o=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=e.nodes[n],a=r.name?o.createUniqueName(r.name):"",s=[],c=o._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(o.getDependency("camera",r.camera).then(function(f){return o._getNodeRef(o.cameraCache,r.camera,f)})),o._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let d;if(r.isBone===!0?d=new nf:f.length>1?d=new Rn:f.length===1?d=f[0]:d=new ks,d!==f[0])for(let l=0,u=f.length;l<u;l++)d.add(f[l]);if(r.name&&(d.userData.name=r.name,d.name=a),En(d,r),r.extensions&&Gn(i,d,r),r.matrix!==void 0){const l=new fn;l.fromArray(r.matrix),d.applyMatrix4(l)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return o.associations.has(d)||o.associations.set(d,{}),o.associations.get(d).nodes=n,d}),this.nodeCache[n]}loadScene(n){const e=this.extensions,i=this.json.scenes[n],o=this,r=new Rn;i.name&&(r.name=o.createUniqueName(i.name)),En(r,i),i.extensions&&Gn(e,r,i);const a=i.nodes||[],s=[];for(let c=0,f=a.length;c<f;c++)s.push(o.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let d=0,l=c.length;d<l;d++)r.add(c[d]);const f=d=>{const l=new Map;for(const[u,m]of o.associations)(u instanceof Go||u instanceof xo)&&l.set(u,m);return d.traverse(u=>{const m=o.associations.get(u);m!=null&&l.set(u,m)}),l};return o.associations=f(r),r})}_createAnimationTracks(n,e,i,o,r){const a=[],s=n.name?n.name:n.uuid,c=[];wn[r.path]===wn.weights?n.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(s);let f;switch(wn[r.path]){case wn.weights:f=Ma;break;case wn.rotation:f=Ea;break;case wn.translation:case wn.scale:f=Sa;break;default:switch(i.itemSize){case 1:f=Ma;break;case 2:case 3:default:f=Sa;break}break}const d=o.interpolation!==void 0?dm[o.interpolation]:zs,l=this._getArrayFromAccessor(i);for(let u=0,m=c.length;u<m;u++){const g=new f(c[u]+"."+wn[r.path],e.array,l,d);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let e=n.array;if(n.normalized){const i=vr(e.constructor),o=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)o[r]=e[r]*i;e=o}return e}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const o=this instanceof Ea?um:dc;return new o(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Sm(t,n,e){const i=n.attributes,o=new sf;if(i.POSITION!==void 0){const s=e.json.accessors[i.POSITION],c=s.min,f=s.max;if(c!==void 0&&f!==void 0){if(o.set(new ve(c[0],c[1],c[2]),new ve(f[0],f[1],f[2])),s.normalized){const d=vr(hi[s.componentType]);o.min.multiplyScalar(d),o.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new ve,c=new ve;for(let f=0,d=r.length;f<d;f++){const l=r[f];if(l.POSITION!==void 0){const u=e.json.accessors[l.POSITION],m=u.min,g=u.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),u.normalized){const _=vr(hi[u.componentType]);c.multiplyScalar(_)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(s)}t.boundingBox=o;const a=new cf;o.getCenter(a.center),a.radius=o.min.distanceTo(o.max)/2,t.boundingSphere=a}function as(t,n,e){const i=n.attributes,o=[];function r(a,s){return e.getDependency("accessor",a).then(function(c){t.setAttribute(s,c)})}for(const a in i){const s=_r[a]||a.toLowerCase();s in t.attributes||o.push(r(i[a],s))}if(n.indices!==void 0&&!t.index){const a=e.getDependency("accessor",n.indices).then(function(s){t.setIndex(s)});o.push(a)}return _t.workingColorSpace!==$t&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),En(t,n),Sm(t,n,e),Promise.all(o).then(function(){return n.targets!==void 0?hm(t,n.targets,e):t})}async function Mm(){const t=new AbortController,n=setTimeout(()=>t.abort(),18e3);try{let e=function(Y,fe,me){oe=.16+.84*me,D.material.opacity=.38*fe;const Be=Y.x/Math.max(.85,Y.y),Ne=Y.z/Math.max(.85,Y.y);Be===Q&&Ne===re||(Q=Be,re=Ne,D.position.set(-.88*Be,.019-.88*(Be*R.x+Ne*R.z),-.88*Ne),k=-1,i())},i=function(){if(!(K<.02&&k>=0&&k<.02&&!xe)){k=K,C.updateMatrixWorld(!0),N.clearRect(0,0,128,128),N.strokeStyle="#121924",N.lineCap="round",N.lineJoin="round";for(const{nodes:Y,size:fe}of V)N.beginPath(),N.lineWidth=fe,Y.forEach((me,Be)=>{z.setFromMatrixPosition(me.matrixWorld).sub(C.position);const Ne=me.name==="Head"?.155:0,Ae=64+40*(z.x-Q*(z.y+We+Ne-.88)),L=64+40*(z.z-re*(z.y+We+Ne-.88));Be?N.lineTo(Ae,L):(N.moveTo(Ae,L),N.lineTo(Ae+.1,L))}),N.stroke();if(l.vehicle.visible){N.lineWidth=1.9;const Y=(fe,me,Be=!1)=>{z.set(0,fe,me).applyMatrix4(l.vehicle.matrixWorld).sub(C.position);const Ne=64+40*(z.x-Q*(z.y-.88)),Ae=64+40*(z.z-re*(z.y-.88));Be?N.moveTo(Ne,Ae):N.lineTo(Ne,Ae)};N.beginPath();for(const fe of[-.535,.55])for(let me=0;me<=24;me++){const Be=me*Math.PI/12;Y(.345+.317*Math.sin(Be),fe+.317*Math.cos(Be),!me)}Y(.345,.55,!0),Y(.306,.05),Y(.69,-.43),Y(.345,-.535),Y(.345,.55,!0),Y(.74,.16),Y(.78,-.4),Y(.96,-.43),N.stroke()}U.needsUpdate=!0}},o=function(Y,fe,me){if((C.position.x!==Y.x||C.position.z!==Y.z)&&(R=Mo(Y.x,Y.z),R.x=Rt(R.x,-.18,.18),R.z=Rt(R.z,-.18,.18),x.quaternion.setFromUnitVectors(S,v.set(-R.x,1,-R.z).normalize()),_.setFromUnitVectors(g,v),D.quaternion.copy(x.quaternion),D.position.set(-.88*Q,.019-.88*(Q*R.x+re*R.z),-.88*re)),C.position.set(Y.x,Y.y+.003,Y.z),h.setFromAxisAngle(g,-Y.facing),s.quaternion.copy(_).multiply(h),Y.riding){const L=Math.sin(Y.facing),ot=-Math.cos(Y.facing),Pe=Bt(Y.x+L*.535,Y.z+ot*.535),He=Bt(Y.x-L*.55,Y.z-ot*.55),j=Math.atan2(Pe-He,1.085);C.position.y=Math.max(C.position.y-.04,(Pe+He)*.5+.003),s.quaternion.copy(h),s.rotateX(j),s.rotateZ(Y.lean)}s.visible=!me,We=Y.lift;const Be=Y.facing+Y.duck+2*Y.prone+Y.lift+Y.landing+Y.peekX;xe=Math.abs(Be-Se)>5e-4,Se=Be,x.position.y=.013-We,x.material.opacity=1-.88*We,x.scale.y=1+Y.prone*.68,x.scale.x=1+Y.prone*.44,D.position.y=.019-.88*(Q*R.x+re*R.z)-We,K+=(Y.speed-K)*(1-Math.exp(-fe*23));const Ne=Rt(K/.48,0,1),Ae=Rt((K-1.8)/1.9,0,1);b.weight=1-Ne,P.weight=Ne*(1-Ae),E.weight=Ne*Ae,te=Y.stride,P.timeScale=E.timeScale=0,P.time=te*P.getClip().duration,E.time=te*E.getClip().duration;for(const{bone:L,q:ot,pos:Pe}of w)L.quaternion.copy(ot),L.position.copy(Pe);c.update(fe);for(const{bone:L,q:ot,pos:Pe}of w)ot.copy(L.quaternion),Pe.copy(L.position);u(Y,fe),p.copy(h).invert().multiply(_).multiply(h).invert(),M.quaternion.premultiply(p),le+=(Y.turning-le)*(1-Math.exp(-fe*10)),M.rotateZ(-le*.022*Ne),M.rotateX(-.04*Rt((Y.speed-K)*3,-1,1)),f.rotateY(-.085*le),Y.riding!==l.vehicle.visible&&(k=-1),l.animate(Y,fe),i()};const r=await fetch(ff("penjelajah.glb"),{signal:t.signal});if(!r.ok)throw Error();const a=await new Hh().parseAsync(await r.arrayBuffer(),""),s=a.scene,c=new lf(s),f=s.getObjectByName("Head"),d=s.clone(!0),l=Gh(s),u=Oh(s),m=Ht("kain");s.traverse(Y=>{Y instanceof at&&(Y.receiveShadow=!0,Y.material.name==="Kain"&&(Y.material.map=m,Y.material.needsUpdate=!0))});const g=new ve(0,1,0),_=new mn,h=new mn,p=new mn,M=s.getObjectByName("Chest"),S=new ve(0,0,1),v=new ve,w=["Pelvis","Chest","Head",...["L","R"].flatMap(Y=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(fe=>fe+Y))].map(Y=>{const fe=s.getObjectByName(Y);return{bone:fe,q:fe.quaternion.clone(),pos:fe.position.clone()}});let R=Mo(0,0);const[b,P,E]=["Idle","Walk","Run"].map(Y=>c.clipAction(Vs.findByName(a.animations,Y)).play()),x=new at(new un(1.26,1.07),new Nt({map:dn(96,96,Y=>{const fe=Y.createRadialGradient(48,48,0,48,48,48);fe.addColorStop(0,"#151323cc"),fe.addColorStop(.52,"#211d2c66"),fe.addColorStop(1,"#16132200"),Y.fillStyle=fe,Y.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));x.quaternion.setFromUnitVectors(new ve(0,0,1),new ve(-R.x,1,-R.z).normalize());const C=new Rn;C.add(s,x);const U=dn(128,128,()=>{});U.name="cast";const D=new at(new un(3.2,3.2),new Nt({map:U,transparent:!0,depthWrite:!1,opacity:.38}));D.quaternion.copy(x.quaternion),D.position.set(-.7,.019-.7*R.x-.35*R.z,-.35),C.add(D);const N=U.image.getContext("2d",{willReadFrequently:!0}),G=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const Y of["L","R"])G.push([["Thigh"+Y,"Calf"+Y,"Shoe"+Y],6.5],[["UpperArm"+Y,"Forearm"+Y],6]);const V=G.map(([Y,fe])=>({nodes:Y.map(me=>s.getObjectByName(me)),size:fe})),z=new ve;let k=-1,Q=.84,re=.4,xe=!0,Se=0,We=0,K=0,te=0,le=0,oe=1;return{root:C,pedestrian:d,update:o,shadows:e,dispose(){c.stopAllAction(),c.uncacheRoot(s)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(n)}}const xn="#191a1c",Ci="#a6a9aa",Hn="#525657",Em="#f5efc6",Tm="#303033";function ro(t,n,e,i,o=!1){const r=new ct(t,n,e),a=(d,l,u,m=Hn,g=6)=>r.rod(d,l,u,u,m,g,"vehicle"),s=(d,l,u,m,g,_,h)=>r.box(d,l,u,m,g,_,h,"vehicle");r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049);function c(d,l,u=12){let m;for(const[g,_,h,p,M=0]of d){const S=Array.from({length:u},(v,w)=>[g,_+h*rt(w*tn/u),M+p*it(w*tn/u)]);if(m)for(let v=0;v<u;v++){const w=(v+1)%u,R=Ge(l,.79+.32*rt(v*tn/u)),b=Ge(l,.79+.32*rt(w*tn/u));r.face(m[v],m[w],S[w],S[v],[R,b,b,R],"vehicle")}m=S}}function f(d,l,u,m,g,_=22){for(let h=0;h<_;h++){const p=tn*h/_,M=tn*(h+1)/_;for(const S of[-1,1]){const v=(w,R,b)=>[d+rt(w)*R,.328+it(w)*R,S*b];r.face(v(p,l-m,u*.82),v(M,l-m,u*.82),v(M,l,u),v(p,l,u),g,"vehicle"),r.face(v(p,l,u),v(M,l,u),v(M,l+m*.31,0),v(p,l+m*.31,0),g,"vehicle")}}}for(const d of[-.624,.624]){r.ao(d,0,.42,.31,.05),f(d,.269,.057,.069,xn),f(d,.21,.039,.019,Ci),a([d,.328,-.084],[d,.328,.084],.056,Hn,10);for(let l=0;l<10;l++){const u=l*tn/10;a([d,.328,0],[d+.205*rt(u),.328+.205*it(u),0],.01,Ci,4)}for(const l of[-1,1])s(d,.329,l*.087,.035,.038,.016,Ci),d>0?a([d,.33,l*.078],[.442,.846,l*.079],.027,Ci):(a([d,.33,l*.082],[-.42,.664,l*.113],.031,"#814536"),a([d,.33,l*.086],[-.089,.319,l*.091],.039,Hn))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],i),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],Tm),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],i),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],i,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],i,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],Em,10),a([.373,.487,0],[.437,1.009,0],.055,xn),a([.482,1,0],[.342,.983,-.384],.025,xn),a([.482,1,0],[.342,.983,.384],.025,xn),a([-.205,.389,-.144],[-.205,.389,.144],.121,Hn,12),s(-.222,.326,0,.33,.147,.289,xn),a([-.84,.349,.153],[-.123,.254,.153],.061,Hn,12),a([-.802,.352,.185],[-.276,.285,.185],.048,Ci,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,Hn),s(-.844,.557,0,.036,.146,.245,xn),s(.62,.828,0,.043,.097,.275,xn);for(const d of[-1,1]){const l=d*.182;a([.426,1.052,l],[.417,1.261,l*1.83],.009,Hn),c([[.38,1.27,0,0,l*1.85],[.397,1.27,.052,.087,l*1.85],[.441,1.27,.043,.076,l*1.85],[.451,1.27,0,0,l*1.85]],xn,8),a([.52,1.01,l],[.577,1.01,l],.038,"#db932e"),a([-.682,.699,l*.76],[-.23,.615,l*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,l*1.35],.019,xn,5)}o&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function bm(){ro(-8.12,nt(-8.12)+1.118,-.173,"#394857",!0),ro(Je(-46)+2.91,-46,Ie*.48,"#853326"),ro(Je(39)-2.72,39,-Ie*.62,"#283333",!0),ro(-34.6,nt(-34.6)+1.91,-.58,"#873836")}function Am(t,n,e){const i=new ve(0,1,0),o=new Es().setFromNormalAndCoplanarPoint(i,new ve(0,.038,0)),r=new qn,a=new ve,s=new ve,c=new ve,f=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid"]);for(const g of n.children)(g.isLight||g===e||f.has(g.name))&&g.layers.enable(1);r.layers.set(1);let d,l="",u=-10;function m(g,_,h,p,M){if(!t||p==="Rendah"||M<.76||_.water<.07){cn.reflection.value=0;return}const S=p==="Tinggi"?512:320,v=_.key+":"+S+":"+g.aspect+":"+g.fov;if(g.getWorldDirection(a),d&&l===v&&h-u<.95&&(h-u<(p==="Tinggi"?.088:.142)||s.distanceToSquared(g.position)<.006&&a.distanceToSquared(c)<7e-5))return;l=v,u=h,c.copy(a),s.copy(g.position),d||(d=new ei(S,Math.round(S*.67)),cn.sheet.value=d.texture),d.setSize(S,Math.round(S*.67));const w=s.x+c.x*6,R=s.z+c.z*6,b=Mo(w,R);i.set(-b.x,1,-b.z).normalize(),o.setFromNormalAndCoplanarPoint(i,new ve(w,At(w,R)+.038,R)),r.position.copy(s).addScaledVector(i,-2*o.distanceToPoint(s)),r.up.set(0,1,0).applyQuaternion(g.quaternion).reflect(i),r.lookAt(a.reflect(i).add(r.position)),r.projectionMatrix.copy(g.projectionMatrix),r.projectionMatrixInverse.copy(g.projectionMatrixInverse),r.updateMatrixWorld(),cn.mirrorProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const P=t.getRenderTarget(),E=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1;try{t.setRenderTarget(d),t.render(n,r),cn.reflection.value=.94}finally{t.setRenderTarget(P),t.shadowMap.needsUpdate=E}}return{update:m,dispose(){cn.sheet.value=null,d?.dispose()}}}function Rm(t){const e=new gn,i=new Float32Array(8500*6),o=new Float32Array(8500*2);for(let l=0;l<8500;l++){const u=Math.random(),m=Math.random(),g=Math.random();i.set([u,m,g,u,m,g],6*l),o[2*l+1]=1}e.setAttribute("position",new nn(i,3)),e.setAttribute("tip",new nn(o,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new we}},a=new Dn({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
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
    }`}),s=new wr(e,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",t.add(s);let c=0,f=0,d=0;return(l,u,m,g)=>{const _=Math.min(.25,Math.max(0,u-d));if(d=u,s.visible=l.rain>.001,!s.visible)return;const h=m==="Rendah"?3100:m==="Sedang"?6400:8500;e.setDrawRange(0,2*Math.floor(h*l.rain*(g?.36:1))),c+=_,f+=_*l.wind*(.86+.14*Math.sin(u*.57)),r.tick.value=c,r.wind.value=l.wind,r.drift.value=f,r.strength.value=l.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*l.day)}}const ci=(t,n,e)=>new we(t).lerp(new we(n),e),Wi=t=>Math.max(0,Math.min(1,t)),xr=2*Math.PI,Sr={seconds:{value:0},strength:{value:.14}},ss=["foliage","fronds","meadow","verge"];function wm(t){t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Ve.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),Object.assign(t.uniforms,Sr),t.vertexShader=`uniform float seconds; uniform float strength;
`+t.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.71+.29*sin(dot(position.xz,vec2(.13,.19))+.83*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function Cm(t){const n=t.material.map,e=dn(1536,768,()=>{}),i=e.image,o=i.getContext("2d"),r=i.width,a=i.height;e.name="liveSky",t.material.color.set(16777215),dt.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:e},c.uniforms.skyYaw={value:t.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const f=c.key+"-"+!!n.image;if(f===s)return;s=f;const{gold:d,day:l,night:u,cloud:m,fog:g,dir:_}=c,h=1-l,p=ci(1334714,7503760,m).lerp(new we(330788),h),M=c.mist.clone().lerp(new we(16751698),d*.76).lerp(new we(2635863),u*.6),S=o.createLinearGradient(0,0,0,.56*a);if(S.addColorStop(0,p.getStyle()),S.addColorStop(.53,p.clone().lerp(M,.21).getStyle()),S.addColorStop(.89,M.getStyle()),S.addColorStop(1,c.mist.getStyle()),o.fillStyle=S,o.fillRect(0,0,r,a),n.image?.width>4&&(o.globalAlpha=(.83-.32*d)*(.13+l*.87)*(1-.72*g),o.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12-m*.51)+")",o.drawImage(n.image,0,0,r,a),o.filter="none",o.globalAlpha=1),u>.1&&m<.8)for(let b=1;b<720;b++){const P=Math.sin(b*78.298)*5261.133;o.fillStyle="rgba(234,243,255,"+u*(1-m)*(.23+.65*(P-Math.floor(P)))+")",o.fillRect(b*271.147%r,Math.abs(Math.cos(b*31.181))*a*.449,b%7?1:1.74,b%7?1:1.74)}const v=_.clone().applyAxisAngle(new ve(0,1,0),-t.rotation.y),w=(Math.atan2(v.z,-v.x)/xr+1)%1*r,R=a*(.5-Math.asin(v.y)/Math.PI);o.globalAlpha=(1-m*.99)*(1-g)*Wi(l+u+.1);for(const b of[w-r,w,w+r]){const P=o.createRadialGradient(b,R,1,b,R,u>.6?64:170);P.addColorStop(0,u>.6?"#f8faff":"#fff8da"),P.addColorStop(.11,u>.6?"#9abced87":"#ffdc867d"),P.addColorStop(1,u>.6?"#73a5fc00":"#ffab4700"),o.fillStyle=P,o.fillRect(b-180,R-180,360,360),o.fillStyle=u>.6?"#e1edff":"#fff7d9",o.beginPath(),o.ellipse(b,R,5.4/Math.max(.23,Math.hypot(_.x,_.z)),5.4,0,0,xr),o.fill()}o.globalAlpha=1,e.needsUpdate=!0,t.material.map=e}}function ym(t){const{altitude:n,cloud:e,day:i,gold:o,night:r,fog:a,rain:s,sun:c,heat:f}=t,d=n<-.09?-1:1,l=new ve(d*Math.cos(t.a),Math.max(.07,n*d),.145+.14*Math.cos(t.a)).normalize(),u=ci(13623519,9871268,e).lerp(new we(16758147),o*.75).lerp(new we(2373199),1-i),m=ci(15200255,14147309,e).lerp(new we(16763301),o*.47).lerp(new we(9547483),1-i),g=ci(16047300,12963796,e).lerp(new we(7834802),1-i),_=ci(16774375,16747335,o).lerp(new we(10865407),1-i),h=i*c*3.12*f+r*.32*(1-e*.79),p=.625+i*(.675+e*.74-.55*s-.2*o),M=ci(16185847,14936303,e).lerp(new we(16623477),o*.66).lerp(new we(8560083),1-i).multiplyScalar(.16+i*(.91-.25*e-.22*s)*f);return{...t,dir:l,mist:u,hemi:p,power:h,tint:M,ambient:m,ground:g,sun:_,glow:Math.max(r,1-i),shadow:Wi(h/2.4)}}function Pm(t,n,e,i){const o=Cm(n);let r="",a,s="";const c=dn(96,96,(g,_,h)=>{const p=g.createRadialGradient(48,48,1,48,48,48);p.addColorStop(0,"#fffcef"),p.addColorStop(.14,"#ffde9ca1"),p.addColorStop(.38,"#ffae5d3b"),p.addColorStop(1,"#ff993300"),g.fillStyle=p,g.fillRect(0,0,_,h)}),f=Array.from({length:7},()=>{const g=new at(new un(3.85,3.85),new Nt({map:c,transparent:!0,blending:So,depthWrite:!1}));return g.visible=!1,t.add(g),g}),d=new dr(16759402,0,12,1.87),l=new dr(16760692,0,11,1.78);i&&t.add(l,d);for(const g of ss)dt[g].onBeforeCompile=wm;const u=Lm(i?Rm(t):null);return(g,_,h,p,M)=>{const S=M?"ref":Math.floor(ji.minute)+ji.preset+ji.values.join("/"),v=S!==r||p!==s;if(v){r=S,s=p,a=ym(uf(M?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:ji)),t.userData.weather=a,t.fog.near=1.2+25*(1-a.fog)**2;const w=p==="Rendah"?93:p==="Sedang"?115:139;t.fog.far=18+(w-18)*(1-a.fog)**1.5,t.fog.color.copy(a.mist),t.background.copy(a.mist),dt.far.color.copy(a.mist).multiplyScalar(1.23),dt.far.color.r*=1.24;for(const R of ss){const b=dt[R];b.isMeshBasicMaterial?b.color.copy(a.tint).multiplyScalar(.86):b.color.setRGB(.86,.98,1.19).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}dt.asphalt.roughness=1-.39*a.water,dt.asphalt.normalScale.setScalar(.57-.27*a.water),dt.asphalt.color.setScalar(1-.16*a.water),cn.water.value=a.water,cn.haze.value.copy(a.mist),dt.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.12+.85*a.glow),dt.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),dt.pools.opacity=a.glow*(i?.38:.68),dt.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),Sr.strength.value=a.wind}if(o(a),e(g.x,g.z,a,v),a.glow>.015){const w=[];for(const[R,b,P]of yr){const E=Math.hypot(R-g.x,b-g.z);E<58&&w.push({x:R,z:b,y:At(R,b)+P,d:E})}w.sort((R,b)=>R.d-b.d);for(let R=0;R<f.length;R++){const b=f[R],P=w[R];if(b.visible=!!P,P&&(b.position.set(P.x,P.y-.066,P.z),b.quaternion.copy(_.quaternion),b.material.opacity=a.glow*.81*Wi((58-P.d)/22)),R>1||!i)continue;const E=R===0?l:d;P?(E.position.set(P.x,P.y-.18,P.z),E.intensity=a.glow*(R?50:55)*Wi((27-P.d)/7)):E.intensity=0}}else{l.intensity=d.intensity=0;for(const w of f)w.visible=!1}return cn.rainClock.value.set(h,a.rain),Sr.seconds.value=h,u(a,h,p,_),a}}function Lm(t){const n=document.getElementById("weatherFX"),e=n.getContext("2d"),i=matchMedia("(prefers-reduced-motion:reduce)").matches,o=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,f,d,l)=>{if(t&&t(c,f,d,i),c.rain<=0){s||e.clearRect(0,0,n.width,n.height),s=!0,r=f+5,Ta(c);return}const u=Math.min(d==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*u),g=Math.ceil(innerHeight*u);(n.width!==m||n.height!==g)&&(n.width=m,n.height=g),e.clearRect(0,0,m,g),s=!1;let _=!1;if(c.storm&&f>r&&(r=f+6+Math.random()*9,a=f,_=!0),c.storm&&!i&&f-a<.29&&(e.fillStyle="rgba(204,220,255,"+.19*(1-(f-a)/.29)+")",e.fillRect(0,0,m,g)),Ta(c,_),t)return;const h=Math.min(o.length,(d==="Rendah"?344:d==="Sedang"?584:850)*(i?.52:1)*c.rain),p=c.wind*.47*(.85+.15*Math.sin(f*.56));e.lineCap="round";for(let S=0;S<3;S++){e.lineWidth=(.62+.35*S)*u,e.strokeStyle="rgba(209,227,243,"+(.16+S*.084)*(.68+c.day*.32)+")",e.beginPath();for(let v=S;v<h;v+=3){const[w,R,b,P]=o[v],E=.64+S*.63+.48*b,x=f*E+R,C=x%1,U=(w+p*x*g/(m+80)+Math.floor(x)*.431)%1*(m+80)-40,D=C*(g+60)-30,N=(5+5.4*S+7*P)*(c.rain*.57+.62)*u;e.moveTo(U,D),e.lineTo(U+p*N,D+N)}e.stroke()}const M=Wi(.53+l.matrixWorld.elements[9]*l.projectionMatrix.elements[5]*.5);e.lineWidth=u,e.strokeStyle="rgba(218,231,242,.24)",e.beginPath();for(let S=0;S<h*.16;S++){const[v,w,R,b]=o[S],P=f*2.8+v,E=P%1;if(E>.57)continue;const x=g*(M+(1-M)*(.21+R*.79)),C=m*((w+Math.floor(P)*.192)%1);Math.abs(C-m*.5)<m*.084&&x<g*.91||(e.moveTo(C+E*12*R,x),e.ellipse(C,x,E*12*R,E*2.7*R,0,0,xr))}e.stroke()}}const{sin:Yt,cos:To,PI:Xi}=Math;function pc(t,n,e,i,o,r=0){const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[f,d]=a[c-1],[l,u]=a[c];t.rod([n,e+f*o,i],[n,e+l*o,i],d*o,u*o,Ge(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}t.rod([n,e+.86*o,i],[n,e+.87*o,i],.43*o,.003,"#392a20",16);for(let c=0;c<17;c++){const f=c*2.399+r,d=o*(.49+.72*c/16),l=o*(2.77-1.03*c/16+.24*Yt(c*23)),u=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(g,_)=>{const h=_*o*Math.pow(Math.sin(Xi*g),.63)*.135,p=g*d;return[n+p*To(f)-h*Yt(f),e+.86*o+l*(g-.48*g*g)-.8*d*g**4+.27*Math.abs(h),i+p*Yt(f)+h*To(f)]};for(let g=0;g<5;g++)for(const _ of[-1,1]){const h=g/5,p=(g+1)/5;t.face(m(h,0),m(p,0),m(p,_),m(h,_),[Ge(u,.55+h),Ge(u,.55+p),Ge(u,1.12+.48*p),Ge(u,1.02+.38*h)],"leaf")}}}function Um(){const t=dn(512,512,(n,e,i)=>{const o=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=o[r],n.fillRect(0,0,e,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,e,2),n.fillRect(0,57,e,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=o[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*Yt(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});Mt("wrap",{map:t,emissiveMap:t})}function cs(t,n,e,i,o,r,a){const s=[1.15,1.13,1.05],c=(f,d)=>[n+(f-.5)*o,e+d*r,i+.019*Yt(f*Xi)+.015*Yt(d*Xi)];for(let f=0;f<3;f++){const d=f/3,l=(f+1)/3;t.face(c(d,0),c(l,0),c(l,1),c(d,1),s,"wrap",null,[[d,0],[l,0],[l,1],[d,1]].map(([u,m])=>[.003+.24*u,1-(a+.97-.94*m)/8]))}}function ls(t,n,e,i,o,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let f=1;f<c.length;f++){const[d,l]=c[f-1],[u,m]=c[f];t.rod([n,e+r*d,i],[n,e+r*u,i],o*l,o*m,f>5?s:a,9)}t.rod([n,e+.21*r,i],[n,e+.59*r,i],o*1.023,o*1.023,"#e1ddbf",9),t.rod([n,e+.28*r,i],[n,e+.44*r,i],o*1.032,o*1.032,s,9),t.rod([n,e+r,i],[n,e+r+.002,i],o*.47,3e-4,s,9)}function Dm(t){Um(),Za("tokoBanner",[["TOKO  KELONTONG",.388,.269,"#62362b"],["SEMBAKO    •    MINUMAN    •    PULSA",.748,.117,"#fff7ce"]],"#f3e1b2","#973c2c",4.9,(i,o,r)=>{i.fillStyle="#9c3928",i.fillRect(0,.62*r,o,.34*r),i.fillStyle="#fff3cf",i.font="bold 26px sans-serif",i.fillText("SEMBAKO    •    MINUMAN    •    PULSA",o/2,.79*r),i.fillStyle="#bf8931",i.fillRect(0,0,o,7);for(let a=0;a<1050;a++)i.fillStyle="rgba(73,52,27,.12)",i.fillRect(a*373%1023,a*279%207,2+Yt(a)*2,1)});for(let i=0;i<32;i++){const o=l=>[-2.58+5.16*l,3.26-.055*Yt(l*Xi),5.185+.024*Yt(l*24)],r=i/32,a=(i+1)/32,s=o(r),c=o(a),f=l=>[l[0],l[1]-.923,l[2]+.078];t.face(f(s),f(c),c,s,"#ffffff","tokoBanner",null,[[r,0],[a,0],[a,1],[r,1]]);const d=Ge(i%4<2?"#874634":"#c7ae83",.87+.08*To(i*6));t.face(f(s),f(c),[c[0],2.21,5.49],[s[0],2.21,5.49],d);for(let l=0;l<4;l++){const u=(m,g)=>[s[0]+m*5.16/32,2.21-g*(.054+.035*Yt(Xi*m)),5.491];t.face(u(l/4,0),u((l+1)/4,0),u((l+1)/4,1),u(l/4,1),d)}}for(const i of[-1,1])t.rod([2.58*i,.23,4.74],[2.58*i,3.31,4.74],.045,.048,"#473f36",12),t.rod([2.58*i,2.01,4.74],[2.58*i,2.216,5.47],.019,.022,"#3d3631"),pc(t,i*2.21,.232,3.77,.395,i+1);Za("drinks",[["ES  TEH",.39,.304,"#fffce1"],["D I N G I N",.738,.123,"#f3d69a"]],"#256459","#b8c99c",1.5),t.plane(2.31,4.19,4.37,1.436,.929,"#fff","drinks");for(let i=0;i<4;i++)for(let o=0;o<9;o++)cs(t,-1.99+o*.206,.641+.49*i,2.346,.181,.218+.06*(.5+.5*Yt(o+i)),(i*3+o)%8);for(let i=0;i<6;i++)for(let o=0;o<7;o++)cs(t,-1.89+i*.154,2.61-o*.145+.011*Yt(i*2),3.91+.04*Yt(o*.48+i),.147,.141,(i+1)%8);for(let i=0;i<11;i++)ls(t,.31+i*.135,1.385,3.17,.051,.28+.06*To(i),["#6a913f","#824b21","#6fadb4"][i%3],["#933723","#247867","#b87922"][i%3]),t.box(.27+i*.15,.806,3.51,.136,.9,.038,i%2?"#92633d":"#724b32");for(let i=0;i<3;i++)ls(t,-1.61+i*.349,.245,3.38,.152,.53,"#47819a","#2f526c");bt(t,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let i=0;i<yn.steps;i++){const o=t.at(.14,4.06+(i+.5)*yn.tread);o.level=yn.floor-(i+1)*yn.rise-.136,o.box(0,.068,0,3.26,.136,.295,[1.29,1.23,1.11],"cement",1.52),o.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const n=t.at(0,0);for(const i of[-1,1])n.box(i*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);t.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),t.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),yr.push([...t.xz(.35,4.48),t.level+2.08-.45]);const e=t.at(.23,5.81);e.level=void 0,e.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function Im(){const t=new ct(yn.x,yn.z,yn.yaw);t.level=yn.floor-.24,t.block(0,-.55,5.56,6.94,4.4),t.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),t.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const e of[-1,1]){const i=t.at(e*2.76,-.5,e*Math.PI/2);for(let o=0;o<4;o++){i.box(-3+o*2,2.08,.025,.115,3.89,.078,"#adada7");for(let r=0;r<4;r++)i.box(-2.64+o*2+r*.22,3.39,.032,.12,.145,.08,"#565651")}bt(i,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),i.box(0,.43,.034,7,.54,.08,"#8d8779"),i.box(0,3.81,.034,7,.105,.08,"#a19b90")}t.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const e of[-1,1]){t.box(e*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),t.block(e*2.6,4.75,.12,.12,3.22),t.box(e*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let i=0;i<8;i++)t.box(e*(2.41-.054*i),1.75,3.94,.036,3,.06,"#54504d")}for(let e=0;e<4;e++){t.box(-1.17,.61+.49*e,2.22,1.94,.05,.46,"#84624a");for(let i=0;i<9;i++)t.box(-1.99+i*.206,.763+.49*e,2.25,.154,.235+.07*Math.sin(i+e),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(i+3*e)%5])}t.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),t.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),t.box(0,4,0,5.85,.18,8.31,"#7e8081"),t.box(0,3.88,4.02,5.74,1.19,.24,"#aba89a"),bt(t,0,3.32,4.15,5.71,1.12,!1,[1.6,1.56,1.38]),t.box(0,4.51,4.02,5.92,.105,.35,"#676969"),t.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let e=0;e<26;e++)t.box(-2.84+e*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");t.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),Dm(t),t.rod([2.51,4.4,4.05],[3.42,4.84,4.52],.032,.032,"#454644"),t.bulb(3.47,4.78,4.53,.19,.11,.13,"#4b5051"),t.ao(0,3.65,5.48,.72,.244);const n=new ct(3.23,-9.26,-.13);for(let e=-12;e<12;e++)for(let i=-10;i<16;i++){const o=e*.25,r=i*.25;n.face([o,.041,r+.25],[o+.25,.041,r+.25],[o+.25,.041,r],[o,.041,r],[1.75,1.6,1.48],"gravel",null,[[o,r+.25],[o+.25,r+.25],[o+.25,r],[o,r]].map(([a,s])=>[a/3,s/3]))}}function ai(t,n,e,i){const o=Math.ceil((n-t)/2.1);for(let r=0;r<o;r++){const a=t+(n-t)*r/o,s=t+(n-t)*(r+1)/o,c=(a+s)/2,f=Je(s)-Je(a),d=new ct(Je(c)+e*3.03,c,Math.PI/2+Math.atan2(f,s-a)),l=Math.hypot(f,s-a)+.012,u=i==="white"?.48:.65;d.box(0,u/2,0,l,u,.27,"#77786e","cement",1.8),bt(d,0,0,-e*.141,l,u,!0,[.82,.85,.84]),d.box(0,u+.035,0,l,.07,.33,"#c0b8a6"),i==="white"&&(d.box(0,.84,0,l,.66,.2,"#e4e3db"),d.box(l/2-.14,.76,0,.265,1.52,.28,"#e9e6df"),d.box(l/2-.14,1.54,0,.31,.065,.32,"#b5b2a7")),d.block(0,0,l,.27,i==="white"?1.4:u)}}function Nm(){const t=new ct(70,-464.6,-.096),n="#d5ddbe",e="#47765a",i="#767362";for(let o=-17;o<6;o++)t.ground(0,o*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const o of[-1,1]){const r=o*2.79;t.block(r,0,.88,.84,4.51),t.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){t.box(r,a,0,.89,1.4,.88,i,"cement",1.6);for(let s=0;s<8;s++)t.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}t.box(r,2.22,.405,.16,1.08,.05,e),t.box(5.84*o,.31,0,5.36,.62,.32,e),t.box(5.84*o,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)t.box(o*(3.33+a*.45),.82,0,.26,.51,.21,n);t.block(5.84*o,0,5.36,.34,1.18);for(let a=0;a<7;a++)t.box(o*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])t.box(o*1.92,a,0,.82,.049,.07,"#302f2e");t.block(o*1.92,0,.83,.08,1.7)}t.box(0,4.51,0,6.73,.24,1.02,e),t.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let o=0;o<40;o++)t.box(-3.47+o*.178,4.92,0,.14,.18,1.5,"#434640");t.box(5.4,1.82,0,3.29,1.1,.16,e),t.box(5.4,2.42,0,3.46,.13,.32,"#426047"),t.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),t.block(-5.46,-8.74,14.36,2.84,4);for(let o=0;o<6;o++){const r=-11.7+o*2.39;t.box(r,1.99,-5.91,.19,3.98,.21,e),Ln(t,r+.78,1.02,-7.29,1.36,1.83,1)}t.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),t.box(-5.5,3.96,-5.56,15,.2,.2,e)}function Om(){Im(),ai(-108,-93,-1,"white"),ai(-89,-81,-1,"white"),ai(-210,-195,-1,"stone"),ai(-208,-194,1,"stone"),ai(-330,-309,-1,"stone"),ai(98,117,1,"stone"),Nm()}function hc(t){if(!t.outline)return!1;const n=t.points.map(([l,u])=>[l-t.x,u-t.z]);df(n)<0&&n.reverse();const e=new ct(t.x,t.z),i=3.32+.147*(t.id%4),o=.32;e.level=Math.max(...t.points.map(([l,u])=>At(l,u)))-.126;const r=Ge(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][t.id%5],1.281),a=n.map(([l,u],m)=>{const[g,_]=n[(m+1)%n.length],h=Math.hypot(g-l,_-u),p=e.at((l+g)*.5,(u+_)*.5,Math.atan2(_-u,l-g)),M=h<2.1?1e5:Ot(...p.xz(0,1.64))-.105*Math.min(h,13);return{q:p,L:h,score:M}}),s=a.reduce((l,u)=>u.score<l.score?u:l);for(const l of a){const{q:u,L:m}=l;bt(u,0,0,0,m,o,!0,[.89,.88,.79]),bt(u,0,o,0,m,i-o,!1,r),u.box(0,i-.08,.064,m+.12,.172,.246,"#674937");const g=Math.floor(m/2.64)||1;if(!(m<1.63))for(let _=0;_<g;_++){const h=m*((_+.5)/g-.5),p=l===s&&_===Math.floor(g/2);if(!p&&l!==s&&_%2===1)continue;const M=Math.min(1.488,m/g-.416),S=p?2.309:1.438,v=p?o:o+.728;u.box(h,v+S/2,.022,M+.115,S+.13,.074,"#714e3b"),Ln(u,h,v,.064,M,S,p?0:1),p&&(u.face([h-1.017,2.789,.71],[h+1.017,2.789,.71],[h+1.017,3.142,0],[h-1.017,3.142,0],"#bd9480","roof",[.71,.33]),u.box(h,2.75,.683,2.047,.076,.108,"#735340"))}}const c=pf.triangulateShape(n.map(([l,u])=>new wt(l,u)),[]),f=Math.max(5,Math.min(13,Math.ceil(Math.max(t.w,t.d)/1.9))),d=["#c3a790","#bd9183","#ddc0aa","#cda190"][t.id%4];for(const[l,u,m]of c){let M=function(S,v,w){e.face(S,v,w,null,d,"roof",null,[S,v,w].map(([R,,b])=>[R/3.63,b/3.63]))};const g=n[l],_=n[u],h=n[m],p=[];for(let S=0;S<=f;S++){const v=[];for(let w=0;w<=f-S;w++){const R=(g[0]*(f-S-w)+_[0]*S+h[0]*w)/f,b=(g[1]*(f-S-w)+_[1]*S+h[1]*w)/f,P=Math.min(3.65,Math.abs(hf(n,R,b))*.534);v.push([R,i+P,b])}p.push(v)}for(let S=0;S<f;S++)for(let v=0;v<f-S;v++){const w=p[S],R=p[S+1];M(w[v],w[v+1],R[v]),v<f-S-1&&M(R[v],w[v+1],R[v+1])}}return!0}const ni="#65412c",Fm="#989588",Bm="#f0e8d2";function xi(t,n,e,i,o,r){t.box(0,i/2,0,n+.09,i,e+.09,"#868071","cement",1.6),t.box(0,(o+i)/2,0,n,o-i,e,r);for(const[a,s,c]of[[0,e/2,n],[Ie,e/2,n],[Ie/2,n/2,e],[-Ie/2,n/2,e]]){const f=t.at(0,0,a);bt(f,0,i,s+.012,c,o-i,!1,Ge(r,1.48)),bt(f,0,0,s+.058,c+.08,i,!0,[.93,.88,.81])}}function ln(t,n,e,i,o,r,a=1,s=ni,c=!1){t.box(n,i+r/2,e+.038,o+.13,r+.13,.088,s);const f=o/a;for(let d=0;d<a;d++){const l=n+f*(d+.5-a/2);t.box(l,i+r/2,e+.085,f-.052,r,.031,"#252425"),c?Ln(t,l,i+.018,e+.104,f-.06,r-.29,0,[.91,.73,.62]):(t.box(l,i+.435*r,e+.105,f-.098,.81*r,.024,"#34413e"),t.box(l,i+.445*r,e+.121,f-.062,.036,.029,s),t.box(l,i+.81*r,e+.126,f-.09,.027,.02,"#887a61")),t.box(l,i+r-.236,e+.122,f,.056,.056,s),t.box(l,i+r-.118,e+.124,.03,.214,.023,s)}t.box(n,i-.042,e+.109,o+.21,.074,.18,s)}function bo(t,n,e,i,o,r,a="#bda392",s=0,c=0){const f=-n/2,d=n/2,l=i+o,u=e/2+.52;for(const m of[-1,1]){const g=m<0?f:d,_=i-(m>0?c:0),h=g+.46*m,p=_-(l-_)*.46/Math.abs(g-s),M=u*m;t.face([h,p,M],[h,p,-M],[s,l,-M],[s,l,M],Ge(a,1.29),"roof",[2*u/3.6,Math.hypot(s-h,l-p)/3.6]),t.box(h,p-.075,0,.095,.17,u*2+.05,"#50372b");for(const v of[-u,u])t.rod([h,p-.04,v],[s,l-.04,v],.102,.102,ni,6),t.rod([h,p+.04,v],[s,l+.04,v],.05,.064,"#986047",7);const S=t.at(0,m*e/2,m<0?Ie:0);S.face([m*f,i-c,0],[m*d,i-c,0],[s*m,l,0],null,r),c&&S.face([m*f,i-c,0],[s*m,l,0],[m*f,i,0],null,r),t.box(0,i-c-.015,m*e/2,n,.115,.11,ni)}t.rod([s,l,-u-.11],[s,l,u+.11],.112,.112,"#995338",8)}function Ao(t,n,e,i,o,r,a,s=!0){const c=t.at(n,e),f=o/2,d=r+a;c.face([-f,r,i],[f,r,i],[f,d,0],[-f,d,0],s?Fm:"#d4ad99",s?"solid":"roof",[o/3.1,i/3.1]),c.box(0,r-.064,i,o+.06,.123,.097,s?"#898578":"#764533");const l=Math.ceil(o/(s?.135:.44));for(let u=0;u<=l;u++){const m=o*(u/l-.5),g=s?.006:-.094;c.rod([m,d+g,0],[m,r+g,i],s?.017:.05,s?.017:.05,s?"#b5b3a9":ni,4)}c.box(0,r-.128,i-.49,o-.15,.145,.102,"#514436")}function Ro(t,n,e,i,o,r=.19,a=Bm){t.box(n,(o+i)/2,e,r,o-i,r,a);for(const[s,c,f]of[[i+.17,.34,.095],[i+.368,.056,.123],[o-.169,.162,.062],[o-.058,.057,.138]])t.box(n,s,e,r+f,c,r+f,a)}function Gm(t,n,e,i){const a=e/2,s=2.14,c=a-s,f=t.at(0,-s/2);xi(f,n,e-s,.36,3.58,"#e2c597"),i(f,3.58,n,e-s,1.95,"#b29582");const d=t.at(-n/2,-s/2,-Ie/2),l=e-s;d.box(0,.36+.2,.034,l,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const g=(m+.5)/77-.5;d.box(l*g,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])ln(d,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])ln(t,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,ni,m===-1.05);t.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),t.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),t.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),t.block(-n/2+.91,a+.207,1.871,.404,.144),t.block(-.97,a+.22,1.83,.423,.18);const u=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,g]of u.entries()){if(Ro(t,g,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const _=(g+u[m-1])/2,h=g-u[m-1];t.box(_,.36+.378,a-.12,h,.756,.18,"#e6dfcc"),t.box(_,.36+.78,a-.12,h,.088,.218,"#9b8064")}t.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),t.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),Ao(t,0,c-.035,2.79,n+1.06,3.05,.51)}function Hm(t,n,e){const i=e/2,o=.29,r=-.89,a=i-1.43,s=n-1.72,c=t.at(.86,(a+r)/2);xi(c,s,a-r,o,3.03,"#c14d36");const f=t.at(.86,a);bo(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),f.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let u=0;u<8;u++)f.box(-.98,3.76+u*.145,.047,5.1-.45*u,.052,.058,"#785636");for(const[u,m,g,_]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])f.rod([u,m,.102],[g,_,.102],.055,.055,"#c19665",4);f.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),ln(f,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),ln(f,.42,.018,o+.033,1.02,2.31,1,"#824526",!0),ln(f,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const u of[-3.69,1.491,3.691])f.box(u,1.681,.031,.075,2.719,.089,"#8e3c29");f.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),f.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),f.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const u of[-3.556,1.37])Ro(f,u,1.283,o,2.777,.181,"#f6ebd8");Ao(f,-1.062,-.083,1.97,6.011,2.883,.543,!1);const d=t.at(-.156,(r-i)/2);xi(d,n-.312,i+r,.203,3.058,"#e3ab86"),bo(d,n-.312,i+r,3.058,1.69,"#b66f53");const l=d.at(0,(i+r)/2);ln(l,-3.81,.015,.91,1.31,1.52,2,"#964333"),ln(l,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),Ao(l,-2.78,0,1.41,4.23,2.694,.358),Ro(l,-4.18,1.04,.205,2.65,.125),l.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),l.block(-3.55,.566,1.89,1.196,.214);for(const u of[2.89,4.53])f.rod([u,0,4.15],[u+.065,2.25,4.15],.041,.029,ni),f.block(u,4.15,.08,.08,2.25);f.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function km(t,n,e){const o=n-2.38,r=e/2,a=3.52,s=t.at(2.38/2,0);xi(s,o,e,.44,a,"#b7694a"),bo(s.at(0,0,Ie/2),e,o,a,2.49,"#ac5e40","#b6937e");const c=s.at(o/2,0,Ie/2);for(let d=0;d<55;d++){const l=.47+d*.099,u=Math.min(e,Math.max(0,(6-l)/2.49*e));c.box(0,l,.025,u,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const g=m*.891+d%2*.448;Math.abs(g)<u/2&&c.box(g,l+.045,.027,.012,.089,.009,"#a57e61")}}for(const d of[-5.738,-2.69,.34,3.326,5.738])c.box(d,1.82,.06,.145,3.64,.162,"#a29683");for(const d of[.98,3.96])ln(c,d,.061,1.491,.78,1.196,1,"#6d513b");bt(s,0,.44,r+.032,o,a-.44,!1,[1.48,1.21,.85]);for(let d=-3.43;d<3.8;d+=.66)s.box(d,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const d of[-2.03,-.27])s.box(d,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),ln(s,2.05,r+.041,1.131,1.609,1.532,2);const f=t.at(-o/2,-.4);xi(f,2.38,e-.8,.313,3.071,"#d5b995"),bo(f.at(0,0,Ie/2),e-.8,2.38,3.071,1.823,"#b88963"),ln(f,0,r-.4,.985,1.31,1.47,2)}function Vm(t,n,e,i,o=!1){const r=o?1.707:2.321,a=e/2,s=a-r,c=o?3.89:3.348,f=.29,d=t.at(0,-r/2);xi(d,n,e-r,f,c,o?"#faf6e8":"#b2d7bd"),i(d,c,n,e-r,o?2.311:2.14,o?"#cba893":"#a28a78"),t.box(0,f/2,a-r/2,n,f,r,"#898277");for(let l=-2;l<=2;l++){const u=l*n/5;l===0?t.box(0,f+1.154,s+.039,1.049,2.31,.106,"#352e29"):(ln(t,u,s,.914,1.223,1.59,2,ni),t.box(u,.642,a-.144,n/5,.701,.153,o?"#ccc9b6":"#88877d"),t.box(u,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let l=0;l<6;l++)Ro(t,(l/5-.5)*(n-.223),a-.147,f,2.843,.132);Ao(t,0,s-.03,r+.573,n+.904,2.943,.485,!o)}function zm(t,n){if(![12,14,15,16,28].includes(t.id))return!1;const e=new ct(t.x,t.z,t.yaw);return e.levelHouse(t.w,t.d,.29),e.ao(0,0,t.w*1.32,t.d*1.24),t.id===28?Gm(e,t.w,t.d,n):t.id===14?Hm(e,t.w,t.d):t.id===15?km(e,t.w,t.d):Vm(e,t.w,t.d,n,t.id===12),!0}const fs="#c7bca8",Wm="#78412b",mc=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function Mr(t,n,e,i,o,r,a=!1){const s=e/2+.55,c=i/2+.56,f=[-s,n,c],d=[s,n,c],l=[s,n,-c],u=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),g=[-m,n+o,0],_=[m,n+o,0],h=2*s/3.7,p=2*c/3.7,M=(s-m)/3.7,S=Math.hypot(c,o)/3.7,v=Math.hypot(s-m,o)/3.7,w=Ge(r,1.35);if(t.face(f,d,_,g,w,"roof",null,[[0,0],[h,0],[h-M,S],[M,S]]),t.face(l,u,g,_,w,"roof",null,[[0,0],[h,0],[h-M,S],[M,S]]),t.face(d,l,_,null,w,"roof",null,[[0,0],[p,0],[p/2,v]]),t.face(u,f,g,null,w,"roof",null,[[0,0],[p,0],[p/2,v]]),a){t.box(0,n-.095,0,s*2,.2,c*2,fs);return}for(const[R,b]of[[f,g],[d,_],[l,_],[u,g],[g,_]])t.rod(R,b,.099,.098,"#854e3e");t.box(0,n-.102,0,s*2,.205,c*2,"#714630"),t.box(0,n-.09,0,s*2+.04,.085,c*2+.04,fs)}function us(t,n,e,i,o,r,a){t.box(n,e,i+.027,o+.13,r+.14,.13,"#574233"),Ln(t,n,e-r/2,i+.103,o,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])t.box(n+s*(o/2+.017),e,i+.1,.065,r+.08,.083,a);t.box(n,e-r/2-.064,i+.112,o+.28,.098,.23,"#b3a698"),t.box(n,e+r/2+.056,i+.083,o+.18,.08,.157,a)}function Xm(t){if(zm(t,Mr)||hc(t))return;const{x:n,z:e,yaw:i,w:o,d:r,id:a}=t,s=new ct(n,e,i),c=mf.includes(a),f=r/2,d=St(n,e)<51,l=O(.19,.47),u=l+(c?3.48:O(2.83,3.47)),m=Math.min(r*.25,O(1.24,2.13)),g=f-m;s.levelHouse(o,r,l);const _=c?"#edcc92":Gt(mc),h=c?"#447260":Gt([Wm,"#5b473c","#876348","#607772","#4c564a"]),p=Ge(_,1.17);s.box(0,(u+l)/2-.059,-m/2,o,u-l-.08,r-m,"#bdb4a1"),s.box(0,l/2,0,o+.27,l,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,l-.045,0,o+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,o*1.6,r*1.5);const M=u-.18;bt(s,0,l,g+.014,o,M-l,!1,Ge(p,.68)),l>.3&&bt(s,0,0,f+.104,o+.245,l-.098,!0);const S=s.at(0,-f,Ie);bt(S,0,l,.014,o,M-l,!1,p);for(const b of[-1,1]){const P=s.at(b*o/2,-m/2,b*Ie/2);if(bt(P,0,l,.014,r-m,M-l,!1,p),d&&bt(P,b*-m/2,0,.14,r+.185,l-.088,!0),d||r>13)for(const E of[-1,1])us(P,E*(r-m)*.226,l+1.585,.021,1.47,1.53,h);a%2===0&&P.box(0,l+.19,.027,r-m,.38,.056,"#807465")}if(Mr(s,u,o,r,Math.min(3.28,Math.min(o,r)*O(.21,.32)),Gt(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),St(n,e)>112)return;const v=Math.max(2,Math.round(o/3.5)),w=c?"#538471":Gt(["#dad1bc","#a6987c","#d7c8b0","#786459"]),R=c?"#4e8065":"#877461";for(let b=0;b<=v;b++){const P=(o-.45)*(b/v-.5);if(a%3!==2)for(const[x,C,U,D]of[[l+.66,l+.81,.146,.106],[l+.81,u-.45,.106,.092],[u-.45,u-.37,.092,.133],[u-.37,u-.29,.134,.14]])s.rod([P,x,f-.16],[P,C,f-.16],U,D,w,14);else s.box(P,(l+u)/2-.08,f-.16,.2,u-l-.09,.22,w);if(s.box(P,l+.34,f-.16,.28,.68,.3,R),s.box(P,l+.697,f-.16,.32,.095,.36,"#d7c9b4"),s.box(P,u-.36,f-.16,.28,.24,.34,h),d&&b!==0&&(b+a)%2===0&&pc(s,P-.49,l+.02,f-.47,.365,a%4),b===v)continue;const E=(o-.45)*((b+.5)/v-.5);if(d){const x=u-.52;if(x-.165>l+2.45){s.box(E,x,g+.03,1.28,.235,.063,"#3a322a");for(let C=-1;C<=1;C++)s.box(E,x+.082*C,g+.074,1.32,.039,.08,h)}}if(b===Math.floor(v/2)||c&&b%2===1){s.box(E,l+1.225,g+.044,1.67,2.45,.151,"#514339"),Ln(s,E,l+.01,g+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const C of[-1,1])s.box(E+C*.124,l+1.14,g+.154,.032,.188,.056,"#af9155");if(d){const C=f-.7;s.rod([E,u-.16,C],[E,u-.47,C],.014,.014,"#39382e",5),s.rod([E,u-.55,C],[E,u-.43,C],.179,.046,"#475142",10),s.bulb(E,u-.574,C,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(E,g+.48,1.03,.55,"#8e643d","solid",l+.023);for(const U of[-1,1])s.ground(E+.39*U,g+.48,.041,.54,"#443927","solid",l+.027)}const x=Math.max(1,Math.ceil(l/.18)-1);for(let C=1;C<=x;C++){const U=l*(1-C/(x+1));s.box(E,U/2,f+.12+C*.274,2.06,U,.287,[1.08,1.06,1.02],"cement",1.55),s.box(E,U-.016,f+.134+C*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(E,f+.23+x*.138,2.09,.29*x+.16,l)}else if(us(s,E,l+1.54,g+.02,Math.min(o/v-.6,2.04),1.66,h),d&&b%2===0){const x=l+.021,C=f-.52;for(const U of[-1,1]){const D=E+U*.59,N=C,G=s.at(D,N,.14*b),V=U===-1?"#9a5540":"#77543a";G.rod([0,x,0],[0,x+.247,0],.109,.163,V,9),G.rod([0,x+.212,0],[0,x+.26,0],.177,.177,"#b56f4d",9),G.bulb(0,x+.24,0,.16,.039,.16,"#332e20","solid",0);const z=.59+.126*Math.sin(b+a+U);for(let k=0;k<3;k++)G.at(0,0,k*Ie/3).face([-z*.66,x+.15,0],[z*.66,x+.15,0],[z*.66,x+.15+z,.035],[-z*.66,x+.15+z,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(d){s.box(0,u-.29,f-.13,o+.14,.22,.25,R);for(let P=-o/2;P<o/2;P+=.53)s.box(P,u-.235,f-m/2,.082,.124,m+.81,"#5d4b3a");const b=s.at(0,f+.4);b.rod([-o/2-.54,u-.133,0],[o/2+.56,u-.133,0],.054,.054,"#746d62"),b.rod([o/2-.15,0,-.51],[o/2-.15,u-.13,0],.051,.051,"#7a756e")}c||s.ground(0,f+1.37,o+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function ds(t,n,e,i,o,r=!1){const a=new ct(t,n,e);a.box(0,o/2-.03,0,i,o+.06,.32,"#6e695d");for(const s of[0,Ie])bt(a.at(0,0,s),0,0,.166,i,o,!0,[.916,.978,.93]);for(const s of[-1,1])bt(a.at(s*(i/2+.003),0,s*Ie/2),0,0,0,.324,o,!0,[.82,.865,.87]);r&&a.box(0,o,0,i+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,i,.326,o+.04)}function Km(){const t=-Math.atan2(19.354,111.79);ds(-3.156,nt(-3.156)+2.087,t,17.605,.473);for(let o=0;o<127;o++){const r=O(-11.34,5.44),a=O(.043,.111);Xe.bulb(r,O(.043,.427),nt(r)+1.94,a*1.27,a,.087,Gt(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}ds(-21.98,nt(-21.98)-2.93,t,11.53,.52,!0);const n=Ie/2-.132;for(const o of[.65,-101])for(const r of o===-101?[1,-1]:[1]){const a=new ct(Je(o)-2.547*r,o,n),s=o===-101?2.18:1.71;a.level=ba(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[o,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-o)/1.34);for(let s=0;s<a;s++){const c=o+(s+.5)/a*(r-o),f=Je(c)-3.18,d=Ie/2-Math.atan((Je(c-.56)-Je(c+.56))/1.12),l=new ct(f,c,d),u=(c<0?.917:.55)+O(-.018,.021),m=(r-o)*1.015/a;l.level=ba(f,c),l.box(0,u/2,0,m,u,.372,"#79694e"),bt(l,0,0,.194,m,u,!0,[.99,.931,.779]);for(let g=0;g<9;g++)l.bulb(O(-.57,.57),O(.085,u-.061),.17,O(.093,.173),O(.071,.121),.081,Gt(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);l.block(0,0,m,.401,u)}}for(let o=0;o<102;o++){const r=-14.6+.197*o,a=new ct(r,nt(r)-2.369,t);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),o%3===0&&a.bulb(0,.038,O(-.29,.27),.089,.057,.071,"#6e654c")}const e=new ct(-.594,-26.62,-.116);for(let o=0;o<40;o++){const r=(o-19.5)*.465;e.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let o=0;o<36;o++){const r=26.004+.38*o,a=Je(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+O(-.24,.24)),s=r<32?21.93:14.23,c=new ct((s+a)/2,r),f=(s-a)/2;c.face([-f,.016,-.19],[f,.016,-.19],[f,.016,.19],[-f,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[o,r]of[[9.38,10.26],[21.28,9.85]])new ct(13.73,o,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const i=new ct(-13.69,nt(-13.69)+2.43,t);for(const o of[-1.41,1.41])i.box(o,1.06,0,.38,2.12,.38,"#965338"),i.box(o,2.075,0,.54,.139,.52,"#815034"),i.box(o,2.207,0,.47,.135,.47,"#c99771"),i.block(o,0,.41,.41,2.3)}function Ym(){const t=new ct(-36,nt(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let e=0;e<12;e++){if(e===5)continue;const i=(e-5.5)*3.18;t.box(i,.31,0,3.18,.62,.19,"#777c70"),t.box(i,.807,0,3.18,.38,.169,n[e%5]),t.box(i,1.03,0,3.22,.07,.213,"#72795a"),t.box(i-1.54,.556,0,.175,1.11,.257,"#977155"),t.block(i,0,3.18,.18,1.08)}}function qm(){for(const t of Ws.slice(Xs)){if(hc(t))continue;const{x:n,z:e,w:i,d:o,yaw:r,id:a}=t,s=new ct(n,e,r),c=O(.16,.5),f=c+O(2.95,3.62),d=o/2,l=Math.min(o*.23,1.38),u=d-l;s.levelHouse(i,o,c);const m=Ge(Gt(mc),1.04);s.box(0,c/2,0,i+.19,c,o+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,i*1.52,o*1.5),bt(s,0,c,u,i,f-c,!1,Ge(m,.74)),bt(s.at(0,0,Ie),0,c,d,i,f-c,!1,m),Ln(s,0,c,u+.023,Math.min(1.55,i*.45),2.36,0);for(const g of[-1,1]){const _=s.at(g*i/2,-l/2,g*Ie/2);bt(_,0,c,0,o-l,f-c,!1,m),o>4.5&&Ln(_,0,c+.71,.026,1.48,1.49,1),i>5.5&&Ln(s,g*i*.304,c+.71,u+.027,Math.min(1.85,i*.236),1.49,1),s.box(g*(i/2-.21),f/2,d-.14,.19,f,.19,a%3===0?"#8e7250":"#e8ddc2")}Mr(s,f,i,o,Math.min(3.18,Math.min(i,o)*O(.21,.35)),Gt(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function jm(){Ws.slice(0,Xs).forEach(Xm),Ym(),Km(),Om()}function $m(){const t=[[-145,-111,-84,-51,-27,18,42,65,94,120,143].map(n=>[Je(n)-2.87,n]),[-117,-93,-63,-39].map(n=>[n,nt(n)+2.37])];for(const n of t)n.forEach(([e,i],o)=>{const r=new ct(e,i);r.post(0,0,.152,7.42,"#958d77",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),r.box(0,5.41,0,.38,.42,.33,"#5a5851");for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===t[1];if(o%2===1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),rc(s,1.852,0,c+.401)}if(o)for(let s=0;s<4;s++){const c=(s-1.5)*.264,f=s<3?7.03:5.43;r.box(c,f,0,.085,.196,.093,"#362f2e");const[d,l]=n[o-1];let u;for(let m=0;m<=7;m++){const g=m/7,_=[d+(e-d)*g+c,f-(s===3?3.8:2.17)*g*(1-g),l+(i-l)*g];u&&Xe.rod(u,_,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),u=_}}})}function gc(t,n,e,i){const[o,r]=vf(t,n,e);return[o,i-Qn(o,r),r]}function ps(t,n=!1){const e=Math.ceil((t.end-t.start)/(n?.45:1.19)),i=(o,r,a)=>gc(t,o,r,a);for(let o=0;o<e;o++){let m=function(h,p,M,S,v,w,R,b="solid",P=[1,1]){const[E,x]=u(h,p,M),[C,U]=u(S,v,w);Xe.face(E,x,U,C,R,b,P)};const r=t.start+(t.end-t.start)*o/e,a=t.start+(t.end-t.start)*(o+1)/e,s=n?1:Aa(t,r),c=n?1:Aa(t,a),f=n?.128:.184,d=-t.depth*.55*s+.012,l=-t.depth*.55*c+.012,u=(h,p,M)=>[i(r,h,p),i(a,h,M)],g=Ge("#233733",O(.81,1.07)),_=Ge("#5b7872",O(.82,1.15));if(m(-f,d,l,0,d+.004,l+.004,[g,g,_,_],"stream"),m(0,d+.004,l+.004,f,d,l,[_,_,g,g],"stream"),s*c>.5&&O()>.18){const h=r+O(.1,.7)*(a-r),p=d+(l-d)*(h-r)/(a-r)+.008;Xe.face(i(h,-f*.62,p),i(h+.013,-.01,p),i(h+.04,f*.47,p),null,"#8ba195")}if(!n)for(const h of[-1,1]){const p=.045+.006*Math.sin(r*.74+h),M=.045+.006*Math.sin(a*.74+h),S=O(.8,1.07),v=Ge([1.2,1.15,1.07],S),w=Ge([.48,.54,.38],S);m(h*.116,d-.07,l-.07,h*.302,p,M,[[.095,.12,.1],[.092,.11,.1],w,w],"cement",[.64,.29]),m(h*.302,p,M,h*.443,p-.007,M-.007,[w,w,v,v],"cement",[.69,.115]),m(h*.443,p-.007,M-.007,h*.48,-.042,-.042,[v,v,w,w],"cement",[.72,.09]),o%2===0&&Xe.face(i(r,h*.302,p+.002),i(r+.016,h*.302,p+.002),i(r+.018,h*.443,p-.004),i(r,h*.443,p-.004),"#524f41")}}}function Zm(){const t=Mt("stream");t.onBeforeCompile=n=>{n.uniforms.rainClock=cn.rainClock,n.uniforms.haze=cn.haze,n.vertexShader=`varying vec3 riverPos;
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
        #include <opaque_fragment>`)},gf.forEach(n=>ps(n)),ps({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t:e,half:i,grate:o}of _f){const r=e-i,a=e+i,s=(f,d,l)=>gc(n,f,d,l),c=(f,d,l,u,m,g,_="solid")=>Xe.face(s(f,l,m),s(d,l,m),s(d,u,m),s(f,u,m),g,_,[(d-f)/1.8,(u-l)/1.8]);if(o){for(const f of[-1,1])c(r,a,.237*f,.387*f,.065,"#302f29");for(let f=r;f<a;f+=.088)c(f,f+.038,-.354,.354,.072,"#706c5b"),Xe.face(s(f,-.354,.072),s(f,.354,.072),s(f,.354,.033),s(f,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(e-.012,e+.012,-.492,.492,.074,"#45453e");for(const f of[r,a])Xe.face(s(f,-.505,.072),s(f,.505,.072),s(f,.505,-.04),s(f,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function pt(t,n,e,i,o,r,a,s,c,f=0,d="foliage"){const l=new ct(t,e,r),u=s%2*.5,m=s<2?.5:0,g=Ge(c,s===0?.76:.48),_=Ge(c,1.19),h=f?2:1;for(let p=0;p<h;p++){const M=p/h,S=(p+1)/h,v=(b,P)=>[(b-.5)*i,n+P*o,f*(1-Math.abs(2*b-1))+P*a],w=u+.006+.488*M,R=u+.006+.488*S;l.face(v(M,0),v(S,0),v(S,1),v(M,1),[g,g,_,_],d,null,[[w,m+.006],[R,m+.006],[R,m+.494],[w,m+.494]])}}function Tt(t,n,e,i=!1,o=0){_h(t,n,e,i,o);const r=O(0,Ie),a=e*O(1.09,1.49);Ks(t,n,.334*a,o+e),o<.08&&e>.65&&Xe.ao(t,n,a*1.22,a*.95,.025);const s=i?[1.17,1.11,1.23]:Gt([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const f=r+c*Ie/2;pt(t,o-.056,n,a*.83,e*.81,f,O(-.26,.26)*e,i?2:3,Ge(s,.8),e>.95?.15*e:0)}}function Ki(t,n,e){ac(t,n,e,"banana",0),Po(t,n,e*.85,.75),Ks(t,n,e*.524,e);const i=O(0,Ie);for(let o=0;o<2;o++){const r=i+o*Ie/2,a=e*O(.81,1.13),s=e*O(.91,1.06),c=O(-.094,.094)*e;St(t,n)>18&&pt(t,0,n,a*.67,s*.8,r,c,1,[.87,.85,.78],.05*e)}Xe.rod([t,0,n],[t+.07,1.19,n],.125,.076,"#a59856",6,"palm"),Xe.ao(t,n,e*.77,e*.82),Xe.block(t,n,.21,.21,1.6)}function li(t,n,e,i=!0){const o=t+O(-.56,.56),r=n+O(-.6,.62),a=e*O(.34,.458),s=e*O(.017,.027)*(St(t,n)<26?.648:1);Po(o,r,e*.55,1.4);const c=Gt([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(Xe.rod([t,-.05,n],[o,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),Xe.block(t,n,s*1.87,s*1.87,a),i&&(Xe.ao(t,n,4.5,4.5),St(t,n)<32))for(let u=0;u<5;u++)Xe.rod([t+it(u*2.4)*s*2.84,.014,n+rt(u*2.4)*s*2.84],[t,s*3.8,n],.026,.121,"#574b35",5);const f=i?5:3,d=O()>.41,l=d?[.587,.61,.6]:[.861,.828,.786];for(let u=0;u<f;u++){const m=u*2.4,g=e*(u?O(.13,.269):.02),_=e*(u?O(.53,.74):.84),h=o+g*it(m),p=r+g*rt(m),M=e*O(.365,.514),S=.52+.2*it(u*7.91+t),v=a*S,w=v+(_-v)*.69,R=[t+(o-t)*S,v,n+(r-n)*S],b=[o+(h-o)*.68+.422*it(t+u*4.811),w,r+(p-r)*.59+.3*rt(n+u)],P=[.746,.648,.568];if(i&&St(t,n)<55){if(Xe.rod(R,b,s*.706,s*.39,P,6,"palm",1.56),Xe.rod(b,[h,_,p],s*.39,s*.085,P,5,"palm"),u%2===1){const x=[b[0]+.86*rt(m),w+1.07,b[2]-.62*it(m)];Xe.rod(b,x,s*.25,.023,P,4,"palm"),pt(x[0],x[1]-.77,x[2],M*.6,M*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else Xe.rod([o,a-.12,r],[h,_,p],s*.61,s*.115,P,4,"palm");const E=2;for(let x=0;x<E;x++){const C=m+x*Ie/E,U=M*O(-.18,.2),D=d||u===0;pt(h+U*it(C),_-.31*M,p+U*rt(C),M*(i?1.04:1.5),M*O(.83,1.22),C,O(-.38,.38)*M,D?u%2?1:3:0,D?Ge(l,O(.71,1.11)):Ge(c,.774),0,D?"fronds":"foliage")}}}function Jo(t,n,e){const i=O(-.13,.13)*e,o=O(-.11,.11)*e,r=t+i,a=n+o;Xe.block(t,n,.33,.33,e);const s=[t+i*.62,e*.56,n+o*.62];Xe.rod([t,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",e*.28),Xe.rod(s,[r,e,a],.16,.121,"#c1b7ae",8,"palm",e*.23);const c=Math.min(8.75,e*.79);ac(r,a,e+At(t,n)-At(r,a),"palm",c),Po(r,a,c*.68,.88);for(let f=0;f<3;f++){const d=Ie*f/3;pt(r,e-c*.32,a,c*.62,c*.61,d,0,0,[.62,.69,.56],0,"fronds")}for(let f=0;f<4;f++)Xe.bulb(r+it(f*2)*.17,e-.26,a+rt(f*2)*.15,.14,.185,.14,"#677142")}function hs(t,n,e){const i=e*.44;for(let o=0;o<4;o++){const r=t+O(-.31,.28),a=n+O(-.32,.31);Xe.rod([r,0,a],[r+O(-.13,.19),i+.28,a+.065],.025,.019,"#887557",4)}Tt(t,n,e-i,!1,i-.117),pt(t,i-.191,n,e*.64,e*.61,Ie*.44,.083,0,[.74,.87,.58],.117)}const on=(t,n)=>t>3.8&&t<8.4&&Math.abs(n-nt(t))<1.93||Qn(t,n)<-.05||t>0&&t<8.4&&n<-5.1&&n>-21||t>65&&t<75&&n<-459&&n>-476||n>26&&n<39.5&&t>Je(n)+2.3&&t<22;function er(t,n,e){Xe.rod([t,0,n],[t+.067,e*.82,n+.25],.059,.013,"#7d7355",5);for(let i=0;i<7;i++){const o=i*2.4,r=e*(.59+.059*i),a=t+.73*it(o),s=n+.71*rt(o);Xe.rod([t+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),pt(a,r-.27,s,1.46,.89,o,.1,0,[.77,.86,.54],.125)}Xe.block(t,n,.084,.094,e*.9)}function Qm(){const t=(e,i,o=1)=>!on(e,i)&&Ot(e,i)>o&&!Wt(e,i,Math.min(.97,o)),n=(e,i,o,r)=>{t(e,i,.39)&&r(e,i,o)};for(const[e,i,o]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(e,i,o,li);for(const[e,i,o]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(e,i,o,Jo);for(const[e,i,o]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(e,i,o,Ki);er(-3.61,nt(-3.61)-3.8,4.561),er(-1.52,nt(-1.52)-3.774,4.396);for(let e=0;e<26;e++){const i=O(-9.77,1.02),o=nt(i)-O(2.81,3.47);Tt(i,o,O(.26,.595))}for(let e=0;e<195;e++){const i=O(-11.84,1.28),o=nt(i)-O(2.83,4.621),r=O(.225,.61),a=O(0,Ie),s=.81+.19*it(1.86*i-.96*o);pt(i,-.035,o,r*1.68,r*s,a,.15*rt(e*2.4),2,[.51*s,.72*s,.62*s],.084,"meadow"),e%3===0&&pt(i,-.035,o,r*1.32,r*.83,a+Ie/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let e=0;e<26;e++){const i=O(-8.8,5.28);Tt(i,nt(i)+O(2.08,2.45),O(.57,1.126),!1,O(.186,.332))}for(const e of[-.33,1.23,1.91,2.84])Tt(e,nt(e)+2.16,O(.89,1.319),!0,.341);for(let e=-24;e<-21.4;e+=.776)Tt(Je(e)-4.64,e,O(1.46,2.227),!1,.345),Tt(Je(e)-3.59,e,O(.312,.688));for(let e=38;e<45;e+=.87)Tt(10.8,e,O(1.13,2.224));for(let e=0;e<11;e++)Tt(28+.64*e,31.235,O(1.05,2.244));er(11.49,26.256,4.47);for(let e=0;e<7;e++)Tt(4.44+.57*rt(e),-1.117+.85*it(e),1.157,!1,.129);for(let e=26.7;e<39.2;e+=.615)e>28.6&&e<36.7||Tt(Je(e)+4.293,e,.47);for(let e=-11.79;e<4.39;e+=.88)Tt(e,nt(e)+O(2.51,2.89),O(.91,1.53),!1,.358),e>-5&&hs(e,nt(e)+O(3.53,3.97),O(1.99,2.93));for(const e of[3.75,-3.79,-8.76])Tt(e,nt(e)+2.25,O(.71,1.255),!0,.326);for(let e=-18;e<5;e+=.773)(e<-6.19||e>2.15)&&Tt(e,nt(e)-O(3.81,4.07),O(.412,1.186)),e<3.3&&Tt(e,nt(e)-O(2.741,3.28),O(.23,.517));for(let e=-40;e<48;e+=.93)if((e<2.7||e>39.7||e>12.84&&e<17.561||e>19.5&&e<23.24)&&Tt(Je(e)+O(4.06,4.57),e,O(.766,1.39)),e<-27.4||e>-24.1&&e<-21.4||e>-.021&&e<35.3){const i=Je(e)-O(3.872,4.462);(e>0||e<-21.3)&&hs(i,e,e<0?O(1.67,2.173):O(2.05,2.76)),e>1.1&&Tt(Je(e)-3.461,e,O(.795,1.27),e<2,.381)}for(let e=-14;e<3;e+=.83)Tt(Je(e)+O(4.96,5.639),e,O(1.45,2.465));for(let e=0;e<176;e++){const i=O(-124,61),o=O(-123,124);!t(i,o,3.4)||i>-25&&i<26&&o>-42&&o<45||(e%4===0?Jo(i,o,O(8,15)):li(i,o,O(7,14),St(i,o)<78))}for(let e=0;e<82;e++){const i=e*2.4,o=O(113,144);t(it(i)*o,rt(i)*o,1.4)&&li(it(i)*o,rt(i)*o,O(10,19),!1)}for(const e of[!1,!0])for(let i=-107;i<(e?109:-16);i+=1.56)for(const o of[-1,1]){if(e&&i>-41&&i<47)continue;const r=e?Je(i)+o*O(3.44,6.37):i,a=e?i:nt(i)+o*O(2.43,5.41);if(!t(r,a,.74))continue;const s=O();s<.113?li(r,a,O(6.5,11.81)):s<.158?Jo(r,a,O(7,14)):s<.266?Ki(r,a,O(2.9,4.76)):s<.88&&Tt(r,a,O(.77,1.87),s<.321)}for(let e=-76;e<-38;e+=4.6)for(const i of[-1,1]){const o=nt(e)+i*3.05;t(e,o,.51)&&li(e,o,8.32+1.72*rt(e),!1),Tt(e,nt(e)+i*2.71,1.93)}for(let e=0;e<83;e++){const i=5-e*.365;for(const o of[-1,1]){const r=nt(i)+o*(1.702+.185*it(e*4.251+o));on(i,r)||pt(i,-.016,r,.384+.13*rt(e*5),.168+.08*it(e*2),Ie*(.4+.354*rt(e*7.6+o)),.015,2,[.48,.53,.45],0,"meadow")}}for(let e=0;e<1710;e++){const i=O()<.61,o=e<668?O(-21,5):i?O(-108,108):O(-110,4),r=Gt([-1,1])*(O(.13,1.73)+(i?2.25:1.24)),a=i?Je(o)+r:o,s=i?o:nt(o)+r;if(on(a,s)||Ot(a,s)<.13)continue;const c=O(.103,.387),f=O(0,Ie);pt(a,-.026,s,.47,c,f,.023,2,[.55,.7,.53],0,"meadow"),e<360&&pt(a,-.015,s,.51,c,f+Ie/2,0,2,[.51,.58,.47],0,"meadow")}for(const e of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const i of[-1,1]){const o=nt(e)+i*3.12;pt(e,0,o,6.81,6.62,Ie/2+.22*i,.4,0,[.7,.82,.73],0),pt(e,0,o,4.75,3.81,Ie/2-.27*i,.15,3,[.78,.8,.73],0)}}function Jm(){function t(i,o,r){const a=.017*r,s=O(0,Ie),c=O()>.78,f=r*(c?.54:.34),d=r*(c?.68:.85);Xe.rod([i,0,o],[i,f+.18*r,o],a,a*.62,[.79,.73,.65],5,"palm",r/4),Xe.block(i,o,a*1.9,a*1.9,f+.12*r),Xe.ao(i,o,3.1,3.1,.024);const l=c?0:Gt([1,3]),u=Ge([.61,.64,.57],O(.88,1.27));for(let m=0;m<3;m++)pt(i,f-r*.08,o,d,r-f,s+m*Ie/3,O(-.46,.46),l,u,0,"fronds");c||pt(i,f-r*.16,o,d*.77,r*.53,s+Ie*.57,.47,0,[.74,.81,.74])}function n(i,o){return o<-457&&o>-475&&Math.abs(i-70)<8?!1:St(i,o)>114&&St(i,o)<563&&!Wt(i,o,1.45)&&Ot(i,o)>1.5}for(let i=0;i<1300;i++){const o=O(-555,555),r=O(-555,555);n(o,r)&&(t(o,r,O(5.8,14.7)),i%4===0&&n(o+4,r+3)&&t(o+4,r+3,O(6,12)))}for(const{x:i,z:o,len:r,dx:a,dz:s,half:c}of pr)for(let f=.32;f<r;f+=O(.65,1.63)){const d=i+a*f/r,l=o+s*f/r;if(!(St(d,l)<106||St(d,l)>536))for(const u of[-1,1]){const m=v=>[d-s*v*u/r,l+a*v*u/r],[g,_]=m(c+O(.23,1.57));if(on(g,_)||Ot(g,_)<.15||Wt(g,_,.13))continue;const h=O(0,Ie);pt(g,-.01,_,O(.58,1.56),O(.15,.65),h,.18,2,[.6,.68,.54],0,"meadow");const[p,M]=m(c+O(2.2,5.67));if(!n(p,M))continue;const S=O();if(S<.066)t(p,M,O(6.7,13.5));else if(S<.087)Ki(p,M,O(3.5,4.8));else if(S<.36){const v=O(.77,1.84);for(let w=0;w<2;w++)pt(p,0,M,v*1.68,v,h+Ie*.5*w,.05,3,[.85,1,.87])}}}const e=new Set;for(const{x:i,z:o,dx:r,dz:a,len:s,half:c,idx:f}of pr)for(const d of[-1,1])for(let l=0;l<(f<2?5:4);l++){const u=[4.3,5.4,6.3,7.8,9.1][l];for(let m=O(.1,u);m<s;m+=u*O(.76,1.15)){const g=m/s,_=d*(c+[4.4,9.9,16.8,25.6,37][l]+O(-1.7,1.7))/s,h=i+r*g-a*_,p=o+a*g+r*_;if(St(h,p)>539||on(h,p)||Ot(h,p)<2.42||Wt(h,p,1.48)||h>-25&&h<23&&p>-32&&p<39&&l===0)continue;const M=Math.floor(h/3.88)*4096+Math.floor(p/3.88);if(e.has(M))continue;e.add(M);const S=O(6.9,12.4)+l*1.16;l<2&&O()<.26?Ki(h,p,O(3.2,5.6)):(t(h,p,S),St(h,p)<137&&Po(h,p,S*.45,.57));const v=l===0?3:2;for(let w=0;w<v;w++){const R=h+O(-2.41,2.41),b=p+O(-2.41,2.41);if(on(R,b)||Wt(R,b,.59)||Ot(R,b)<1.48)continue;const P=O(0,Ie),E=O(1.5,3.2)+.5*l,x=Ge([.73,.86,.73],O(.67,1.06)),C=Gt([0,1,3,3]);for(const U of[P,P+Ie/2])pt(R,-.067,b,E*1.45,E,U,.16,C,x,l===0?.16:0)}}}}function eg(){for(let t=-536;t<536;t+=9)for(let n=-536;n<536;n+=9){const e=t+O(-3.5,3.5),i=n+O(-3.5,3.5);if(St(e,i)>540||on(e,i)||Ot(e,i)<26||Wt(e,i,1.7))continue;const o=O(0,Ie),r=O(4.7,9.1),a=Ge([.63,.75,.68],O(.83,1.14)),s=O()<.31?1:0;for(const d of[o,o+Ie/2])pt(e,-.09,i,r*1.28,r,d,.27,s,a);const c=e+3.6,f=i+O(-4,4);if(!Wt(c,f,.64)&&!on(c,f))for(const d of[o,o+Ie/2])pt(c,-.075,f,5.3,r*.45,d,.19,3,[.71,.79,.69])}}function tg(){for(const[t,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let e=t;e<n;e+=.88)for(const i of[-1,1]){const o=Je(e)+i*O(3.57,4.42);on(o,e)||Wt(o,e,.48)||Ot(o,e)<1.08||(O()<.06?li(o,e,O(7.1,11.9),!1):O()<.09?Ki(o,e,O(2.69,4.7)):Tt(o,e,O(.72,1.85)))}}function ng(){tg();for(const{x:t,z:n,len:e,dx:i,dz:o,half:r}of pr){const a=Math.atan2(-o,i);for(let s=0;s<e;s+=O(1.27,2.37)){const c=t+i*s/e,f=n+o*s/e;if(St(c,f)>528)continue;const d=St(c,f)<132;for(const l of[-1,1]){const u=new ct(c,f,a),m=r+O(.23,.56),[g,_]=u.xz(0,m*l);if(on(g,_)||Ot(g,_)<.14||Wt(g,_,.18))continue;const h=O(.14,.54),p=O();if(p>.56&&Qn(...u.xz(0,l*(m+.48)))>-.025){const M=O(.68,1.56),S=m*l;u.face([-M*.55,.022,S+l*.54],[M*.5,.019,S+l*.47],[M*.36,.021,S-l*.21],[-M*.23,.019,S-l*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[M*.42,.41])}for(let M=0;M<(d?5:3);M++){const S=m+.53*M/3,[v,w]=u.xz(O(-.61,.61),l*S);if(on(v,w)||Ot(v,w)<.12||Wt(v,w,.17))continue;const[R,b]=u.xz(0,l*(S+.3)),[P,E]=u.xz(0,l*(S-.3));if(Qn(R,b)<-.025||Qn(P,E)<-.025)continue;const x=h*O(.67,1.28)*(M===0?.68:1),C=M>0&&p<.27;pt(v,-x*(C?.15:.061),w,x*(C?1.21:1.06),x*.71,a+O(-1.34,1.34),x*O(-.13,.12),C?2:1,Ge([.74,.79,.84],O(.53,.99)),0,"verge")}if(p>.83){const[M,S]=u.xz(0,l*O(r+1.26,r+2.27));if(on(M,S)||Ot(M,S)<.95||Wt(M,S,.79))continue;const v=O(.94,2.12);Xe.ao(M,S,v*.87,v*.83,.022);for(let w=0;w<2;w++)pt(M,-.099*v,S,v,v,a+w*Ie*.5,.08,3,[.52,.64,.67],.06,"verge")}if(d&&p>.4)for(let M=0;M<5;M++){const S=O(-.9,.91),v=l*(r+O(-.29,.26)),w=u.at(S,v,O(0,Ie)),R=O(.03,.097),b=Gt(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);w.face([-R,.047,0],[0,.048,.48*R],[R,.054,0],[.15*R,.053,-.31*R],[b,b,Ge(b,.63),Ge(b,.48)],"leaf")}}}}}function ig(t){const n=new at(new It(490,64,42),new Nt({map:Ht("kloofendal_48d_partly_cloudy_puresky"),side:jt,fog:!1,depthWrite:!1,color:new we(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,t.add(n),t.background=new we(10935802),t.fog=new Ys(13161421,31,103),Mt("far",{fog:!1},!0),xf.ridges.forEach((e,i)=>{const o=326-i*53;let r;for(let a=0;a<=e.length;a++){const s=tn*a/e.length,c=it(s)*o,f=-rt(s)*o,d=e[a%e.length]*o/1e4-At(c,f),l=[[c,-95-At(c,f),f],[c,d,f]];if(r){const u=["#a7bac8","#849eac","#678b86"][i],m=e[(a+1)%e.length]-e[(a+e.length-1)%e.length],g=Ge(u,1+Math.max(-.11,Math.min(.11,m*.0016)));Xe.face(r[0],l[0],l[1],r[1],["#f2f0dc","#f2f0dc",g,g],"far")}r=l}}),n}function og({path:t,width:n},e){const i=n/2;let o=0,r;const a=t.slice(1).map(([m,g],_)=>{const[h,p]=t[_],M=St(m-h,g-p);return{x:(p-g)/M,z:(m-h)/M,len:M}}),s=e===0?.34:.52,c=[-i-s,-i,-i+.135,-i*.69,-i*.52,-i*.32,0,i*.34,i*.52,i*.69,i-.135,i,i+s],f=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],d=e===0?.042:e===1?.039:.034-e*34e-5,l=e===1?[1.85,1.623,1.392]:[1.395,1.333,1.227];let u=19;for(let m=0;m<a.length;m++){const[g,_]=t[m],h=a[m],p=Math.ceil(h.len/(e===1?.38:e===0?.89:1.89));for(let M=m?1:0;M<=p;M++){const S=M/p,v=o+h.len*S;let w=h.x,R=h.z;if(M===p&&a[m+1]){const U=a[m+1],D=Math.max(.8,1+h.x*U.x+h.z*U.z);w=(w+U.x)/D,R=(R+U.z)/D}const b=g+h.z*h.len*S,P=_-h.x*h.len*S,E=Af(e,i,b,P),x=(U,D=0,N=d)=>[b+w*U+h.z*D,N-bf(e,U,E),P+R*U-h.x*D],C=c.map((U,D)=>{const N=D<=2||D>=10,G=D===0||D===12,V=U+(E-i)*Math.max(-1,Math.min(1,U/i))+O(-1,1)*(G?.064:N?.024:.031)+.023*it(v*.91+D*.065)+(G?Math.sign(U)*.056*rt(v*.57+D):0),z=(.98+.055*it(.86*v+U)+.041*rt(v*.36-U*3.9)+O(-.034,.034))*f[D];return{u:V,l:v,point:x(V),color:Ge(l,z)}});if(r)for(let U=0;U<C.length-1;U++){const D=U===0||U===C.length-2,N=[r[U],r[U+1],C[U+1],C[U]],G=N.map(({point:[z,k,Q]})=>[z,D?.016:k,Q]),V=D?2.2:5.6;Xe.face(...G,N.map(z=>D?Ge([1.32,1.13,.97],O(.94,1.05)):z.color),D?"gravel":"asphalt",null,N.map(z=>[z.u/V,z.l/V]))}if(r&&St(b,P)<121)for(const U of[-1,1]){const D=U*E;for(let N=0;N<7;N++){const G=-N*h.len/(p*7),V=O(.02,.105),z=D+U*(.032*it(v*5.73+N)+O(-.034,.03)),k=z-U*V,Q=z+U*O(.02,.15);Xe.face(x(k,G,d+.002),x(Q,G+.08,d+.002),x(Q,G-.179,d+.002),x(z,G-.084,d+.002),Ge([.82,.76,.64],O(.8,1.38)),"gravel",[.13,.162])}}if(O()<(e===0?.021:.105)&&M>0){let U=O(-.72,.72)*i,D=-.65;const N=O(-.4,.4);for(let G=0;G<10;G++){const V=Math.min(i-.07,Math.max(-i+.07,U+O(-.126,.13)+N*.23)),z=D+O(.055,.214),k=O(.003,.014);Xe.face(x(U-k,D,d+.002),x(U+k,D,d+.002),x(V+k,z,d+.002),x(V-k,z,d+.002),"#383839","cracks"),U=V,D=z}}if(e<2||M%2===0)for(let U=0;U<(e<2?5:2);U++){const D=(O()>.5?-1:1)*(i+O(-.22,.58)),[N,G,V]=x(D,O(-.54,.54),d+.008),z=O(.008,.046);Ot(N,V)<-.28||Xe.face([N-z,G,V],[N,G+.005,V+z*.6],[N+z,G,V-z*.55],null,Gt(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(v>u&&(u=v+36,St(b,P)>137)){const[U,,D]=x(E+1.42);if(Ot(U,D)>.28&&!Wt(U,D,.4)){const N=new ct(U,D,Math.atan2(-h.x,-h.z));N.post(0,0,.102,6.2,"#928473",6),N.block(0,0,.19,.19,6.2),N.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),N.box(0,5.99,1.8,.43,.12,.62,"#494b49"),rc(N,0,1.8,5.9)}}r=C}o+=h.len}}function rg(t){const e=56/ko;for(let i=-$i;i<$i;i+=56)for(let o=-$i;o<$i;o+=56){if(St(i+56/2,o+56/2)>697)continue;const r=[],a=[],s=[],c=[],f=[];for(let u=0;u<=e;u++)for(let m=0;m<=e;m++){const g=i+m*ko,_=o+u*ko,h=Mo(g,_),p=1/Math.hypot(h.x,1,h.z),M=.86+.14*rt(.123*g+.059*_)+.06*it(.33*_)*it(.22*g);r.push(g,At(g,_),_),a.push(1.18*M,1.33*M,.97*M),s.push(g/6.08,-_/6.08),f.push(-h.x*p,p,-h.z*p);const S=m+u*(e+1);m<e&&u<e&&!Tf(g,_)&&c.push(S,S+e+1,S+1,S+e+1,S+e+2,S+1)}const d=new gn;for(const[u,m,g]of[["position",r,3],["normal",f,3],["color",a,3],["uv",s,2]])d.setAttribute(u,new Zn(m,g));d.setIndex(c),d.computeBoundingSphere();const l=new at(d,dt.grass);l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.name="grass",t.add(l),Kn.push([l,"grass"])}}function ag(t){Mt("cracks"),rg(t);const n=new Map;for(const{x:i,z:o,n:r,step:a}of Mf){const s=Math.floor(i/16)*2048+Math.floor(o/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:f,uv:d,index:l}=n.get(s),u=c.length/3;for(let m=0;m<=r;m++)for(let g=0;g<=r;g++){const _=i+g*a,h=o+m*a,p=Qn(_,h),M=Math.min(1,-Math.min(0,p)*4),S=Math.min(1,Math.max(0,p)*2);c.push(_,At(_,h),h),d.push(_/6.08,-h/6.08);const v=.86+.14*rt(.123*_+.059*h)+.06*it(.33*h)*it(.22*_);f.push(v*(1.18-M*.94+S*.14),v*(1.33-M*.94-S*.26),v*(.97-M*.56-S*.06));const w=u+m*(r+1)+g;g<r&&m<r&&l.push(w,w+r+1,w+1,w+r+1,w+r+2,w+1)}}for(const{v:i,color:o,uv:r,index:a}of n.values()){const s=new gn;for(const[f,d,l]of[["position",i,3],["color",o,3],["uv",r,2]])s.setAttribute(f,new Zn(d,l));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new at(s,dt.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",t.add(c),Kn.push([c,"grass"])}Ef.forEach(og);const e=Math.ceil(Ho*tn/2.32);for(let i=0;i<e;i++){const o=i*tn/e;new ct((Ho-.18)*it(o),(Ho-.18)*rt(o),o).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function sg(t,n,e){const i=new Sf(15199999,15850176,1.26),o=new Rr(16773082,3.15);t.add(i,o,o.target),o.castShadow=!0;const r=19;Object.assign(o.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),o.shadow.mapSize.setScalar(1024),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-25e-5,o.shadow.normalBias=.025,o.shadow.radius=2,n.shadowMap.type=Ar,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,f,d,l=!1)=>{i.color.copy(d.ambient),i.groundColor.copy(d.ground),i.intensity=d.hemi,o.color.copy(d.sun),o.intensity=d.power,!(!l&&St(c-a,f-s)<5)&&(a=c,s=f,o.position.set(c,At(c,f),f).addScaledVector(d.dir,57),o.target.position.set(c,At(c,f),f),n.shadowMap.needsUpdate=!0)}}function cg(t,n=Kt.maps,e=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":t?e?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function ms(t){return t===401||t===403||t===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":t===429?"Kuota Google Maps habis.":t===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function lg(t,n,e,i,o){const r=()=>new Promise(j=>requestAnimationFrame(()=>j())),a=async j=>{i(j),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),f=c?.getExtension("WEBGL_debug_renderer_info"),d=f&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const l=d&&Kt.maps.source!=="google"?null:t.getContext("webgl2",s),u=l?new dh({canvas:t,context:l,...s}):null,m=u??(await Ra(async()=>{const{software:j}=await import("./cpu-BNx-8k7u.js");return{software:j}},__vite__mapDeps([0,1,2]),import.meta.url)).software(t),g=new Rf,_=new qn(55,1,.045,650);await a("Membentuk jalan dan permukaan tanah…"),wf();const h=ig(g),p=sg(g,m);ag(g),ri(10876),Zm(),Bn(g),await a("Menempatkan bangunan dan penghalang…"),ri(126483),jm(),$m(),bm(),Bn(g),ri(84679),await a("Menata pohon pisang, kelapa dan semak…"),Qm(),Bn(g),await a("Menyiapkan jalan dan rumah hingga 500 m…"),ri(81481),qm(),Bn(g),await a("Menyiapkan kebun dan lampu jalan…"),ri(42361),Jm(),Bn(g),await a("Merapikan bahu jalan dan rumput…"),ng(),Bn(g),ri(19771),eg(),Bn(g),Nh(Kn);const M=Pm(g,h,p,u),S=Sh(g,u),v=Cf(u),w=Am(u,g,h),R=Kn.filter(([,j])=>j==="far").map(([j])=>j);await a("Memuat karakter dan animasi…");const b=await Mm(),P=Lh(g,b.pedestrian);g.add(b.root);const E=g.children.find(j=>j instanceof Rr);let x=1,C=60,U=1/0,D=1/0,N=-1,G=!1,V=0,z=0;const k=matchMedia("(prefers-reduced-motion: reduce)");function Q(){const j=_.aspect<=1,be=!G&&n.portrait?j?47:33:G?j?77:Math.min(76,360/Math.PI*Math.atan(1.072/_.aspect)):n.firstPerson?(j?81:69)+(n.zoom-Kt.camera.distance)*5:j?64:55;_.fov!==be&&(_.fov=be,_.updateProjectionMatrix())}let re=Kt.reference.junction,xe=Kt.reference.heading,Se=Kt.reference.tilt;function We(j,be){G&&(xe-=j*.13,Se=Math.max(-62,Math.min(64,Se+be*.117)))}function K(j,be=Kt.reference){re=be.junction,xe=be.heading,Se=be.tilt,G=j,U=1/0,te()}function te(){const j=t.clientWidth||innerWidth,be=t.clientHeight||innerHeight;_.aspect=j/be,Q(),_.updateProjectionMatrix();const ae=Kt.quality[e];"setMotionBudget"in m&&m.setMotionBudget(e==="Tinggi"?282e3:e==="Sedang"?76e3:73500);const y=u&&ur.natural?Math.min(devicePixelRatio,Math.max(ae.ratio,1.13)):x,T=u&&e==="Tinggi"&&j>=1920?8294400:ae.pixels;m.setPixelRatio(Math.min(y,Math.sqrt(T/(j*be)))),m.setSize(j,be,!1)}function le(j){U=1/0,e=j;const be=Kt.quality[j];if(x=Math.min(devicePixelRatio,be.ratio),C=u?be.detail:Math.min(be.detail,36),u){for(const[y,T]of Object.entries({roof:.023,cement:.009,palm:.016,teras:.006,gravel:.014})){const H=Reflect.get(dt,y);H.bumpMap=j==="Rendah"?null:H.map,H.bumpScale=T}const ae=E.shadow;ae.map?.dispose(),ae.map=null,ae.mapSize.setScalar(be.shadow||512),u.shadowMap.enabled=!0,u.shadowMap.type=j==="Rendah"?Tr:Ar,u.shadowMap.needsUpdate=!0,g.traverse(y=>{y instanceof at&&(y.material.needsUpdate=!0)})}g.fog instanceof Ys&&(g.fog.far=j==="Rendah"?98:j==="Sedang"?122:139),te()}le(e),addEventListener("resize",te);const oe=Kn.filter(([,j])=>j!=="far");function Y(j){if(!(Math.hypot(U-j.x,D-j.z)<2)){U=j.x,D=j.z;for(const[be,ae]of oe){const y=be.geometry.boundingSphere,T=ae==="verge"||ae==="litter"?Math.min(C,u?e==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(ae)?C:u?e==="Rendah"?98:e==="Sedang"?122:146:91;be.visible=Math.hypot(y.center.x-j.x,y.center.z-j.z)<T+y.radius}}}let fe;const me=cg(!!u,Kt.maps,navigator.onLine);function Be(j){g.add(b.root),fe?.dispose(),fe=void 0,o(j+" Menggunakan rekonstruksi.")}if(me)Be(me);else if(Kt.maps.source==="google"&&u){await a("Menghubungkan Google Maps…");try{fe=(await Ra(async()=>{const{createStream:j}=await import("./tiles-34JzM2kw.js");return{createStream:j}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(u,_,i),fe.scene.add(b.root)}catch{Be(ms())}}const Ne=()=>{fe&&Be("Koneksi terputus.")};addEventListener("offline",Ne);let Ae=0,L=0;function ot(j,be){Q();const ae=G?re:n;if(b.root.visible=!G,G){const T=xe*Math.PI/180;_.position.set(ae.x,Bt(ae.x,ae.z)+2.26,ae.z),_.lookAt(ae.x+Math.sin(T),_.position.y+Math.tan(Se*Math.PI/180),ae.z-Math.cos(T))}else if(n.portrait){b.update(n,j,!1);const T=n.facing+n.orbit,H=n.y+(n.riding?1.628:1.596),$=n.portraitZoom;_.position.set(n.x+Math.sin(T)*$,H+n.portraitTilt*$,n.z-Math.cos(T)*$),_.lookAt(n.x,H,n.z)}else if(n.firstPerson){V=n.stride*Math.PI*2,z+=(Math.min(1,n.speed/1.55)-z)*(1-Math.exp(-16*j));const T=n.eyePose(V,k.matches||z<.01?0:z);_.position.set(T.x,T.y,T.z),_.lookAt(T.tx,T.ty,T.tz),b.update(n,j,!0)}else{const T=n.camera(j,_.aspect);if(_.position.set(T.x,T.y,T.z),!k.matches&&!T.hide){const H=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),$=n.stride*Math.PI*2,ee=.024*Math.sin($)*H+(n.cinema?.008*Math.sin(be*2.83):0);_.position.x+=Math.cos(n.lookYaw)*ee,_.position.z+=Math.sin(n.lookYaw)*ee,_.position.y+=.019*H*Math.sin(2*$)+(n.cinema?.008*Math.sin(be*2.1):0)}_.lookAt(T.tx,T.target,T.tz),b.update(n,j,T.hide)}if(fe){try{if(fe.update())return m.render(fe.scene,_),!0}catch(T){Be(T instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(T.message)?T.message:ms())}if(fe)return!1}Y(ae);for(const T of R)T.position.copy(_.position),T.updateMatrix();_.updateMatrixWorld();const y=M(ae,_,be,e,G);return S(ae,be,y,e),P(n,_,j,y,G),b.shadows(y.dir,y.shadow,y.day),u&&e!=="Rendah"&&be-N>(e==="Tinggi"?.1:.24)&&(u.shadowMap.needsUpdate=!0,N=be),h.position.copy(_.position),w.update(_,y,be,e,x),v&&ur.natural?v.draw(g,_,y,e,x,k.matches?0:n.turning):m.render(g,_),!G&&n.speed>.15&&(Ae+=j,L++,Ae>2.4&&(u&&L/Ae>46&&x<Math.min(Kt.quality[e].ratio,devicePixelRatio)?(x=Math.min(Kt.quality[e].ratio,devicePixelRatio,x+.08),te()):u&&L/Ae<27&&x>.64&&(x=Math.max(.64,x*.84),te()),Ae=0,L=0)),!0}await a("Memeriksa material dan jalur awal…");let Pe;const He=await Promise.race([Promise.all(Js).then(()=>!0),new Promise(j=>Pe=window.setTimeout(()=>j(!1),9500))]);for(clearTimeout(Pe),(!He||ec.length)&&o("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!ot(.016,0);)await r();return n.ready(),{draw:ot,studyView:K,panStudy:We,change:le,get mode(){return fe?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return fe?.credits()},backend:u?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:j}=yf();return{blocked:j,obstacles:Pf.length,ground:Bt(n.x,n.z)}},dispose(){removeEventListener("resize",te),removeEventListener("offline",Ne),b.dispose(),g.add(b.root),fe?.dispose(),g.traverse(j=>{(j instanceof at||j instanceof wr)&&(j.geometry.dispose(),j.material.map?.dispose(),j.material.normalMap?.dispose(),j.material.roughnessMap?.dispose(),j.material.dispose())}),Kn.length=0,v?.dispose(),w.dispose(),E.shadow.dispose(),u?.dispose(),g.clear()}}}const dg=Object.freeze(Object.defineProperty({__proto__:null,createWorld:lg},Symbol.toStringTag,{value:"Module"}));export{Hh as G,dh as W,ug as e,ms as m,dg as w};
