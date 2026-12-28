const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-CYEZ1l2a.js","./index-B4mKOg1P.js","./index-mqpV95tA.css","./tiles--jgnzSsB.js"])))=>i.map(i=>d[i]);
import{c as Ql,N as ho,S as no,C as Re,R as Jl,V as Jt,w as er,M as On,F as Ic,W as Ho,a as Pt,L as Po,H as br,U as zo,D as ht,B as fn,b as ri,t as ef,d as tf,e as Me,f as un,p as nf,g as of,E as rf,h as Bt,P as Oo,A as af,i as Cr,j as eo,k as dr,l as Ca,m as Di,n as Ii,o as Nc,q as sf,r as Co,s as pr,u as cf,v as lf,x as mi,O as ff,y as uf,z as df,G as pf,I as hf,J as mf,K as gf,Q as _f,T as vf,X as xf,Y as Mf,Z as Sf,_ as Ef,$ as bf,a0 as Tf,a1 as Oc,a2 as Fc,a3 as Ni,a4 as tr,a5 as to,a6 as Ei,a7 as Bc,a8 as Fo,a9 as Af,aa as Rf,ab as wf,ac as Cf,ad as Gc,ae as yf,af as Pf,ag as Lf,ah as kc,ai as rt,aj as Hc,ak as zc,al as Uf,am as oo,an as jt,ao as Yt,ap as at,aq as ya,ar as Bo,as as Kn,at as hr,au as Vc,av as Wc,aw as mr,ax as Fn,ay as Df,az as If,aA as Nf,aB as Xc,aC as Lo,aD as Of,aE as Ff,aF as Bf,aG as Kc,aH as Gf,aI as Yc,aJ as jc,aK as yr,aL as Pr,aM as Lr,aN as Ur,aO as vt,aP as $a,aQ as Za,aR as Qa,aS as Ja,aT as es,aU as ts,aV as ns,aW as os,aX as is,aY as rs,aZ as as,a_ as ss,a$ as cs,b0 as ls,b1 as fs,b2 as us,b3 as ds,b4 as ps,b5 as hs,b6 as ms,b7 as gs,b8 as Dr,b9 as _s,ba as vs,bb as kf,bc as xs,bd as Ms,be as Ss,bf as ea,bg as ta,bh as na,bi as oa,bj as ia,bk as ra,bl as aa,bm as Hf,bn as Es,bo as zf,bp as nr,bq as Vf,br as bs,bs as Ts,bt as gr,bu as sa,bv as ca,bw as Wf,bx as qc,by as Xf,bz as Tr,bA as Kf,bB as Yf,bC as $c,bD as ui,bE as As,bF as Pa,bG as Rs,bH as Zc,bI as Oi,bJ as ai,bK as Qc,bL as Ft,bM as jf,bN as qf,bO as $f,bP as ws,bQ as Qt,bR as Zf,bS as La,bT as Qf,bU as Jf,bV as eu,bW as tu,bX as nu,bY as ou,bZ as iu,b_ as ru,b$ as au,c0 as su,c1 as cu,c2 as lu,c3 as fu,c4 as uu,c5 as du,c6 as Ua,c7 as co,c8 as In,c9 as Qe,ca as ye,cb as Nt,cc as Lt,cd as lt,ce as en,cf as qo,cg as an,ch as $n,ci as tn,cj as Nn,ck as pu,cl as Jc,cm as el,cn as di,co as or,cp as hu,cq as hn,cr as Yn,cs as Zn,ct as Cs,cu as Ao,cv as bi,cw as Pn,cx as Qn,cy as yn,cz as mu,cA as gu,cB as _u,cC as vu,cD as xu,cE as Mu,cF as Mn,cG as Su,cH as Eu,cI as pt,cJ as bu,cK as la,cL as tl,cM as Fi,cN as si,cO as nl,cP as Xt,cQ as Ze,cR as fa,cS as ys,cT as zn,cU as Sn,cV as wi,cW as Tu,cX as Ci,cY as ol,cZ as Vn,c_ as Au,c$ as ua,d0 as Da,d1 as Ru,d2 as wu,d3 as il,d4 as Cu,d5 as yu,d6 as Pu,d7 as Ir,d8 as Lu,d9 as Uu,da as Du,db as Ia,dc as Iu,dd as Nu,de as Ou,df as Fu,dg as rl,dh as Bu,di as Gu,dj as al,dk as ku,dl as Ps,dm as Ls,dn as Us,dp as Hu,dq as zu,dr as Vu,ds as Na,dt as Wu,du as Xu,dv as Ds,dw as Vi,dx as Ku,dy as sl,dz as Yu,dA as ju,dB as qu,dC as cl,dD as ll,dE as bt,dF as Is,dG as $u,dH as lo,dI as Ns,dJ as fl,dK as ul,dL as _r,dM as dl,dN as da,dO as Zu,dP as Qu,dQ as Ju,dR as Os,dS as ed,dT as pa,dU as pl,dV as ha,dW as td,dX as nd,dY as Fs,dZ as od,d_ as gi,d$ as Wi,e0 as id,e1 as Nr,e2 as rd,e3 as ad,e4 as gn,e5 as Bs,e6 as sd,e7 as cd,e8 as ld,e9 as fd,ea as ud,eb as dd,ec as pd,ed as hd,ee as Or}from"./index-B4mKOg1P.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hl(){let e=null,n=!1,t=null,o=null;function i(r,a){t(r,a),o=e.requestAnimationFrame(i)}return{start:function(){n!==!0&&t!==null&&(o=e.requestAnimationFrame(i),n=!0)},stop:function(){e.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function md(e){const n=new WeakMap;function t(s,c){const f=s.array,d=s.usage,l=f.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,f,d),s.onUploadCallback();let m;if(f instanceof Float32Array)m=e.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=e.SHORT;else if(f instanceof Uint32Array)m=e.UNSIGNED_INT;else if(f instanceof Int32Array)m=e.INT;else if(f instanceof Int8Array)m=e.BYTE;else if(f instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:l}}function o(s,c,f){const d=c.array,l=c.updateRanges;if(e.bindBuffer(f,s),l.length===0)e.bufferSubData(f,0,d);else{l.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<l.length;m++){const g=l[u],_=l[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,l[u]=_)}l.length=u+1;for(let m=0,g=l.length;m<g;m++){const _=l[m];e.bufferSubData(f,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=n.get(s);(!d||d.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,t(s,c));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(f.buffer,s,c),f.version=s.version}}return{get:i,remove:r,update:a}}var gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Pd=`#ifdef USE_BUMPMAP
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Tp=`#define DISTANCE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#define LAMBERT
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
}`,Up=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,zp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Kp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:gd,alphahash_pars_fragment:_d,alphamap_fragment:vd,alphamap_pars_fragment:xd,alphatest_fragment:Md,alphatest_pars_fragment:Sd,aomap_fragment:Ed,aomap_pars_fragment:bd,batching_pars_vertex:Td,batching_vertex:Ad,begin_vertex:Rd,beginnormal_vertex:wd,bsdfs:Cd,iridescence_fragment:yd,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Id,color_fragment:Nd,color_pars_fragment:Od,color_pars_vertex:Fd,color_vertex:Bd,common:Gd,cube_uv_reflection_fragment:kd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:zd,displacementmap_vertex:Vd,emissivemap_fragment:Wd,emissivemap_pars_fragment:Xd,colorspace_fragment:Kd,colorspace_pars_fragment:Yd,envmap_fragment:jd,envmap_common_pars_fragment:qd,envmap_pars_fragment:$d,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:c0,envmap_vertex:Qd,fog_vertex:Jd,fog_pars_vertex:e0,fog_fragment:t0,fog_pars_fragment:n0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:i0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:s0,lights_toon_fragment:l0,lights_toon_pars_fragment:f0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:h0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:_0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:E0,map_pars_fragment:b0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:w0,morphinstance_vertex:C0,morphcolor_vertex:y0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:U0,normal_fragment_begin:D0,normal_fragment_maps:I0,normal_pars_fragment:N0,normal_pars_vertex:O0,normal_vertex:F0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:z0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:K0,dithering_fragment:Y0,dithering_pars_fragment:j0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:Q0,shadowmap_vertex:J0,shadowmask_pars_fragment:ep,skinbase_vertex:tp,skinning_pars_vertex:np,skinning_vertex:op,skinnormal_vertex:ip,specularmap_fragment:rp,specularmap_pars_fragment:ap,tonemapping_fragment:sp,tonemapping_pars_fragment:cp,transmission_fragment:lp,transmission_pars_fragment:fp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:pp,worldpos_vertex:hp,background_vert:mp,background_frag:gp,backgroundCube_vert:_p,backgroundCube_frag:vp,cube_vert:xp,cube_frag:Mp,depth_vert:Sp,depth_frag:Ep,distanceRGBA_vert:bp,distanceRGBA_frag:Tp,equirect_vert:Ap,equirect_frag:Rp,linedashed_vert:wp,linedashed_frag:Cp,meshbasic_vert:yp,meshbasic_frag:Pp,meshlambert_vert:Lp,meshlambert_frag:Up,meshmatcap_vert:Dp,meshmatcap_frag:Ip,meshnormal_vert:Np,meshnormal_frag:Op,meshphong_vert:Fp,meshphong_frag:Bp,meshphysical_vert:Gp,meshphysical_frag:kp,meshtoon_vert:Hp,meshtoon_frag:zp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:Kp,sprite_vert:Yp,sprite_frag:jp},he={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Gn={basic:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Qt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Qt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Qt([he.points,he.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Qt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Qt([he.common,he.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Qt([he.sprite,he.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Qt([he.common,he.displacementmap,{referencePosition:{value:new Me},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Qt([he.lights,he.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Gn.physical={uniforms:Qt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Xi={r:0,b:0,g:0},vo=new Pa,qp=new On;function $p(e,n,t,o,i,r,a){const s=new Re(0);let c=r===!0?0:1,f,d,l=null,u=0,m=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:n).get(x)),x}function _(v){let x=!1;const A=g(v);A===null?h(s,c):A&&A.isColor&&(h(A,1),x=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?o.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&o.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(v,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Tr)?(d===void 0&&(d=new at(new ui(1,1,1),new oo({name:"BackgroundCubeMaterial",uniforms:As(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),vo.copy(x.backgroundRotation),vo.x*=-1,vo.y*=-1,vo.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(vo.y*=-1,vo.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(vo)),d.material.toneMapped=Pt.getTransfer(A.colorSpace)!==vt,(l!==A||u!==A.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,l=A,u=A.version,m=e.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new at(new Fn(2,2),new oo({name:"BackgroundMaterial",uniforms:As(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.toneMapped=Pt.getTransfer(A.colorSpace)!==vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(l!==A||u!==A.version||m!==e.toneMapping)&&(f.material.needsUpdate=!0,l=A,u=A.version,m=e.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null))}function h(v,x){v.getRGB(Xi,$c(e)),o.buffers.color.setClear(Xi.r,Xi.g,Xi.b,x,a)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(v,x=1){s.set(v),c=x,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,h(s,c)},render:_,addToRenderList:p,dispose:E}}function Zp(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),o={},i=u(null);let r=i,a=!1;function s(T,R,y,U,D){let I=!1;const O=l(U,y,R);r!==O&&(r=O,f(r.object)),I=m(T,U,y,D),I&&g(T,U,y,D),D!==null&&n.update(D,e.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(T,R,y,U),D!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(D).buffer))}function c(){return e.createVertexArray()}function f(T){return e.bindVertexArray(T)}function d(T){return e.deleteVertexArray(T)}function l(T,R,y){const U=y.wireframe===!0;let D=o[T.id];D===void 0&&(D={},o[T.id]=D);let I=D[R.id];I===void 0&&(I={},D[R.id]=I);let O=I[U];return O===void 0&&(O=u(c()),I[U]=O),O}function u(T){const R=[],y=[],U=[];for(let D=0;D<t;D++)R[D]=0,y[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:y,attributeDivisors:U,object:T,attributes:{},index:null}}function m(T,R,y,U){const D=r.attributes,I=R.attributes;let O=0;const B=y.getAttributes();for(const F in B)if(B[F].location>=0){const ne=D[F];let ae=I[F];if(ae===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(T,R,y,U){const D={},I=R.attributes;let O=0;const B=y.getAttributes();for(const F in B)if(B[F].location>=0){let ne=I[F];ne===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor));const ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),D[F]=ae,O++}r.attributes=D,r.attributesNum=O,r.index=U}function _(){const T=r.newAttributes;for(let R=0,y=T.length;R<y;R++)T[R]=0}function p(T){h(T,0)}function h(T,R){const y=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;y[T]=1,U[T]===0&&(e.enableVertexAttribArray(T),U[T]=1),D[T]!==R&&(e.vertexAttribDivisor(T,R),D[T]=R)}function E(){const T=r.newAttributes,R=r.enabledAttributes;for(let y=0,U=R.length;y<U;y++)R[y]!==T[y]&&(e.disableVertexAttribArray(y),R[y]=0)}function v(T,R,y,U,D,I,O){O===!0?e.vertexAttribIPointer(T,R,y,D,I):e.vertexAttribPointer(T,R,y,U,D,I)}function x(T,R,y,U){_();const D=U.attributes,I=y.getAttributes(),O=R.defaultAttributeValues;for(const B in I){const F=I[B];if(F.location>=0){let X=D[B];if(X===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),X!==void 0){const ne=X.normalized,ae=X.itemSize,se=n.get(X);if(se===void 0)continue;const Se=se.buffer,H=se.type,J=se.bytesPerElement,ce=H===e.INT||H===e.UNSIGNED_INT||X.gpuType===Xc;if(X.isInterleavedBufferAttribute){const te=X.data,Ee=te.stride,ee=X.offset;if(te.isInstancedInterleavedBuffer){for(let de=0;de<F.locationSize;de++)h(F.location+de,te.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let de=0;de<F.locationSize;de++)p(F.location+de);e.bindBuffer(e.ARRAY_BUFFER,Se);for(let de=0;de<F.locationSize;de++)v(F.location+de,ae/F.locationSize,H,ne,Ee*J,(ee+ae/F.locationSize*de)*J,ce)}else{if(X.isInstancedBufferAttribute){for(let te=0;te<F.locationSize;te++)h(F.location+te,X.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let te=0;te<F.locationSize;te++)p(F.location+te);e.bindBuffer(e.ARRAY_BUFFER,Se);for(let te=0;te<F.locationSize;te++)v(F.location+te,ae/F.locationSize,H,ne,ae*J,ae/F.locationSize*te*J,ce)}}else if(O!==void 0){const ne=O[B];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(F.location,ne);break;case 3:e.vertexAttrib3fv(F.location,ne);break;case 4:e.vertexAttrib4fv(F.location,ne);break;default:e.vertexAttrib1fv(F.location,ne)}}}}E()}function A(){w();for(const T in o){const R=o[T];for(const y in R){const U=R[y];for(const D in U)d(U[D].object),delete U[D];delete R[y]}delete o[T]}}function b(T){if(o[T.id]===void 0)return;const R=o[T.id];for(const y in R){const U=R[y];for(const D in U)d(U[D].object),delete U[D];delete R[y]}delete o[T.id]}function S(T){for(const R in o){const y=o[R];if(y[T.id]===void 0)continue;const U=y[T.id];for(const D in U)d(U[D].object),delete U[D];delete y[T.id]}}function w(){M(),a=!0,r!==i&&(r=i,f(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function Qp(e,n,t){let o;function i(f){o=f}function r(f,d){e.drawArrays(o,f,d),t.update(d,o,1)}function a(f,d,l){l!==0&&(e.drawArraysInstanced(o,f,d,l),t.update(d,o,l))}function s(f,d,l){if(l===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,f,0,d,0,l);let m=0;for(let g=0;g<l;g++)m+=d[g];t.update(m,o,1)}function c(f,d,l,u){if(l===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)a(f[g],d[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(o,f,0,d,0,u,0,l);let g=0;for(let _=0;_<l;_++)g+=d[_]*u[_];t.update(g,o,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Jp(e,n,t,o){let i;function r(){if(i!==void 0)return i;if(n.has("EXT_texture_filter_anisotropic")===!0){const S=n.get("EXT_texture_filter_anisotropic");i=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==eo&&o.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(S){const w=S===br&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(S!==zo&&o.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Lo&&!w)}function c(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const d=c(f);d!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);const l=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:b}}function e1(e){const n=this;let t=null,o=0,i=!1,r=!1;const a=new kc,s=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const m=l.length!==0||u||o!==0||i;return i=u,o=l.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,u){t=d(l,u,0)},this.setState=function(l,u,m){const g=l.clippingPlanes,_=l.clipIntersection,p=l.clipShadows,h=e.get(l);if(!i||g===null||g.length===0||r&&!p)r?d(null):f();else{const E=r?0:o,v=E*4;let x=h.clippingState||null;c.value=x,x=d(g,u,v,m);for(let A=0;A!==v;++A)x[A]=t[A];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=o>0),n.numPlanes=o,n.numIntersection=0}function d(l,u,m,g){const _=l!==null?l.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const h=m+_*4,E=u.matrixWorldInverse;s.getNormalMatrix(E),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,x=m;v!==_;++v,x+=4)a.copy(l[v]).applyMatrix4(E,s),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=_,n.numIntersection=0,p}}function t1(e){let n=new WeakMap;function t(a,s){return s===sa?a.mapping=Oi:s===ca&&(a.mapping=ai),a}function o(a){if(a&&a.isTexture){const s=a.mapping;if(s===sa||s===ca)if(n.has(a)){const c=n.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const f=new Wf(c.height);return f.fromEquirectangularTexture(e,a),n.set(a,f),a.addEventListener("dispose",i),t(f.texture,a.mapping)}else return null}}return a}function i(a){const s=a.target;s.removeEventListener("dispose",i);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:o,dispose:r}}const Qo=4,Gs=[.125,.215,.35,.446,.526,.582],yo=20,Fr=new Qc,ks=new Re;let Br=null,Gr=0,kr=0,Hr=!1;const Ro=(1+Math.sqrt(5))/2,Xo=1/Ro,Hs=[new Me(-Ro,Xo,0),new Me(Ro,Xo,0),new Me(-Xo,0,Ro),new Me(Xo,0,Ro),new Me(0,Ro,-Xo),new Me(0,Ro,Xo),new Me(-1,1,-1),new Me(1,1,-1),new Me(-1,1,1),new Me(1,1,1)],n1=new Me;class zs{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,o=.1,i=100,r={}){const{size:a=256,position:s=n1}=r;Br=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,o,i,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ws(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Br,Gr,kr),this._renderer.xr.enabled=Hr,n.scissorTest=!1,Ki(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Oi||n.mapping===ai?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Br=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const o=t||this._allocateTargets();return this._textureToCubeUV(n,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,o={magFilter:to,minFilter:to,generateMipmaps:!1,type:br,format:eo,colorSpace:un,depthBuffer:!1},i=Vs(n,t,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vs(n,t,o);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o1(r)),this._blurMaterial=i1(r,n,t)}return i}_compileMaterial(n){const t=new at(this._lodPlanes[0],n);this._renderer.compile(t,Fr)}_sceneToCubeUV(n,t,o,i,r){const c=new Oo(90,1,t,o),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,m=l.toneMapping;l.getClearColor(ks),l.toneMapping=ho,l.autoClear=!1;const g=new Ft({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),_=new at(new ui,g);let p=!1;const h=n.background;h?h.isColor&&(g.color.copy(h),n.background=null,p=!0):(g.color.copy(ks),p=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(c.up.set(0,f[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[E],r.y,r.z)):v===1?(c.up.set(0,0,f[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[E],r.z)):(c.up.set(0,f[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[E]));const x=this._cubeSize;Ki(i,v*x,E>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(_,c),l.render(n,c)}_.geometry.dispose(),_.material.dispose(),l.toneMapping=m,l.autoClear=u,n.background=h}_textureToCubeUV(n,t){const o=this._renderer,i=n.mapping===Oi||n.mapping===ai;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xs()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ws());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;Ki(t,0,0,3*c,2*c),o.setRenderTarget(t),o.render(a,Fr)}_applyPMREM(n){const t=this._renderer,o=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Hs[(i-r-1)%Hs.length];this._blur(n,r-1,r,a,s)}t.autoClear=o}_blur(n,t,o,i,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,o,i,"latitudinal",r),this._halfBlur(a,n,o,o,i,"longitudinal",r)}_halfBlur(n,t,o,i,r,a,s){const c=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,l=new at(this._lodPlanes[i],f),u=f.uniforms,m=this._sizeLods[o]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*yo-1),_=r/g,p=isFinite(r)?1+Math.floor(d*_):yo;p>yo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yo}`);const h=[];let E=0;for(let S=0;S<yo;++S){const w=S/_,M=Math.exp(-w*w/2);h.push(M),S===0?E+=M:S<p&&(E+=2*M)}for(let S=0;S<h.length;S++)h[S]=h[S]/E;u.envMap.value=n.texture,u.samples.value=p,u.weights.value=h,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-o;const x=this._sizeLods[i],A=3*x*(i>v-Qo?i-v+Qo:0),b=4*(this._cubeSize-x);Ki(t,A,b,3*x,2*x),c.setRenderTarget(t),c.render(l,Fr)}}function o1(e){const n=[],t=[],o=[];let i=e;const r=e-Qo+1+Gs.length;for(let a=0;a<r;a++){const s=Math.pow(2,i);t.push(s);let c=1/s;a>e-Qo?c=Gs[a-e+Qo-1]:a===0&&(c=0),o.push(c);const f=1/(s-2),d=-f,l=1+f,u=[d,d,l,d,l,l,d,d,l,l,d,l],m=6,g=6,_=3,p=2,h=1,E=new Float32Array(_*g*m),v=new Float32Array(p*g*m),x=new Float32Array(h*g*m);for(let b=0;b<m;b++){const S=b%3*2/3-1,w=b>2?0:-1,M=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];E.set(M,_*g*b),v.set(u,p*g*b);const T=[b,b,b,b,b,b];x.set(T,h*g*b)}const A=new jt;A.setAttribute("position",new Yt(E,_)),A.setAttribute("uv",new Yt(v,p)),A.setAttribute("faceIndex",new Yt(x,h)),n.push(A),i>Qo&&i--}return{lodPlanes:n,sizeLods:t,sigmas:o}}function Vs(e,n,t){const o=new Ho(e,n,t);return o.texture.mapping=Tr,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Ki(e,n,t,o,i){e.viewport.set(n,t,o,i),e.scissor.set(n,t,o,i)}function i1(e,n,t){const o=new Float32Array(yo),i=new Me(0,1,0);return new oo({name:"SphericalGaussianBlur",defines:{n:yo,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Bo,depthTest:!1,depthWrite:!1})}function Ws(){return new oo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Bo,depthTest:!1,depthWrite:!1})}function Xs(){return new oo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bo,depthTest:!1,depthWrite:!1})}function Oa(){return`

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
	`}function r1(e){let n=new WeakMap,t=null;function o(s){if(s&&s.isTexture){const c=s.mapping,f=c===sa||c===ca,d=c===Oi||c===ai;if(f||d){let l=n.get(s);const u=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new zs(e)),l=f?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),l.texture;if(l!==void 0)return l.texture;{const m=s.image;return f&&m&&m.height>0||d&&m&&i(m)?(t===null&&(t=new zs(e)),l=f?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),s.addEventListener("dispose",r),l.texture):null}}}return s}function i(s){let c=0;const f=6;for(let d=0;d<f;d++)s[d]!==void 0&&c++;return c===f}function r(s){const c=s.target;c.removeEventListener("dispose",r);const f=n.get(c);f!==void 0&&(n.delete(c),f.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:o,dispose:a}}function a1(e){const n={};function t(o){if(n[o]!==void 0)return n[o];let i;switch(o){case"WEBGL_depth_texture":i=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=e.getExtension(o)}return n[o]=i,i}return{has:function(o){return t(o)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(o){const i=t(o);return i===null&&er("THREE.WebGLRenderer: "+o+" extension not supported."),i}}}function s1(e,n,t,o){const i={},r=new WeakMap;function a(l){const u=l.target;u.index!==null&&n.remove(u.index);for(const g in u.attributes)n.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const m=r.get(u);m&&(n.remove(m),r.delete(u)),o.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(l,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function c(l){const u=l.attributes;for(const m in u)n.update(u[m],e.ARRAY_BUFFER)}function f(l){const u=[],m=l.index,g=l.attributes.position;let _=0;if(m!==null){const E=m.array;_=m.version;for(let v=0,x=E.length;v<x;v+=3){const A=E[v+0],b=E[v+1],S=E[v+2];u.push(A,b,b,S,S,A)}}else if(g!==void 0){const E=g.array;_=g.version;for(let v=0,x=E.length/3-1;v<x;v+=3){const A=v+0,b=v+1,S=v+2;u.push(A,b,b,S,S,A)}}else return;const p=new($f(u)?jf:qf)(u,1);p.version=_;const h=r.get(l);h&&n.remove(h),r.set(l,p)}function d(l){const u=r.get(l);if(u){const m=l.index;m!==null&&u.version<m.version&&f(l)}else f(l);return r.get(l)}return{get:s,update:c,getWireframeAttribute:d}}function c1(e,n,t){let o;function i(u){o=u}let r,a;function s(u){r=u.type,a=u.bytesPerElement}function c(u,m){e.drawElements(o,m,r,u*a),t.update(m,o,1)}function f(u,m,g){g!==0&&(e.drawElementsInstanced(o,m,r,u*a,g),t.update(m,o,g))}function d(u,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,m,0,r,u,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,o,1)}function l(u,m,g,_){if(g===0)return;const p=n.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)f(u[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(o,m,0,r,u,0,_,0,g);let h=0;for(let E=0;E<g;E++)h+=m[E]*_[E];t.update(h,o,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function l1(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function o(r,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:i,update:o}}function f1(e,n,t){const o=new WeakMap,i=new Jt;function r(a,s,c){const f=a.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=d!==void 0?d.length:0;let u=o.get(s);if(u===void 0||u.count!==l){let M=function(){S.dispose(),o.delete(s),s.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,_=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],h=s.morphAttributes.normal||[],E=s.morphAttributes.color||[];let v=0;m===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=s.attributes.position.count*v,A=1;x>n.maxTextureSize&&(A=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const b=new Float32Array(x*A*4*l),S=new qc(b,x,A,l);S.type=Lo,S.needsUpdate=!0;const w=v*4;for(let T=0;T<l;T++){const R=p[T],y=h[T],U=E[T],D=x*A*4*T;for(let I=0;I<R.count;I++){const O=I*w;m===!0&&(i.fromBufferAttribute(R,I),b[D+O+0]=i.x,b[D+O+1]=i.y,b[D+O+2]=i.z,b[D+O+3]=0),g===!0&&(i.fromBufferAttribute(y,I),b[D+O+4]=i.x,b[D+O+5]=i.y,b[D+O+6]=i.z,b[D+O+7]=0),_===!0&&(i.fromBufferAttribute(U,I),b[D+O+8]=i.x,b[D+O+9]=i.y,b[D+O+10]=i.z,b[D+O+11]=U.itemSize===4?i.w:1)}}u={count:l,texture:S,size:new Bt(x,A)},o.set(s,u),s.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<f.length;_++)m+=f[_];const g=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",f)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function u1(e,n,t,o){let i=new WeakMap;function r(c){const f=o.render.frame,d=c.geometry,l=n.get(c,d);if(i.get(l)!==f&&(n.update(l),i.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),i.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==f&&(u.update(),i.set(u,f))}return l}function a(){i=new WeakMap}function s(c){const f=c.target;f.removeEventListener("dispose",s),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:a}}const ml=new mr,Ks=new Nc(1,1),gl=new qc,_l=new au,vl=new ru,Ys=[],js=[],qs=new Float32Array(16),$s=new Float32Array(9),Zs=new Float32Array(4);function pi(e,n,t){const o=e[0];if(o<=0||o>0)return e;const i=n*t;let r=Ys[i];if(r===void 0&&(r=new Float32Array(i),Ys[i]=r),n!==0){o.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(r,s)}return r}function Gt(e,n){if(e.length!==n.length)return!1;for(let t=0,o=e.length;t<o;t++)if(e[t]!==n[t])return!1;return!0}function kt(e,n){for(let t=0,o=n.length;t<o;t++)e[t]=n[t]}function Ar(e,n){let t=js[n];t===void 0&&(t=new Int32Array(n),js[n]=t);for(let o=0;o!==n;++o)t[o]=e.allocateTextureUnit();return t}function d1(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function p1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Gt(t,n))return;e.uniform2fv(this.addr,n),kt(t,n)}}function h1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Gt(t,n))return;e.uniform3fv(this.addr,n),kt(t,n)}}function m1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Gt(t,n))return;e.uniform4fv(this.addr,n),kt(t,n)}}function g1(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(Gt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),kt(t,n)}else{if(Gt(t,o))return;Zs.set(o),e.uniformMatrix2fv(this.addr,!1,Zs),kt(t,o)}}function _1(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(Gt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),kt(t,n)}else{if(Gt(t,o))return;$s.set(o),e.uniformMatrix3fv(this.addr,!1,$s),kt(t,o)}}function v1(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(Gt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),kt(t,n)}else{if(Gt(t,o))return;qs.set(o),e.uniformMatrix4fv(this.addr,!1,qs),kt(t,o)}}function x1(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function M1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Gt(t,n))return;e.uniform2iv(this.addr,n),kt(t,n)}}function S1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Gt(t,n))return;e.uniform3iv(this.addr,n),kt(t,n)}}function E1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Gt(t,n))return;e.uniform4iv(this.addr,n),kt(t,n)}}function b1(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function T1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Gt(t,n))return;e.uniform2uiv(this.addr,n),kt(t,n)}}function A1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Gt(t,n))return;e.uniform3uiv(this.addr,n),kt(t,n)}}function R1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Gt(t,n))return;e.uniform4uiv(this.addr,n),kt(t,n)}}function w1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i);let r;this.type===e.SAMPLER_2D_SHADOW?(Ks.compareFunction=Gc,r=Ks):r=ml,t.setTexture2D(n||r,i)}function C1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTexture3D(n||_l,i)}function y1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTextureCube(n||vl,i)}function P1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTexture2DArray(n||gl,i)}function L1(e){switch(e){case 5126:return d1;case 35664:return p1;case 35665:return h1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return x1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return E1;case 5125:return b1;case 36294:return T1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return P1}}function U1(e,n){e.uniform1fv(this.addr,n)}function D1(e,n){const t=pi(n,this.size,2);e.uniform2fv(this.addr,t)}function I1(e,n){const t=pi(n,this.size,3);e.uniform3fv(this.addr,t)}function N1(e,n){const t=pi(n,this.size,4);e.uniform4fv(this.addr,t)}function O1(e,n){const t=pi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function F1(e,n){const t=pi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function B1(e,n){const t=pi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function G1(e,n){e.uniform1iv(this.addr,n)}function k1(e,n){e.uniform2iv(this.addr,n)}function H1(e,n){e.uniform3iv(this.addr,n)}function z1(e,n){e.uniform4iv(this.addr,n)}function V1(e,n){e.uniform1uiv(this.addr,n)}function W1(e,n){e.uniform2uiv(this.addr,n)}function X1(e,n){e.uniform3uiv(this.addr,n)}function K1(e,n){e.uniform4uiv(this.addr,n)}function Y1(e,n,t){const o=this.cache,i=n.length,r=Ar(t,i);Gt(o,r)||(e.uniform1iv(this.addr,r),kt(o,r));for(let a=0;a!==i;++a)t.setTexture2D(n[a]||ml,r[a])}function j1(e,n,t){const o=this.cache,i=n.length,r=Ar(t,i);Gt(o,r)||(e.uniform1iv(this.addr,r),kt(o,r));for(let a=0;a!==i;++a)t.setTexture3D(n[a]||_l,r[a])}function q1(e,n,t){const o=this.cache,i=n.length,r=Ar(t,i);Gt(o,r)||(e.uniform1iv(this.addr,r),kt(o,r));for(let a=0;a!==i;++a)t.setTextureCube(n[a]||vl,r[a])}function $1(e,n,t){const o=this.cache,i=n.length,r=Ar(t,i);Gt(o,r)||(e.uniform1iv(this.addr,r),kt(o,r));for(let a=0;a!==i;++a)t.setTexture2DArray(n[a]||gl,r[a])}function Z1(e){switch(e){case 5126:return U1;case 35664:return D1;case 35665:return I1;case 35666:return N1;case 35674:return O1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return G1;case 35667:case 35671:return k1;case 35668:case 35672:return H1;case 35669:case 35673:return z1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return $1}}class Q1{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.setValue=L1(t.type)}}class J1{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}}class eh{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,o){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const s=i[r];s.setValue(n,t[s.id],o)}}}const zr=/(\w+)(\])?(\[|\.)?/g;function Qs(e,n){e.seq.push(n),e.map[n.id]=n}function th(e,n,t){const o=e.name,i=o.length;for(zr.lastIndex=0;;){const r=zr.exec(o),a=zr.lastIndex;let s=r[1];const c=r[2]==="]",f=r[3];if(c&&(s=s|0),f===void 0||f==="["&&a+2===i){Qs(t,f===void 0?new Q1(s,e,n):new J1(s,e,n));break}else{let l=t.map[s];l===void 0&&(l=new eh(s),Qs(t,l)),t=l}}}class ir{constructor(n,t){this.seq=[],this.map={};const o=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let i=0;i<o;++i){const r=n.getActiveUniform(t,i),a=n.getUniformLocation(t,r.name);th(r,a,this)}}setValue(n,t,o,i){const r=this.map[t];r!==void 0&&r.setValue(n,o,i)}setOptional(n,t,o){const i=t[o];i!==void 0&&this.setValue(n,o,i)}static upload(n,t,o,i){for(let r=0,a=t.length;r!==a;++r){const s=t[r],c=o[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,i)}}static seqWithValue(n,t){const o=[];for(let i=0,r=n.length;i!==r;++i){const a=n[i];a.id in t&&o.push(a)}return o}}function Js(e,n,t){const o=e.createShader(n);return e.shaderSource(o,t),e.compileShader(o),o}const nh=37297;let oh=0;function ih(e,n){const t=e.split(`
`),o=[],i=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let a=i;a<r;a++){const s=a+1;o.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return o.join(`
`)}const ec=new rt;function rh(e){Pt._getMatrix(ec,Pt.workingColorSpace,e);const n=`mat3( ${ec.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(e)){case Zc:return[n,"LinearTransferOETF"];case vt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function tc(e,n,t){const o=e.getShaderParameter(n,e.COMPILE_STATUS),i=e.getShaderInfoLog(n).trim();if(o&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ih(e.getShaderSource(n),a)}else return i}function ah(e,n){const t=rh(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sh(e,n){let t;switch(n){case iu:t="Linear";break;case ou:t="Reinhard";break;case nu:t="Cineon";break;case tu:t="ACESFilmic";break;case eu:t="AgX";break;case Jf:t="Neutral";break;case Qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yi=new Me;function ch(){Pt.getLuminanceCoefficients(Yi);const e=Yi.x.toFixed(4),n=Yi.y.toFixed(4),t=Yi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ti).join(`
`)}function fh(e){const n=[];for(const t in e){const o=e[t];o!==!1&&n.push("#define "+t+" "+o)}return n.join(`
`)}function uh(e,n){const t={},o=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let i=0;i<o;i++){const r=e.getActiveAttrib(n,i),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[a]={type:r.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Ti(e){return e!==""}function nc(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function oc(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const dh=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(e){return e.replace(dh,hh)}const ph=new Map;function hh(e,n){let t=Ye[n];if(t===void 0){const o=ph.get(n);if(o!==void 0)t=Ye[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw new Error("Can not resolve #include <"+n+">")}return ma(t)}const mh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(e){return e.replace(mh,gh)}function gh(e,n,t,o){let i="";for(let r=parseInt(n);r<parseInt(t);r++)i+=o.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rc(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function _h(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ya?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===La?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Kn&&(n="SHADOWMAP_TYPE_VSM"),n}function vh(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Oi:case ai:n="ENVMAP_TYPE_CUBE";break;case Tr:n="ENVMAP_TYPE_CUBE_UV";break}return n}function xh(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ai:n="ENVMAP_MODE_REFRACTION";break}return n}function Mh(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case fu:n="ENVMAP_BLENDING_MULTIPLY";break;case lu:n="ENVMAP_BLENDING_MIX";break;case cu:n="ENVMAP_BLENDING_ADD";break}return n}function Sh(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:o,maxMip:t}}function Eh(e,n,t,o){const i=e.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=_h(t),f=vh(t),d=xh(t),l=Mh(t),u=Sh(t),m=lh(t),g=fh(r),_=i.createProgram();let p,h,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ti).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ti).join(`
`),h.length>0&&(h+=`
`)):(p=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ti).join(`
`),h=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ho?"#define TONE_MAPPING":"",t.toneMapping!==ho?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ho?sh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,ah("linearToOutputTexel",t.outputColorSpace),ch(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ti).join(`
`)),a=ma(a),a=nc(a,t),a=oc(a,t),s=ma(s),s=nc(s,t),s=oc(s,t),a=ic(a),s=ic(s),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===ws?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ws?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=E+p+a,x=E+h+s,A=Js(i,i.VERTEX_SHADER,v),b=Js(i,i.FRAGMENT_SHADER,x);i.attachShader(_,A),i.attachShader(_,b),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(R){if(e.debug.checkShaderErrors){const y=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(A).trim(),D=i.getShaderInfoLog(b).trim();let I=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,_,A,b);else{const B=tc(i,A,"vertex"),F=tc(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+y+`
`+B+`
`+F)}else y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",y):(U===""||D==="")&&(O=!1);O&&(R.diagnostics={runnable:I,programLog:y,vertexShader:{log:U,prefix:p},fragmentShader:{log:D,prefix:h}})}i.deleteShader(A),i.deleteShader(b),w=new ir(i,_),M=uh(i,_)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(_,nh)),T},this.destroy=function(){o.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oh++,this.cacheKey=n,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let bh=0;class Th{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,o=n.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(o),a=this._getShaderCacheForMaterial(n);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const o of t)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let o=t.get(n);return o===void 0&&(o=new Set,t.set(n,o)),o}_getShaderStage(n){const t=this.shaderCache;let o=t.get(n);return o===void 0&&(o=new Ah(n),t.set(n,o)),o}}class Ah{constructor(n){this.id=bh++,this.code=n,this.usedTimes=0}}function Rh(e,n,t,o,i,r,a){const s=new Zf,c=new Th,f=new Set,d=[],l=i.logarithmicDepthBuffer,u=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return f.add(M),M===0?"uv":`uv${M}`}function p(M,T,R,y,U){const D=y.fog,I=U.geometry,O=M.isMeshStandardMaterial?y.environment:null,B=(M.isMeshStandardMaterial?t:n).get(M.envMap||O),F=B&&B.mapping===Tr?B.image.height:null,X=g[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const ne=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ae=ne!==void 0?ne.length:0;let se=0;I.morphAttributes.position!==void 0&&(se=1),I.morphAttributes.normal!==void 0&&(se=2),I.morphAttributes.color!==void 0&&(se=3);let Se,H,J,ce;if(X){const ft=Gn[X];Se=ft.vertexShader,H=ft.fragmentShader}else Se=M.vertexShader,H=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),ce=c.getFragmentShaderID(M);const te=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),ee=U.isInstancedMesh===!0,de=U.isBatchedMesh===!0,He=!!M.map,Be=!!M.matcap,Le=!!B,N=!!M.aoMap,ot=!!M.lightMap,Ne=!!M.bumpMap,ze=!!M.normalMap,Pe=!!M.displacementMap,Je=!!M.emissiveMap,me=!!M.metalnessMap,L=!!M.roughnessMap,C=M.anisotropy>0,W=M.clearcoat>0,Z=M.dispersion>0,re=M.iridescence>0,$=M.sheen>0,Te=M.transmission>0,pe=C&&!!M.anisotropyMap,j=W&&!!M.clearcoatMap,le=W&&!!M.clearcoatNormalMap,Q=W&&!!M.clearcoatRoughnessMap,fe=re&&!!M.iridescenceMap,Ue=re&&!!M.iridescenceThicknessMap,Ae=$&&!!M.sheenColorMap,oe=$&&!!M.sheenRoughnessMap,ke=!!M.specularMap,De=!!M.specularColorMap,et=!!M.specularIntensityMap,G=Te&&!!M.transmissionMap,_e=Te&&!!M.thicknessMap,q=!!M.gradientMap,ie=!!M.alphaMap,xe=M.alphaTest>0,ve=!!M.alphaHash,je=!!M.extensions;let Rt=ho;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Rt=e.toneMapping);const Wt={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:H,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:ce,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:de,batchingColor:de&&U._colorsTexture!==null,instancing:ee,instancingColor:ee&&U.instanceColor!==null,instancingMorph:ee&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:un,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:Be,envMap:Le,envMapMode:Le&&B.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:ot,bumpMap:Ne,normalMap:ze,displacementMap:u&&Pe,emissiveMap:Je,normalMapObjectSpace:ze&&M.normalMapType===Yf,normalMapTangentSpace:ze&&M.normalMapType===Kf,metalnessMap:me,roughnessMap:L,anisotropy:C,anisotropyMap:pe,clearcoat:W,clearcoatMap:j,clearcoatNormalMap:le,clearcoatRoughnessMap:Q,dispersion:Z,iridescence:re,iridescenceMap:fe,iridescenceThicknessMap:Ue,sheen:$,sheenColorMap:Ae,sheenRoughnessMap:oe,specularMap:ke,specularColorMap:De,specularIntensityMap:et,transmission:Te,transmissionMap:G,thicknessMap:_e,gradientMap:q,opaque:M.transparent===!1&&M.blending===nr&&M.alphaToCoverage===!1,alphaMap:ie,alphaTest:xe,alphaHash:ve,combine:M.combine,mapUv:He&&_(M.map.channel),aoMapUv:N&&_(M.aoMap.channel),lightMapUv:ot&&_(M.lightMap.channel),bumpMapUv:Ne&&_(M.bumpMap.channel),normalMapUv:ze&&_(M.normalMap.channel),displacementMapUv:Pe&&_(M.displacementMap.channel),emissiveMapUv:Je&&_(M.emissiveMap.channel),metalnessMapUv:me&&_(M.metalnessMap.channel),roughnessMapUv:L&&_(M.roughnessMap.channel),anisotropyMapUv:pe&&_(M.anisotropyMap.channel),clearcoatMapUv:j&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&_(M.sheenRoughnessMap.channel),specularMapUv:ke&&_(M.specularMap.channel),specularColorMapUv:De&&_(M.specularColorMap.channel),specularIntensityMapUv:et&&_(M.specularIntensityMap.channel),transmissionMapUv:G&&_(M.transmissionMap.channel),thicknessMapUv:_e&&_(M.thicknessMap.channel),alphaMapUv:ie&&_(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ze||C),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(He||ie),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:Ee,skinning:U.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:se,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Rt,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&Pt.getTransfer(M.map.colorSpace)===vt,decodeVideoTextureEmissive:Je&&M.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(M.emissiveMap.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ht,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:je&&M.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&M.extensions.multiDraw===!0||de)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Wt.vertexUv1s=f.has(1),Wt.vertexUv2s=f.has(2),Wt.vertexUv3s=f.has(3),f.clear(),Wt}function h(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)T.push(R),T.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(E(T,M),v(T,M),T.push(e.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function E(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function v(M,T){s.disableAll(),T.supportsVertexTextures&&s.enable(0),T.instancing&&s.enable(1),T.instancingColor&&s.enable(2),T.instancingMorph&&s.enable(3),T.matcap&&s.enable(4),T.envMap&&s.enable(5),T.normalMapObjectSpace&&s.enable(6),T.normalMapTangentSpace&&s.enable(7),T.clearcoat&&s.enable(8),T.iridescence&&s.enable(9),T.alphaTest&&s.enable(10),T.vertexColors&&s.enable(11),T.vertexAlphas&&s.enable(12),T.vertexUv1s&&s.enable(13),T.vertexUv2s&&s.enable(14),T.vertexUv3s&&s.enable(15),T.vertexTangents&&s.enable(16),T.anisotropy&&s.enable(17),T.alphaHash&&s.enable(18),T.batching&&s.enable(19),T.dispersion&&s.enable(20),T.batchingColor&&s.enable(21),M.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reverseDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),M.push(s.mask)}function x(M){const T=g[M.type];let R;if(T){const y=Gn[T];R=Xf.clone(y.uniforms)}else R=M.uniforms;return R}function A(M,T){let R;for(let y=0,U=d.length;y<U;y++){const D=d[y];if(D.cacheKey===T){R=D,++R.usedTimes;break}}return R===void 0&&(R=new Eh(e,T,M,r),d.push(R)),R}function b(M){if(--M.usedTimes===0){const T=d.indexOf(M);d[T]=d[d.length-1],d.pop(),M.destroy()}}function S(M){c.remove(M)}function w(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:A,releaseProgram:b,releaseShaderCache:S,programs:d,dispose:w}}function wh(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function o(a){e.delete(a)}function i(a,s,c){e.get(a)[s]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:o,update:i,dispose:r}}function Ch(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function ac(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function sc(){const e=[];let n=0;const t=[],o=[],i=[];function r(){n=0,t.length=0,o.length=0,i.length=0}function a(l,u,m,g,_,p){let h=e[n];return h===void 0?(h={id:l.id,object:l,geometry:u,material:m,groupOrder:g,renderOrder:l.renderOrder,z:_,group:p},e[n]=h):(h.id=l.id,h.object=l,h.geometry=u,h.material=m,h.groupOrder=g,h.renderOrder=l.renderOrder,h.z=_,h.group=p),n++,h}function s(l,u,m,g,_,p){const h=a(l,u,m,g,_,p);m.transmission>0?o.push(h):m.transparent===!0?i.push(h):t.push(h)}function c(l,u,m,g,_,p){const h=a(l,u,m,g,_,p);m.transmission>0?o.unshift(h):m.transparent===!0?i.unshift(h):t.unshift(h)}function f(l,u){t.length>1&&t.sort(l||Ch),o.length>1&&o.sort(u||ac),i.length>1&&i.sort(u||ac)}function d(){for(let l=n,u=e.length;l<u;l++){const m=e[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:o,transparent:i,init:r,push:s,unshift:c,finish:d,sort:f}}function yh(){let e=new WeakMap;function n(o,i){const r=e.get(o);let a;return r===void 0?(a=new sc,e.set(o,[a])):i>=r.length?(a=new sc,r.push(a)):a=r[i],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ph(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Me,color:new Re};break;case"SpotLight":t={position:new Me,direction:new Me,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Me,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Me,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new Me,halfWidth:new Me,halfHeight:new Me};break}return e[n.id]=t,t}}}function Lh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Uh=0;function Dh(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Ih(e){const n=new Ph,t=Lh(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)o.probe.push(new Me);const i=new Me,r=new On,a=new On;function s(f){let d=0,l=0,u=0;for(let M=0;M<9;M++)o.probe[M].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,E=0,v=0,x=0,A=0,b=0,S=0;f.sort(Dh);for(let M=0,T=f.length;M<T;M++){const R=f[M],y=R.color,U=R.intensity,D=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=y.r*U,l+=y.g*U,u+=y.b*U;else if(R.isLightProbe){for(let O=0;O<9;O++)o.probe[O].addScaledVector(R.sh.coefficients[O],U);S++}else if(R.isDirectionalLight){const O=n.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,F=t.get(R);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,o.directionalShadow[m]=F,o.directionalShadowMap[m]=I,o.directionalShadowMatrix[m]=R.shadow.matrix,E++}o.directional[m]=O,m++}else if(R.isSpotLight){const O=n.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(y).multiplyScalar(U),O.distance=D,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,o.spot[_]=O;const B=R.shadow;if(R.map&&(o.spotLightMap[A]=R.map,A++,B.updateMatrices(R),R.castShadow&&b++),o.spotLightMatrix[_]=B.matrix,R.castShadow){const F=t.get(R);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,o.spotShadow[_]=F,o.spotShadowMap[_]=I,x++}_++}else if(R.isRectAreaLight){const O=n.get(R);O.color.copy(y).multiplyScalar(U),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),o.rectArea[p]=O,p++}else if(R.isPointLight){const O=n.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const B=R.shadow,F=t.get(R);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,o.pointShadow[g]=F,o.pointShadowMap[g]=I,o.pointShadowMatrix[g]=R.shadow.matrix,v++}o.point[g]=O,g++}else if(R.isHemisphereLight){const O=n.get(R);O.skyColor.copy(R.color).multiplyScalar(U),O.groundColor.copy(R.groundColor).multiplyScalar(U),o.hemi[h]=O,h++}}p>0&&(e.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=he.LTC_FLOAT_1,o.rectAreaLTC2=he.LTC_FLOAT_2):(o.rectAreaLTC1=he.LTC_HALF_1,o.rectAreaLTC2=he.LTC_HALF_2)),o.ambient[0]=d,o.ambient[1]=l,o.ambient[2]=u;const w=o.hash;(w.directionalLength!==m||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==p||w.hemiLength!==h||w.numDirectionalShadows!==E||w.numPointShadows!==v||w.numSpotShadows!==x||w.numSpotMaps!==A||w.numLightProbes!==S)&&(o.directional.length=m,o.spot.length=_,o.rectArea.length=p,o.point.length=g,o.hemi.length=h,o.directionalShadow.length=E,o.directionalShadowMap.length=E,o.pointShadow.length=v,o.pointShadowMap.length=v,o.spotShadow.length=x,o.spotShadowMap.length=x,o.directionalShadowMatrix.length=E,o.pointShadowMatrix.length=v,o.spotLightMatrix.length=x+A-b,o.spotLightMap.length=A,o.numSpotLightShadowsWithMaps=b,o.numLightProbes=S,w.directionalLength=m,w.pointLength=g,w.spotLength=_,w.rectAreaLength=p,w.hemiLength=h,w.numDirectionalShadows=E,w.numPointShadows=v,w.numSpotShadows=x,w.numSpotMaps=A,w.numLightProbes=S,o.version=Uh++)}function c(f,d){let l=0,u=0,m=0,g=0,_=0;const p=d.matrixWorldInverse;for(let h=0,E=f.length;h<E;h++){const v=f[h];if(v.isDirectionalLight){const x=o.directional[l];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),l++}else if(v.isSpotLight){const x=o.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const x=o.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const x=o.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){const x=o.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:s,setupView:c,state:o}}function cc(e){const n=new Ih(e),t=[],o=[];function i(d){f.camera=d,t.length=0,o.length=0}function r(d){t.push(d)}function a(d){o.push(d)}function s(){n.setup(t)}function c(d){n.setupView(t,d)}const f={lightsArray:t,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:i,state:f,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function Nh(e){let n=new WeakMap;function t(i,r=0){const a=n.get(i);let s;return a===void 0?(s=new cc(e),n.set(i,[s])):r>=a.length?(s=new cc(e),a.push(s)):s=a[r],s}function o(){n=new WeakMap}return{get:t,dispose:o}}const Oh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fh=`uniform sampler2D shadow_pass;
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
}`;function Bh(e,n,t){let o=new Ic;const i=new Bt,r=new Bt,a=new Jt,s=new Hc({depthPacking:zc}),c=new Uf,f={},d=t.maxTextureSize,l={[ri]:fn,[fn]:ri,[ht]:ht},u=new oo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Oh,fragmentShader:Fh}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new jt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new at(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let h=this.type;this.render=function(b,S,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const M=e.getRenderTarget(),T=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),y=e.state;y.setBlending(Bo),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);const U=h!==Kn&&this.type===Kn,D=h===Kn&&this.type!==Kn;for(let I=0,O=b.length;I<O;I++){const B=b[I],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const X=F.getFrameExtents();if(i.multiply(X),r.copy(F.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/X.x),i.x=r.x*X.x,F.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/X.y),i.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||U===!0||D===!0){const ae=this.type!==Kn?{minFilter:Fo,magFilter:Fo}:{};F.map!==null&&F.map.dispose(),F.map=new Ho(i.x,i.y,ae),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();const ne=F.getViewportCount();for(let ae=0;ae<ne;ae++){const se=F.getViewport(ae);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),y.viewport(a),F.updateMatrices(B,ae),o=F.getFrustum(),x(S,w,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===Kn&&E(F,w),F.needsUpdate=!1}h=this.type,p.needsUpdate=!1,e.setRenderTarget(M,T,R)};function E(b,S){const w=n.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ho(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,w,u,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,w,m,_,null)}function v(b,S,w,M){let T=null;const R=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=w.isPointLight===!0?c:s,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const y=T.uuid,U=S.uuid;let D=f[y];D===void 0&&(D={},f[y]=D);let I=D[U];I===void 0&&(I=T.clone(),D[U]=I,S.addEventListener("dispose",A)),T=I}if(T.visible=S.visible,T.wireframe=S.wireframe,M===Kn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:l[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const y=e.properties.get(T);y.light=w}return T}function x(b,S,w,M,T){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Kn)&&(!b.frustumCulled||o.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const U=n.update(b),D=b.material;if(Array.isArray(D)){const I=U.groups;for(let O=0,B=I.length;O<B;O++){const F=I[O],X=D[F.materialIndex];if(X&&X.visible){const ne=v(b,X,M,T);b.onBeforeShadow(e,b,S,w,U,ne,F),e.renderBufferDirect(w,null,U,ne,b,F),b.onAfterShadow(e,b,S,w,U,ne,F)}}}else if(D.visible){const I=v(b,D,M,T);b.onBeforeShadow(e,b,S,w,U,I,null),e.renderBufferDirect(w,null,U,I,b,null),b.onAfterShadow(e,b,S,w,U,I,null)}}const y=b.children;for(let U=0,D=y.length;U<D;U++)x(y[U],S,w,M,T)}function A(b){b.target.removeEventListener("dispose",A);for(const w in f){const M=f[w],T=b.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}const Gh={[aa]:ra,[ia]:ta,[oa]:ea,[pr]:na,[ra]:aa,[ta]:ia,[ea]:oa,[na]:pr};function kh(e,n){function t(){let G=!1;const _e=new Jt;let q=null;const ie=new Jt(0,0,0,0);return{setMask:function(xe){q!==xe&&!G&&(e.colorMask(xe,xe,xe,xe),q=xe)},setLocked:function(xe){G=xe},setClear:function(xe,ve,je,Rt,Wt){Wt===!0&&(xe*=Rt,ve*=Rt,je*=Rt),_e.set(xe,ve,je,Rt),ie.equals(_e)===!1&&(e.clearColor(xe,ve,je,Rt),ie.copy(_e))},reset:function(){G=!1,q=null,ie.set(-1,0,0,0)}}}function o(){let G=!1,_e=!1,q=null,ie=null,xe=null;return{setReversed:function(ve){if(_e!==ve){const je=n.get("EXT_clip_control");ve?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),_e=ve;const Rt=xe;xe=null,this.setClear(Rt)}},getReversed:function(){return _e},setTest:function(ve){ve?te(e.DEPTH_TEST):Ee(e.DEPTH_TEST)},setMask:function(ve){q!==ve&&!G&&(e.depthMask(ve),q=ve)},setFunc:function(ve){if(_e&&(ve=Gh[ve]),ie!==ve){switch(ve){case aa:e.depthFunc(e.NEVER);break;case ra:e.depthFunc(e.ALWAYS);break;case ia:e.depthFunc(e.LESS);break;case pr:e.depthFunc(e.LEQUAL);break;case oa:e.depthFunc(e.EQUAL);break;case na:e.depthFunc(e.GEQUAL);break;case ta:e.depthFunc(e.GREATER);break;case ea:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ie=ve}},setLocked:function(ve){G=ve},setClear:function(ve){xe!==ve&&(_e&&(ve=1-ve),e.clearDepth(ve),xe=ve)},reset:function(){G=!1,q=null,ie=null,xe=null,_e=!1}}}function i(){let G=!1,_e=null,q=null,ie=null,xe=null,ve=null,je=null,Rt=null,Wt=null;return{setTest:function(ft){G||(ft?te(e.STENCIL_TEST):Ee(e.STENCIL_TEST))},setMask:function(ft){_e!==ft&&!G&&(e.stencilMask(ft),_e=ft)},setFunc:function(ft,bn,Wn){(q!==ft||ie!==bn||xe!==Wn)&&(e.stencilFunc(ft,bn,Wn),q=ft,ie=bn,xe=Wn)},setOp:function(ft,bn,Wn){(ve!==ft||je!==bn||Rt!==Wn)&&(e.stencilOp(ft,bn,Wn),ve=ft,je=bn,Rt=Wn)},setLocked:function(ft){G=ft},setClear:function(ft){Wt!==ft&&(e.clearStencil(ft),Wt=ft)},reset:function(){G=!1,_e=null,q=null,ie=null,xe=null,ve=null,je=null,Rt=null,Wt=null}}}const r=new t,a=new o,s=new i,c=new WeakMap,f=new WeakMap;let d={},l={},u=new WeakMap,m=[],g=null,_=!1,p=null,h=null,E=null,v=null,x=null,A=null,b=null,S=new Re(0,0,0),w=0,M=!1,T=null,R=null,y=null,U=null,D=null;const I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=B>=2);let X=null,ne={};const ae=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),Se=new Jt().fromArray(ae),H=new Jt().fromArray(se);function J(G,_e,q,ie){const xe=new Uint8Array(4),ve=e.createTexture();e.bindTexture(G,ve),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let je=0;je<q;je++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(_e,0,e.RGBA,1,1,ie,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(_e+je,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return ve}const ce={};ce[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),te(e.DEPTH_TEST),a.setFunc(pr),Ne(!1),ze(Es),te(e.CULL_FACE),N(Bo);function te(G){d[G]!==!0&&(e.enable(G),d[G]=!0)}function Ee(G){d[G]!==!1&&(e.disable(G),d[G]=!1)}function ee(G,_e){return l[G]!==_e?(e.bindFramebuffer(G,_e),l[G]=_e,G===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=_e),G===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=_e),!0):!1}function de(G,_e){let q=m,ie=!1;if(G){q=u.get(_e),q===void 0&&(q=[],u.set(_e,q));const xe=G.textures;if(q.length!==xe.length||q[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,je=xe.length;ve<je;ve++)q[ve]=e.COLOR_ATTACHMENT0+ve;q.length=xe.length,ie=!0}}else q[0]!==e.BACK&&(q[0]=e.BACK,ie=!0);ie&&e.drawBuffers(q)}function He(G){return g!==G?(e.useProgram(G),g=G,!0):!1}const Be={[mi]:e.FUNC_ADD,[lf]:e.FUNC_SUBTRACT,[cf]:e.FUNC_REVERSE_SUBTRACT};Be[uu]=e.MIN,Be[du]=e.MAX;const Le={[Tf]:e.ZERO,[bf]:e.ONE,[Ef]:e.SRC_COLOR,[Sf]:e.SRC_ALPHA,[Mf]:e.SRC_ALPHA_SATURATE,[xf]:e.DST_COLOR,[vf]:e.DST_ALPHA,[_f]:e.ONE_MINUS_SRC_COLOR,[gf]:e.ONE_MINUS_SRC_ALPHA,[mf]:e.ONE_MINUS_DST_COLOR,[hf]:e.ONE_MINUS_DST_ALPHA,[pf]:e.CONSTANT_COLOR,[df]:e.ONE_MINUS_CONSTANT_COLOR,[uf]:e.CONSTANT_ALPHA,[ff]:e.ONE_MINUS_CONSTANT_ALPHA};function N(G,_e,q,ie,xe,ve,je,Rt,Wt,ft){if(G===Bo){_===!0&&(Ee(e.BLEND),_=!1);return}if(_===!1&&(te(e.BLEND),_=!0),G!==Vf){if(G!==p||ft!==M){if((h!==mi||x!==mi)&&(e.blendEquation(e.FUNC_ADD),h=mi,x=mi),ft)switch(G){case nr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gr:e.blendFunc(e.ONE,e.ONE);break;case Ts:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bs:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gr:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ts:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bs:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}E=null,v=null,A=null,b=null,S.set(0,0,0),w=0,p=G,M=ft}return}xe=xe||_e,ve=ve||q,je=je||ie,(_e!==h||xe!==x)&&(e.blendEquationSeparate(Be[_e],Be[xe]),h=_e,x=xe),(q!==E||ie!==v||ve!==A||je!==b)&&(e.blendFuncSeparate(Le[q],Le[ie],Le[ve],Le[je]),E=q,v=ie,A=ve,b=je),(Rt.equals(S)===!1||Wt!==w)&&(e.blendColor(Rt.r,Rt.g,Rt.b,Wt),S.copy(Rt),w=Wt),p=G,M=!1}function ot(G,_e){G.side===ht?Ee(e.CULL_FACE):te(e.CULL_FACE);let q=G.side===fn;_e&&(q=!q),Ne(q),G.blending===nr&&G.transparent===!1?N(Bo):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const ie=G.stencilWrite;s.setTest(ie),ie&&(s.setMask(G.stencilWriteMask),s.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),s.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Je(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):Ee(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(G){T!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),T=G)}function ze(G){G!==Hf?(te(e.CULL_FACE),G!==R&&(G===Es?e.cullFace(e.BACK):G===zf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ee(e.CULL_FACE),R=G}function Pe(G){G!==y&&(O&&e.lineWidth(G),y=G)}function Je(G,_e,q){G?(te(e.POLYGON_OFFSET_FILL),(U!==_e||D!==q)&&(e.polygonOffset(_e,q),U=_e,D=q)):Ee(e.POLYGON_OFFSET_FILL)}function me(G){G?te(e.SCISSOR_TEST):Ee(e.SCISSOR_TEST)}function L(G){G===void 0&&(G=e.TEXTURE0+I-1),X!==G&&(e.activeTexture(G),X=G)}function C(G,_e,q){q===void 0&&(X===null?q=e.TEXTURE0+I-1:q=X);let ie=ne[q];ie===void 0&&(ie={type:void 0,texture:void 0},ne[q]=ie),(ie.type!==G||ie.texture!==_e)&&(X!==q&&(e.activeTexture(q),X=q),e.bindTexture(G,_e||ce[G]),ie.type=G,ie.texture=_e)}function W(){const G=ne[X];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{e.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{e.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{e.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{e.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{e.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{e.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{e.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{e.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{e.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{e.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(G){Se.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),Se.copy(G))}function oe(G){H.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),H.copy(G))}function ke(G,_e){let q=f.get(_e);q===void 0&&(q=new WeakMap,f.set(_e,q));let ie=q.get(G);ie===void 0&&(ie=e.getUniformBlockIndex(_e,G.name),q.set(G,ie))}function De(G,_e){const ie=f.get(_e).get(G);c.get(_e)!==ie&&(e.uniformBlockBinding(_e,ie,G.__bindingPointIndex),c.set(_e,ie))}function et(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},X=null,ne={},l={},u=new WeakMap,m=[],g=null,_=!1,p=null,h=null,E=null,v=null,x=null,A=null,b=null,S=new Re(0,0,0),w=0,M=!1,T=null,R=null,y=null,U=null,D=null,Se.set(0,0,e.canvas.width,e.canvas.height),H.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:te,disable:Ee,bindFramebuffer:ee,drawBuffers:de,useProgram:He,setBlending:N,setMaterial:ot,setFlipSided:Ne,setCullFace:ze,setLineWidth:Pe,setPolygonOffset:Je,setScissorTest:me,activeTexture:L,bindTexture:C,unbindTexture:W,compressedTexImage2D:Z,compressedTexImage3D:re,texImage2D:fe,texImage3D:Ue,updateUBOMapping:ke,uniformBlockBinding:De,texStorage2D:le,texStorage3D:Q,texSubImage2D:$,texSubImage3D:Te,compressedTexSubImage2D:pe,compressedTexSubImage3D:j,scissor:Ae,viewport:oe,reset:et}}function Hh(e,n,t,o,i,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Bt,d=new WeakMap;let l;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return m?new OffscreenCanvas(L,C):su("canvas")}function _(L,C,W){let Z=1;const re=me(L);if((re.width>W||re.height>W)&&(Z=W/Math.max(re.width,re.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(Z*re.width),Te=Math.floor(Z*re.height);l===void 0&&(l=g($,Te));const pe=C?g($,Te):l;return pe.width=$,pe.height=Te,pe.getContext("2d").drawImage(L,0,0,$,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+Te+")."),pe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function p(L){return L.generateMipmaps}function h(L){e.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(L,C,W,Z,re=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=C;if(C===e.RED&&(W===e.FLOAT&&($=e.R32F),W===e.HALF_FLOAT&&($=e.R16F),W===e.UNSIGNED_BYTE&&($=e.R8)),C===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.R8UI),W===e.UNSIGNED_SHORT&&($=e.R16UI),W===e.UNSIGNED_INT&&($=e.R32UI),W===e.BYTE&&($=e.R8I),W===e.SHORT&&($=e.R16I),W===e.INT&&($=e.R32I)),C===e.RG&&(W===e.FLOAT&&($=e.RG32F),W===e.HALF_FLOAT&&($=e.RG16F),W===e.UNSIGNED_BYTE&&($=e.RG8)),C===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.RG8UI),W===e.UNSIGNED_SHORT&&($=e.RG16UI),W===e.UNSIGNED_INT&&($=e.RG32UI),W===e.BYTE&&($=e.RG8I),W===e.SHORT&&($=e.RG16I),W===e.INT&&($=e.RG32I)),C===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.RGB8UI),W===e.UNSIGNED_SHORT&&($=e.RGB16UI),W===e.UNSIGNED_INT&&($=e.RGB32UI),W===e.BYTE&&($=e.RGB8I),W===e.SHORT&&($=e.RGB16I),W===e.INT&&($=e.RGB32I)),C===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.RGBA8UI),W===e.UNSIGNED_SHORT&&($=e.RGBA16UI),W===e.UNSIGNED_INT&&($=e.RGBA32UI),W===e.BYTE&&($=e.RGBA8I),W===e.SHORT&&($=e.RGBA16I),W===e.INT&&($=e.RGBA32I)),C===e.RGB&&W===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),C===e.RGBA){const Te=re?Zc:Pt.getTransfer(Z);W===e.FLOAT&&($=e.RGBA32F),W===e.HALF_FLOAT&&($=e.RGBA16F),W===e.UNSIGNED_BYTE&&($=Te===vt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&n.get("EXT_color_buffer_float"),$}function x(L,C){let W;return L?C===null||C===Ii||C===Di?W=e.DEPTH24_STENCIL8:C===Lo?W=e.DEPTH32F_STENCIL8:C===hr&&(W=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ii||C===Di?W=e.DEPTH_COMPONENT24:C===Lo?W=e.DEPTH_COMPONENT32F:C===hr&&(W=e.DEPTH_COMPONENT16),W}function A(L,C){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Fo&&L.minFilter!==to?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function b(L){const C=L.target;C.removeEventListener("dispose",b),w(C),C.isVideoTexture&&d.delete(C)}function S(L){const C=L.target;C.removeEventListener("dispose",S),T(C)}function w(L){const C=o.get(L);if(C.__webglInit===void 0)return;const W=L.source,Z=u.get(W);if(Z){const re=Z[C.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(L),Object.keys(Z).length===0&&u.delete(W)}o.remove(L)}function M(L){const C=o.get(L);e.deleteTexture(C.__webglTexture);const W=L.source,Z=u.get(W);delete Z[C.__cacheKey],a.memory.textures--}function T(L){const C=o.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),o.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(C.__webglFramebuffer[Z]))for(let re=0;re<C.__webglFramebuffer[Z].length;re++)e.deleteFramebuffer(C.__webglFramebuffer[Z][re]);else e.deleteFramebuffer(C.__webglFramebuffer[Z]);C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer[Z])}else{if(Array.isArray(C.__webglFramebuffer))for(let Z=0;Z<C.__webglFramebuffer.length;Z++)e.deleteFramebuffer(C.__webglFramebuffer[Z]);else e.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&e.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Z=0;Z<C.__webglColorRenderbuffer.length;Z++)C.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(C.__webglColorRenderbuffer[Z]);C.__webglDepthRenderbuffer&&e.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=L.textures;for(let Z=0,re=W.length;Z<re;Z++){const $=o.get(W[Z]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),a.memory.textures--),o.remove(W[Z])}o.remove(L)}let R=0;function y(){R=0}function U(){const L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function D(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function I(L,C){const W=o.get(L);if(L.isVideoTexture&&Pe(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(W,L,C);return}}t.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+C)}function O(L,C){const W=o.get(L);if(L.version>0&&W.__version!==L.version){H(W,L,C);return}t.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+C)}function B(L,C){const W=o.get(L);if(L.version>0&&W.__version!==L.version){H(W,L,C);return}t.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+C)}function F(L,C){const W=o.get(L);if(L.version>0&&W.__version!==L.version){J(W,L,C);return}t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+C)}const X={[Ni]:e.REPEAT,[Fc]:e.CLAMP_TO_EDGE,[Oc]:e.MIRRORED_REPEAT},ne={[Fo]:e.NEAREST,[Bc]:e.NEAREST_MIPMAP_NEAREST,[Ei]:e.NEAREST_MIPMAP_LINEAR,[to]:e.LINEAR,[tr]:e.LINEAR_MIPMAP_NEAREST,[Po]:e.LINEAR_MIPMAP_LINEAR},ae={[Lf]:e.NEVER,[Pf]:e.ALWAYS,[yf]:e.LESS,[Gc]:e.LEQUAL,[Cf]:e.EQUAL,[wf]:e.GEQUAL,[Rf]:e.GREATER,[Af]:e.NOTEQUAL};function se(L,C){if(C.type===Lo&&n.has("OES_texture_float_linear")===!1&&(C.magFilter===to||C.magFilter===tr||C.magFilter===Ei||C.magFilter===Po||C.minFilter===to||C.minFilter===tr||C.minFilter===Ei||C.minFilter===Po)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,X[C.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,X[C.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,X[C.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,ne[C.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,ne[C.minFilter]),C.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,ae[C.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Fo||C.minFilter!==Ei&&C.minFilter!==Po||C.type===Lo&&n.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||o.get(C).__currentAnisotropy){const W=n.get("EXT_texture_filter_anisotropic");e.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),o.get(C).__currentAnisotropy=C.anisotropy}}}function Se(L,C){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",b));const Z=C.source;let re=u.get(Z);re===void 0&&(re={},u.set(Z,re));const $=D(C);if($!==L.__cacheKey){re[$]===void 0&&(re[$]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0),re[$].usedTimes++;const Te=re[L.__cacheKey];Te!==void 0&&(re[L.__cacheKey].usedTimes--,Te.usedTimes===0&&M(C)),L.__cacheKey=$,L.__webglTexture=re[$].texture}return W}function H(L,C,W){let Z=e.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Z=e.TEXTURE_3D);const re=Se(L,C),$=C.source;t.bindTexture(Z,L.__webglTexture,e.TEXTURE0+W);const Te=o.get($);if($.version!==Te.__version||re===!0){t.activeTexture(e.TEXTURE0+W);const pe=Pt.getPrimaries(Pt.workingColorSpace),j=C.colorSpace===Co?null:Pt.getPrimaries(C.colorSpace),le=C.colorSpace===Co||pe===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Q=_(C.image,!1,i.maxTextureSize);Q=Je(C,Q);const fe=r.convert(C.format,C.colorSpace),Ue=r.convert(C.type);let Ae=v(C.internalFormat,fe,Ue,C.colorSpace,C.isVideoTexture);se(Z,C);let oe;const ke=C.mipmaps,De=C.isVideoTexture!==!0,et=Te.__version===void 0||re===!0,G=$.dataReady,_e=A(C,Q);if(C.isDepthTexture)Ae=x(C.format===dr,C.type),et&&(De?t.texStorage2D(e.TEXTURE_2D,1,Ae,Q.width,Q.height):t.texImage2D(e.TEXTURE_2D,0,Ae,Q.width,Q.height,0,fe,Ue,null));else if(C.isDataTexture)if(ke.length>0){De&&et&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,ke[0].width,ke[0].height);for(let q=0,ie=ke.length;q<ie;q++)oe=ke[q],De?G&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,oe.width,oe.height,fe,Ue,oe.data):t.texImage2D(e.TEXTURE_2D,q,Ae,oe.width,oe.height,0,fe,Ue,oe.data);C.generateMipmaps=!1}else De?(et&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,Q.width,Q.height),G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Q.width,Q.height,fe,Ue,Q.data)):t.texImage2D(e.TEXTURE_2D,0,Ae,Q.width,Q.height,0,fe,Ue,Q.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){De&&et&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ae,ke[0].width,ke[0].height,Q.depth);for(let q=0,ie=ke.length;q<ie;q++)if(oe=ke[q],C.format!==eo)if(fe!==null)if(De){if(G)if(C.layerUpdates.size>0){const xe=Rs(oe.width,oe.height,C.format,C.type);for(const ve of C.layerUpdates){const je=oe.data.subarray(ve*xe/oe.data.BYTES_PER_ELEMENT,(ve+1)*xe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,ve,oe.width,oe.height,1,fe,je)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,Q.depth,fe,oe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,q,Ae,oe.width,oe.height,Q.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?G&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,Q.depth,fe,Ue,oe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,q,Ae,oe.width,oe.height,Q.depth,0,fe,Ue,oe.data)}else{De&&et&&t.texStorage2D(e.TEXTURE_2D,_e,Ae,ke[0].width,ke[0].height);for(let q=0,ie=ke.length;q<ie;q++)oe=ke[q],C.format!==eo?fe!==null?De?G&&t.compressedTexSubImage2D(e.TEXTURE_2D,q,0,0,oe.width,oe.height,fe,oe.data):t.compressedTexImage2D(e.TEXTURE_2D,q,Ae,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?G&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,oe.width,oe.height,fe,Ue,oe.data):t.texImage2D(e.TEXTURE_2D,q,Ae,oe.width,oe.height,0,fe,Ue,oe.data)}else if(C.isDataArrayTexture)if(De){if(et&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Ae,Q.width,Q.height,Q.depth),G)if(C.layerUpdates.size>0){const q=Rs(Q.width,Q.height,C.format,C.type);for(const ie of C.layerUpdates){const xe=Q.data.subarray(ie*q/Q.data.BYTES_PER_ELEMENT,(ie+1)*q/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ie,Q.width,Q.height,1,fe,Ue,xe)}C.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ue,Q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,Q.width,Q.height,Q.depth,0,fe,Ue,Q.data);else if(C.isData3DTexture)De?(et&&t.texStorage3D(e.TEXTURE_3D,_e,Ae,Q.width,Q.height,Q.depth),G&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ue,Q.data)):t.texImage3D(e.TEXTURE_3D,0,Ae,Q.width,Q.height,Q.depth,0,fe,Ue,Q.data);else if(C.isFramebufferTexture){if(et)if(De)t.texStorage2D(e.TEXTURE_2D,_e,Ae,Q.width,Q.height);else{let q=Q.width,ie=Q.height;for(let xe=0;xe<_e;xe++)t.texImage2D(e.TEXTURE_2D,xe,Ae,q,ie,0,fe,Ue,null),q>>=1,ie>>=1}}else if(ke.length>0){if(De&&et){const q=me(ke[0]);t.texStorage2D(e.TEXTURE_2D,_e,Ae,q.width,q.height)}for(let q=0,ie=ke.length;q<ie;q++)oe=ke[q],De?G&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,fe,Ue,oe):t.texImage2D(e.TEXTURE_2D,q,Ae,fe,Ue,oe);C.generateMipmaps=!1}else if(De){if(et){const q=me(Q);t.texStorage2D(e.TEXTURE_2D,_e,Ae,q.width,q.height)}G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,Ue,Q)}else t.texImage2D(e.TEXTURE_2D,0,Ae,fe,Ue,Q);p(C)&&h(Z),Te.__version=$.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function J(L,C,W){if(C.image.length!==6)return;const Z=Se(L,C),re=C.source;t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+W);const $=o.get(re);if(re.version!==$.__version||Z===!0){t.activeTexture(e.TEXTURE0+W);const Te=Pt.getPrimaries(Pt.workingColorSpace),pe=C.colorSpace===Co?null:Pt.getPrimaries(C.colorSpace),j=C.colorSpace===Co||Te===pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const le=C.isCompressedTexture||C.image[0].isCompressedTexture,Q=C.image[0]&&C.image[0].isDataTexture,fe=[];for(let ie=0;ie<6;ie++)!le&&!Q?fe[ie]=_(C.image[ie],!0,i.maxCubemapSize):fe[ie]=Q?C.image[ie].image:C.image[ie],fe[ie]=Je(C,fe[ie]);const Ue=fe[0],Ae=r.convert(C.format,C.colorSpace),oe=r.convert(C.type),ke=v(C.internalFormat,Ae,oe,C.colorSpace),De=C.isVideoTexture!==!0,et=$.__version===void 0||Z===!0,G=re.dataReady;let _e=A(C,Ue);se(e.TEXTURE_CUBE_MAP,C);let q;if(le){De&&et&&t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,ke,Ue.width,Ue.height);for(let ie=0;ie<6;ie++){q=fe[ie].mipmaps;for(let xe=0;xe<q.length;xe++){const ve=q[xe];C.format!==eo?Ae!==null?De?G&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,ve.width,ve.height,Ae,ve.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,ke,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,ve.width,ve.height,Ae,oe,ve.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,ke,ve.width,ve.height,0,Ae,oe,ve.data)}}}else{if(q=C.mipmaps,De&&et){q.length>0&&_e++;const ie=me(fe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,ke,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Q){De?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,fe[ie].width,fe[ie].height,Ae,oe,fe[ie].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ke,fe[ie].width,fe[ie].height,0,Ae,oe,fe[ie].data);for(let xe=0;xe<q.length;xe++){const je=q[xe].image[ie].image;De?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,je.width,je.height,Ae,oe,je.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,ke,je.width,je.height,0,Ae,oe,je.data)}}else{De?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ae,oe,fe[ie]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ke,Ae,oe,fe[ie]);for(let xe=0;xe<q.length;xe++){const ve=q[xe];De?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,Ae,oe,ve.image[ie]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,ke,Ae,oe,ve.image[ie])}}}p(C)&&h(e.TEXTURE_CUBE_MAP),$.__version=re.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ce(L,C,W,Z,re,$){const Te=r.convert(W.format,W.colorSpace),pe=r.convert(W.type),j=v(W.internalFormat,Te,pe,W.colorSpace),le=o.get(C),Q=o.get(W);if(Q.__renderTarget=C,!le.__hasExternalTextures){const fe=Math.max(1,C.width>>$),Ue=Math.max(1,C.height>>$);re===e.TEXTURE_3D||re===e.TEXTURE_2D_ARRAY?t.texImage3D(re,$,j,fe,Ue,C.depth,0,Te,pe,null):t.texImage2D(re,$,j,fe,Ue,0,Te,pe,null)}t.bindFramebuffer(e.FRAMEBUFFER,L),ze(C)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,re,Q.__webglTexture,0,Ne(C)):(re===e.TEXTURE_2D||re>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,re,Q.__webglTexture,$),t.bindFramebuffer(e.FRAMEBUFFER,null)}function te(L,C,W){if(e.bindRenderbuffer(e.RENDERBUFFER,L),C.depthBuffer){const Z=C.depthTexture,re=Z&&Z.isDepthTexture?Z.type:null,$=x(C.stencilBuffer,re),Te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=Ne(C);ze(C)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe,$,C.width,C.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe,$,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,$,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,L)}else{const Z=C.textures;for(let re=0;re<Z.length;re++){const $=Z[re],Te=r.convert($.format,$.colorSpace),pe=r.convert($.type),j=v($.internalFormat,Te,pe,$.colorSpace),le=Ne(C);W&&ze(C)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,le,j,C.width,C.height):ze(C)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le,j,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,j,C.width,C.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=o.get(C.depthTexture);Z.__renderTarget=C,(!Z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),I(C.depthTexture,0);const re=Z.__webglTexture,$=Ne(C);if(C.depthTexture.format===Ca)ze(C)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0);else if(C.depthTexture.format===dr)ze(C)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ee(L){const C=o.get(L),W=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Z){const re=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Z.removeEventListener("dispose",re)};Z.addEventListener("dispose",re),C.__depthDisposeCallback=re}C.__boundDepthTexture=Z}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?Ee(C.__webglFramebuffer[0],L):Ee(C.__webglFramebuffer,L)}else if(W){C.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[Z]),C.__webglDepthbuffer[Z]===void 0)C.__webglDepthbuffer[Z]=e.createRenderbuffer(),te(C.__webglDepthbuffer[Z],L,!1);else{const re=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,$)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=e.createRenderbuffer(),te(C.__webglDepthbuffer,L,!1);else{const re=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,$)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function de(L,C,W){const Z=o.get(L);C!==void 0&&ce(Z.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&ee(L)}function He(L){const C=L.texture,W=o.get(L),Z=o.get(C);L.addEventListener("dispose",S);const re=L.textures,$=L.isWebGLCubeRenderTarget===!0,Te=re.length>1;if(Te||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=C.version,a.memory.textures++),$){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let j=0;j<C.mipmaps.length;j++)W.__webglFramebuffer[pe][j]=e.createFramebuffer()}else W.__webglFramebuffer[pe]=e.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<C.mipmaps.length;pe++)W.__webglFramebuffer[pe]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(Te)for(let pe=0,j=re.length;pe<j;pe++){const le=o.get(re[pe]);le.__webglTexture===void 0&&(le.__webglTexture=e.createTexture(),a.memory.textures++)}if(L.samples>0&&ze(L)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pe=0;pe<re.length;pe++){const j=re[pe];W.__webglColorRenderbuffer[pe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[pe]);const le=r.convert(j.format,j.colorSpace),Q=r.convert(j.type),fe=v(j.internalFormat,le,Q,j.colorSpace,L.isXRRenderTarget===!0),Ue=Ne(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,fe,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,W.__webglColorRenderbuffer[pe])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),te(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),se(e.TEXTURE_CUBE_MAP,C);for(let pe=0;pe<6;pe++)if(C.mipmaps&&C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)ce(W.__webglFramebuffer[pe][j],L,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,j);else ce(W.__webglFramebuffer[pe],L,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(C)&&h(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let pe=0,j=re.length;pe<j;pe++){const le=re[pe],Q=o.get(le);t.bindTexture(e.TEXTURE_2D,Q.__webglTexture),se(e.TEXTURE_2D,le),ce(W.__webglFramebuffer,L,le,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,0),p(le)&&h(e.TEXTURE_2D)}t.unbindTexture()}else{let pe=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pe=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),se(pe,C),C.mipmaps&&C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)ce(W.__webglFramebuffer[j],L,C,e.COLOR_ATTACHMENT0,pe,j);else ce(W.__webglFramebuffer,L,C,e.COLOR_ATTACHMENT0,pe,0);p(C)&&h(pe),t.unbindTexture()}L.depthBuffer&&ee(L)}function Be(L){const C=L.textures;for(let W=0,Z=C.length;W<Z;W++){const re=C[W];if(p(re)){const $=E(L),Te=o.get(re).__webglTexture;t.bindTexture($,Te),h($),t.unbindTexture()}}}const Le=[],N=[];function ot(L){if(L.samples>0){if(ze(L)===!1){const C=L.textures,W=L.width,Z=L.height;let re=e.COLOR_BUFFER_BIT;const $=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=o.get(L),pe=C.length>1;if(pe)for(let le=0;le<C.length;le++)t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const j=L.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let le=0;le<C.length;le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=e.STENCIL_BUFFER_BIT)),pe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[le]);const Q=o.get(C[le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Q,0)}e.blitFramebuffer(0,0,W,Z,0,0,W,Z,re,e.NEAREST),c===!0&&(Le.length=0,N.length=0,Le.push(e.COLOR_ATTACHMENT0+le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Le.push($),N.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,N)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),pe)for(let le=0;le<C.length;le++){t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,Te.__webglColorRenderbuffer[le]);const Q=o.get(C[le]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,Q,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const C=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[C])}}}function Ne(L){return Math.min(i.maxSamples,L.samples)}function ze(L){const C=o.get(L);return L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Pe(L){const C=a.render.frame;d.get(L)!==C&&(d.set(L,C),L.update())}function Je(L,C){const W=L.colorSpace,Z=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==un&&W!==Co&&(Pt.getTransfer(W)===vt?(Z!==eo||re!==zo)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function me(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(f.width=L.naturalWidth||L.width,f.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(f.width=L.displayWidth,f.height=L.displayHeight):(f.width=L.width,f.height=L.height),f}this.allocateTextureUnit=U,this.resetTextureUnits=y,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=de,this.setupRenderTarget=He,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ze}function zh(e,n){function t(o,i=Co){let r;const a=Pt.getTransfer(i);if(o===zo)return e.UNSIGNED_BYTE;if(o===Vc)return e.UNSIGNED_SHORT_4_4_4_4;if(o===Wc)return e.UNSIGNED_SHORT_5_5_5_1;if(o===Df)return e.UNSIGNED_INT_5_9_9_9_REV;if(o===If)return e.BYTE;if(o===Nf)return e.SHORT;if(o===hr)return e.UNSIGNED_SHORT;if(o===Xc)return e.INT;if(o===Ii)return e.UNSIGNED_INT;if(o===Lo)return e.FLOAT;if(o===br)return e.HALF_FLOAT;if(o===Of)return e.ALPHA;if(o===Ff)return e.RGB;if(o===eo)return e.RGBA;if(o===Ca)return e.DEPTH_COMPONENT;if(o===dr)return e.DEPTH_STENCIL;if(o===Bf)return e.RED;if(o===Kc)return e.RED_INTEGER;if(o===Gf)return e.RG;if(o===Yc)return e.RG_INTEGER;if(o===jc)return e.RGBA_INTEGER;if(o===yr||o===Pr||o===Lr||o===Ur)if(a===vt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(o===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(o===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===$a||o===Za||o===Qa||o===Ja)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(o===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===es||o===ts||o===ns)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(o===es||o===ts)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(o===ns)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===os||o===is||o===rs||o===as||o===ss||o===cs||o===ls||o===fs||o===us||o===ds||o===ps||o===hs||o===ms||o===gs)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(o===os)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===is)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===rs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===as)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===ss)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===cs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===ls)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===fs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===us)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===ds)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===ps)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===hs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===ms)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===gs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===Dr||o===_s||o===vs)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(o===Dr)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===_s)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===vs)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===kf||o===xs||o===Ms||o===Ss)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(o===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(o===xs)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Ms)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===Ss)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Di?e.UNSIGNED_INT_24_8:e[o]!==void 0?e[o]:null}return{convert:t}}const Vh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wh=`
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

}`;class Xh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,o){if(this.texture===null){const i=new mr,r=n.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==o.depthNear||t.depthFar!==o.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,o=new oo({vertexShader:Vh,fragmentShader:Wh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Fn(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kh extends rf{constructor(n,t){super();const o=this;let i=null,r=1,a=null,s="local-floor",c=1,f=null,d=null,l=null,u=null,m=null,g=null;const _=new Xh,p=t.getContextAttributes();let h=null,E=null;const v=[],x=[],A=new Bt;let b=null;const S=new Oo;S.viewport=new Jt;const w=new Oo;w.viewport=new Jt;const M=[S,w],T=new af;let R=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=v[H];return J===void 0&&(J=new Cr,v[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=v[H];return J===void 0&&(J=new Cr,v[H]=J),J.getGripSpace()},this.getHand=function(H){let J=v[H];return J===void 0&&(J=new Cr,v[H]=J),J.getHandSpace()};function U(H){const J=x.indexOf(H.inputSource);if(J===-1)return;const ce=v[J];ce!==void 0&&(ce.update(H.inputSource,H.frame,f||a),ce.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",I);for(let H=0;H<v.length;H++){const J=x[H];J!==null&&(x[H]=null,v[H].disconnect(J))}R=null,y=null,_.reset(),n.setRenderTarget(h),m=null,u=null,l=null,i=null,E=null,Se.stop(),o.isPresenting=!1,n.setPixelRatio(b),n.setSize(A.width,A.height,!1),o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){s=H,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(H){f=H},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return l},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(h=n.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",D),i.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=n.getPixelRatio(),n.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,te=null,Ee=null;p.depth&&(Ee=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?dr:Ca,te=p.stencil?Di:Ii);const ee={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};l=new XRWebGLBinding(i,t),u=l.createProjectionLayer(ee),i.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),E=new Ho(u.textureWidth,u.textureHeight,{format:eo,type:zo,depthTexture:new Nc(u.textureWidth,u.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:n.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Ho(m.framebufferWidth,m.framebufferHeight,{format:eo,type:zo,colorSpace:n.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await i.requestReferenceSpace(s),Se.setContext(i),Se.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(H){for(let J=0;J<H.removed.length;J++){const ce=H.removed[J],te=x.indexOf(ce);te>=0&&(x[te]=null,v[te].disconnect(ce))}for(let J=0;J<H.added.length;J++){const ce=H.added[J];let te=x.indexOf(ce);if(te===-1){for(let ee=0;ee<v.length;ee++)if(ee>=x.length){x.push(ce),te=ee;break}else if(x[ee]===null){x[ee]=ce,te=ee;break}if(te===-1)break}const Ee=v[te];Ee&&Ee.connect(ce)}}const O=new Me,B=new Me;function F(H,J,ce){O.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(ce.matrixWorld);const te=O.distanceTo(B),Ee=J.projectionMatrix.elements,ee=ce.projectionMatrix.elements,de=Ee[14]/(Ee[10]-1),He=Ee[14]/(Ee[10]+1),Be=(Ee[9]+1)/Ee[5],Le=(Ee[9]-1)/Ee[5],N=(Ee[8]-1)/Ee[0],ot=(ee[8]+1)/ee[0],Ne=de*N,ze=de*ot,Pe=te/(-N+ot),Je=Pe*-N;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Je),H.translateZ(Pe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Ee[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const me=de+Pe,L=He+Pe,C=Ne-Je,W=ze+(te-Je),Z=Be*He/L*me,re=Le*He/L*me;H.projectionMatrix.makePerspective(C,W,Z,re,me,L),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function X(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let J=H.near,ce=H.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),T.near=w.near=S.near=J,T.far=w.far=S.far=ce,(R!==T.near||y!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,y=T.far),S.layers.mask=H.layers.mask|2,w.layers.mask=H.layers.mask|4,T.layers.mask=S.layers.mask|w.layers.mask;const te=H.parent,Ee=T.cameras;X(T,te);for(let ee=0;ee<Ee.length;ee++)X(Ee[ee],te);Ee.length===2?F(T,S,w):T.projectionMatrix.copy(S.projectionMatrix),ne(H,T,te)};function ne(H,J,ce){ce===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(ce.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=sf*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let ae=null;function se(H,J){if(d=J.getViewerPose(f||a),g=J,d!==null){const ce=d.views;m!==null&&(n.setRenderTargetFramebuffer(E,m.framebuffer),n.setRenderTarget(E));let te=!1;ce.length!==T.cameras.length&&(T.cameras.length=0,te=!0);for(let de=0;de<ce.length;de++){const He=ce[de];let Be=null;if(m!==null)Be=m.getViewport(He);else{const N=l.getViewSubImage(u,He);Be=N.viewport,de===0&&(n.setRenderTargetTextures(E,N.colorTexture,N.depthStencilTexture),n.setRenderTarget(E))}let Le=M[de];Le===void 0&&(Le=new Oo,Le.layers.enable(de),Le.viewport=new Jt,M[de]=Le),Le.matrix.fromArray(He.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(He.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Be.x,Be.y,Be.width,Be.height),de===0&&(T.matrix.copy(Le.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),te===!0&&T.cameras.push(Le)}const Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&l){const de=l.getDepthInformation(ce[0]);de&&de.isValid&&de.texture&&_.init(n,de,i.renderState)}}for(let ce=0;ce<v.length;ce++){const te=x[ce],Ee=v[ce];te!==null&&Ee!==void 0&&Ee.update(te,J,f||a)}ae&&ae(H,J),J.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:J}),g=null}const Se=new hl;Se.setAnimationLoop(se),this.setAnimationLoop=function(H){ae=H},this.dispose=function(){}}}const xo=new Pa,Yh=new On;function jh(e,n){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function o(p,h){h.color.getRGB(p.fogColor.value,$c(e)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function i(p,h,E,v,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),l(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h)):h.isMeshStandardMaterial?(r(p,h),u(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&s(p,h)):h.isPointsMaterial?c(p,h,E,v):h.isSpriteMaterial?f(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===fn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===fn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const E=n.get(h),v=E.envMap,x=E.envMapRotation;v&&(p.envMap.value=v,xo.copy(x),xo.x*=-1,xo.y*=-1,xo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),p.envMapRotation.value.setFromMatrix4(Yh.makeRotationFromEuler(xo)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function s(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,E,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*E,p.scale.value=v*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function l(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,E){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const E=n.get(h).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:i}}function qh(e,n,t,o){let i={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,v){const x=v.program;o.uniformBlockBinding(E,x)}function f(E,v){let x=i[E.id];x===void 0&&(g(E),x=d(E),i[E.id]=x,E.addEventListener("dispose",p));const A=v.program;o.updateUBOMapping(E,A);const b=n.render.frame;r[E.id]!==b&&(u(E),r[E.id]=b)}function d(E){const v=l();E.__bindingPointIndex=v;const x=e.createBuffer(),A=E.__size,b=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,A,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,x),x}function l(){for(let E=0;E<s;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const v=i[E.id],x=E.uniforms,A=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let b=0,S=x.length;b<S;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,T=w.length;M<T;M++){const R=w[M];if(m(R,b,M,A)===!0){const y=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let D=0;for(let I=0;I<U.length;I++){const O=U[I],B=_(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,y+D,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,y,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,v,x,A){const b=E.value,S=v+"_"+x;if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:A[S]=b.clone(),!0;{const w=A[S];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return A[S]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(E){const v=E.uniforms;let x=0;const A=16;for(let S=0,w=v.length;S<w;S++){const M=Array.isArray(v[S])?v[S]:[v[S]];for(let T=0,R=M.length;T<R;T++){const y=M[T],U=Array.isArray(y.value)?y.value:[y.value];for(let D=0,I=U.length;D<I;D++){const O=U[D],B=_(O),F=x%A,X=F%B.boundary,ne=F+X;x+=X,ne!==0&&A-ne<B.storage&&(x+=A-ne),y.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=x,x+=B.storage}}}const b=x%A;return b>0&&(x+=A-b),E.__size=x,E.__cache={},this}function _(E){const v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function p(E){const v=E.target;v.removeEventListener("dispose",p);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),e.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function h(){for(const E in i)e.deleteBuffer(i[E]);a=[],i={},r={}}return{bind:c,update:f,dispose:h}}class $h{constructor(n={}){const{canvas:t=Ql(),context:o=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:u=!1}=n;this.isWebGLRenderer=!0;let m;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=o.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const E=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ho,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=no;let b=0,S=0,w=null,M=-1,T=null;const R=new Jt,y=new Jt;let U=null;const D=new Re(0);let I=0,O=t.width,B=t.height,F=1,X=null,ne=null;const ae=new Jt(0,0,O,B),se=new Jt(0,0,O,B);let Se=!1;const H=new Ic;let J=!1,ce=!1;const te=new On,Ee=new On,ee=new Me,de=new Jt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Le(){return w===null?F:1}let N=o;function ot(P,k){return t.getContext(P,k)}try{const P={alpha:!0,depth:i,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jl}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){const k="webgl2";if(N=ot(k,P),N===null)throw ot(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ne,ze,Pe,Je,me,L,C,W,Z,re,$,Te,pe,j,le,Q,fe,Ue,Ae,oe,ke,De,et,G;function _e(){Ne=new a1(N),Ne.init(),De=new zh(N,Ne),ze=new Jp(N,Ne,n,De),Pe=new kh(N,Ne),ze.reverseDepthBuffer&&u&&Pe.buffers.depth.setReversed(!0),Je=new l1(N),me=new wh,L=new Hh(N,Ne,Pe,me,ze,De,Je),C=new t1(x),W=new r1(x),Z=new md(N),et=new Zp(N,Z),re=new s1(N,Z,Je,et),$=new u1(N,re,Z,Je),Ae=new f1(N,ze,L),Q=new e1(me),Te=new Rh(x,C,W,Ne,ze,et,Q),pe=new jh(x,me),j=new yh,le=new Nh(Ne),Ue=new $p(x,C,W,Pe,$,m,c),fe=new Bh(x,$,ze),G=new qh(N,Je,ze,Pe),oe=new Qp(N,Ne,Je),ke=new c1(N,Ne,Je),Je.programs=Te.programs,x.capabilities=ze,x.extensions=Ne,x.properties=me,x.renderLists=j,x.shadowMap=fe,x.state=Pe,x.info=Je}_e();const q=new Kh(x,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=Ne.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ne.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(O,B,!1))},this.getSize=function(P){return P.set(O,B)},this.setSize=function(P,k,K=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,B=k,t.width=Math.floor(P*F),t.height=Math.floor(k*F),K===!0&&(t.style.width=P+"px",t.style.height=k+"px"),this.setViewport(0,0,P,k)},this.getDrawingBufferSize=function(P){return P.set(O*F,B*F).floor()},this.setDrawingBufferSize=function(P,k,K){O=P,B=k,F=K,t.width=Math.floor(P*K),t.height=Math.floor(k*K),this.setViewport(0,0,P,k)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(ae)},this.setViewport=function(P,k,K,Y){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,k,K,Y),Pe.viewport(R.copy(ae).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(se)},this.setScissor=function(P,k,K,Y){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,k,K,Y),Pe.scissor(y.copy(se).multiplyScalar(F).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(P){Pe.setScissorTest(Se=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){ne=P},this.getClearColor=function(P){return P.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(P=!0,k=!0,K=!0){let Y=0;if(P){let z=!1;if(w!==null){const ue=w.texture.format;z=ue===jc||ue===Yc||ue===Kc}if(z){const ue=w.texture.type,ge=ue===zo||ue===Ii||ue===hr||ue===Di||ue===Vc||ue===Wc,be=Ue.getClearColor(),Ce=Ue.getClearAlpha(),Ke=be.r,Ve=be.g,Oe=be.b;ge?(g[0]=Ke,g[1]=Ve,g[2]=Oe,g[3]=Ce,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ke,_[1]=Ve,_[2]=Oe,_[3]=Ce,N.clearBufferiv(N.COLOR,0,_))}else Y|=N.COLOR_BUFFER_BIT}k&&(Y|=N.DEPTH_BUFFER_BIT),K&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ue.dispose(),j.dispose(),le.dispose(),me.dispose(),C.dispose(),W.dispose(),$.dispose(),et.dispose(),G.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",Va),q.removeEventListener("sessionend",Wa),go.stop()};function ie(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=Je.autoReset,k=fe.enabled,K=fe.autoUpdate,Y=fe.needsUpdate,z=fe.type;_e(),Je.autoReset=P,fe.enabled=k,fe.autoUpdate=K,fe.needsUpdate=Y,fe.type=z}function ve(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function je(P){const k=P.target;k.removeEventListener("dispose",je),Rt(k)}function Rt(P){Wt(P),me.remove(P)}function Wt(P){const k=me.get(P).programs;k!==void 0&&(k.forEach(function(K){Te.releaseProgram(K)}),P.isShaderMaterial&&Te.releaseShaderCache(P))}this.renderBufferDirect=function(P,k,K,Y,z,ue){k===null&&(k=He);const ge=z.isMesh&&z.matrixWorld.determinant()<0,be=Kl(P,k,K,Y,z);Pe.setMaterial(Y,ge);let Ce=K.index,Ke=1;if(Y.wireframe===!0){if(Ce=re.getWireframeAttribute(K),Ce===void 0)return;Ke=2}const Ve=K.drawRange,Oe=K.attributes.position;let tt=Ve.start*Ke,st=(Ve.start+Ve.count)*Ke;ue!==null&&(tt=Math.max(tt,ue.start*Ke),st=Math.min(st,(ue.start+ue.count)*Ke)),Ce!==null?(tt=Math.max(tt,0),st=Math.min(st,Ce.count)):Oe!=null&&(tt=Math.max(tt,0),st=Math.min(st,Oe.count));const It=st-tt;if(It<0||It===1/0)return;et.setup(z,Y,be,K,Ce);let wt,it=oe;if(Ce!==null&&(wt=Z.get(Ce),it=ke,it.setIndex(wt)),z.isMesh)Y.wireframe===!0?(Pe.setLineWidth(Y.wireframeLinewidth*Le()),it.setMode(N.LINES)):it.setMode(N.TRIANGLES);else if(z.isLine){let Fe=Y.linewidth;Fe===void 0&&(Fe=1),Pe.setLineWidth(Fe*Le()),z.isLineSegments?it.setMode(N.LINES):z.isLineLoop?it.setMode(N.LINE_LOOP):it.setMode(N.LINE_STRIP)}else z.isPoints?it.setMode(N.POINTS):z.isSprite&&it.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))it.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Fe=z._multiDrawStarts,Ht=z._multiDrawCounts,ct=z._multiDrawCount,Tn=Ce?Z.get(Ce).bytesPerElement:1,Wo=me.get(Y).currentProgram.getUniforms();for(let on=0;on<ct;on++)Wo.setValue(N,"_gl_DrawID",on),it.render(Fe[on]/Tn,Ht[on])}else if(z.isInstancedMesh)it.renderInstances(tt,It,z.count);else if(K.isInstancedBufferGeometry){const Fe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ht=Math.min(K.instanceCount,Fe);it.renderInstances(tt,It,Ht)}else it.render(tt,It)};function ft(P,k,K){P.transparent===!0&&P.side===ht&&P.forceSinglePass===!1?(P.side=fn,P.needsUpdate=!0,zi(P,k,K),P.side=ri,P.needsUpdate=!0,zi(P,k,K),P.side=ht):zi(P,k,K)}this.compile=function(P,k,K=null){K===null&&(K=P),h=le.get(K),h.init(k),v.push(h),K.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),P!==K&&P.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const Y=new Set;return P.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ue=z.material;if(ue)if(Array.isArray(ue))for(let ge=0;ge<ue.length;ge++){const be=ue[ge];ft(be,K,z),Y.add(be)}else ft(ue,K,z),Y.add(ue)}),h=v.pop(),Y},this.compileAsync=function(P,k,K=null){const Y=this.compile(P,k,K);return new Promise(z=>{function ue(){if(Y.forEach(function(ge){me.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){z(P);return}setTimeout(ue,10)}Ne.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let bn=null;function Wn(P){bn&&bn(P)}function Va(){go.stop()}function Wa(){go.start()}const go=new hl;go.setAnimationLoop(Wn),typeof self<"u"&&go.setContext(self),this.setAnimationLoop=function(P){bn=P,q.setAnimationLoop(P),P===null?go.stop():go.start()},q.addEventListener("sessionstart",Va),q.addEventListener("sessionend",Wa),this.render=function(P,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,k,w),h=le.get(P,v.length),h.init(k),v.push(h),Ee.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H.setFromProjectionMatrix(Ee),ce=this.localClippingEnabled,J=Q.init(this.clippingPlanes,ce),p=j.get(P,E.length),p.init(),E.push(p),q.enabled===!0&&q.isPresenting===!0){const ue=x.xr.getDepthSensingMesh();ue!==null&&Rr(ue,k,-1/0,x.sortObjects)}Rr(P,k,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(X,ne),Be=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Be&&Ue.addToRenderList(p,P),this.info.render.frame++,J===!0&&Q.beginShadows();const K=h.state.shadowsArray;fe.render(K,P,k),J===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,z=p.transmissive;if(h.setupLights(),k.isArrayCamera){const ue=k.cameras;if(z.length>0)for(let ge=0,be=ue.length;ge<be;ge++){const Ce=ue[ge];Ka(Y,z,P,Ce)}Be&&Ue.render(P);for(let ge=0,be=ue.length;ge<be;ge++){const Ce=ue[ge];Xa(p,P,Ce,Ce.viewport)}}else z.length>0&&Ka(Y,z,P,k),Be&&Ue.render(P),Xa(p,P,k);w!==null&&S===0&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(x,P,k),et.resetDefaultState(),M=-1,T=null,v.pop(),v.length>0?(h=v[v.length-1],J===!0&&Q.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function Rr(P,k,K,Y){if(P.visible===!1)return;if(P.layers.test(k.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(k);else if(P.isLight)h.pushLight(P),P.castShadow&&h.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||H.intersectsSprite(P)){Y&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ee);const ge=$.update(P),be=P.material;be.visible&&p.push(P,ge,be,K,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||H.intersectsObject(P))){const ge=$.update(P),be=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),de.copy(ge.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(Ee)),Array.isArray(be)){const Ce=ge.groups;for(let Ke=0,Ve=Ce.length;Ke<Ve;Ke++){const Oe=Ce[Ke],tt=be[Oe.materialIndex];tt&&tt.visible&&p.push(P,ge,tt,K,de.z,Oe)}}else be.visible&&p.push(P,ge,be,K,de.z,null)}}const ue=P.children;for(let ge=0,be=ue.length;ge<be;ge++)Rr(ue[ge],k,K,Y)}function Xa(P,k,K,Y){const z=P.opaque,ue=P.transmissive,ge=P.transparent;h.setupLightsView(K),J===!0&&Q.setGlobalState(x.clippingPlanes,K),Y&&Pe.viewport(R.copy(Y)),z.length>0&&Hi(z,k,K),ue.length>0&&Hi(ue,k,K),ge.length>0&&Hi(ge,k,K),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Ka(P,k,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Y.id]===void 0&&(h.state.transmissionRenderTarget[Y.id]=new Ho(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?br:zo,minFilter:Po,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const ue=h.state.transmissionRenderTarget[Y.id],ge=Y.viewport||R;ue.setSize(ge.z*x.transmissionResolutionScale,ge.w*x.transmissionResolutionScale);const be=x.getRenderTarget();x.setRenderTarget(ue),x.getClearColor(D),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Be&&Ue.render(K);const Ce=x.toneMapping;x.toneMapping=ho;const Ke=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),h.setupLightsView(Y),J===!0&&Q.setGlobalState(x.clippingPlanes,Y),Hi(P,K,Y),L.updateMultisampleRenderTarget(ue),L.updateRenderTargetMipmap(ue),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Oe=0,tt=k.length;Oe<tt;Oe++){const st=k[Oe],It=st.object,wt=st.geometry,it=st.material,Fe=st.group;if(it.side===ht&&It.layers.test(Y.layers)){const Ht=it.side;it.side=fn,it.needsUpdate=!0,Ya(It,K,Y,wt,it,Fe),it.side=Ht,it.needsUpdate=!0,Ve=!0}}Ve===!0&&(L.updateMultisampleRenderTarget(ue),L.updateRenderTargetMipmap(ue))}x.setRenderTarget(be),x.setClearColor(D,I),Ke!==void 0&&(Y.viewport=Ke),x.toneMapping=Ce}function Hi(P,k,K){const Y=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ue=P.length;z<ue;z++){const ge=P[z],be=ge.object,Ce=ge.geometry,Ke=ge.group;let Ve=ge.material;Ve.allowOverride===!0&&Y!==null&&(Ve=Y),be.layers.test(K.layers)&&Ya(be,k,K,Ce,Ve,Ke)}}function Ya(P,k,K,Y,z,ue){P.onBeforeRender(x,k,K,Y,z,ue),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(x,k,K,Y,P,ue),z.transparent===!0&&z.side===ht&&z.forceSinglePass===!1?(z.side=fn,z.needsUpdate=!0,x.renderBufferDirect(K,k,Y,z,P,ue),z.side=ri,z.needsUpdate=!0,x.renderBufferDirect(K,k,Y,z,P,ue),z.side=ht):x.renderBufferDirect(K,k,Y,z,P,ue),P.onAfterRender(x,k,K,Y,z,ue)}function zi(P,k,K){k.isScene!==!0&&(k=He);const Y=me.get(P),z=h.state.lights,ue=h.state.shadowsArray,ge=z.state.version,be=Te.getParameters(P,z.state,ue,k,K),Ce=Te.getProgramCacheKey(be);let Ke=Y.programs;Y.environment=P.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(P.isMeshStandardMaterial?W:C).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?k.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",je),Ke=new Map,Y.programs=Ke);let Ve=Ke.get(Ce);if(Ve!==void 0){if(Y.currentProgram===Ve&&Y.lightsStateVersion===ge)return qa(P,be),Ve}else be.uniforms=Te.getUniforms(P),P.onBeforeCompile(be,x),Ve=Te.acquireProgram(be,Ce),Ke.set(Ce,Ve),Y.uniforms=be.uniforms;const Oe=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Oe.clippingPlanes=Q.uniform),qa(P,be),Y.needsLights=jl(P),Y.lightsStateVersion=ge,Y.needsLights&&(Oe.ambientLightColor.value=z.state.ambient,Oe.lightProbe.value=z.state.probe,Oe.directionalLights.value=z.state.directional,Oe.directionalLightShadows.value=z.state.directionalShadow,Oe.spotLights.value=z.state.spot,Oe.spotLightShadows.value=z.state.spotShadow,Oe.rectAreaLights.value=z.state.rectArea,Oe.ltc_1.value=z.state.rectAreaLTC1,Oe.ltc_2.value=z.state.rectAreaLTC2,Oe.pointLights.value=z.state.point,Oe.pointLightShadows.value=z.state.pointShadow,Oe.hemisphereLights.value=z.state.hemi,Oe.directionalShadowMap.value=z.state.directionalShadowMap,Oe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Oe.spotShadowMap.value=z.state.spotShadowMap,Oe.spotLightMatrix.value=z.state.spotLightMatrix,Oe.spotLightMap.value=z.state.spotLightMap,Oe.pointShadowMap.value=z.state.pointShadowMap,Oe.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Ve,Y.uniformsList=null,Ve}function ja(P){if(P.uniformsList===null){const k=P.currentProgram.getUniforms();P.uniformsList=ir.seqWithValue(k.seq,P.uniforms)}return P.uniformsList}function qa(P,k){const K=me.get(P);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Kl(P,k,K,Y,z){k.isScene!==!0&&(k=He),L.resetTextureUnits();const ue=k.fog,ge=Y.isMeshStandardMaterial?k.environment:null,be=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:un,Ce=(Y.isMeshStandardMaterial?W:C).get(Y.envMap||ge),Ke=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ve=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!K.morphAttributes.position,tt=!!K.morphAttributes.normal,st=!!K.morphAttributes.color;let It=ho;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(It=x.toneMapping);const wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,it=wt!==void 0?wt.length:0,Fe=me.get(Y),Ht=h.state.lights;if(J===!0&&(ce===!0||P!==T)){const qt=P===T&&Y.id===M;Q.setState(Y,P,qt)}let ct=!1;Y.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Ht.state.version||Fe.outputColorSpace!==be||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==Ce||Y.fog===!0&&Fe.fog!==ue||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Q.numPlanes||Fe.numIntersection!==Q.numIntersection)||Fe.vertexAlphas!==Ke||Fe.vertexTangents!==Ve||Fe.morphTargets!==Oe||Fe.morphNormals!==tt||Fe.morphColors!==st||Fe.toneMapping!==It||Fe.morphTargetsCount!==it)&&(ct=!0):(ct=!0,Fe.__version=Y.version);let Tn=Fe.currentProgram;ct===!0&&(Tn=zi(Y,k,z));let Wo=!1,on=!1,hi=!1;const St=Tn.getUniforms(),dn=Fe.uniforms;if(Pe.useProgram(Tn.program)&&(Wo=!0,on=!0,hi=!0),Y.id!==M&&(M=Y.id,on=!0),Wo||T!==P){Pe.buffers.depth.getReversed()?(te.copy(P.projectionMatrix),ef(te),tf(te),St.setValue(N,"projectionMatrix",te)):St.setValue(N,"projectionMatrix",P.projectionMatrix),St.setValue(N,"viewMatrix",P.matrixWorldInverse);const Zt=St.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,ee.setFromMatrixPosition(P.matrixWorld)),ze.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&St.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,on=!0,hi=!0)}if(z.isSkinnedMesh){St.setOptional(N,z,"bindMatrix"),St.setOptional(N,z,"bindMatrixInverse");const qt=z.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),St.setValue(N,"boneTexture",qt.boneTexture,L))}z.isBatchedMesh&&(St.setOptional(N,z,"batchingTexture"),St.setValue(N,"batchingTexture",z._matricesTexture,L),St.setOptional(N,z,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",z._indirectTexture,L),St.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",z._colorsTexture,L));const pn=K.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Ae.update(z,K,Tn),(on||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,St.setValue(N,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(dn.envMap.value=Ce,dn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),on&&(St.setValue(N,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&Yl(dn,hi),ue&&Y.fog===!0&&pe.refreshFogUniforms(dn,ue),pe.refreshMaterialUniforms(dn,Y,F,B,h.state.transmissionRenderTarget[P.id]),ir.upload(N,ja(Fe),dn,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ir.upload(N,ja(Fe),dn,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&St.setValue(N,"center",z.center),St.setValue(N,"modelViewMatrix",z.modelViewMatrix),St.setValue(N,"normalMatrix",z.normalMatrix),St.setValue(N,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const qt=Y.uniformsGroups;for(let Zt=0,wr=qt.length;Zt<wr;Zt++){const _o=qt[Zt];G.update(_o,Tn),G.bind(_o,Tn)}}return Tn}function Yl(P,k){P.ambientLightColor.needsUpdate=k,P.lightProbe.needsUpdate=k,P.directionalLights.needsUpdate=k,P.directionalLightShadows.needsUpdate=k,P.pointLights.needsUpdate=k,P.pointLightShadows.needsUpdate=k,P.spotLights.needsUpdate=k,P.spotLightShadows.needsUpdate=k,P.rectAreaLights.needsUpdate=k,P.hemisphereLights.needsUpdate=k}function jl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,k,K){const Y=me.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),me.get(P.texture).__webglTexture=k,me.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,k){const K=me.get(P);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0};const ql=N.createFramebuffer();this.setRenderTarget=function(P,k=0,K=0){w=P,b=k,S=K;let Y=!0,z=null,ue=!1,ge=!1;if(P){const Ce=me.get(P);if(Ce.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(Ce.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Ce.__hasExternalTextures)L.rebindTextures(P,me.get(P.texture).__webglTexture,me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Oe=P.depthTexture;if(Ce.__boundDepthTexture!==Oe){if(Oe!==null&&me.has(Oe)&&(P.width!==Oe.image.width||P.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(ge=!0);const Ve=me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ve[k])?z=Ve[k][K]:z=Ve[k],ue=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?z=me.get(P).__webglMultisampledFramebuffer:Array.isArray(Ve)?z=Ve[K]:z=Ve,R.copy(P.viewport),y.copy(P.scissor),U=P.scissorTest}else R.copy(ae).multiplyScalar(F).floor(),y.copy(se).multiplyScalar(F).floor(),U=Se;if(K!==0&&(z=ql),Pe.bindFramebuffer(N.FRAMEBUFFER,z)&&Y&&Pe.drawBuffers(P,z),Pe.viewport(R),Pe.scissor(y),Pe.setScissorTest(U),ue){const Ce=me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ce.__webglTexture,K)}else if(ge){const Ce=me.get(P.texture),Ke=k;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,K,Ke)}else if(P!==null&&K!==0){const Ce=me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(P,k,K,Y,z,ue,ge){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be){Pe.bindFramebuffer(N.FRAMEBUFFER,be);try{const Ce=P.texture,Ke=Ce.format,Ve=Ce.type;if(!ze.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=P.width-Y&&K>=0&&K<=P.height-z&&N.readPixels(k,K,Y,z,De.convert(Ke),De.convert(Ve),ue)}finally{const Ce=w!==null?me.get(w).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(P,k,K,Y,z,ue,ge){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be)if(k>=0&&k<=P.width-Y&&K>=0&&K<=P.height-z){Pe.bindFramebuffer(N.FRAMEBUFFER,be);const Ce=P.texture,Ke=Ce.format,Ve=Ce.type;if(!ze.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Oe),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(k,K,Y,z,De.convert(Ke),De.convert(Ve),0);const tt=w!==null?me.get(w).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,tt);const st=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nf(N,st,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.deleteBuffer(Oe),N.deleteSync(st),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,k=null,K=0){const Y=Math.pow(2,-K),z=Math.floor(P.image.width*Y),ue=Math.floor(P.image.height*Y),ge=k!==null?k.x:0,be=k!==null?k.y:0;L.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,ge,be,z,ue),Pe.unbindTexture()};const $l=N.createFramebuffer(),Zl=N.createFramebuffer();this.copyTextureToTexture=function(P,k,K=null,Y=null,z=0,ue=null){ue===null&&(z!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=z,z=0):ue=0);let ge,be,Ce,Ke,Ve,Oe,tt,st,It;const wt=P.isCompressedTexture?P.mipmaps[ue]:P.image;if(K!==null)ge=K.max.x-K.min.x,be=K.max.y-K.min.y,Ce=K.isBox3?K.max.z-K.min.z:1,Ke=K.min.x,Ve=K.min.y,Oe=K.isBox3?K.min.z:0;else{const pn=Math.pow(2,-z);ge=Math.floor(wt.width*pn),be=Math.floor(wt.height*pn),P.isDataArrayTexture?Ce=wt.depth:P.isData3DTexture?Ce=Math.floor(wt.depth*pn):Ce=1,Ke=0,Ve=0,Oe=0}Y!==null?(tt=Y.x,st=Y.y,It=Y.z):(tt=0,st=0,It=0);const it=De.convert(k.format),Fe=De.convert(k.type);let Ht;k.isData3DTexture?(L.setTexture3D(k,0),Ht=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Ht=N.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Ht=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const ct=N.getParameter(N.UNPACK_ROW_LENGTH),Tn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Wo=N.getParameter(N.UNPACK_SKIP_PIXELS),on=N.getParameter(N.UNPACK_SKIP_ROWS),hi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ke),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe);const St=P.isDataArrayTexture||P.isData3DTexture,dn=k.isDataArrayTexture||k.isData3DTexture;if(P.isDepthTexture){const pn=me.get(P),qt=me.get(k),Zt=me.get(pn.__renderTarget),wr=me.get(qt.__renderTarget);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,wr.__webglFramebuffer);for(let _o=0;_o<Ce;_o++)St&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(P).__webglTexture,z,Oe+_o),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(k).__webglTexture,ue,It+_o)),N.blitFramebuffer(Ke,Ve,ge,be,tt,st,ge,be,N.DEPTH_BUFFER_BIT,N.NEAREST);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||P.isRenderTargetTexture||me.has(P)){const pn=me.get(P),qt=me.get(k);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,$l),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zl);for(let Zt=0;Zt<Ce;Zt++)St?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,z,Oe+Zt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,z),dn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,ue,It+Zt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,ue),z!==0?N.blitFramebuffer(Ke,Ve,ge,be,tt,st,ge,be,N.COLOR_BUFFER_BIT,N.NEAREST):dn?N.copyTexSubImage3D(Ht,ue,tt,st,It+Zt,Ke,Ve,ge,be):N.copyTexSubImage2D(Ht,ue,tt,st,Ke,Ve,ge,be);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else dn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ht,ue,tt,st,It,ge,be,Ce,it,Fe,wt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ht,ue,tt,st,It,ge,be,Ce,it,wt.data):N.texSubImage3D(Ht,ue,tt,st,It,ge,be,Ce,it,Fe,wt):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,tt,st,ge,be,it,Fe,wt.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,tt,st,wt.width,wt.height,it,wt.data):N.texSubImage2D(N.TEXTURE_2D,ue,tt,st,ge,be,it,Fe,wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wo),N.pixelStorei(N.UNPACK_SKIP_ROWS,on),N.pixelStorei(N.UNPACK_SKIP_IMAGES,hi),ue===0&&k.generateMipmaps&&N.generateMipmap(Ht),Pe.unbindTexture()},this.copyTextureToTexture3D=function(P,k,K=null,Y=null,z=0){return er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,k,K,Y,z)},this.initRenderTarget=function(P){me.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),Pe.unbindTexture()},this.resetState=function(){b=0,S=0,w=null,Pe.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return of}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Pt._getUnpackColorSpace()}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var cn=Uint8Array,Jo=Uint16Array,Zh=Int32Array,xl=new cn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ml=new cn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Qh=new cn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Sl=function(e,n){for(var t=new Jo(31),o=0;o<31;++o)t[o]=n+=1<<e[o-1];for(var i=new Zh(t[30]),o=1;o<30;++o)for(var r=t[o];r<t[o+1];++r)i[r]=r-t[o]<<5|o;return{b:t,r:i}},El=Sl(xl,2),bl=El.b,Jh=El.r;bl[28]=258,Jh[258]=28;var em=Sl(Ml,0),tm=em.b,ga=new Jo(32768);for(var Mt=0;Mt<32768;++Mt){var io=(Mt&43690)>>1|(Mt&21845)<<1;io=(io&52428)>>2|(io&13107)<<2,io=(io&61680)>>4|(io&3855)<<4,ga[Mt]=((io&65280)>>8|(io&255)<<8)>>1}var yi=(function(e,n,t){for(var o=e.length,i=0,r=new Jo(n);i<o;++i)e[i]&&++r[e[i]-1];var a=new Jo(n);for(i=1;i<n;++i)a[i]=a[i-1]+r[i-1]<<1;var s;if(t){s=new Jo(1<<n);var c=15-n;for(i=0;i<o;++i)if(e[i])for(var f=i<<4|e[i],d=n-e[i],l=a[e[i]-1]++<<d,u=l|(1<<d)-1;l<=u;++l)s[ga[l]>>c]=f}else for(s=new Jo(o),i=0;i<o;++i)e[i]&&(s[i]=ga[a[e[i]-1]++]>>15-e[i]);return s}),ki=new cn(288);for(var Mt=0;Mt<144;++Mt)ki[Mt]=8;for(var Mt=144;Mt<256;++Mt)ki[Mt]=9;for(var Mt=256;Mt<280;++Mt)ki[Mt]=7;for(var Mt=280;Mt<288;++Mt)ki[Mt]=8;var Tl=new cn(32);for(var Mt=0;Mt<32;++Mt)Tl[Mt]=5;var nm=yi(ki,9,1),om=yi(Tl,5,1),Vr=function(e){for(var n=e[0],t=1;t<e.length;++t)e[t]>n&&(n=e[t]);return n},An=function(e,n,t){var o=n/8|0;return(e[o]|e[o+1]<<8)>>(n&7)&t},Wr=function(e,n){var t=n/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(n&7)},im=function(e){return(e+7)/8|0},rm=function(e,n,t){return(t==null||t>e.length)&&(t=e.length),new cn(e.subarray(n,t))},am=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Cn=function(e,n,t){var o=new Error(n||am[e]);if(o.code=e,Error.captureStackTrace&&Error.captureStackTrace(o,Cn),!t)throw o;return o},sm=function(e,n,t,o){var i=e.length,r=0;if(!i||n.f&&!n.l)return t||new cn(0);var a=!t,s=a||n.i!=2,c=n.i;a&&(t=new cn(i*3));var f=function(He){var Be=t.length;if(He>Be){var Le=new cn(Math.max(Be*2,He));Le.set(t),t=Le}},d=n.f||0,l=n.p||0,u=n.b||0,m=n.l,g=n.d,_=n.m,p=n.n,h=i*8;do{if(!m){d=An(e,l,1);var E=An(e,l+1,3);if(l+=3,E)if(E==1)m=nm,g=om,_=9,p=5;else if(E==2){var b=An(e,l,31)+257,S=An(e,l+10,15)+4,w=b+An(e,l+5,31)+1;l+=14;for(var M=new cn(w),T=new cn(19),R=0;R<S;++R)T[Qh[R]]=An(e,l+R*3,7);l+=S*3;for(var y=Vr(T),U=(1<<y)-1,D=yi(T,y,1),R=0;R<w;){var I=D[An(e,l,U)];l+=I&15;var v=I>>4;if(v<16)M[R++]=v;else{var O=0,B=0;for(v==16?(B=3+An(e,l,3),l+=2,O=M[R-1]):v==17?(B=3+An(e,l,7),l+=3):v==18&&(B=11+An(e,l,127),l+=7);B--;)M[R++]=O}}var F=M.subarray(0,b),X=M.subarray(b);_=Vr(F),p=Vr(X),m=yi(F,_,1),g=yi(X,p,1)}else Cn(1);else{var v=im(l)+4,x=e[v-4]|e[v-3]<<8,A=v+x;if(A>i){c&&Cn(0);break}s&&f(u+x),t.set(e.subarray(v,A),u),n.b=u+=x,n.p=l=A*8,n.f=d;continue}if(l>h){c&&Cn(0);break}}s&&f(u+131072);for(var ne=(1<<_)-1,ae=(1<<p)-1,se=l;;se=l){var O=m[Wr(e,l)&ne],Se=O>>4;if(l+=O&15,l>h){c&&Cn(0);break}if(O||Cn(2),Se<256)t[u++]=Se;else if(Se==256){se=l,m=null;break}else{var H=Se-254;if(Se>264){var R=Se-257,J=xl[R];H=An(e,l,(1<<J)-1)+bl[R],l+=J}var ce=g[Wr(e,l)&ae],te=ce>>4;ce||Cn(3),l+=ce&15;var X=tm[te];if(te>3){var J=Ml[te];X+=Wr(e,l)&(1<<J)-1,l+=J}if(l>h){c&&Cn(0);break}s&&f(u+131072);var Ee=u+H;if(u<X){var ee=r-X,de=Math.min(X,Ee);for(ee+u<0&&Cn(3);u<de;++u)t[u]=o[ee+u]}for(;u<Ee;++u)t[u]=t[u-X]}}n.l=m,n.p=se,n.b=u,n.f=d,m&&(d=1,n.m=_,n.d=g,n.n=p)}while(!d);return u!=t.length&&a?rm(t,0,u):t.subarray(0,u)},cm=new cn(0),lm=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&Cn(6,"invalid gzip data");var n=e[3],t=10;n&4&&(t+=(e[10]|e[11]<<8)+2);for(var o=(n>>3&1)+(n>>4&1);o>0;o-=!e[t++]);return t+(n&2)},fm=function(e){var n=e.length;return(e[n-4]|e[n-3]<<8|e[n-2]<<16|e[n-1]<<24)>>>0};function um(e,n){var t=lm(e);return t+8>e.length&&Cn(6,"invalid gzip data"),sm(e.subarray(t,-8),{i:2},new cn(fm(e)),n)}var dm=typeof TextDecoder<"u"&&new TextDecoder,pm=0;try{dm.decode(cm,{stream:!0}),pm=1}catch{}const Go=new Map;let po,_a;const Al={value:0},Rl={value:0};function hm(e){const n=um(e),t=new DataView(n.buffer,n.byteOffset,n.byteLength),o=t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+o)));let r=4+o;function a(s,c){const f=r;if(r+=s.BYTES_PER_ELEMENT*c,r>n.length)throw new Error("Data aset tidak lengkap");return new s(n.slice(f,r).buffer)}for(const[s,[c,f,d,l]]of Object.entries(i)){const u=a(Uint16Array,3*c),m=a(Uint16Array,2*c),g=a(Int8Array,3*c),_=a(Uint8Array,3*c),p=a(Uint8Array,c),h=a(Uint16Array,f),E=new jt,v=(b,S,w)=>E.setAttribute(b,new Yt(S,w));v("position",Float32Array.from(u,(b,S)=>d[S%3]+b*l[S%3]/65535),3),v("normal",Float32Array.from(g,b=>b/127),3);const x=s==="store_shelf"?.27:["goods_sack","gas_cylinder","wooden_crate","plastic_stool"].includes(s)?.38:["tea_bottle","coffee_sachets","energy_drink","instant_noodle_pack","instant_noodle_cup","water_gallon","condensed_milk"].includes(s)?.61:1,A=Float32Array.from(_,b=>(b/255)**2*x);for(let b=0;b<c;b++){const S=3*b,w=d[1]+l[1]*u[S+1]/65535;if(s==="banana_plant"&&p[b]===0&&w<3.2&&A[S+1]>A[S]){const M=Math.min(1,Math.max(0,(2.65-w)*.49));A[S]*=1+M*.35,A[S+1]*=1-M*.53,A[S+2]*=1-M*.24}if(s==="store_shelf")for(let M=0;M<3;M++)A[S+M]*=.45+.55*u[S+2]/65535}v("color",A,3),v("uv",Float32Array.from(m,b=>b/65535),2),E.setAttribute("sway",new Yt(p,1,!0)),E.setIndex(new Yt(h,1)),E.computeBoundingSphere(),E.name=s,Go.set(s,E)}if(r!==n.length||Go.size!==29)throw new Error("Versi aset berbeda")}async function mm(e,n){const t=new AbortController,o=setTimeout(()=>t.abort(),14e3);Go.clear(),po=void 0;try{const[i,r]=await Promise.all([fetch(new URL(""+new URL("asia-BQGpIAFp.bin",import.meta.url).href,import.meta.url),{signal:t.signal}),fetch(new URL(""+new URL("asia-DVftw43H.webp",import.meta.url).href,import.meta.url),{signal:t.signal})]);if(!i.ok||!r.ok)throw new Error("Paket belum tersedia");const[a,s]=await Promise.all([i.arrayBuffer(),r.blob()]),c=URL.createObjectURL(s);let f;try{f=await new Ua().loadAsync(c)}finally{URL.revokeObjectURL(c)}f.colorSpace=no,f.anisotropy=2,hm(new Uint8Array(a)),_a=new co({side:ht,map:f,vertexColors:!0,alphaTest:.37}),_a.onBeforeCompile=d=>{Object.assign(d.uniforms,{villageTime:Al,villageWind:Rl}),d.vertexShader=`attribute float sway; uniform float villageTime, villageWind;
`+d.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 ptA=(modelMatrix*vec4(position,1.)).xyz;
       float phaseA=dot(ptA.xz,vec2(.59,.28))+villageTime*1.33;
       float strengthA=sway*(.045+.18*villageWind)*(.73*sin(phaseA)+.27*sin(2.9*phaseA));
       transformed.xz+=strengthA*vec2(.79,.46);
       transformed.y-=abs(strengthA)*.15;
     `)},po=new In,po.name="Asia 3D Assets • PandhuWibowo",e.add(po),n.dataset.asia=String(Go.size)}catch(i){Go.clear(),n.dataset.asia="fallback",console.warn("Menggunakan bentuk lokal Pageraji.",i)}finally{clearTimeout(o)}}const nn=()=>!!po&&Go.size>0;function Kt(e,n,t,o,i=0,r=1,a=40,s=po){if(!nn())return null;const c=Go.get(e);if(!c)throw new Error("Model tidak dikenal "+e);const f=new at(c,_a);return f.name="Asia/"+e,f.castShadow=!0,f.receiveShadow=!0,f.position.set(n,t,o),f.rotation.order="YXZ",f.rotation.y=i,f.scale.setScalar(r),f.userData.range=a,s.add(f),f}function gm(e){if(!nn())return;const n=(o,i,r,a,s=1,c=0,f=17)=>{const[d,l]=e.xz(i,a);return Kt(o,d,e.level+.24+r,l,e.yaw+c,s,f)};n("store_shelf",-1.17,0,2.29,1.23,0,28),n("goods_sack",-1.4,0,2.917,.82,.08),n("wooden_crate",-.25,0,2.67,.86,-.12),n("plastic_stool",1.77,0,2.36,.93),n("gas_cylinder",-.3,0,3.18,1);for(let o=0;o<3;o++)n("water_gallon",-1.61+o*.35,.005,3.46,1.06);for(let o=0;o<5;o++)n("coffee_sachets",-1.84+.182*o,2.128,3.84,1.05);["tea_bottle","tea_bottle","energy_drink","energy_drink","condensed_milk","instant_noodle_pack","instant_noodle_cup","fish_sauce","chili_sauce","tea_bottle"].forEach((o,i)=>n(o,.25+i*.17,1.145,3.17+.046*Math.sin(3*i),1,0,15));for(let o=0;o<3;o++)n("instant_noodle_pack",.39+o*.154,1.145,3.404,1,-.12,13)}function _m(e,n){if(!nn()||e.x!==5.64&&e.x!==-8.12)return!1;const t=e.yaw-Math.PI/2,o=.62*Math.sin(t),i=.62*Math.cos(t),r=Qe(e.x+o,e.z+i),a=Qe(e.x-o,e.z-i),s=Kt(n?"maxi_scooter_elegant":"underbone_motorcycle",e.x,(r+a)/2+.009,e.z,t,n?.96:1,49);return s.rotation.x=-Math.atan2(r-a,1.24),n&&Kt("ojol_helmet",e.x-.27*Math.sin(t),s.position.y+.87,e.z-.27*Math.cos(t),t+.18,.93,23),!0}function vm(){if(nn()){for(const[e,n,t]of[[90,-3.45,.47],[89,-3.74,.4],[87,-4.25,.89],[86.4,-4,.97],[85.8,-4.3,.91],[84.7,-4.19,.73],[93,3.67,.47],[88,3.73,.35],[87.28,4,.69],[83.41,3.18,.54],[80.4,3.31,.51],[-.12,3.16,.41],[-1.18,3.42,.76],[-1.67,3.28,.65],[-2.16,3.46,.53],[-2.59,3.62,.44],[-4.25,3.38,.94],[-5,3.4,.86],[-43.3,3.53,.77],[-44.5,3.59,.79],[-46.7,-3.1,.33],[-51.6,-3.05,.37],[-52.75,-3.09,.35]]){const o=ye(e)+n;Nt(o,e)>.65&&!Lt(o,e,.18)&&Kt("grass_clump",o,lt(o,e)-.04,e,e*.77,t,25)}for(const e of[-44.1,-18,66]){const n=ye(e)-(e===-44.1?3.48:2.87);Kt("utility_pole",n,lt(n,e),e,Math.PI/2,.79,34).scale.set(.83,.795,.86)}for(const[e,n,t]of[[-7,4.2,1.44],[-12,-11,1.76],[-19,-3.8,1.2],[-28,9,1.24],[-39,-6,1.71],[-51,1,1.5],[-62,7,1.85],[-78,3,1.15],[-94,-6,1.73],[-125,3,1.36],[-148,-4,1.44],[-176,6,1.55],[-207,-8,1.32],[9,-7,1.56],[16,2,1.3]]){const o=Kt("boulders",en.x+an(e)+n,en.y+qo(e)-.34,en.z+e,e*1.36,t,124);o.scale.y*=1.18}for(const[e,n,t,o,i]of[[-14,1,6,"bamboo_clump",1.15],[-26,-1,9,"mango_tree",1.22],[-38,1,4,"rain_tree",1.38],[-59,-1,10,"bamboo_clump",1.12],[-80,1,6,"mango_tree",1.2],[-101,-1,9,"rain_tree",1.1],[-125,1,6,"bamboo_clump",.99],[-166,-1,11,"rain_tree",1.26],[-205,1,7,"bamboo_clump",1.05],[12,-1,9,"mango_tree",1.13]]){const r=en.x+an(e)+n*($n(e)+t),a=en.z+e;Kt(o,r,tn(r,a)-.16,a,e*.39,i,112)}}}function xm(e,n,t,o,i){if(!po)return;Al.value=n,Rl.value=t.wind;const r=i?o==="Tinggi"?1.25:o==="Sedang"?1.05:.85:.75;for(const a of po.children){const s=(a.position.x-e.x)**2+(a.position.z-e.z)**2;a.visible=s<(a.userData.range*r)**2,a.castShadow=i&&s<(o==="Tinggi"?36:19)**2}}let rr=71979;function Ko(e){rr=e}function V(e=0,n=1){return rr=Math.imul(rr,1664525)+1013904223>>>0,e+(n-e)*rr/4294967296}const $t=e=>e[Math.floor(V(0,e.length))],Ie=Math.PI,vn=Ie*2,Xe=Math.sin,We=Math.cos;function Bn(e,n,t){const o=document.createElement("canvas");o.width=e,o.height=n;const i=o.getContext("2d");t(i,e,n);const r=new el(o);return r.colorSpace=no,r.anisotropy=4,r}const Mm=new Ua,wl=[],Cl=[];function Vt(e){let n;wl.push(new Promise(o=>n=o));const t=Mm.load("./../assets/"+e+".webp",n,void 0,()=>{Cl.push(e);const o=document.createElement("canvas");o.width=o.height=1;const i=o.getContext("2d");i.fillStyle="#ccc",i.fillRect(0,0,1,1),t.image=o,t.needsUpdate=!0,n()});return t.colorSpace=no,t.anisotropy=4,t.wrapS=t.wrapT=Ni,t}const nt={};function Dt(e,n={},t=!1){const o=t?Ft:co;return nt[e]=new o({side:ht,vertexColors:!0,...n})}Dt("solid");Dt("cement",{map:Vt("beton")});Dt("litter",{map:Vt("serasah")});const yl=Vt("pematang");yl.anisotropy=1;Dt("verge",{map:yl,alphaTest:.46},!0);Dt("teras",{map:Vt("teras")});for(const[e,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const t=e==="meadow"?nt.fronds.map:Vt(n);t.anisotropy=1,Dt(e,{map:t,alphaTest:e==="meadow"?.72:.52},e==="meadow")}function mo(e,n,t,o,i,r,a,s="#fff"){const c=a%2*.5,f=a<2?.5:0,d=c+.006,l=c+.494,u=f+.006,m=f+.494;e.face([n-i/2,t,o],[n+i/2,t,o],[n+i/2,t+r,o],[n-i/2,t+r,o],s,a===1?"windows":"teras",null,[[d,u],[l,u],[l,m],[d,m]])}function Tt(e,n,t,o,i,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(i/(a?1.44:3.3))),f=a?0:.5;for(let d=0;d<c;d++){const l=n+i*(d/c-.5),u=l+i/c,m=f+(d%2?.494:.006),g=f+(d%2?.006:.494),_=.006+Math.min(.488,r*(a?.32:.135)),p=we(s,.61);e.face([l,t,o],[u,t,o],[u,t+r,o],[l,t+r,o],[p,p,s,s],"teras",null,[[m,.006],[g,.006],[g,_],[m,_]])}}Dt("leaf");Dt("vehicle");Dt("grass",{map:Vt("grass_ground")});Dt("windows",{map:nt.teras.map,emissiveMap:nt.teras.map});Dt("bulbs",{},!0);Dt("pools",{map:Bn(96,96,(e,n,t)=>{const o=e.createRadialGradient(48,48,1,48,48,48);o.addColorStop(0,"rgba(255,191,110,.73)"),o.addColorStop(.44,"rgba(255,159,76,.36)"),o.addColorStop(1,"rgba(254,171,78,0)"),e.fillStyle=o,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1,blending:gr,opacity:0},!0);const Pl=Vt("worn_asphalt_nor_gl"),Ll=Vt("worn_asphalt_rough");Pl.colorSpace=Ll.colorSpace=Co;const Ln={sheet:{value:null},mirrorProjection:{value:new On},reflection:{value:0},water:{value:0},rainClock:{value:new Bt},haze:{value:new Re},aggregate:{value:Vt("worn_asphalt")}},Ul=nt.asphalt=new di({map:Vt("aerial_asphalt_01"),normalMap:Pl,normalScale:new Bt(.52,.52),roughnessMap:Ll,roughness:1,vertexColors:!0,side:ht});Ul.map.anisotropy=8;Ul.onBeforeCompile=e=>{Object.assign(e.uniforms,Ln),e.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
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
 `)};function Fa(e,n,t,o=5.86){e.bulb(n,o,t,.264,.076,.145,"#fff7d6","bulbs",0),e.face([n-4.9,.061,t+5.4],[n+4.9,.061,t+5.4],[n+4.9,.061,t-5.4],[n-4.9,.061,t-5.4],"#fff","pools"),Ba.push([...e.xz(n,t),o])}const Ba=[];Dt("gravel",{map:Vt("brown_mud_dry")});Dt("roof",{map:Vt("roof_tiles")});Dt("palm",{map:Vt("palm_tree_bark")});Dt("shadow",{map:Bn(128,128,(e,n,t)=>{const o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#1b1720b0"),o.addColorStop(.55,"#1b17204a"),o.addColorStop(1,"#1b172000"),e.fillStyle=o,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1},!0);const Xr=new Map;function we(e,n=1){if(typeof e!="string")return n===1?e:e.map(o=>o*n);Xr.has(e)||Xr.set(e,new Re(e).toArray());const t=Xr.get(e);return n===1?t:[t[0]*n,t[1]*n,t[2]*n]}const Pi=new ui,Sm=new Jc(1,0),Em=new Jc(1,1),bm=(()=>{const e=Pi.attributes.position,n=Pi.attributes.normal,t=Array.from(Pi.index.array),o=[],i=[];for(let a=0;a<24;a++){const s=new Me().fromBufferAttribute(e,a),c=new Me().fromBufferAttribute(n,a),f=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(i[f]??=[]).push(a),o.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const f=o[a],d=o[s].clone().sub(f),l=o[c].clone().sub(f);d.cross(l).dot(f)<0?t.push(a,c,s):t.push(a,s,c)}for(let a=0;a<8;a++){r(...i[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>i[m].filter(g=>!n.getComponent(g,s)),[f,d]=c(a),[l,u]=c(a|1<<s);r(f,d,u),r(f,u,l)}}return t})(),Uo=[],Li=new Map;function Mo(e){for(const[n,t]of Li){const o=new jt;o.setAttribute("position",new Nn(t.v,3)),o.setAttribute("color",new Nn(t.col,3)),o.setAttribute("uv",new Nn(t.uv,2)),o.setIndex(t.i),o.computeVertexNormals(),o.computeBoundingSphere();const i=new at(o,nt[t.name]);i.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(t.name),i.receiveShadow=!0,i.name=t.name,i.matrixAutoUpdate=!1,e.add(i),Uo.push([i,t.name]),Li.delete(n)}}function _i(e,n,t){const o=e==="verge"||e==="litter"?23:e==="far"?999:Math.abs(n)>125||Math.abs(t)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(e)?21:73,i=e+Math.floor(n/o+.5)+"_"+Math.floor(t/o+.5);return Li.has(i)||Li.set(i,{name:e,v:[],col:[],uv:[],i:[]}),Li.get(i)}class qe{constructor(n=0,t=0,o=0){this.x=n,this.z=t,this.yaw=o,this.c=We(o),this.s=Xe(o)}xz(n,t){return[this.x+n*this.c+t*this.s,this.z+t*this.c-n*this.s]}at(n,t,o=0){const i=new qe(...this.xz(n,t),this.yaw+o);return i.level=this.level,i}levelHouse(n,t,o){this.level=lt(this.x,this.z);for(const i of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,lt(...this.xz(i*n/2,r*t/2))-o+.16)}block(n,t,o,i,r=4){pu(...this.xz(n,t),o,i,this.yaw,r)}vertex(n,t,o,i,r,a,s){const c=this.x+t*this.c+i*this.s,f=this.z+i*this.c-t*this.s,d=this.level!==void 0&&!["shadow","gravel"].includes(n.name),l=d&&o>.009?this.level:lt(c,f)-(d?.07:0);n.v.push(c,o+l,f),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,t,o,i,r,a="solid",s=[1,1],c){const f=_i(a,...this.xz(n[0],n[2])),d=f.v.length/3,[l,u]=s||[1,1],m=c||[[0,0],[l,0],[l,u],[0,u]],g=Array.isArray(r)&&typeof r[0]!="number",_=i?[n,t,o,i]:[n,t,o];for(let p=0;p<_.length;p++){const h=_[p];this.vertex(f,h[0],h[1],h[2],we(g?r[p]:r),m[p][0],m[p][1])}f.i.push(d,d+1,d+2),i&&f.i.push(d,d+2,d+3)}plane(n,t,o,i,r,a,s="solid",c){this.face([n-i/2,t-r/2,o],[n+i/2,t-r/2,o],[n+i/2,t+r/2,o],[n-i/2,t+r/2,o],a,s,c)}ground(n,t,o,i,r,a="solid",s=.012,c=1){this.face([n-o/2,s,t+i/2],[n+o/2,s,t+i/2],[n+o/2,s,t-i/2],[n-o/2,s,t-i/2],r,a,[o/c,i/c])}ao(n,t,o,i,r=.038){this.ground(n,t,o,i,"#ffffff","shadow",r,1),_i("shadow",...this.xz(n-o/2,t+i/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,t,o,i,r,a,s,c="solid",f=1){const d=_i(c,...this.xz(n,o)),l=d.v.length/3,u=Pi.attributes,m=Math.min(i,r,a),g=Math.abs(this.x)<132&&Math.abs(this.z)<142,_=m>.018&&(g||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,p=we(s),h=we(p,t<=r*.52?.64:.91);for(let E=0;E<24;E++){const v=u.position.getX(E),x=u.position.getY(E),A=u.position.getZ(E);this.vertex(d,n+v*(i-(E<8?0:2*_)),t+x*(r-(E>=8&&E<16?0:2*_)),o+A*(a-(E>=16?0:2*_)),x<0?h:p,u.uv.getX(E)*(E<8?a:i)/f,u.uv.getY(E)*(E>=8&&E<16?a:r)/f)}for(const E of _?bm:Pi.index.array)d.i.push(l+E)}bulb(n,t,o,i,r,a,s,c="leaf",f=.08){const d=_i(c,...this.xz(n,o)),l=(Math.max(i,r,a)>.067&&Math.hypot(this.x+n,this.z+o)<102?Em:Sm).attributes.position,u=d.v.length/3,m=we(s),g=V(-1,1);for(let _=0;_<l.count;_++){const p=l.getX(_),h=l.getY(_),E=l.getZ(_),v=1+f*Xe(21*p-56*h+93*E+5*g);this.vertex(d,n+p*i*v,t+h*r*v,o+E*a*v,we(m,.87+.28*h+.06*v),p,h),d.i.push(u+_)}}rod(n,t,o,i,r,a=6,s="solid",c=1){a>=5&&Math.max(o,i)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(o,i)>.085?14:10));const f=new Me(t[0]-n[0],t[1]-n[1],t[2]-n[2]).normalize(),d=new Me(Math.abs(f.x)<.8?1:0,Math.abs(f.x)<.8?0:1,0).cross(f).normalize(),l=new Me().crossVectors(f,d),u=_i(s,...this.xz(n[0],n[2])),m=u.v.length/3,g=we(r),_=we(g,.86);for(let p=0;p<=a;p++){const h=We(vn*p/a),E=Xe(vn*p/a),v=h*d.x+E*l.x,x=h*d.y+E*l.y,A=h*d.z+E*l.z;this.vertex(u,n[0]+v*o,n[1]+x*o,n[2]+A*o,_,p/a,0),this.vertex(u,t[0]+v*i,t[1]+x*i,t[2]+A*i,g,p/a,c);let b=m+p*2;p<a&&u.i.push(b,b+2,b+1,b+2,b+3,b+1)}}post(n,t,o,i,r,a=7,s="solid"){this.rod([n,0,t],[n,i,t],o,o*.88,r,a,s,Math.max(i/3,1))}}const Ge=new qe;function Tm(e,n,t,o,i=3,r=null){const a=Bn(1024,Math.round(1024/i),(s,c,f)=>{s.fillStyle=t,s.fillRect(0,0,c,f),s.strokeStyle=o,s.lineWidth=5,s.strokeRect(12,12,c-24,f-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=o;for(const[d,l,u,m]of n)s.fillStyle=m||o,s.font="bold "+Math.round(f*u)+"px sans-serif",s.fillText(d,c/2,f*l,c*.91);r&&r(s,c,f)});return Dt(e,{map:a}),e}function Am(e=!1){const{half:n,heights:t,step:o}=or.overview,i=n*2+1,r=e?3072.88:or.east,a=e?18489.18:or.north,s=[],c=[],f=[],d=[],l=new Re;for(let g=0;g<i;g++)for(let _=0;_<i;_++){const p=g*i+_,h=r+(_-n)*o,E=(g-n)*o-a,v=Math.hypot(h,E),x=405-153*g/i,A=Math.max(-.45,Math.min(.5,((t[p+1]||t[p])-(t[p-1]||t[p]))/197)),b=Math.max(0,Math.min(1,(t[p]-350)/500,(n-Math.abs(_-n))/9,(i-1-g)/7)),S=Math.max(0,t[p]-(e?125:232))*x/v;s.push(h*x/v,S*(e?1.88:1.44)*b-5*(1-b),E*x/v),l.set(t[p]>2970?"#777b88":"#325566").multiplyScalar(.96+A),l.lerp(new Re("#bfd8ea"),.1+.15*(1-g/i)+.11*(1-b)),l.lerp(new Re("#c7e0ee"),Math.pow(1-Math.min(1,S*b/68),2)),c.push(l.r,l.g,l.b),d.push(_/i,g/i),_*g&&f.push(p-i-1,p-1,p,p-i-1,p,p-i)}const u=new jt;for(const[g,_,p]of[["position",s,3],["color",c,3],["uv",d,2]])u.setAttribute(g,new Nn(_,p));u.setIndex(f),u.computeVertexNormals();const m=new at(u,new Ft({vertexColors:!0,fog:!1,side:ht}));return m.name="Gunung Slamet • GLO-30",m.renderOrder=-3,m}const{cos:Ut,sin:gt,PI:so}=Math,So=2*so,_t=(e,n=1)=>new Re(e).multiplyScalar(n).toArray(),Rn=(e,n,t=1)=>e.map((o,i)=>o+n[i]*t),Rm=(e,n,t)=>e.map((o,i)=>bi(o,n[i],t));function wm(e,n=!1){const t=hu(e),o=new Map,i=[];let r=e?5214:2629;const a=(x=0,A=1)=>x+(A-x)*((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296);function s(x,A){const b=x+A;return o.has(b)||o.set(b,{name:x,part:A,p:[],c:[],u:[],ix:[]}),o.get(b)}function c(x,A,b,S,w){return x.p.push(...A),x.c.push(...b),x.u.push(S,w),x.p.length/3-1}function f(x,A,b,S,w,M,T=[0,0,1,1],R=M){const[y,U,D,I]=T,O=c(x,A,M,y,U);c(x,b,M,D,U),c(x,S,R,D,I),c(x,w,R,y,I),x.ix.push(O,O+1,O+2,O,O+2,O+3)}function d(x,A,b,S){for(let w=0;w<b.length;w++)for(let M=0;M<A.length;M++){const T=S(A[M],b[w],M,w),R=c(x,...T),y=A.length;M*w&&x.ix.push(R-y-1,R-1,R,R-y-1,R,R-y)}}const l=(x,A,b)=>Array.from({length:b+1},(S,w)=>bi(x,A,w/b));function u(x,A,b,S,w,M="palm"){const T=new Me(...A).sub(new Me(...x)),R=T.length();T.normalize();const y=new Me(0,0,1);Math.abs(T.z)>.9&&y.set(1,0,0),y.cross(T).normalize();const U=T.clone().cross(y);function D(O){return y.clone().multiplyScalar(Ut(O)).addScaledVector(U,gt(O)).toArray()}const I=s(M,"Struktur");for(let O=0;O<7;O++){const B=D(O*So/7),F=D((O+1)*So/7);f(I,Rn(x,B,b),Rn(x,F,b),Rn(A,F,S),Rn(A,B,S),w,[O/7,0,(O+1)/7,R*.5])}}function m(x,A,b,S,w,M=!1,T=!1){const R=s("lava",M?"Bongkah":"Andesit"),y=a(0,So),U=a(.55,1.12),D=T?14:S>.54?9:5,I=T?8:S>.54?6:3,O=a(.42,1.29),B=_t(e?"#928e88":"#8d8383",O),F=a(-.27,.27),X=l(0,1,I),ne=l(0,So,D);if(d(R,ne,X,(ae,se)=>{const Se=.9+.095*gt(3*ae+y)+.102*Ut(2*ae-3*se+y)+.05*gt(5*ae+se*2),H=Math.pow(Math.max(0,gt(se*so)),.41+.2*Ut(y))*S*Se,J=Ut(ae)*H+F*S*se,ce=gt(ae)*H*U,te=A+w*(-Ut(so*se)+.18*gt(ae*2+y)*gt(se*so)+.085*Ut(ae*4-y)*gt(se*so)+.17*F),Ee=M?bi(.31,1,Pn((te-qo(b)-.1)/.24,0,1)):.62+.44*se;return[[x+J*Ut(y)-ce*gt(y),te,b+J*gt(y)+ce*Ut(y)],B.map(ee=>ee*Ee*Se),ae*S*.36,se*w*.83]}),M&&S>.56){const ae=s("froth","Buih");d(ae,l(0,So,16),[.58,1,1.23],(se,Se)=>{const H=S*Se*(.95+.136*Ut(3*se+y)),J=x+Ut(se)*H,ce=b+gt(se)*H*U+.26*S;return[[J,qo(ce)+.049,ce],_t("#def5ee",Se===1?.94:.055),se*S,Se]})}}function g(x,A,b,S,w,M=S,T=1,R=a(0,so)){const y=s("fronds",S>3?"Tajuk":"Semak");!e&&w<4&&(w=w===2?1:2),e||(M=Math.min(M,Math.max(1,Math.abs(x-Zn(b))*1.25-1.36)));const U=w>=4?3:w===0&&e?0:1,D=U%2*.5,I=U<2?.5:0;for(let O=0;O<2;O++){const B=R+so*O/2,F=M*.5*Ut(B),X=M*.5*gt(B);f(y,[x-F,A,b-X],[x+F,A,b+X],[x+F,A+S,b+X],[x-F,A+S,b-X],_t("#cacfc3",T*.64),[D+.003,I+.005,D+.494,I+.495],_t("#fffef8",T*1.13))}}function _(x,A,b,S,w){const M=s("leaf","Rumpun"),T=w?"#c8a169":"#8fa345";for(let R=0;R<7;R++){const y=a(0,So),U=Ut(y),D=gt(y),I=S*.036,O=S*a(.25,.87),B=x+.19*S*U,F=b+.19*S*D,X=c(M,[B+I*D,A,F-I*U],_t("#453d24"),0,0);c(M,[B-I*D,A,F+I*U],_t("#51442d"),0,1),c(M,[B+O*U,A+S*a(.45,1.23),F+O*D],_t(T,a(.78,1.42)),1,1),M.ix.push(X,X+1,X+2)}}const p=s("upland","Lereng"),h=s("earth","Jalur");if(e){d(s("current","Arus"),l(-1,1,38),l(-392,186,289),(A,b)=>{const S=an(b)+A*($n(b)+.84);return[[S,qo(b),b],_t("#377572",1+.44*A*A+.12*Ut(b*.5+A*4)),S,b]});for(const A of[-1,1]){d(p,l(-1.1,76,54),l(-392,186,395),(b,S)=>{const w=an(S)+A*($n(S)+b),M=Yn(w,S);return[[w,M,S],_t(b<2?"#95867a":"#80a443",a(.53,1.12)),w/4,S/4]});for(let b=0;b<760;b++){const S=a(-350,130),w=a(1,42),M=an(S)+A*($n(S)+w);if(Math.abs(M-hn(S))<2.15||Math.abs(S)<2.4||n&&A<0&&(S<-220&&S>-321||M<-22&&Math.abs(S)<6))continue;const T=Yn(M,S),R=a();if(w<5||R<.26){g(M,T-.21,S,a(.93,3.1),a()>.16?5:6);continue}const y=a(5.7,14.6)*Math.min(1,.44+w/14),U=Math.abs(M-hn(S))<8.4;g(M,T-.57,S,y,U?2:[0,1,2,2,3][b%5],Math.min(y*a(.66,1),1.45*Math.abs(M-hn(S))-1.8),a(.63,.98)),b%2===0&&u([M,T-.3,S],[M+.067,T+y*.58,S],.12,.06,_t("#957452"))}for(let b=0;b<790;b++){const S=a(-272,97),w=an(S)+A*($n(S)+a(-.12,2.11));Math.abs(w-hn(S))>1.42&&_(w,Yn(w,S)-.06,S,a(.22,.84),!1)}}for(const[A,b,S]of[[-9,-1,10],[-22,1,11.3],[-46,-1,13.5],[-37,1,9.6],[-74,-1,11],[-109,1,13],[-135,-1,11],[-165,1,12],[-204,-1,13]]){const w=an(A)+b*($n(A)+2.15),M=Yn(w,A),T=[w-1.26*b,M+S,A+.5];u([w,M-.4,A],T,.192,.087,_t("#fff0c9"));const R=s("leaf","Palem");for(let y=0;y<18;y++){const U=y*2.4,D=a(2.1,4.35),I=_t(y>14?"#97864e":"#729331",a(.63,1.28)),O=B=>Rn(T,[D*B*Ut(U),D*B*(1.7-y/18)-D*B*B*1.15,D*B*gt(U)]);for(let B=0;B<16;B++){const F=O(B/16),X=O((B+1)/16);for(const ne of[-1,1]){const ae=(.12+.6*gt(so*B/16))*ne,se=[-ae*gt(U)+.35*Ut(U),-.36*Math.abs(ae),ae*Ut(U)+.35*gt(U)];f(R,F,X,Rn(X,se,.88),Rn(F,se),I,[0,0,1,1],I.map(Se=>Se*.6))}}}}for(let A=0;A<440;A++){const b=a(-316,98),S=a(-.99,.99),w=an(b)+S*$n(b),M=a(.38,2.23);Math.abs(b)<4||Math.abs(w-hn(b))<M+1.1||m(w,qo(b)-M*.14,b,M,M*a(.51,1.05),!0,M>1.26)}for(const[A,b,S]of[[-5,-10,3],[7,-15,2.7],[1,-22,2.55],[-9,-29,2.1],[8,-45,3.1],[-6,-74,3.9],[4,-91,3.2],[-10,-115,3.1],[1,-163,3.9]])m(an(b)+A,qo(b)-.31,b,S,.76*S,!0,!0);const x=s("palm","Jembatan");for(let A=-90;A<91;A++){const b=A*.271;f(x,[b,2.85,1.46],[b+.268,2.85,1.46],[b+.268,2.85,-1.46],[b,2.85,-1.46],_t("#dfbd95",a(.55,1.36)),[0,0,.74,2.5])}for(const A of[-1,1]){const b=_t("#e3c291");for(let S=-24;S<=24;S+=3)A<0&&S>=-21&&S<=-18||(u([S,2.51,A*1.32],[S,3.86,A*1.32],.086,.077,b),S%12===0&&u([S,-.7,A*1.21],[S,2.85,A*1.21],.23,.19,b));for(const S of[2.74,3.28,3.8]){const w=S<3?.165:S<3.4?.031:.067;u([A<0&&S>3?-20.84:-24,S,A*1.32],[24,S,A*1.32],w,w,b),A<0&&S>3&&u([-24,S,-1.32],[-23.74,S,-1.32],w,w,b)}}d(h,[-1.15,0,1.15],l(-1.29,-12.6,36),(A,b)=>{const S=hn(b)+A,w=bi(2.85,Yn(hn(b),b),Pn(-b/12,0,1));return[[S,w+.072,b],_t("#e0bb8a"),A/2,b/3]});for(let A=0;A<2;A++)for(const b of[.09,.87]){const S=A?1:-1;for(let w=1;w<=11;w++){const M=T=>[hn(-T)+S*1.14,bi(2.85,Yn(hn(-T),-T),T/12)+b,-T];u(M(w),M(w+1),.062,.061,_t("#f1c59d")),w%3===1&&b<.15&&u(M(w),Rn(M(w),[0,.83,0]),.069,.064,_t("#f2cca4"))}}n||i.push({name:"skyline",part:"Slamet",g:Am(!0).geometry})}else{const x=[...l(-540,-16,66),...l(-15,-3,12),...l(-2.5,2.5,10),...l(3,15,12),...l(16,540,66)],A=[...l(-420,-6,70),...l(-5,358,484),...l(360,420,12)];if(d(p,x,A,(b,S)=>{const w=Zn(S)+b,M=Ao(w,S),T=Cs(w,S),R=Pn((Math.abs(b)-1.24)/1.53,0,1),y=Pn((T-2630+71*Ut(.2*w)+48*gt(.25*S))/428,0,1),U=Rm(_t("#84a053"),_t("#98827c"),y),D=a(-.14,.16)+.1*gt(w*2+S*3);return[[w,M+D*R,S],U.map(I=>I*(1+D*1.9)),w/4.25,S/4.25]}),!n){const{half:b,heights:S,step:w}=or.overview;d(s("hills","Punggung"),l(-b,b,2*b),l(-b,b,2*b),(M,T)=>{const R=M*w/10,y=T*w/10,U=S[Math.round((T+b)*(2*b+1)+M+b)];return[[R,(U-1750)/11.6-9,y],_t(U>2860?"#786863":"#42604b",a(.85,1.14)),M,T]}),d(s("hills","Lembah"),l(0,So,154),[-1,0,1],(M,T)=>{const R=941-60*T;return[[gt(M)*R,T===-1?-375:-48+68*T+20*gt(4*M)+5*Ut(14*M),Ut(M)*R],_t("#638477"),M,T]})}for(let b=0;b<1850;b++){const S=a(-51,381),w=a(1.8,76)*(b%2?1:-1),M=Zn(S)+w,T=Cs(M,S),R=Ao(M,S);if(!(S<13&&S>-7&&Math.abs(M)<10||n&&S>347&&Math.abs(w)<26))if(T<2670&&Math.abs(w)>3&&b%2===0){const y=a(2.4,9.3)*Pn((2830-T)/600,.45,1);g(M,R-.58,S,y,b%3?2:1,y*1.04,a(.54,.91))}else if(T<3050&&b%3!==1){const y=a(.69,3.55)*Pn((3350-T)/622,.49,1);g(M,R-.17,S,y,5,y*1.55,a(.48,.91))}else{const y=Math.min(a(.28,2.61),Math.abs(w)-1.47);m(M,R-y*.27,S,y,y*a(.52,1.05))}}for(let b=0;b<3200;b++){const S=a(-3,358),w=Zn(S)+(b%2?1:-1)*a(1.22,7.4),M=Ao(w,S);if(S>98&&a()>.08)_(w,M-.092,S,a(.23,.85),S<175);else{const T=a(.078,.45);m(w,M,S,T,T*.63)}}for(const b of t.steps){const S=t.at(b*t.len),w=b===1?[-4.35,Ao(-4.35,7.7)-.3,7.7]:[S.x-1.32,S.y-.4,S.z];if(u(w,Rn(w,[0,b===1?5.85:2.21,0]),.06,.052,_t("#bfb39b")),b===1)for(let M=0;M<2;M++){const T=s("flag","Merah Putih");d(T,l(0,1,22),[0,1],(R,y)=>[[w[0]-2.34*R,w[1]+5.79-.74*(M+1-y)-.17*R,w[2]+.32*gt(R*8)*R],_t(M?"#f9f5ed":"#dc1920"),R,y])}else for(let M=0;M<3;M++)u(Rn(w,[0,1.52+M*.2,0]),Rn(w,[0,1.72+M*.2,0]),.073,.073,_t(M%2?"#ffffff":"#d4602b"),"solid")}}const E=e?-11.8:352,v=e?-245:-1;d(h,[-1,-.86,-.32,.31,.78,1],l(E,v,Math.ceil((E-v)*2)),(x,A)=>{const b=e?hn(A):Zn(A),S=e?1.11:.84+.1*gt(A*.29),w=b+x*(S+.064*gt(A*1.7)+.061*Ut(A*.51)),M=(e?Yn(w,A):Ao(w,A))+.082+(e?0:.014*gt(A*1.08));return[[w,M,A],_t(e?"#be9e76":A>93?"#d5b48b":"#9d948b",(.93+.28*Ut(4*x))*a(.84,1.25)),x*.4,A/3]});for(let x=0;x<1550;x++){const A=a(v,e?-13:E),b=a(-.98,.98),S=(e?hn(A):Zn(A))+b,w=e?Yn(hn(A),A):Ao(S,A),M=a(.024,.091);m(S,w+.065,A,M,M*.53)}for(const{name:x,part:A,p:b,c:S,u:w,ix:M}of o.values()){const T=new jt;for(const[R,y,U]of[["position",b,3],["color",S,3],["uv",w,2]])T.setAttribute(R,new Nn(y,U));T.setIndex(M),T.computeVertexNormals(),T.computeBoundingSphere(),i.push({name:x,part:A,g:T})}return{out:i,trail:t}}const{abs:rn,cos:ro,sin:Eo,hypot:lc}=Math;function Dl(e){return e.computeVertexNormals(),e.computeBoundingSphere(),e}function Yo(){const e=[],n=[],t=[],o=[];function i(c,f,d,l,u,m){return e.push(c,f,d),t.push(...l),n.push(u,m),e.length/3-1}function r(c,f,d,l){o.push(c,f,d,c,d,l)}function a(){const c=new jt;for(const[f,d,l]of[["position",e,3],["uv",n,2],["color",t,3]])c.setAttribute(f,new Nn(d,l));return c.setIndex(o),Dl(c)}function s(...c){o.push(...c)}return{add:i,face:r,build:a,triangles:s}}function fc(e){const n=e?en:Qn,{out:t}=wm(e,!0);for(const{g:o,part:i}of t){const r=o.attributes.position,a=i==="Lereng";for(let s=0;s<r.count;s++){const c=r.getX(s),f=r.getZ(s),d=n.x+c,l=n.z+f;let u=n.y+r.getY(s);if(e)if(a){const m=rn(c-an(f))-$n(f);u=tn(d,l)-4*yn(m,48,76)-4*yn(rn(f+103),251,288)}else["Arus","Buih","Jembatan","Bongkah","Struktur","Jalur"].includes(i)||(u+=tn(d,l)-en.y-Yn(c,f));else u+=tn(d,l)-Qn.y-Ao(c,f),a&&(u-=7*yn(rn(c-Zn(f)),476,537)+6*yn(rn(f),396,420));r.setXYZ(s,d,u,l)}Dl(o)}return t}function Cm(){const e=[],n=Yo(),t=4,o=-720,i=1200,r=-1664,a=560,s=(i-o)/t+1;for(let E=r;E<=a;E+=t)for(let v=o;v<=i;v+=t){const x=v-en.x,A=E-en.z,b=rn(x-an(A))-$n(A),S=(1-yn(b,20,46))*(1-yn(rn(A+103),212,250)),w=(1-yn(rn(E-Qn.z),365,393))*(1-yn(rn(v-Qn.x-Zn(E-Qn.z)),367,431)),M=tn(v,E),T=M-5.2*S-7*w,R=.83+.081*Eo(.088*v+.14*E)+.12*Eo(.056*v-.09*E)+.06*ro(.317*v+E*.02),y=n.add(v,T,E,[.28*R,.42*R,.145*R],v/5,E/5);E>r&&v>o&&!(v>-560&&v<=560&&E>-560&&E<=560)&&n.triangles(y-s-1,y-1,y-s,y-1,y,y-s)}const c=n.build();e.push({g:c,name:"upland",part:"Perbukitan"});const f=Yo(),d=Yo(),l=Yo(),u=Yo(),m=Yo();let g=6349;const _=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function p(E,v,x,A){const b=tn(E,v)-Math.min(.7,.1*x),S=_()*3,w=.48+.48*_(),M=(.33+_()*.145)*x,T=.5,R=A?0:.5;for(let y=0;y<2;y++){const U=S+y*1.570796,D=M*ro(U),I=M*Eo(U),O=[.32*w,.41*w,.33*w],B=[w,w,.9*w],F=l.add(E-D,b,v-I,O,T+.004,R+.005);l.add(E+D,b,v+I,O,T+.493,R+.005),l.add(E+D,b+x,v+I,B,T+.493,R+.495),l.add(E-D,b+x,v-I,B,T+.004,R+.495),l.face(F,F+1,F+2,F+3)}}function h(E,v){const x=tn(E,v);for(let A=0;A<6;A++){const b=(S,w)=>[E+ro(S)*.084,x+w,v+Eo(S)*.084];for(const[S,w,M]of[[-.23,.73,[.22,.132,.06]],[.73,.84,[.96,.7,.2]],[.84,.96,[.66,.215,.046]]]){const T=A*1.047198,R=T+1.047198,y=u.add(...b(T,S),M,0,0);u.add(...b(T,w),M,0,1),u.add(...b(R,w),M,1,1),u.add(...b(R,S),M,1,0),u.face(y,y+1,y+2,y+3)}}}mu.forEach((E,v)=>{const x=[-16,-11,-8,-6,-4,-3,-2,-1,0,1,2,3,4,6,8,11,16],A=[-1,-.91,-.6,-.25,.15,.53,.92,1],b=(M,T,R)=>v?[M+R,T]:[M,T+R];let S=0,w=-4;for(let M=0;M<E.length;M++){const[T,R]=E[M],y=v?1.23:1.55;M&&(S+=lc(T-E[M-1][0],R-E[M-1][1]));const U=yn(M,0,12)*yn(E.length-1-M,0,14);for(const D of[x,A]){const I=D===x,O=I?d:f;for(let B=0;B<D.length;B++){const F=D[B],X=I?F:F*(y+.073*Eo(S*1.8)+.06*ro(S*.84)),[ne,ae]=b(T,R,X),se=tn(ne,ae),Se=.8+_()*.24+.084*ro(S*.68)+(I?0:.27*ro(F*3)),H=I?[.31*Se,.51*Se,.111*Se]:[.69*Se,.455*Se,.237*Se],J=se+(I?.024-1.4*yn(rn(F),10,16)-.66*(1-U):.085),ce=O.add(ne,J,ae,H,X/3,S/3);if(B&&M){const te=D.length;O.face(ce-te-1,ce-1,ce,ce-te)}}}if(!(M<18||M>=E.length-25)){S>w+24&&(h(...b(T,R,-y-.42)),w=S);for(const D of[-1,1]){const[I,O]=b(T,R,D*(y+.5+_()*1.51)),B=tn(I,O)-.05;for(let F=0;F<6;F++){const X=F*2.4,ne=.1+_()*.35,ae=I+.12*ro(X),se=O+.12*Eo(X),Se=m.add(ae-.022,B,se,[.06,.11,.023],0,0);m.add(ae+.022,B,se,[.063,.14,.029],1,0),m.add(ae+ne*ro(X),B+ne*1.46,se+ne*Eo(X),[.36,.5,.095],.5,1),m.triangles(Se,Se+1,Se+2)}if(_()>.53&&p(...b(T,R,D*(y+1.45+_()*3)),.63+2*_(),!0),_()>.63){const F=6+_()*63;p(...b(T,R,D*F),Math.min(F*.91,5+_()*12),!1)}}}}});for(let E=0;E<6500;E++){const v=_()*1260-215,x=-924+_()*1250;lc(v,x)<583||rn(v-en.x-an(x-en.z))<65||rn(v-gu(x))<27||rn(x-_u(v))<20||rn(v-Qn.x-Zn(x-Qn.z))<19||p(v,x,6+_()*13,!1)}for(const[E,v,x]of[[f,"earth","Setapak"],[d,"upland","Bahu"],[l,"fronds","Rimba"],[u,"solid","Patok"],[m,"leaf","Ilalang"]])e.push({name:v,part:x,g:E.build()});return e}const va={value:0},Il={value:new Re(1,1,1)};function uc(e){return new oo({uniforms:{t:va,n:{value:Vt("worn_asphalt_nor_gl")},sun:Il},transparent:e,depthWrite:!e,side:ht,vertexColors:!0,vertexShader:`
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
   }`})}function ym(e){const n=[],t=[],o=[],i=[],r=e?8:18,a=Math.ceil(2580/r)+1;for(let u=0;u<a;u++)for(let m=0;m<a;m++){const g=-976+m*r,_=-1872+u*r,p=u*a+m,h=tn(g,_),E=Pn(1-Math.min(m,u,a-1-m,a-1-u)*r/255,0,1),v=h-(e?4:9)-E*E*480,x=Pn((h-288+9*Math.sin(.084*g+.05*_))/98,0,1),A=Pn((h-4)/180,0,1),b=(tn(g+6,_)-tn(g-6,_))/12,S=Pn(.92-b*.63+.035*Math.cos(g+_),.38,1.5),w=new Re("#73945e").lerp(new Re("#29475a"),A).lerp(new Re("#7d7681"),x).multiplyScalar(S);n.push(g,v,_),t.push(w.r,w.g,w.b),o.push(m,u),m*u&&i.push(p-a-1,p-1,p-a,p-1,p,p-a)}const s=new jt;for(const[u,m,g]of[["position",n,3],["color",t,3],["uv",o,2]])s.setAttribute(u,new Nn(m,g));s.setIndex(i),s.computeVertexNormals(),s.computeBoundingSphere();const c=new Ft({vertexColors:!0,fog:!1,side:ht}),f={value:new Re},d={value:0};c.onBeforeCompile=u=>{u.uniforms.haze=f,u.uniforms.humidity=d,u.vertexShader=`varying vec2 terrain;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 terrain=vec2(length(cameraPosition-position),position.y);`),u.fragmentShader=`varying vec2 terrain; uniform vec3 haze; uniform float humidity;
`+u.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  float air=1.-exp(-terrain.x*.00036);
  float low=(1.-smoothstep(0.,389.,terrain.y))*smoothstep(50.,380.,terrain.x);
  float blend=clamp(air*.52+low*.37+humidity*smoothstep(28.,260.,terrain.x),0.,1.);
  vec3 sky=haze*mix(vec3(.49,.71,.94),vec3(1.),low);
  diffuseColor.rgb=mix(diffuseColor.rgb,sky,blend);`)};const l=new at(s,c);return l.userData.relief=!0,l.name="Slamet • relief",l.renderOrder=-2,{mesh:l,update(u){c.color.setScalar(.088+.91*u.day),f.value.copy(u.mist),d.value=u.fog*1.25+u.cloud*.13}}}function*Pm(e){const n=e.index.array,t=e.attributes.position.array,o=new Map,i=72;for(let a=0;a<n.length;a+=3){const s=n[a]*3,c=Math.floor(t[s]/i)*512+Math.floor(t[s+2]/i);o.has(c)||o.set(c,[]),o.get(c).push(n[a],n[a+1],n[a+2])}const r=new Int32Array(t.length/3);for(const a of o.values()){const s=[],c=[];for(const d of a)r[d]||(r[d]=c.push(d)),s.push(r[d]-1);const f=new jt;for(const[d,l]of Object.entries(e.attributes)){const u=l.itemSize,m=new Float32Array(c.length*u);for(let g=0;g<c.length;g++)for(let _=0;_<u;_++)m[g*u+_]=l.array[c[g]*u+_];f.setAttribute(d,new Yt(m,u))}for(const d of c)r[d]=0;f.setIndex(s),f.computeBoundingSphere(),yield f}}async function Lm(e,n,t){const o=ym(n);e.add(o.mesh);const i=nt.gravel.map,r={upland:new co({vertexColors:!0,side:ht,map:Vt("grass_ground"),color:new Re(2.88,2.86,2.88)}),lava:new co({vertexColors:!0,side:ht,map:i,color:new Re(2.9,4.4,6.8)}),flag:new co({vertexColors:!0,side:ht}),earth:new co({vertexColors:!0,side:ht,map:nt.gravel.map,color:new Re(3.87,3.81,3.74)}),current:n?uc(!1):new co({vertexColors:!0,side:ht}),froth:n?uc(!0):new Ft({vertexColors:!0,side:ht,transparent:!0,opacity:.43}),fronds:nt.fronds.clone(),palm:nt.palm.clone(),leaf:nt.leaf.clone(),solid:nt.solid};r.lava.flatShading=!1,r.lava.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dry=.36+min(1.3,1.99*grain.r+.33*texture2D(map,vMapUv*4.).r);
   diffuseColor.rgb*=vec3(.35,.225,.155)*dry;
  `)},r.upland.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dust=dot(grain,vec3(.45,.31,.24));
   diffuseColor.rgb*=mix(grain,vec3(dust),.67);
  `)},r.fronds.alphaTest=.45;for(const f of["leaf","fronds","flag"])r[f].onBeforeCompile=d=>{d.uniforms.flowClock=va;const l=f==="flag"?"transformed.z+=.24*uv.x*sin(flowClock*4.+uv.x*11.);":f==="leaf"?"transformed.x+=.074*uv.y*sin(position.x+position.z+flowClock*2.);":"transformed.x+=.056*fract(uv.y*2.)*sin(position.z*.6+flowClock*1.7);";f==="fronds"&&(d.fragmentShader=d.fragmentShader.replace("#include <fog_fragment>",Ye.fog_fragment.replace("fogColor, fogFactor","fogColor * vec3(.72,.84,.86), fogFactor"))),d.vertexShader=`uniform float flowClock;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+l)},r[f].customProgramCacheKey=()=>f;const a=[];function s(f){for(const{g:d,name:l,part:u}of f){for(const m of Pm(d)){const g=new at(m,r[l]);g.name=u,g.receiveShadow=!0,g.castShadow=["lava","fronds","palm","flag","solid"].includes(l),g.visible=!1,g.matrixAutoUpdate=!1,a.push(g),e.add(g)}d.dispose()}}s(fc(!0)),await t("Merangkai jalur pendakian dan puncak…"),s(fc(!1)),await t("Menyambung jalan desa dengan jembatan dan hutan…"),s(Cm());const c=new In;if(n){const f=document.createElement("canvas");f.width=f.height=128;const d=f.getContext("2d"),l=d.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(255,255,255,.94)"),l.addColorStop(.46,"rgba(255,255,255,.4)"),l.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=l,d.fillRect(0,0,128,128);const u=new vu({map:new el(f),opacity:.46,depthWrite:!1,fog:!1});for(let m=0;m<94;m++){const g=m*2.399,_=646+122*Math.sin(m*6.061),p=new xu(u);p.position.set(Qn.x+Math.sin(g)*_,143+21*Math.sin(m*.57),Qn.z+Math.cos(g)*_),p.scale.set(182+77*Math.sin(m*5),45+16*Math.cos(m),1),c.add(p)}e.add(c)}return(f,d,l,u)=>{o.update(d),va.value=l,Il.value.copy(d.tint).multiplyScalar(.25+.75*d.day);const m=f.position,g=u?390:n?171:97;for(const _ of a){const{center:p,radius:h}=_.geometry.boundingSphere;_.visible=(m.x-p.x)**2+(m.z-p.z)**2<(h+g)**2}if(n&&(c.visible=m.y>190,c.visible)){c.position.x=17*Math.sin(l*.05);const _=c.children[0].material;_.color.copy(d.mist),_.opacity=.55*Pn((m.y-190)/52,0,1)}}}const{sin:At,cos:$o,PI:ji,hypot:dc}=Math,ar=new Map,xa=[],ci=4,Ga=(e,n)=>e*4096+n;function Um(e,n,t,o,i){const r=Ga(Math.floor(e/ci),Math.floor(n/ci));ar.has(r)||ar.set(r,[]),ar.get(r).push({x:e,z:n,h:t,red:o,base:i})}function Nl(e,n,t,o,i){xa.push({x:e,z:n,h:t,kind:o,span:i})}function Ol(e){let n=e|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const Dm=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(e=>new Re(e));class Fl{constructor(n){this.rand=Ol(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,t,o,i,r,a,s,c){const f=Dm[i];this.xyz.push(n,t,o),this.uv.push(a,s),this.rgb.push(f.r*r,f.g*r,f.b*r),this.flex.push(c)}blade(n,t,o,i,r,a,s,c,f,d,l,u=0,m=1){const g=At(i),_=$o(i),p=(this.rand()-.5)*r*.22,h=l?3:2,E=(this.rand()-.5)*.79;for(let v=0;v<=d;v++){const x=v/d,A=r*x,b=p*x*x,S=a*(l?.05+.95*At(ji*(.015+.975*x))**.64:.055+.945*(1-x*x)),w=t+s*x-c*x*x,M=m*(.43+.62*x+.19*At(x*ji)),T=u+.32*x*(Math.abs(s)+r)*(.37+.63*x),R=this.flex.length;for(let y=0;y<h;y++){const U=2*y/(h-1)-1,D=b+S*U;if(this.vertex(n+g*A+_*D,w+S*(U*E-.24*Math.abs(U)*l),o+_*A-g*D,f,M*(U===0?1.28:U>0?.89:1.03),y/(h-1),x,T),v&&y){const I=R+y;this.ix.push(I-h-1,I-1,I,I-h-1,I,I-h)}}}}grass(n,t,o,i,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),f=.65+.46*a();for(let d=0;d<r;d++){const l=s+d*2.399+a()*.32,u=i*(.51+.65*a()),m=.05+.22*a(),g=a()<.055?12:(c+d)%8;this.blade(n+At(l)*m*i,t-.012,o+$o(l)*m*i,l,u*(.13+.64*a()),.004+.011*a(),u*(.98+.31*a()),u*(.13+.57*a()),g,3,!1,0,f)}}bush(n,t,o,i,r){const a=this.rand,s=5+(i>.9?2:0);for(let c=0;c<s;c++){const f=c*2.4+At(n+o)*3,d=i*(.17+.31*a()),l=i*(.57+.45*a()),u=i*(.14+.12*a());this.blade(n,t,o,f,d,.009*i,l,0,12,2,!1);for(let m=0;m<6;m++){const g=.28+m*.142,_=n+At(f)*d*g,p=t+l*g,h=o+$o(f)*d*g,E=f+(m%2?-1:1)*(.29+a()*1.26),v=u*(.58+a()*.63);this.blade(_,p,h,E,v,v*(.135+a()*.17),v*(.45+.76*a()),v*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*g*(d+l),.7+.39*g)}}}banana(n){const t=this.rand,o=n*.57;for(let i=0;i<8;i++){const r=i*2.399+t()*.5,a=i/7,s=n*(.215+.235*a)*(.87+.23*t()),c=n*(.427+.214*t()),f=n*(.074+.647*a),d=i===7?12:i<3?9:[10,6,7,17][Math.floor(4*t())],l=n*(.05+.029*t()),u=o-.14*a,m=At(r),g=$o(r);for(const _ of[-1,1]){let p=-1;const h=18;for(let E=0;E<=h;E++){const v=E/h,x=.68+.46*v,A=l*(.04+.96*At(v*ji)**.57)*(.94+.09*t()),b=s*v*m,S=s*v*g,w=u+c*v-f*v*v,M=v*v*s*.49,T=this.flex.length;this.vertex(b,w,S,d,x*1.37,.5,v,M);const R=E>4&&E<h-1&&t()<.16,y=_*A*(R?.22:1);this.vertex(b+g*y+.03*m,w-.22*A+_*A*.31*At(v*4+i)+.014*At(7*E),S-m*y+.03*g,d,x*(_>0?.78:.99),_>0?1:0,v,M),p>=0&&this.ix.push(p,T,T+1,T+1,p+1,p),p=T}}this.blade(0,u+.004,0,r,s,.013,c,f,11,16,!1,0,1.06)}for(let i=0;i<6;i++)this.blade(0,-.074,0,i*1.047,.06,.084,o+.12,0,i%2?12:7,3,!1,0,.72)}palm(n,t){const o=this.rand;for(let i=0;i<12;i++){const r=i*2.399+.45*o(),a=i/11,s=t*(.3+o()*.18),c=s*(.63+.7*a),f=s*(1.31-.77*a),d=i===11?12:Math.floor(7*o());this.blade(0,n,0,r,s,.057,f,c,5,12,!1);for(let l=1;l<=18;l++){const u=l/19,m=At(r)*s*u,g=$o(r)*s*u,_=n+f*u-c*u*u,p=s*(.087+.155*At(ji*u))*(.82+.26*o());for(const h of[-1,1])this.blade(m,_,g,r+h*(1.19-.72*u),p,.036+.022*o(),.058,p*(.66+.33*o()),d,3,!1,u*s*.78,.62+.39*o())}}}geometry(){const n=new jt;for(const[t,o,i]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(t,new Nn(o,i));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function Im(e,n,t){const o=e*ci,i=n*ci,r=new Fl(Math.imul(e,10939)^Math.imul(n,19081)^29317),a=r.rand,s=Nt(o+2,i+2);if(s>7||s<-3)return;const c=lt(o,i);for(const f of ar.get(Ga(e,n))||[])r.bush(f.x-o,lt(f.x,f.z)-c+Math.max(-.045,f.base-.13),f.z-i,f.h,f.red);for(let f=0;f<109;f++){const d=Math.abs(i)<104&&Math.abs(o-ye(i))<12,l=d?(f%11+.5)*4/11:a()*4,u=d?(Math.floor(f/11)+.5)*.4:a()*4,m=o+l,g=i+u;if(Mu(m,g))continue;const _=Nt(m,g);if(_<.335||_>3.4||Mn(m,g)<-.026||Lt(m,g,.08)||_<1.5&&Su(m,g)||Number.isFinite(Eu(m,g)))continue;const p=.52+.21*At(2.75*m+1.2*g)+.18*$o(g*4.3-m)+.19*At(g*7-m*3);if(p<.23||_>1.8&&a()>.33)continue;const h=(.07+p*.29)*pt(_/.62,.47,1),E=Qe(m,g)-c;if(r.grass(l,E,u,h,t?8:5),p>.64&&a()>.74)for(let v=0;v<5;v++)r.blade(l,E,u,v*2.4,h*.98,.025+.024*a(),h*1.11,h*(.45+.52*a()),v%2?8:10,4,!0)}if(r.ix.length)return{x:o,y:c,z:i,flora:r}}function Nm(e,n){const t=new In;e.add(t);const o=Bn(256,512,(_,p,h)=>{const E=Ol(82),v=_.createImageData(p,h);for(let x=0;x<h;x++)for(let A=0;A<p;A++){const b=(A-128)/128,S=Math.abs(b),w=x/512,M=At(451*w+71*S+1.7*At(57*w)+2*At(5*S)),T=(w*23+S*1.74+.12*At(39*w)+.2*S*S)%1,R=Math.max(0,1-S*49),y=218+7*M+10*At(58*w+28*S)+E()*13+(T<.093?19:0)-23*S**3-9*At(S*13+w*51),U=(x*p+A)*4;v.data[U]=y+R*56,v.data[U+1]=y+6+R*38,v.data[U+2]=y-5+R*19,v.data[U+3]=255}_.putImageData(v,0,0)}),i=new di({side:ht,map:o,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new Me},c=`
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
    `)};const d=new Hc({depthPacking:zc});d.onBeforeCompile=f;const l=new Map;function u(_,p,h=!1){if(!_){l.set(p,null);return}const{x:E,y:v,z:x,flora:A}=_,b=A.geometry(),S=new at(b,i);S.name="botany",S.receiveShadow=!0,S.castShadow=h,h&&S.layers.enable(1),S.customDepthMaterial=d,S.position.set(E,v,x),t.add(S),S.userData.rest=n?null:b.attributes.position.array.slice(),S.userData.crown=h,l.set(p,S)}let m="",g=-1;return(_,p,h,E)=>{const v=Math.floor(_.x/ci),x=Math.floor(_.z/ci),A=v+"/"+x+"/"+E;if(A!==m){m=A;const b=new Set,S=n?E==="Rendah"?3:E==="Sedang"?4:5:2;for(let w=v-S;w<=v+S;w++)for(let M=x-S;M<=x+S;M++){if((w-v)**2+(M-x)**2>(S+.55)**2)continue;const T=Ga(w,M)+"/"+E;b.add(T),l.has(T)||u(Im(w,M,!!n&&E!=="Rendah"),T)}for(let w=0;w<xa.length;w++){const{x:M,z:T,h:R,kind:y,span:U}=xa[w];if(dc(M-_.x,T-_.z)>(n?52:28))continue;const D="c"+w;if(b.add(D),!l.has(D)){const I=new Fl(4201+w*17);y==="palm"?I.palm(R,U):I.banana(R),u({x:M,z:T,y:lt(M,T),flora:I},D,!0)}}for(const[w,M]of l)b.has(w)||(M&&(t.remove(M),M.geometry.dispose()),l.delete(w))}if(r.value=.12+.52*h.wind,a.value=p,s.value.set(_.x,_.y??Qe(_.x,_.z),_.z),i.roughness=.82-.34*h.water,!(n||p-g<1/24)){g=p;for(const b of t.children){const S=b.geometry,w=S.attributes.position.array,M=b.userData.rest,T=S.attributes.flex.array,R=b.position.x,y=b.position.z,U=dc(R+2-_.x,y+2-_.z);if(b.visible=U<(b.userData.crown?21:8.4),!b.visible||U>14)continue;const D=p*(1.24+r.value)+R*.78+y*.36,I=r.value*(.72+.24*At(R*.24+y*.13-p*.82))*(.67*At(D)+.19*At(D*2.13));for(let O=0,B=0;B<w.length;B+=3,O++){const F=T[O]*I,X=R+M[B]-_.x,ne=y+M[B+2]-_.z,ae=b.userData.crown?0:Math.max(0,1-3.4*(X*X+ne*ne))*Math.min(1,T[O]*4);w[B]=M[B]+F*.66+X*ae,w[B+1]=M[B+1]-.11*ae-.14*Math.abs(F),w[B+2]=M[B+2]+F*.25+ne*ae}}}}}const vi=new Me;function mn(e,n,t,o,i,r){const a=2*Math.PI*i/4,s=Math.max(r-2*i,0),c=Math.PI/4;vi.copy(n),vi[o]=0,vi.normalize();const f=.5*a/(a+s),d=1-vi.angleTo(e)/c;return Math.sign(vi[t])===1?d*f:s/(a+s)+f+f*(1-d)}class Om extends ui{constructor(n=1,t=1,o=1,i=2,r=.1){if(i=i*2+1,r=Math.min(n/2,t/2,o/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new Me,c=new Me,f=new Me(n,t,o).divideScalar(2).subScalar(r),d=this.attributes.position.array,l=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,g=new Me,_=.5/i;for(let p=0,h=0;p<d.length;p+=3,h+=2)switch(s.fromArray(d,p),c.copy(s),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),d[p+0]=f.x*Math.sign(s.x)+c.x*r,d[p+1]=f.y*Math.sign(s.y)+c.y*r,d[p+2]=f.z*Math.sign(s.z)+c.z*r,l[p+0]=c.x,l[p+1]=c.y,l[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[h+0]=mn(g,c,"z","y",r,o),u[h+1]=1-mn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),u[h+0]=1-mn(g,c,"z","y",r,o),u[h+1]=1-mn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),u[h+0]=1-mn(g,c,"x","z",r,n),u[h+1]=mn(g,c,"z","x",r,o);break;case 3:g.set(0,-1,0),u[h+0]=1-mn(g,c,"x","z",r,n),u[h+1]=1-mn(g,c,"z","x",r,o);break;case 4:g.set(0,0,1),u[h+0]=1-mn(g,c,"x","y",r,n),u[h+1]=1-mn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),u[h+0]=mn(g,c,"x","y",r,n),u[h+1]=1-mn(g,c,"y","x",r,t);break}}}function ka(e,n=!1){const t=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),r={},a={},s=e[0].morphTargetsRelative,c=new jt;let f=0;for(let d=0;d<e.length;++d){const l=e[d];let u=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(l.attributes[m]),u++}if(u!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(s!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(l.morphAttributes[m])}if(n){let m;if(t)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,m,d),f+=m}}if(t){let d=0;const l=[];for(let u=0;u<e.length;++u){const m=e[u].index;for(let g=0;g<m.count;++g)l.push(m.getX(g)+d);d+=e[u].attributes.position.count}c.setIndex(l)}for(const d in r){const l=pc(r[d]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,l)}for(const d in a){const l=a[d][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<l;++u){const m=[];for(let _=0;_<a[d].length;++_)m.push(a[d][_][u]);const g=pc(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function pc(e){let n,t,o,i=-1,r=0;for(let f=0;f<e.length;++f){const d=e[f];if(n===void 0&&(n=d.array.constructor),n!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=d.gpuType),i!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new n(r),s=new Yt(a,t,o);let c=0;for(let f=0;f<e.length;++f){const d=e[f];if(d.isInterleavedBufferAttribute){const l=c/t;for(let u=0,m=d.count;u<m;u++)for(let g=0;g<t;g++){const _=d.getComponent(u,g);s.setComponent(u+l,g,_)}}else a.set(d.array,c);c+=d.count*t}return i!==void 0&&(s.gpuType=i),s}function zg(e){let n=0;for(const o in e.attributes){const i=e.getAttribute(o);n+=i.count*i.itemSize*i.array.BYTES_PER_ELEMENT}const t=e.getIndex();return n+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,n}function hc(e,n){if(n===bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===la||n===tl){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const o=t.count-2,i=[];if(n===la)for(let a=1;a<=o;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<o;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==o&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const{PI:sn,sin:Et,cos:Do,hypot:Ma}=Math,Io=(e,n=0,t=0,o=0)=>{const i=new In;return e.add(i),i.position.set(n,t,o),i},ln=(e,n=.7,t=0)=>new di({color:e,roughness:n,metalness:t}),vr=e=>new Ft({color:e}),xt=(e,n,t,o=0,i=0,r=0)=>{const a=new at(n,t);return e.add(a),a.position.set(o,i,r),a.receiveShadow=!t.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function Ot(e,n,t,o,i,r,a,s,c=.025){return xt(e,new Om(r,a,s,1,c),n,t,o,i)}function Ha(e,n,t){const o=xt(e,new Fn(n,t),nt.shadow,0,.017,0);return o.rotation.x=-sn/2,o}function Fm(e){const n=Io(e),t=Io(n),o=[],i=ln(6589324,.28,.31),r=ln(2308420,.18,.28),a=ln(1383456),s=ln(1118998,.94),c=ln(13949143,.31,.59),f=vr(16772027),d=vr(14953234);function l(p,h){const E=[],v=[];p.forEach(([b,S,w,M],T)=>{for(let R=0;R<24;R++){const y=R*sn*2/24,U=Math.sign(Et(y))*Math.abs(Et(y))**.42;E.push(S*(1-.12*Math.max(U,0))*Math.sign(Do(y))*Math.abs(Do(y))**.36,(w+M+(M-w)*U)/2,b);const D=24*T+R,I=T*24+(R+1)%24;T&&v.push(D-24,I-24,D,D,I-24,I),T===0&&R>=2&&v.push(0,R,R-1),T===p.length-1&&R>=2&&v.push(T*24,D-1,D)}});const A=new jt;A.setAttribute("position",new Nn(E,3)),A.setIndex(v),A.computeVertexNormals(),h.side=ht,xt(t,A,h)}l([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],i),l([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),l([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],i),Ot(t,a,0,.497,2.008,1.22,.252,.103,.046),Ot(t,c,0,.6,2.064,1.13,.019,.012),Ot(t,a,0,.34,-1.99,1.46,.096,.11);for(const p of[-2.063,2.074])Ot(t,c,0,.476,p,.424,.13,.012);for(const p of[-1,1]){Ot(t,f,p*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*p,Ot(t,d,p*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*p,Ot(t,r,p*.849,.965,.759,.229,.11,.164,.052),Ot(t,a,p*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*p,Ot(t,i,p*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,Ot(t,i,p*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const h of[-.94,-.232])Ot(t,c,p*.818,.81,h,.043,.038,.16);for(const h of[-1.285,1.27]){const E=Io(n,.792*p,.323,h),v=Io(E),x=xt(v,new Fi(.253,.072,8,26),s);x.rotation.y=sn/2,xt(v,new si(.209,.209,.152,22),a).rotation.z=sn/2;const A=xt(v,new Fi(.183,.013,6,22),c,.091*p,0,0);A.rotation.y=sn/2;const b=Array.from({length:6},(S,w)=>new ui(.024,.181,.032).translate(.094*p,.091,0).rotateX(w*sn/3));xt(v,ka(b),c),b.forEach(S=>S.dispose()),o.push({axle:E,disk:v,z:h,s:p})}}const u=Ha(n,2.72,5.1);let m=0,g=0,_=0;return(p,h,E,v,x)=>{const{x:A,z:b,dir:S}=p,w=A-h.x,M=b-h.z,T=Ma(w,M),R=(w*E.matrixWorld.elements[0]+M*E.matrixWorld.elements[2])/Math.max(.5,T);if(nl(T<28?.93/(1+.06*T*T):0,R),n.visible=T<66&&Ma(E.position.x-A,E.position.z-b)>1.21,!n.visible)return;const y=Math.atan2((ye(b+.75)-ye(b-.75))*S,1.5*S),U=Qe(A,b);n.position.set(A,U,b),n.rotation.y=y;let D=0,I=0,O=0;for(const X of o){const ne=A+X.s*.765*Do(y)+X.z*Et(y),ae=b+X.z*Do(y)-X.s*.765*Et(y),se=Qe(ne,ae)-U+.0045*Et(p.distance*3.31+X.z);X.axle.position.y=.325+se,D+=se*.25,I+=Math.sign(X.z)*se/5.1,O+=X.s*se/3.06,X.disk.rotation.x=p.distance/.325}const B=_>p.speed+.008||p.speed<.1;_=p.speed;const F=D+.012*Et(p.distance*1.68)*Math.min(1,p.speed/3);for(let X=v;X>0;X-=.01){const ne=Math.min(.01,X);g+=((F-m)*136-g*15)*ne,m+=g*ne}t.position.y=m,t.rotation.x+=(-I+(B?.029:0)-t.rotation.x)*(1-Math.exp(-v*9)),t.rotation.z+=(O-t.rotation.z)*(1-Math.exp(-v*7)),u.rotation.x=-sn/2-I,d.color.setRGB(B?3.4:1.2,.034,.015),f.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+x.gold+x.glow)}}function Bm(e){const n=nn()?2.14:1.695,t=Io(e,n,Qe(n,-9.46)+.011,-9.46);t.rotation.y=.29;const o=ln(8409910),i=ln(10002846,.4,.39),r=ln(8205863),a=vr(16760427),s=nn();if(s){Kt("bakso_cart_aluminium",0,.01,0,0,.94,30,t);const l=Io(e,4.87,Qe(4.87,-7.49)-.012,-7.49);l.rotation.y=1.56;const u=m=>Qe(l.position.x+m*Do(l.rotation.y),l.position.z-m*Et(l.rotation.y))-l.position.y-.012;Kt("wooden_table",0,0,0,0,.76,18,l),Kt("plastic_chair",.79,u(.79),0,-1.48,.96,18,l),Kt("plastic_chair",-.79,u(-.79),0,1.6,.96,18,l),Kt("fish_sauce",.14,.57,.09,0,.82,18,l),Kt("chili_sauce",.24,.57,.08,0,.94,18,l)}let c;if(s)Ot(t,a,0,1.51,.06,.7,.024,.034);else{for(const u of[-.57,.57])for(const m of[-.27,.27])Ot(t,o,u,1.02,m,.047,2.05,.047);Ot(t,r,0,.51,0,1.19,.773,.63),Ot(t,o,0,.91,0,1.34,.074,.71),Ot(t,r,0,2,0,1.55,.073,1.13).rotation.x=.09;const l=Bn(512,116,(u,m,g)=>{u.fillStyle="#331f18",u.fillRect(0,0,m,g),u.strokeStyle="#ff895a",u.lineWidth=6,u.strokeRect(7,7,m-14,g-14),u.font="bold 73px sans-serif",u.textAlign="center",u.fillStyle="#ffda83",u.shadowColor="#fa6824",u.shadowBlur=11,u.fillText("BAKSO",256,84)});c=new Ft({map:l,side:ht}),xt(t,new Fn(1.33,.301),c,0,1.818,.544),Ot(t,a,0,1.833,.189,1.11,.035,.058),xt(t,new si(.202,.186,.295,20),i,.306,1.09,0),xt(t,new Fi(.2,.012,6,22),i,.306,1.242,0).rotation.x=sn/2;for(let u=0;u<4;u++)xt(t,new si(.107,.062,.069,16),i,-.316,1+u*.046,0)}const f=Bn(64,64,l=>{const u=l.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"#fffaf2dd"),u.addColorStop(1,"#fffaf200"),l.fillStyle=u,l.fillRect(0,0,64,64)}),d=Array.from({length:8},()=>xt(t,new Fn(1,1),new Ft({side:ht,transparent:!0,depthWrite:!1,map:f,opacity:.15})));return Ha(t,2.1,1.16),(l,u,m)=>{const _=.68+pt(u.gold+u.glow*2,0,1)*(.8+.05*Et(l*2.17));a.color.setRGB(1,.59,.32).multiplyScalar(_),c&&c.color.setRGB(1,.96,.87).multiplyScalar(_),d.forEach((p,h)=>{const E=(h/8+l*.59)%1;p.position.set(.31+.14*E*Et(7*E+l)+u.wind*E*.31,1.25+.55*E,.066*Et(l*3+E*6)),p.scale.setScalar(.126+.32*E),p.material.opacity=.28*Et(E*sn),p.lookAt(m.position)})}}function Gm(e,n,t){const o=n.clone(!0),i=t===1,r=[1.73,2.63,3.38][t],a=[-10.15,-8.71,-7.31][t];e.add(o),o.scale.setScalar([.97,1.025,.935][t]),o.position.set(r,Qe(r,a)+.016,a),o.rotation.y=[-3.05,1.02,.91][t];const s=v=>o.getObjectByName(v);o.traverse(v=>{v.isMesh&&(v.layers.enable(1),v.receiveShadow=!0,v.castShadow=!0,(v.parent.name==="Chest"||v.parent.name.startsWith("UpperArm")&&v.geometry.attributes.color.getZ(0)>v.geometry.attributes.color.getX(0))&&(v.material=v.material.clone(),v.material.color.set([10245442,4745845,13412184][t])))});const c=s("Head"),f=s("Chest"),d=s("Pelvis"),l=ln([9919806,11959894,13079664][t]),u=ln(2235160);c.clear(),xt(c,new si(.061,.066,.16,10),l,0,.042,0),xt(c,new Xt(1,16,12),l,0,.151,-.009).scale.set(.093,.124,.101),xt(c,new Xt(1,14,10),u,0,.208,.015).scale.set(.104,.094,.112),xt(c,new Xt(1,10,7),l,0,.143,-.104).scale.set(.017,.025,.019);for(const v of[-1,1])xt(c,new Xt(1,8,5),u,.038*v,.164,-.101).scale.set(.013,.004,.004);const m=ln(9193273);xt(c,new Xt(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const v of[-1,1])xt(c,new Xt(1,9,7),l,.089*v,.15,.007).scale.set(.019,.032,.021),xt(c,new Xt(1,9,7),u,.037*v,.183,-.1).scale.set(.022,.005,.006);if(xt(c,new Xt(1,12,9),u,0,.169,.066).scale.set(.09,.101,.065),t===1){const v=ln(2108982);xt(c,new Xt(1,14,9),v,0,.236,-.003).scale.set(.114,.083,.128),xt(c,new Xt(1,13,7),v,0,.216,-.113).scale.set(.102,.009,.084)}t===2&&xt(c,new Xt(1,12,8),u,0,.218,.132).scale.set(.058,.068,.064);const g=s("UpperArmR"),_=s("ForearmR"),p=s("UpperArmL");i&&(Ot(_,u,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,Ot(_,vr(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),Ha(o,1,.8);const h=["L","R"].map(v=>[s("Thigh"+v),s("Calf"+v),s("Shoe"+v)]),E=d.position.y;return(v,x)=>{if(t===2){const S=v%17,w=pt(S/3,0,1),M=pt((S-9)/3,0,1),T=w-M,R=pt(6*Math.min(T,1-T),0,1),y=3.87-2.07*T,U=-6.48-1.594*T;o.position.set(y,Qe(y,U)+.014,U),o.rotation.y=.915+sn*pt((S-7.96)/1.03,0,1)+sn*pt((S-15.8)/1.15,0,1)-.73*pt((S-3)/.8,0,1)*(1-pt((S-7.42)/.54,0,1));const D=T*4*sn;d.position.y=E+.032*R*Math.abs(Et(D)),h.forEach(([I,O,B],F)=>{const X=D+sn*F;I.rotation.x=R*.46*Et(X),O.rotation.x=-R*.51*Math.max(0,Do(X)*(S>9?-1:1)),B.rotation.x=-I.rotation.x-O.rotation.x})}const A=Math.hypot(o.position.x-x.position.x,o.position.z-x.position.z);if(o.visible=A<20&&A>.49,!o.visible)return;const b=v+t*1.4;d.position.x=.019*Et(b),f.rotation.y=Et(.77*b)*.086,c.rotation.x=i?-.31+.13*Et(b):-.065+.06*Et(b*2.6),c.rotation.y=.19*Do(b*.88),g.rotation.x=i?.28:.12+.125*Et(b*1.82),_.rotation.x=i?1.95:.99+.55*Et(b*1.67),p.rotation.x=-.17+.1*Et(b)}}function km(e,n){const t=Fm(e),o=Io(e),i=Bm(o),r=[0,1,2].map(c=>Gm(o,n,c)),a=ln(12165756),s=Array.from({length:11},()=>xt(o,new Fn(.102,.061,2,1),a));return a.side=ht,(c,f,d,l,u,m)=>{if(t(m,c,f,l,u),o.visible=Ma(c.x-5,c.z+9)<31,!o.visible)return;const g=u.minute>355&&u.minute<1245&&u.rain<.8;o.visible=g,g&&(i(d,u,f),r.forEach(_=>_(d,f)),s.forEach((_,p)=>{const h=-12+p*1.54+.8*Et(p+d*.44),E=ye(h)+(p%2?1:-1)*(1.96+u.wind*Et(1.38*d+p)*1.28),v=Math.max(0,Et(d*2.44+p*1.263));_.position.set(E,Qe(E,h)+.017+u.wind*v*.12,h),_.rotation.set(-1.56+v*.33,p,.48*Et(p+d*1.9))}))}}const ei=4.38,Ui=-6.98,sr=5.96,mc=ye(Ui)-1.07;function cr(e){if(e<0)return{x:ei+e,z:Ze(ei+e)-.475};if(e>sr){const r=Ui-(e-sr);return{x:ye(r)-1.07,z:r}}const n=e/sr,t=1-n,o=t*t*t*ei+3*t*t*n*6.78+3*t*n*n*(mc-.235)+n*n*n*mc,i=t*t*t*(Ze(ei)-.475)+3*t*t*n*(Ze(6.78)-.475)+3*t*n*n*(Ui+1.8)+n*n*n*Ui;return{x:o,z:i}}function gc(e){const n=cr(e),t=cr(e-.48),o=cr(e+.48),i=Math.hypot(o.z-t.z,o.x-t.x),r=Math.atan2(o.x-t.x,o.z-t.z),a=-Math.atan2(Qe(o.x,o.z)-Qe(t.x,t.z),i);return{...n,yaw:r,pitch:a,y:Qe(n.x,n.z)}}const Hm=()=>({m:-13,speed:2.45,travel:0});function zm(e,n,t,o,i){const{x:r,z:a,yaw:s}=gc(e.m),c=(e.m<-6?3.45:e.m<sr?2.64:6.3)*(1-.34*i),f=(_,p)=>(_-r)*Math.sin(s)+(p-a)*Math.cos(s),d=(_,p)=>Math.abs((_-r)*Math.cos(s)-(p-a)*Math.sin(s));let l=1/0;e.m<0&&o.some(_=>_.dir<0&&_.z>=Ui-4&&_.z<19)&&(l=Math.max(0,-e.m-.34)),d(t.x,t.z)<.89&&f(t.x,t.z)>-.33&&(l=Math.min(l,f(t.x,t.z)-1.72));for(const _ of o){const p=f(_.x,_.z);p>0&&d(_.x,_.z)<1.27&&(l=Math.min(l,p-(_.auto?3.8:2.66)))}for(const _ of[1.16,2.1,3.6]){const p=cr(e.m+_);Lt(p.x,p.z,.29)&&(l=Math.min(l,_-1.16))}const u=Math.max(0,l),m=Math.min(c,Math.sqrt(5.2*u));e.speed+=pt(m-e.speed,-n*5.1,n*1.7);const g=Math.min(u,e.speed*n);return e.m+=g,e.travel+=g,g===0&&(e.speed=0),e.m>118&&Math.hypot(r-t.x,a-t.z)>75&&Math.hypot(ei-79-t.x,Ze(ei-79)-t.z)>73&&(e.m=-79,e.speed=2.68),gc(e.m)}function _c(){const e=[];for(const n of[1,-1])for(let t=0;t<6;t++){const o=(n===1?-42:33)+(t-3)*155,i=n*1.07,r=5.25+(t*11+(n+1)*7)%17*.145;e.push({auto:n===1&&t===3,z:o,x:ye(o)+i,speed:r,dir:n,desired:r,offset:i,distance:0})}return e}function Vm(e,n,t,o,i,r){for(const a of e){const{dir:s}=a,c=(o-a.z)*s,f=t-ye(o),d=Math.abs(f-a.offset),l=c>-.7&&c<15,u=s*(l&&!a.auto&&Math.abs(f)<.75?1.46:1.07);a.offset+=pt(u-a.offset,-n*.82,n*.82);let m=l&&d<(a.auto?1.17:.91)?c-(a.auto?2.56:1.94):1/0;r&&s===-1&&a.z>r.z&&Math.abs(r.x-ye(r.z)-a.offset)<1.29&&(m=Math.min(m,a.z-r.z-3.23));for(const p of e){if(p===a||p.dir!==s)continue;const h=(p.z-a.z)*s;h>0&&(m=Math.min(m,h-(a.auto||p.auto?5.14:3.2)))}const g=Math.min(a.desired*(1-i*.29),Math.sqrt(Math.max(0,6.5*m)));a.speed+=pt(g-a.speed,-n*6.45,n*2.18);const _=Math.min(n*a.speed,Math.max(0,m));a.distance+=_,a.z+=_*s,a.z>529&&(a.z-=1018),a.z<-489&&(a.z+=1018),a.x=ye(a.z)+a.offset}}const{PI:ni,sin:Ct,cos:wn,atan2:qi,hypot:jo}=Math,Ai=(...e)=>new Me(...e),Wm=Ai(0,1,0);function Hn(e,n=0,t=0,o=0){const i=new In;return e.add(i),i.position.set(n,t,o),i}function ko(e){const n=[],t=(a,s,c,f,d)=>{const l=new Float32Array(a.attributes.position.count*3),u=new Re(s);for(let m=0;m<l.length;m+=3)u.toArray(l,m);a.setAttribute("color",new Yt(l,3)),a.clearGroups(),n.push(a.translate(c,f,d))};return{oval:(a,s,c,f,d,l,u,m=0,g=10)=>t(new Xt(1,g,Math.max(5,g/2|0)).scale(d,l,u).rotateX(m),a,s,c,f),rod:(a,s,c,f,d=f,l=7)=>{const u=Ai(...c).sub(Ai(...s)),m=new si(d,f,u.length(),l);m.applyQuaternion(new zn().setFromUnitVectors(Wm,u.normalize())),t(m,a,...Ai(...s).lerp(Ai(...c),.5).toArray())},add:t,done:()=>{const a=new at(ka(n),new co({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,e.add(a),n.forEach(s=>s.dispose()),a}}}function Bl(e,n,t){const o=new at(new Fn(n,t),nt.shadow);o.rotation.x=-ni/2,o.position.y=.016,e.add(o)}function vc(e,n){const t=Hn(e),o=Hn(t),i="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],f=["#8b6744","#335657","#5a6578","#6d4741"][n%4],d=[];for(const p of[-.61,.608]){const h=Hn(o,0,.295,p),E=ko(h);for(const[v,x,A]of[[.242,.053,i],[.188,.021,a],[.112,.012,s]])E.add(new Fi(v,x,7,28).rotateY(ni/2),A,0,0,0);for(let v=0;v<7;v++){const x=v*ni*2/7;E.rod(s,[0,0,0],[0,.185*Ct(x),.185*wn(x)],.019,.008,5)}E.rod(s,[-.095,0,0],[.095,0,0],.054),E.done(),d.push(h)}const{rod:l,oval:u,done:m}=ko(o);u(c,0,.62,-.403,.202,.171,.534,-.19,16),u(i,0,.765,-.359,.194,.077,.449,-.11,14),u(r,0,.335,-.255,.149,.153,.28,.04),u(r,0,.321,.164,.21,.059,.31),u(c,0,.644,.421,.225,.365,.113,.31,14),u(c,0,.601,.617,.102,.053,.242,.085),u(c,0,1.002,.51,.215,.116,.157,.13,14),u("#fdf4d7",0,1.006,.633,.14,.073,.05),u("#e74927",0,.723,-.886,.122,.055,.042),l(s,[0,.74,.47],[0,1,.439],.044),l(s,[-.39,.974,.329],[.39,.974,.329],.022),l(s,[.144,.21,-.787],[.145,.25,-.166],.063),u("#313436",0,.861,-.18,.19,.134,.18),u(f,0,1.142,-.12,.237,.33,.167,.17,14),u("#383c40",0,1.348,-.076,.188,.079,.138),u(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),u("#203038",0,1.544,.055,.15,.099,.101),u("#414348",0,1.434,.05,.125,.056,.093);for(const p of[-1,1]){l(s,[.083*p,.295,.608],[p*.061,.843,.414],.023),l(s,[.094*p,.295,-.61],[.09*p,.345,-.17],.022),l(a,[.265*p,.96,.367],[.345*p,1.206,.343],.008),u(r,.346*p,1.202,.34,.083,.042,.019);const h=[.121*p,.843,-.168],E=[.181*p,.713,.206],v=[.161*p,.444,.097];l("#344052",h,E,.104,.081),u("#344052",...E,.082,.084,.08),l("#324055",E,v,.078,.057),u("#29262b",p*.162,.402,.157,.069,.044,.127);const x=[p*.191,1.306,-.079],A=[p*.28,1.036,.046],b=[p*.313,.99,.322];u(f,...x,.08,.08,.08),l(f,x,A,.079,.061),u(f,...A,.06,.062,.068),l(f,A,b,.062,.042),u(r,...b,.049,.045,.061)}m();const g=new at(new Xt(1,10,6),new Ft({color:"#fff4be"}));g.scale.set(.114,.059,.036),g.position.set(0,1.01,.662),o.add(g),Bl(t,1.05,2.82);const _=new at(new Fn(3.18,6.9),nt.pools.clone());return _.name="pools",_.material.color.setRGB(1,.99,.82),_.rotation.x=-ni/2,_.position.set(0,.023,3.18),t.add(_),{root:t,body:o,wheels:d,lamp:g,beam:_}}function Xm(e,n){const t=Hn(e),o=Hn(t,0,.201,0),i=Hn(o,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=ko(o),s=ko(i);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const f of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",f*.078,0,-.027,.043,.083,.141,.17);for(let d=0;d<3;d++)a.oval(d%2?"#293a36":"#392820",(.026+d*.009)*f,.078+d*.019,-.159,.023,.029,.118,.53+.27*d);s.oval("#2f241f",f*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(f=>{const d=Hn(t,f*.043,.144,0),l=ko(d);l.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const u of[-1,1])l.rod("#b98241",[0,-.129,.004],[.021*u,-.133,.054],.006,.002);return l.done(),d});return Bl(t,.42,.58),{root:t,bird:o,face:i,feet:c}}function Km(e){const n=Hn(e),t=ko(n);t.oval("#2b3332",0,0,0,.032,.031,.136),t.done();const o=[-1,1].map(i=>{const r=Hn(n),a=ko(r);return a.rod("#29312e",[0,0,.031],[i*.12,.03,0],.031,.021,4),a.rod("#29312e",[i*.12,.03,0],[i*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:o}}function Ym(e,n){const t=Hn(e),o=_c(),i=Array.from({length:4},(g,_)=>vc(t,_)),r=vc(t,5),a=Hm(),s=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[.32,-1],[-.48,-1],[-42,-1],[-63,1]].map(([g,_],p)=>{const h=Xm(t,p);return p%3===1&&h.root.scale.setScalar(.73),{...h,x:g,z:p===4||p===5?-8.31:Ze(g)+_*1.02,phase:3*p}}),c=Array.from({length:6},()=>Km(t)),f=new Ft({color:16773016}),d=Array.from({length:29},(g,_)=>{const p=new at(new Xt(.013,5,4),f);t.add(p);const h=-27+35*Math.abs(Ct(_*8.1)),E=Ze(h)+(_%2?1:-1)*(2.8+1.3*Ct(_));return{m:p,x:h,z:E,y:Qe(h,E)+1.41+Ct(_*.78)*.75}}),l=km(t,n);let u=0,m=!1;return(g,_,p,h,E,v=!1)=>{const x=(v||g.cinema||fa.life)&&!E;if(t.visible=x,!x){ys(0,0,0),nl(0,0);return}u+=p;const A=u;g.cinema&&!m&&(u=0,o.splice(0,o.length,..._c()),o[3].z=-34,o[3].speed=o[3].desired=5.88),m=g.cinema;const b=zm(a,p,g,o,h.rain),S=jo(b.x-g.x,b.z-g.z);r.root.visible=S<68&&jo(b.x-_.position.x,b.z-_.position.z)>1,r.root.visible&&(r.root.position.set(b.x,b.y+.01,b.z),r.root.rotation.set(b.pitch,b.yaw,0,"YXZ"),r.body.rotation.z=a.m>0&&a.m<5.96?.084*Ct(a.m/5.96*ni)*Math.min(1,a.speed*.45):0,r.wheels.forEach(y=>y.rotation.x=a.travel/.295),r.lamp.material.color.setRGB(1,.88,.61).multiplyScalar(.86+h.glow*2.3),r.beam.visible=h.glow>.04,r.beam.material.opacity=h.glow*.61),Vm(o,p,g.x,g.z,h.rain,a.m>2?b:void 0),g.autoX=o[3].x,g.autoZ=o[3].z,l(g,_,A,p,h,o[3]);let w=0,M=45,T=0,R=0;for(const y of o){if(y===o[3])continue;const{x:U,z:D,dir:I}=y,O=U-g.x,B=D-g.z,F=jo(O,B);if(F>88||w>=i.length)continue;const{root:X,body:ne,wheels:ae,lamp:se,beam:Se}=i[w++],H=qi((ye(D+.7)-ye(D-.7))*I,1.4*I),J=Qe(U+.6*Ct(H),D+.6*wn(H))-Qe(U-.6*Ct(H),D-.6*wn(H));X.visible=jo(_.position.x-U,_.position.z-D)>.92,X.position.set(U,Qe(U,D)+.009,D),X.rotation.set(-qi(J,1.2),H,0,"YXZ"),ne.rotation.z=.014*Ct(2.2*A+I),se.material.color.setRGB(1,.88,.61).multiplyScalar(.85+h.glow*2.5),Se.visible=h.glow>.04,Se.material.opacity=h.glow*.65,ae.forEach(ce=>ce.rotation.x=y.distance/.295),F<M&&(M=F,T=(O*_.matrixWorld.elements[0]+B*_.matrixWorld.elements[2])/Math.max(1,F),R=y.speed)}for(;w<i.length;w++)i[w].root.visible=!1;S<M&&(M=S,R=a.speed,T=((b.x-g.x)*_.matrixWorld.elements[0]+(b.z-g.z)*_.matrixWorld.elements[2])/Math.max(1,S)),ys(M>=45?0:1/(1+.105*M*M),T,R),s.forEach(({root:y,bird:U,face:D,feet:I,x:O,z:B,phase:F},X)=>{const ne=A*.68+F,ae=wn(ne),se=A*11+F,Se=O-g.x,H=B-g.z,J=jo(Se,H);if(y.visible=J<31&&h.day>.18&&h.rain<.58,!y.visible)return;const ce=pt(2.32-J,0,1);let te=O+.72*Ct(ne)+ce*Se/(J+.25),Ee=B+.19*Ct(2*ne)+ce*H/(J+.25);Lt(te,Ee,.095)&&(te=O,Ee=B),y.position.set(te,Qe(te,Ee),Ee);const ee=qi(.72*ae,.38*wn(ne*2));y.rotation.y+=qi(Ct(ee-y.rotation.y),wn(ee-y.rotation.y))*(1-Math.exp(-p*7));const de=Math.max(0,1-Math.abs(ae)*2.8)*(.5+.5*wn(13*A));U.rotation.x=de*1.03+.04*Ct(se),U.position.y=.201+.009*Math.abs(Ct(se)*ae),D.rotation.x=.82*de+.1*Ct(se),I.forEach((He,Be)=>He.rotation.x=(Be?1:-1)*.5*Ct(se)*Math.abs(ae))}),c.forEach(({obj:y,wings:U},D)=>{const I=.34*A+D*.19,O=9+22*Ct(I)+D*1.3,B=-7+23*wn(I)-D*1.9;y.visible=h.day>.32&&h.rain<.45&&jo(O-g.x,B-g.z)<75;const F=pt((u-1.38-D*.102)/6,0,1),X=F*F*(3-2*F),ne=6.78-.244*D,ae=-5.3-.32*D,se=Qe(ne,ae)+.141;y.position.set(ne+(O-ne)*X,se+(12.3+.58*D+1.3*Ct(I*3.1)-se)*F,ae+(B-ae)*X),y.rotation.set(-.13*wn(3.1*I),I+ni/2,.21*Ct(I*2),"YXZ"),U.forEach((Se,H)=>Se.rotation.z=(H?1:-1)*(.13+.82*wn(A*39+D)*Math.max(0,Ct(A*2.9+D))))}),d.forEach(({m:y,x:U,y:D,z:I},O)=>{const B=Ct(A*2.61+O*3.64);y.visible=h.night>.28&&h.rain<.27&&B>.02,y.visible&&(y.position.set(U+Ct(A*.66+O),D+.3*Ct(A*.93+O),I+.6*wn(A*.45+O)),y.scale.setScalar(B))})}}const oi=512,ti=new Float32Array(oi*oi);function Bi(e,n,t,o){const i=256+2*e,r=256+2*n,a=t*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let f=Math.max(0,Math.ceil(i-a));f<=Math.min(511,i+a);f++){const d=Math.max(0,1-((f-i)**2+(c-r)**2)*s);ti[c*oi+f]+=o*d*d}}function jm(e,n){const t=256+2*e,o=256+2*n,i=Math.floor(t),r=Math.floor(o),a=t-i,s=o-r,c=r*oi+i,f=(1-s)*(ti[c]*(1-a)+ti[c+1]*a)+s*(ti[c+oi]*(1-a)+ti[c+oi+1]*a);return Math.min(1,(127-Math.max(Math.abs(e),Math.abs(n)))/16)*f/(1+f)}const qm=new Set(["far","shadow","bulbs","pools","meadow"]),$m=new Set(["cement","teras","solid","palm"]);function Zm(e){const n=Math.cos(Sn.yaw),t=Math.sin(Sn.yaw);for(const[o,i]of e){if(qm.has(i))continue;const r=o.geometry,a=r.boundingSphere;if(Math.max(Math.abs(a.center.x),Math.abs(a.center.z))>127+a.radius)continue;const s=r.attributes.position.array,c=r.attributes.color.array,f=$m.has(i);for(let d=0;d<s.length;d+=3){const l=s[d],u=s[d+2];if(Math.abs(l)>=127||Math.abs(u)>=127)continue;const m=Math.max(0,s[d+1]-lt(l,u)),g=jm(l,u)*Math.max(0,1-m/7);if(f&&m>.02&&m<2.55){const p=(1-m/2.55)*(.8-.36*g);c[d]*=1+.139*p,c[d+1]*=1+.084*p,c[d+2]*=1+.026*p}if(l>0&&l<7&&u>-15.7&&u<-10.1&&m<4.4){const p=l-Sn.x,h=u-Sn.z,E=p*n-h*t,v=p*t+h*n;if(Math.abs(E)<2.6&&v>1.76&&v<4.56){const x=1-.74*Math.min(1,(4.56-v)/1.91);c[d]*=x,c[d+1]*=x,c[d+2]*=x}}const _=f?1-.27*Math.max(0,1-m/.85):1;c[d]*=_*(1-.52*g),c[d+1]*=_*(1-.44*g),c[d+2]*=_*(1-.32*g)}}ti.fill(0)}const{sin:Kr,cos:$i,PI:Zi}=Math,ut=wi.lerp;function Qm(e){const n=x=>e.getObjectByName(x),t=n("Pelvis"),o=n("Chest"),i=n("Head"),r=["L","R"].map((x,A)=>({s:A?1:-1,upper:n("Thigh"+x),lower:n("Calf"+x),shoe:n("Shoe"+x),arm:n("UpperArm"+x),elbow:n("Forearm"+x)})),a=new Me(0,-1,0),s=new Me,c=new Me,f=new Me,d=new zn,l=new zn,u=new zn,m=new Pa;let g=0,_=0,p=0,h=0,E=1;function v(x,A,b,S){const w=-x.lower.position.y,M=-x.shoe.position.y,T=pt(s.length(),.045,w+M-1e-4);s.normalize();const R=(w*w-M*M+T*T)/(2*T);c.addScaledVector(s,-c.dot(s)).normalize(),f.copy(s).multiplyScalar(R).addScaledVector(c,Math.sqrt(Math.max(0,w*w-R*R))),s.multiplyScalar(T).sub(f),d.setFromUnitVectors(a,f.normalize()),l.setFromUnitVectors(a,s.normalize()),u.setFromEuler(m.set(A,b,0)),x.upper.quaternion.slerp(d,S),x.lower.quaternion.slerp(d.invert().multiply(l),S),x.shoe.quaternion.slerp(l.invert().multiply(u),S)}return function(A,b){if(A.riding||A.portrait){g=_=p=h=0;return}const S=1-Math.exp(-b*19),w=Math.hypot(A.localRight,A.localForward);w>.09&&(_=ut(_,A.localRight/w,S),g=ut(g,A.localForward/w,S));const M=pt(Math.abs(A.turning)*.32,0,1);p=ut(p,pt(w/.84,0,1),S),A.airborne&&h<.03&&(E=$i(A.stride*Zi*2)>0?1:-1),h=ut(h,A.airborne?1:0,1-Math.exp(-b*(A.airborne?17:23)));const{duck:T,prone:R,landing:y}=A,U=M*(1-p)*(1-R),D=1-h,I=Math.max(p,U,T,R,h,y),O=A.stride*2*Zi,B=$i(O),F=Kr(O),X=pt((A.speed-1.8)/1.9,0,1)*(1-T),ne=_*_,ae=ne*p,se=D*p,Se=Math.max(0,-g),H=se*(1-R),J=pt(A.peekX,-1.12,1.12)*(1-.64*R),ce=-B*g*H*(.15+.08*X);if(i.rotation.y-=J*.68,i.rotation.x-=pt(A.lookPitch-.105,-.44,.7)*.36,I<.001){o.rotation.y-=J*.19;return}const te=T*(1-R),Ee=Kr(O+X*.45)**2,ee=.811+.048*Ee-.062*X-.035*ae,de=ut(ut(.862,ee,p),.556+.035*Ee*se,T);t.position.y=ut(t.position.y,ut(de,.157+.015*se*$i(2*O),R)-.119*y-.072*h,Math.min(1,I*1.6)),t.position.x=ut(t.position.x,.024*F*se+.031*se*R*B,I),t.position.z=.065*te+.055*y,t.rotation.y=ut(t.rotation.y,-.25*ce+.082*R*B*p,I);const He=-.031-(.05+.17*X)*g*p-.36*te-.17*h-.26*y,Be=ut(He,-1.31,R);o.rotation.x=ut(o.rotation.x,Be,I),o.rotation.z=ut(o.rotation.z,-_*se*(.065+.1*X)+.026*H*F,I),o.rotation.y=ut(o.rotation.y,ce-.135*_*H-.115*R*B*p,I)-J*.19,i.rotation.x=ut(i.rotation.x,-Be*.85-.32*pt(A.lookPitch-.105,-.45,.58),I),i.rotation.y=ut(i.rotation.y,-ce*.67+.09*_*H-J*.68,I);for(const Le of r){const{s:N,arm:ot,elbow:Ne}=Le,ze=(A.stride+(N>0?0:.5))%1,Pe=.5-.172*X,Je=Math.max(0,(ze-Pe)/(1-Pe)),me=Kr(Zi*Je)**2,L=Je?-.5*$i(Zi*Je):.5-ze/Pe,C=(.7+.14*X-.208*te)*(1-.41*ne),W=se*C*L;let Z=N*(.032+.052*te+.029*ae)+_*W-.62*t.position.x;Z=N*Math.max(-.035,N*Z);let re=-g*W+.057*_*se*N-.043*N*(1-p)+U*.085*B*N*Math.sign(A.turning),$=.112+.008-t.position.y+me*((.106+.17*X)*se+.064*U);const Te=E===N;Z=ut(Z,N*.05,h),re=ut(re,Te?-.25:.23,h),$=ut($,Te?-.34-.12*pt(-A.vy/4,0,1):-.495,h);const pe=N*B*se;s.set(ut(Z,N*(.089+.053*pe),R),ut($,-.024+.052*me*se,R),ut(re,.684-.072*pe,R)),c.set(N*(.11+.22*te+.9*R)+.34*_*H,-.07*R,-1+.91*R);const j=ut(-(.22+.31*X)*me*se*(1-1.4*Se)-.29*h,-1.12,R);v(Le,j,-N*(.086+.13*te+.23*R)-_*H*.23,I);const Q=-N*B*H*(.32+.36*X)*(g+.22*_)-.13-.26*X+.17*te+.09*y+h*(Te?-.5:.45),fe=.35+X*.89+.48*te+.32*ae+.52*h;ot.rotation.x=ut(ot.rotation.x,ut(Q,1.61-.28*pe,R),I),ot.rotation.z=ut(ot.rotation.z,N*(.146+.19*ae+.32*h+.17*y+.21*R)-.16*B*_*se,I),Ne.rotation.x=ut(Ne.rotation.x,ut(fe,1.22+.29*pe,R),I),Ne.rotation.z=ut(Ne.rotation.z,-N*(.065+.16*te+.27*R),I)}}}const No=(...e)=>new Me(...e),{sin:lr,cos:fr,PI:za}=Math,fo="#b2b8b6",ur="#191d22",Jm="#e9642f",jn="#243038",Gl="#ffa329",e2=No(0,1,0);function Ri(e){const n=new In,t=[];e.add(n);function o(c,f,d){c.clearGroups();const l=new Float32Array(c.attributes.position.count*3),u=new Re(f);for(let m=0;m<l.length;m+=3)u.toArray(l,m);c.setAttribute("color",new Yt(l,3)),c.translate(...d),t.push(c)}function i(c,f,d,l=Jm,u=8){const m=No(...f).sub(No(...c)),g=No(...c).lerp(No(...f),.5),_=new si(d,d,m.length(),u);_.applyQuaternion(new zn().setFromUnitVectors(e2,m.normalize())),o(_,l,g.toArray())}function r(c,f,d,l=[0,0,0],u=36){o(new Fi(c,f,7,u).rotateY(za/2),d,l)}function a(c,f,d){o(new ui(...f),d,c)}function s(){const c=new at(ka(t),new di({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const f of t)f.dispose();return n}return{group:n,tube:i,torus:r,box:a,put:o,finish:s}}function xc(e,n){const t=Ri(e);t.torus(.317,.028,ur),t.torus(.289,.014,fo),t.torus(.283,.007,jn),t.tube([-.079,0,0],[.079,0,0],.024,fo),t.torus(.071,.006,fo,[-.041,0,0],18);for(let i=0;i<22;i++){const r=2*za*i/22;t.tube([i%2?.036:-.036,0,0],[0,.286*fr(r),.286*lr(r)],.00165,"#929da4",4)}for(const i of[-1,1])t.box([0,i*.224,0],[.024,.046,.087],Gl);const o=t.finish();return o.position.set(0,.345,n),o}function t2(e){const n=new In;e.add(n);const t=Ri(n),o=[0,.304,.052],i=[0,.745,.168],r=[0,.789,-.397];t.tube(o,[0,.693,-.437],.038),t.tube(i,r,.026),t.tube(o,i,.03),t.tube(i,[0,.85,.19],.019,fo),t.tube([0,.666,-.438],[0,.85,-.38],.034),t.tube([-.07,.304,.052],[.07,.304,.052],.041,jn),t.torus(.096,.009,jn,[.063,.304,.052],26),t.torus(.048,.008,fo,[.063,.345,.55],20);for(const v of[-1,1]){const x=[v*.062,.345,.55];t.tube([v*.037,.304,.052],x,.016),t.tube(i,x,.014),t.tube([.066,.304+v*.095,.052],[.066,.345+v*.048,.55],.005,jn,5)}t.put(new Xt(1,14,7).scale(.084,.032,.123),ur,[0,.851,.19]),t.box([0,.845,.1],[.074,.038,.133],ur),t.box([0,.795,.223],[.063,.035,.024],"#ea2316"),t.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),t.finish();const a=Ri(n);a.group.position.z=-.535;for(const v of[-1,1])a.tube([.059*v,.345,0],[.047*v,.676,.095],.018,jn),a.tube([.047*v,.676,.095],[0,.691,.1],.019,jn),a.tube([0,.98,.065],[.203*v,1.011,.083],.014,fo),a.tube([.194*v,1.01,.083],[.315*v,1.01,.101],.021,ur),a.tube([.184*v,1.011,.072],[.274*v,.99,.024],.008,jn);a.tube([0,.808,.145],[0,.951,.167],.018,fo),a.tube([0,.951,.167],[0,.98,.065],.021,jn),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=xc(a.group,0),c=xc(n,.55),f=[-1,1].map(v=>{const x=Ri(n);x.box([0,0,0],[.112,.024,.088],jn),x.box([0,0,.046],[.079,.012,.005],Gl);const A=Ri(n);return A.tube([0,0,0],[0,.164,0],.012,fo),A.group.position.set(v*.081,.304,.052),{s:v,foot:x.finish(),lever:A.finish()}}),d=v=>e.getObjectByName(v),l=d("Pelvis"),u=d("Chest"),m=d("Head"),g=f.map(({s:v})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(x=>d(x+(v<0?"L":"R")))),_=new Me;function p(v,x,A,b,S,w,M){const T=M*Math.acos(wi.clamp((S*S+w*w-A*A-b*b)/(2*A*b),-1,1)),R=Math.atan2(w,S)-Math.atan2(b*lr(T),A+b*fr(T));return v.rotation.set(R,0,0),x.rotation.set(T,0,0),R+T}let h=1;function E(v,x){if(n.visible=v.riding,!v.riding){h=1;return}h+=((v.speed<.22?1:0)-h)*(1-Math.exp(-x*13));const A=v.pedalPhase,b=Math.min(1,v.speed/2.4),S=.012*b*lr(A);s.rotation.x=c.rotation.x=-v.odometer/.345,a.group.rotation.y=-v.steering*.41,l.position.set(S-.024*h,.955+.006*b*fr(A*2)-.079*h,.177-.069*h),l.rotation.set(0,0,S*1.2);const w=-.5-.11*b;u.rotation.set(w,S*1.8,-S*1.8),m.rotation.set(-w*.92,-v.steering*.28,S);for(let M=0;M<2;M++){const{s:T,foot:R,lever:y}=f[M],[U,D,I,O,B]=g[M],F=A+(T===1?0:za);y.rotation.x=-F,R.position.set(.114*T,.304+.164*fr(F),.052-.164*lr(F));const X=M===0?h:0,ne=l.position.y-.008-wi.lerp(R.position.y+.126,.113,X),ae=wi.lerp(l.position.z-R.position.z-.081,.061,X),se=p(U,D,.39,.377,ne,ae,-1);U.rotation.z=(.034+.147*X)*T,I.rotation.set(-se,0,-U.rotation.z),_.set(.254*T,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(l.position).applyAxisAngle(No(0,0,1),-l.rotation.z).sub(u.position).applyAxisAngle(No(1,0,0),-w).sub(O.position),p(O,B,.288,.308,-_.y,-_.z,1),O.rotation.z=T*.088}}return{animate:E,vehicle:n}}class n2 extends Tu{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new s2(t)}),this.register(function(t){return new c2(t)}),this.register(function(t){return new _2(t)}),this.register(function(t){return new v2(t)}),this.register(function(t){return new x2(t)}),this.register(function(t){return new f2(t)}),this.register(function(t){return new u2(t)}),this.register(function(t){return new d2(t)}),this.register(function(t){return new p2(t)}),this.register(function(t){return new a2(t)}),this.register(function(t){return new h2(t)}),this.register(function(t){return new l2(t)}),this.register(function(t){return new g2(t)}),this.register(function(t){return new m2(t)}),this.register(function(t){return new i2(t)}),this.register(function(t){return new M2(t)}),this.register(function(t){return new S2(t)})}load(n,t,o,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const f=Ci.extractUrlBase(n);a=Ci.resolveURL(f,this.path)}else a=Ci.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){i?i(f):console.error(f),r.manager.itemError(n),r.manager.itemEnd(n)},c=new ol(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(f){try{r.parse(f,a,function(d){t(d),r.manager.itemEnd(n)},s)}catch(d){s(d)}},o,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,o,i){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===kl){try{a[$e.KHR_BINARY_GLTF]=new E2(n)}catch(l){i&&i(l);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new N2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const l=this.pluginCallbacks[d](f);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[l.name]=l,a[l.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const l=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(l){case $e.KHR_MATERIALS_UNLIT:a[l]=new r2;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[l]=new b2(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[l]=new T2;break;case $e.KHR_MESH_QUANTIZATION:a[l]=new A2;break;default:u.indexOf(l)>=0&&s[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}f.setExtensions(a),f.setPlugins(s),f.parse(o,i)}parseAsync(n,t){const o=this;return new Promise(function(i,r){o.parse(n,t,i,r)})}}function o2(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class i2{constructor(n){this.parser=n,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let o=0,i=t.length;o<i;o++){const r=t[o];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,o="light:"+n;let i=t.cache.get(o);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let f;const d=new Re(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],un);const l=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new Da(d),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new ua(d),f.distance=l;break;case"spot":f=new Au(d),f.distance=l,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),qn(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=t.createUniqueName(c.name||"light_"+n),i=Promise.resolve(f),t.cache.add(o,i),i}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,o=this.parser,r=o.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return o._getNodeRef(t.cache,s,c)})}}class r2{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(n,t,o){const i=[];n.color=new Re(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],un),n.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(o.assignTexture(n,"map",r.baseColorTexture,no))}return Promise.all(i)}}class a2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class s2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(o.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(o.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(o.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Bt(s,s)}return Promise.all(r)}}class c2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class l2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(o.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(o.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class f2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],un)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(o.assignTexture(t,"sheenColorMap",a.sheenColorTexture,no)),a.sheenRoughnessTexture!==void 0&&r.push(o.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class u2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(o.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class d2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(o.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(s[0],s[1],s[2],un),Promise.all(r)}}class p2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class h2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(o.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(s[0],s[1],s[2],un),a.specularColorTexture!==void 0&&r.push(o.assignTexture(t,"specularColorMap",a.specularColorTexture,no)),Promise.all(r)}}class m2{constructor(n){this.parser=n,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(o.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class g2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(o.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class _2{constructor(n){this.parser=n,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,o=t.json,i=o.textures[n];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(o.extensionsRequired&&o.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,a)}}class v2{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,o=this.parser,i=o.json,r=i.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=i.images[a.source];let c=o.textureLoader;if(s.uri){const f=o.options.manager.getHandler(s.uri);f!==null&&(c=f)}return o.loadTextureImage(n,a.source,c)}}class x2{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,o=this.parser,i=o.json,r=i.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=i.images[a.source];let c=o.textureLoader;if(s.uri){const f=o.options.manager.getHandler(s.uri);f!==null&&(c=f)}return o.loadTextureImage(n,a.source,c)}}class M2{constructor(n){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,o=t.bufferViews[n];if(o.extensions&&o.extensions[this.name]){const i=o.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=i.byteOffset||0,f=i.byteLength||0,d=i.count,l=i.byteStride,u=new Uint8Array(s,c,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,l,u,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(d*l);return a.decodeGltfBuffer(new Uint8Array(m),d,l,u,i.mode,i.filter),m})})}else return null}}class S2{constructor(n){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,o=t.nodes[n];if(!o.extensions||!o.extensions[this.name]||o.mesh===void 0)return null;const i=t.meshes[o.mesh];for(const f of i.primitives)if(f.mode!==_n.TRIANGLES&&f.mode!==_n.TRIANGLE_STRIP&&f.mode!==_n.TRIANGLE_FAN&&f.mode!==void 0)return null;const a=o.extensions[this.name].attributes,s=[],c={};for(const f in a)s.push(this.parser.getDependency("accessor",a[f]).then(d=>(c[f]=d,c[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const d=f.pop(),l=d.isGroup?d.children:[d],u=f[0].count,m=[];for(const g of l){const _=new On,p=new Me,h=new zn,E=new Me(1,1,1),v=new Ru(g.geometry,g.material,u);for(let x=0;x<u;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&h.fromBufferAttribute(c.ROTATION,x),c.SCALE&&E.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(p,h,E));for(const x in c)if(x==="_COLOR_0"){const A=c[x];v.instanceColor=new wu(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);il.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return d.isGroup?(d.clear(),d.add(...m),d):m[0]}))}}const kl="glTF",xi=12,Mc={JSON:1313821514,BIN:5130562};class E2{constructor(n){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,xi),o=new TextDecoder;if(this.header={magic:o.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kl)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-xi,r=new DataView(n,xi);let a=0;for(;a<i;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Mc.JSON){const f=new Uint8Array(n,xi+a,s);this.content=o.decode(f)}else if(c===Mc.BIN){const f=xi+a;this.body=n.slice(f,f+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class b2{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const o=this.json,i=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},f={};for(const d in a){const l=Sa[d]||d.toLowerCase();s[l]=a[d]}for(const d in n.attributes){const l=Sa[d]||d.toLowerCase();if(a[d]!==void 0){const u=o.accessors[n.attributes[d]],m=ii[u.componentType];f[l]=m.name,c[l]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(l,u){i.decodeDracoFile(d,function(m){for(const g in m.attributes){const _=m.attributes[g],p=c[g];p!==void 0&&(_.normalized=p)}l(m)},s,f,un,u)})})}}class T2{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class A2{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class Hl extends Hu{constructor(n,t,o,i){super(n,t,o,i)}copySampleValue_(n){const t=this.resultBuffer,o=this.sampleValues,i=this.valueSize,r=n*i*3+i;for(let a=0;a!==i;a++)t[a]=o[r+a];return t}interpolate_(n,t,o,i){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,f=s*3,d=i-t,l=(o-t)/d,u=l*l,m=u*l,g=n*f,_=g-f,p=-2*m+3*u,h=m-u,E=1-p,v=h-u+l;for(let x=0;x!==s;x++){const A=a[_+x+s],b=a[_+x+c]*d,S=a[g+x+s],w=a[g+x]*d;r[x]=E*A+v*b+p*S+h*w}return r}}const R2=new zn;class w2 extends Hl{interpolate_(n,t,o,i){const r=super.interpolate_(n,t,o,i);return R2.fromArray(r).normalize().toArray(r),r}}const _n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ii={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sc={9728:Fo,9729:to,9984:Bc,9985:tr,9986:Ei,9987:Po},Ec={33071:Fc,33648:Oc,10497:Ni},Yr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Sa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ao={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},C2={CUBICSPLINE:void 0,LINEAR:al,STEP:Gu},jr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function y2(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new di({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),e.DefaultMaterial}function bo(e,n,t){for(const o in t.extensions)e[o]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[o]=t.extensions[o])}function qn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function P2(e,n,t){let o=!1,i=!1,r=!1;for(let f=0,d=n.length;f<d;f++){const l=n[f];if(l.POSITION!==void 0&&(o=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(r=!0),o&&i&&r)break}if(!o&&!i&&!r)return Promise.resolve(e);const a=[],s=[],c=[];for(let f=0,d=n.length;f<d;f++){const l=n[f];if(o){const u=l.POSITION!==void 0?t.getDependency("accessor",l.POSITION):e.attributes.position;a.push(u)}if(i){const u=l.NORMAL!==void 0?t.getDependency("accessor",l.NORMAL):e.attributes.normal;s.push(u)}if(r){const u=l.COLOR_0!==void 0?t.getDependency("accessor",l.COLOR_0):e.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(f){const d=f[0],l=f[1],u=f[2];return o&&(e.morphAttributes.position=d),i&&(e.morphAttributes.normal=l),r&&(e.morphAttributes.color=u),e.morphTargetsRelative=!0,e})}function L2(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,o=n.weights.length;t<o;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let o=0,i=t.length;o<i;o++)e.morphTargetDictionary[t[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function U2(e){let n;const t=e.extensions&&e.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+qr(t.attributes):n=e.indices+":"+qr(e.attributes)+":"+e.mode,e.targets!==void 0)for(let o=0,i=e.targets.length;o<i;o++)n+=":"+qr(e.targets[o]);return n}function qr(e){let n="";const t=Object.keys(e).sort();for(let o=0,i=t.length;o<i;o++)n+=t[o]+":"+e[t[o]]+";";return n}function Ea(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function D2(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const I2=new On;class N2{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new o2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let o=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;o=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);i=o&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||o&&i<17||r&&a<98?this.textureLoader=new Ua(this.options.manager):this.textureLoader=new Cu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ol(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const o=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([o.getDependencies("scene"),o.getDependencies("animation"),o.getDependencies("camera")])}).then(function(a){const s={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:o,userData:{}};return bo(r,s,i),qn(s,i),Promise.all(o._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],o=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let i=0,r=n.length;i<r;i++){const a=n[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(o[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,o){if(n.refs[t]<=1)return o;const i=o.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[f,d]of a.children.entries())r(d,s.children[f])};return r(o,i),i.name+="_instance_"+n.uses[t]++,i}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let o=0;o<t.length;o++){const i=n(t[o]);if(i)return i}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const o=[];for(let i=0;i<t.length;i++){const r=n(t[i]);r&&o.push(r)}return o}getDependency(n,t){const o=n+":"+t;let i=this.cache.get(o);if(!i){switch(n){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!i)throw new Error("Unknown type: "+n);break}this.cache.add(o,i)}return i}getDependencies(n){let t=this.cache.get(n);if(!t){const o=this,i=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return o.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],o=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){o.load(Ci.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(o){const i=t.byteLength||0,r=t.byteOffset||0;return o.slice(r,r+i)})}loadAccessor(n){const t=this,o=this.json,i=this.json.accessors[n];if(i.bufferView===void 0&&i.sparse===void 0){const a=Yr[i.type],s=ii[i.componentType],c=i.normalized===!0,f=new s(i.count*a);return Promise.resolve(new Yt(f,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=Yr[i.type],f=ii[i.componentType],d=f.BYTES_PER_ELEMENT,l=d*c,u=i.byteOffset||0,m=i.bufferView!==void 0?o.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(m&&m!==l){const h=Math.floor(u/m),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+h+":"+i.count;let v=t.cache.get(E);v||(_=new f(s,h*m,i.count*m/d),v=new yu(_,m/d),t.cache.add(E,v)),p=new ku(v,c,u%m/d,g)}else s===null?_=new f(i.count*c):_=new f(s,u,i.count*c),p=new Yt(_,c,g);if(i.sparse!==void 0){const h=Yr.SCALAR,E=ii[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new E(a[1],v,i.sparse.count*h),b=new f(a[2],x,i.sparse.count*c);s!==null&&(p=new Yt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,w=A.length;S<w;S++){const M=A[S];if(p.setX(M,b[S*c]),c>=2&&p.setY(M,b[S*c+1]),c>=3&&p.setZ(M,b[S*c+2]),c>=4&&p.setW(M,b[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(n){const t=this.json,o=this.options,r=t.textures[n].source,a=t.images[r];let s=this.textureLoader;if(a.uri){const c=o.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,o){const i=this,r=this.json,a=r.textures[n],s=r.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(t,o).then(function(d){d.flipY=!1,d.name=a.name||s.name||"",d.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(d.name=s.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=Sc[u.magFilter]||to,d.minFilter=Sc[u.minFilter]||Po,d.wrapS=Ec[u.wrapS]||Ni,d.wrapT=Ec[u.wrapT]||Ni,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Fo&&d.minFilter!==to,i.associations.set(d,{textures:n}),d}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(n,t){const o=this,i=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(l=>l.clone());const a=i.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",f=!1;if(a.bufferView!==void 0)c=o.getDependency("bufferView",a.bufferView).then(function(l){f=!0;const u=new Blob([l],{type:a.mimeType});return c=s.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(l){return new Promise(function(u,m){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const p=new mr(_);p.needsUpdate=!0,u(p)}),t.load(Ci.resolveURL(l,r.path),g,void 0,m)})}).then(function(l){return f===!0&&s.revokeObjectURL(c),qn(l,a),l.userData.mimeType=a.mimeType||D2(a.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),l});return this.sourceCache[n]=d,d}assignTexture(n,t,o,i){const r=this;return this.getDependency("texture",o.index).then(function(a){if(!a)return null;if(o.texCoord!==void 0&&o.texCoord>0&&(a=a.clone(),a.channel=o.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){const s=o.extensions!==void 0?o.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let o=n.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+o.uuid;let c=this.cache.get(s);c||(c=new Pu,Ir.prototype.copy.call(c,o),c.color.copy(o.color),c.map=o.map,c.sizeAttenuation=!1,this.cache.add(s,c)),o=c}else if(n.isLine){const s="LineBasicMaterial:"+o.uuid;let c=this.cache.get(s);c||(c=new Lu,Ir.prototype.copy.call(c,o),c.color.copy(o.color),c.map=o.map,this.cache.add(s,c)),o=c}if(i||r||a){let s="ClonedMaterial:"+o.uuid+":";i&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=o.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(o))),o=c}n.material=o}getMaterialType(){return di}loadMaterial(n){const t=this,o=this.json,i=this.extensions,r=o.materials[n];let a;const s={},c=r.extensions||{},f=[];if(c[$e.KHR_MATERIALS_UNLIT]){const l=i[$e.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),f.push(l.extendParams(s,r,t))}else{const l=r.pbrMetallicRoughness||{};if(s.color=new Re(1,1,1),s.opacity=1,Array.isArray(l.baseColorFactor)){const u=l.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],un),s.opacity=u[3]}l.baseColorTexture!==void 0&&f.push(t.assignTexture(s,"map",l.baseColorTexture,no)),s.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,s.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(s,"metalnessMap",l.metallicRoughnessTexture)),f.push(t.assignTexture(s,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=ht);const d=r.alphaMode||jr.OPAQUE;if(d===jr.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,d===jr.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ft&&(f.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new Bt(1,1),r.normalTexture.scale!==void 0)){const l=r.normalTexture.scale;s.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&a!==Ft&&(f.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ft){const l=r.emissiveFactor;s.emissive=new Re().setRGB(l[0],l[1],l[2],un)}return r.emissiveTexture!==void 0&&a!==Ft&&f.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,no)),Promise.all(f).then(function(){const l=new a(s);return r.name&&(l.name=r.name),qn(l,r),t.associations.set(l,{materials:n}),r.extensions&&bo(i,l,r),l})}createUniqueName(n){const t=Uu.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,o=this.extensions,i=this.primitiveCache;function r(s){return o[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return bc(c,s,t)})}const a=[];for(let s=0,c=n.length;s<c;s++){const f=n[s],d=U2(f),l=i[d];if(l)a.push(l.promise);else{let u;f.extensions&&f.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?u=r(f):u=bc(new jt,f,t),i[d]={primitive:f,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(n){const t=this,o=this.json,i=this.extensions,r=o.meshes[n],a=r.primitives,s=[];for(let c=0,f=a.length;c<f;c++){const d=a[c].material===void 0?y2(this.cache):this.getDependency("material",a[c].material);s.push(d)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(c){const f=c.slice(0,c.length-1),d=c[c.length-1],l=[];for(let m=0,g=d.length;m<g;m++){const _=d[m],p=a[m];let h;const E=f[m];if(p.mode===_n.TRIANGLES||p.mode===_n.TRIANGLE_STRIP||p.mode===_n.TRIANGLE_FAN||p.mode===void 0)h=r.isSkinnedMesh===!0?new Du(_,E):new at(_,E),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),p.mode===_n.TRIANGLE_STRIP?h.geometry=hc(h.geometry,tl):p.mode===_n.TRIANGLE_FAN&&(h.geometry=hc(h.geometry,la));else if(p.mode===_n.LINES)h=new Ia(_,E);else if(p.mode===_n.LINE_STRIP)h=new Iu(_,E);else if(p.mode===_n.LINE_LOOP)h=new Nu(_,E);else if(p.mode===_n.POINTS)h=new Ou(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(h.geometry.morphAttributes).length>0&&L2(h,r),h.name=t.createUniqueName(r.name||"mesh_"+n),qn(h,r),p.extensions&&bo(i,h,p),t.assignFinalMaterial(h),l.push(h)}for(let m=0,g=l.length;m<g;m++)t.associations.set(l[m],{meshes:n,primitives:m});if(l.length===1)return r.extensions&&bo(i,l[0],r),l[0];const u=new In;r.extensions&&bo(i,u,r),t.associations.set(u,{meshes:n});for(let m=0,g=l.length;m<g;m++)u.add(l[m]);return u})}loadCamera(n){let t;const o=this.json.cameras[n],i=o[o.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return o.type==="perspective"?t=new Oo(wi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):o.type==="orthographic"&&(t=new Qc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),o.name&&(t.name=this.createUniqueName(o.name)),qn(t,o),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],o=[];for(let i=0,r=t.joints.length;i<r;i++)o.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?o.push(this.getDependency("accessor",t.inverseBindMatrices)):o.push(null),Promise.all(o).then(function(i){const r=i.pop(),a=i,s=[],c=[];for(let f=0,d=a.length;f<d;f++){const l=a[f];if(l){s.push(l);const u=new On;r!==null&&u.fromArray(r.array,f*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new Fu(s,c)})}loadAnimation(n){const t=this.json,o=this,i=t.animations[n],r=i.name?i.name:"animation_"+n,a=[],s=[],c=[],f=[],d=[];for(let l=0,u=i.channels.length;l<u;l++){const m=i.channels[l],g=i.samplers[m.sampler],_=m.target,p=_.node,h=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",h)),c.push(this.getDependency("accessor",E)),f.push(g),d.push(_))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(f),Promise.all(d)]).then(function(l){const u=l[0],m=l[1],g=l[2],_=l[3],p=l[4],h=[];for(let E=0,v=u.length;E<v;E++){const x=u[E],A=m[E],b=g[E],S=_[E],w=p[E];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const M=o._createAnimationTracks(x,A,b,S,w);if(M)for(let T=0;T<M.length;T++)h.push(M[T])}return new rl(r,void 0,h)})}createNodeMesh(n){const t=this.json,o=this,i=t.nodes[n];return i.mesh===void 0?null:o.getDependency("mesh",i.mesh).then(function(r){const a=o._getNodeRef(o.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,f=i.weights.length;c<f;c++)s.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(n){const t=this.json,o=this,i=t.nodes[n],r=o._loadNodeShallow(n),a=[],s=i.children||[];for(let f=0,d=s.length;f<d;f++)a.push(o.getDependency("node",s[f]));const c=i.skin===void 0?Promise.resolve(null):o.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(f){const d=f[0],l=f[1],u=f[2];u!==null&&d.traverse(function(m){m.isSkinnedMesh&&m.bind(u,I2)});for(let m=0,g=l.length;m<g;m++)d.add(l[m]);return d})}_loadNodeShallow(n){const t=this.json,o=this.extensions,i=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],a=r.name?i.createUniqueName(r.name):"",s=[],c=i._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(i.getDependency("camera",r.camera).then(function(f){return i._getNodeRef(i.cameraCache,r.camera,f)})),i._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let d;if(r.isBone===!0?d=new Bu:f.length>1?d=new In:f.length===1?d=f[0]:d=new il,d!==f[0])for(let l=0,u=f.length;l<u;l++)d.add(f[l]);if(r.name&&(d.userData.name=r.name,d.name=a),qn(d,r),r.extensions&&bo(o,d,r),r.matrix!==void 0){const l=new On;l.fromArray(r.matrix),d.applyMatrix4(l)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=n,d}),this.nodeCache[n]}loadScene(n){const t=this.extensions,o=this.json.scenes[n],i=this,r=new In;o.name&&(r.name=i.createUniqueName(o.name)),qn(r,o),o.extensions&&bo(t,r,o);const a=o.nodes||[],s=[];for(let c=0,f=a.length;c<f;c++)s.push(i.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let d=0,l=c.length;d<l;d++)r.add(c[d]);const f=d=>{const l=new Map;for(const[u,m]of i.associations)(u instanceof Ir||u instanceof mr)&&l.set(u,m);return d.traverse(u=>{const m=i.associations.get(u);m!=null&&l.set(u,m)}),l};return i.associations=f(r),r})}_createAnimationTracks(n,t,o,i,r){const a=[],s=n.name?n.name:n.uuid,c=[];ao[r.path]===ao.weights?n.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(s);let f;switch(ao[r.path]){case ao.weights:f=Ls;break;case ao.rotation:f=Us;break;case ao.translation:case ao.scale:f=Ps;break;default:switch(o.itemSize){case 1:f=Ls;break;case 2:case 3:default:f=Ps;break}break}const d=i.interpolation!==void 0?C2[i.interpolation]:al,l=this._getArrayFromAccessor(o);for(let u=0,m=c.length;u<m;u++){const g=new f(c[u]+"."+ao[r.path],t.array,l,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const o=Ea(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*o;t=i}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(o){const i=this instanceof Us?w2:Hl;return new i(this.times,this.values,this.getValueSize()/3,o)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function O2(e,n,t){const o=n.attributes,i=new zu;if(o.POSITION!==void 0){const s=t.json.accessors[o.POSITION],c=s.min,f=s.max;if(c!==void 0&&f!==void 0){if(i.set(new Me(c[0],c[1],c[2]),new Me(f[0],f[1],f[2])),s.normalized){const d=Ea(ii[s.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new Me,c=new Me;for(let f=0,d=r.length;f<d;f++){const l=r[f];if(l.POSITION!==void 0){const u=t.json.accessors[l.POSITION],m=u.min,g=u.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),u.normalized){const _=Ea(ii[u.componentType]);c.multiplyScalar(_)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(s)}e.boundingBox=i;const a=new Vu;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=a}function bc(e,n,t){const o=n.attributes,i=[];function r(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(const a in o){const s=Sa[a]||a.toLowerCase();s in e.attributes||i.push(r(o[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});i.push(a)}return Pt.workingColorSpace!==un&&"COLOR_0"in o&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Pt.workingColorSpace}" not supported.`),qn(e,n),O2(e,n,t),Promise.all(i).then(function(){return n.targets!==void 0?P2(e,n.targets,t):e})}async function F2(e=Na){const n=new AbortController,t=setTimeout(()=>n.abort(),18e3);try{let o=function(ee,de,He){Ee=.16+.84*He,D.material.opacity=.38*de;const Be=ee.x/Math.max(.85,ee.y),Le=ee.z/Math.max(.85,ee.y);Be===ne&&Le===ae||(ne=Be,ae=Le,D.position.set(-.88*Be,.019-.88*(Be*S.x+Le*S.z),-.88*Le),X=-1,i())},i=function(){if(!(J<.02&&X>=0&&X<.02&&!se)){X=J,y.updateMatrixWorld(!0),I.clearRect(0,0,128,128),I.strokeStyle="#121924",I.lineCap="round",I.lineJoin="round";for(const{nodes:ee,size:de}of B)I.beginPath(),I.lineWidth=de,ee.forEach((He,Be)=>{F.setFromMatrixPosition(He.matrixWorld).sub(y.position);const Le=He.name==="Head"?.155:0,N=64+40*(F.x-ne*(F.y+H+Le-.88)),ot=64+40*(F.z-ae*(F.y+H+Le-.88));Be?I.lineTo(N,ot):(I.moveTo(N,ot),I.lineTo(N+.1,ot))}),I.stroke();if(u.vehicle.visible){I.lineWidth=1.9;const ee=(de,He,Be=!1)=>{F.set(0,de,He).applyMatrix4(u.vehicle.matrixWorld).sub(y.position);const Le=64+40*(F.x-ne*(F.y-.88)),N=64+40*(F.z-ae*(F.y-.88));Be?I.moveTo(Le,N):I.lineTo(Le,N)};I.beginPath();for(const de of[-.535,.55])for(let He=0;He<=24;He++){const Be=He*Math.PI/12;ee(.345+.317*Math.sin(Be),de+.317*Math.cos(Be),!He)}ee(.345,.55,!0),ee(.306,.05),ee(.69,-.43),ee(.345,-.535),ee(.345,.55,!0),ee(.74,.16),ee(.78,-.4),ee(.96,-.43),I.stroke()}U.needsUpdate=!0}},r=function(ee,de,He){if((y.position.x!==ee.x||y.position.z!==ee.z)&&(S=e(ee.x,ee.z),S.x=pt(S.x,-.18,.18),S.z=pt(S.z,-.18,.18),R.quaternion.setFromUnitVectors(x,A.set(-S.x,1,-S.z).normalize()),p.setFromUnitVectors(_,A),D.quaternion.copy(R.quaternion),D.position.set(-.88*ne,.019-.88*(ne*S.x+ae*S.z),-.88*ae)),y.position.set(ee.x,ee.y+.003,ee.z),h.setFromAxisAngle(_,-ee.facing),c.quaternion.copy(p).multiply(h),ee.riding){const ot=Math.sin(ee.facing),Ne=-Math.cos(ee.facing),ze=Qe(ee.x+ot*.535,ee.z+Ne*.535),Pe=Qe(ee.x-ot*.55,ee.z-Ne*.55),Je=Math.atan2(ze-Pe,1.085);y.position.y=Math.max(y.position.y-.04,(ze+Pe)*.5+.003),c.quaternion.copy(h),c.rotateX(Je),c.rotateZ(ee.lean)}c.visible=!He,H=ee.lift;const Be=ee.facing+ee.duck+2*ee.prone+ee.lift+ee.landing+ee.peekX;se=Math.abs(Be-Se)>5e-4,Se=Be,R.position.y=.013-H,R.material.opacity=1-.88*H,R.scale.y=1+ee.prone*.68,R.scale.x=1+ee.prone*.44,D.position.y=.019-.88*(ne*S.x+ae*S.z)-H,J+=(ee.speed-J)*(1-Math.exp(-de*23));const Le=pt(J/.48,0,1),N=pt((J-1.8)/1.9,0,1);w.weight=1-Le,M.weight=Le*(1-N),T.weight=Le*N,ce=ee.stride,M.timeScale=T.timeScale=0,M.time=ce*M.getClip().duration,T.time=ce*T.getClip().duration;for(const{bone:ot,q:Ne,pos:ze}of b)ot.quaternion.copy(Ne),ot.position.copy(ze);f.update(de);for(const{bone:ot,q:Ne,pos:ze}of b)Ne.copy(ot.quaternion),ze.copy(ot.position);m(ee,de),E.copy(h).invert().multiply(p).multiply(h).invert(),v.quaternion.premultiply(E),te+=(ee.turning-te)*(1-Math.exp(-de*10)),v.rotateZ(-te*.022*Le),v.rotateX(-.04*pt((ee.speed-J)*3,-1,1)),d.rotateY(-.085*te),ee.riding!==u.vehicle.visible&&(X=-1),u.animate(ee,de),i()};const a=await fetch(Xu("penjelajah.glb"),{signal:n.signal});if(!a.ok)throw Error();const s=await new n2().parseAsync(await a.arrayBuffer(),""),c=s.scene,f=new Wu(c),d=c.getObjectByName("Head"),l=c.clone(!0),u=t2(c),m=Qm(c),g=Vt("kain");c.traverse(ee=>{ee instanceof at&&(ee.receiveShadow=!0,ee.material.name==="Kain"&&(ee.material.map=g,ee.material.needsUpdate=!0))});const _=new Me(0,1,0),p=new zn,h=new zn,E=new zn,v=c.getObjectByName("Chest"),x=new Me(0,0,1),A=new Me,b=["Pelvis","Chest","Head",...["L","R"].flatMap(ee=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(de=>de+ee))].map(ee=>{const de=c.getObjectByName(ee);return{bone:de,q:de.quaternion.clone(),pos:de.position.clone()}});let S=e(0,0);const[w,M,T]=["Idle","Walk","Run"].map(ee=>f.clipAction(rl.findByName(s.animations,ee)).play()),R=new at(new Fn(1.26,1.07),new Ft({map:Bn(96,96,ee=>{const de=ee.createRadialGradient(48,48,0,48,48,48);de.addColorStop(0,"#151323cc"),de.addColorStop(.52,"#211d2c66"),de.addColorStop(1,"#16132200"),ee.fillStyle=de,ee.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));R.quaternion.setFromUnitVectors(new Me(0,0,1),new Me(-S.x,1,-S.z).normalize());const y=new In;y.add(c,R);const U=Bn(128,128,()=>{});U.name="cast";const D=new at(new Fn(3.2,3.2),new Ft({map:U,transparent:!0,depthWrite:!1,opacity:.38}));D.quaternion.copy(R.quaternion),D.position.set(-.7,.019-.7*S.x-.35*S.z,-.35),y.add(D);const I=U.image.getContext("2d",{willReadFrequently:!0}),O=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const ee of["L","R"])O.push([["Thigh"+ee,"Calf"+ee,"Shoe"+ee],6.5],[["UpperArm"+ee,"Forearm"+ee],6]);const B=O.map(([ee,de])=>({nodes:ee.map(He=>c.getObjectByName(He)),size:de})),F=new Me;let X=-1,ne=.84,ae=.4,se=!0,Se=0,H=0,J=0,ce=0,te=0,Ee=1;return{root:y,pedestrian:l,update:r,shadows:o,dispose(){f.stopAllAction(),f.uncacheRoot(c)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(t)}}const Xn="#191a1c",Mi="#a6a9aa",To="#525657",B2="#f5efc6",G2="#303033";function Si(e,n,t,o,i=!1){const r=new qe(e,n,t),a=(d,l,u,m=To,g=6)=>r.rod(d,l,u,u,m,g,"vehicle"),s=(d,l,u,m,g,_,p)=>r.box(d,l,u,m,g,_,p,"vehicle");if(r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049),_m(r,i))return;function c(d,l,u=12){let m;for(const[g,_,p,h,E=0]of d){const v=Array.from({length:u},(x,A)=>[g,_+p*We(A*vn/u),E+h*Xe(A*vn/u)]);if(m)for(let x=0;x<u;x++){const A=(x+1)%u,b=we(l,.79+.32*We(x*vn/u)),S=we(l,.79+.32*We(A*vn/u));r.face(m[x],m[A],v[A],v[x],[b,S,S,b],"vehicle")}m=v}}function f(d,l,u,m,g,_=22){for(let p=0;p<_;p++){const h=vn*p/_,E=vn*(p+1)/_;for(const v of[-1,1]){const x=(A,b,S)=>[d+We(A)*b,.328+Xe(A)*b,v*S];r.face(x(h,l-m,u*.82),x(E,l-m,u*.82),x(E,l,u),x(h,l,u),g,"vehicle"),r.face(x(h,l,u),x(E,l,u),x(E,l+m*.31,0),x(h,l+m*.31,0),g,"vehicle")}}}for(const d of[-.624,.624]){r.ao(d,0,.42,.31,.05),f(d,.269,.057,.069,Xn),f(d,.21,.039,.019,Mi),a([d,.328,-.084],[d,.328,.084],.056,To,10);for(let l=0;l<10;l++){const u=l*vn/10;a([d,.328,0],[d+.205*We(u),.328+.205*Xe(u),0],.01,Mi,4)}for(const l of[-1,1])s(d,.329,l*.087,.035,.038,.016,Mi),d>0?a([d,.33,l*.078],[.442,.846,l*.079],.027,Mi):(a([d,.33,l*.082],[-.42,.664,l*.113],.031,"#814536"),a([d,.33,l*.086],[-.089,.319,l*.091],.039,To))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],o),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],G2),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],o),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],o,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],o,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],B2,10),a([.373,.487,0],[.437,1.009,0],.055,Xn),a([.482,1,0],[.342,.983,-.384],.025,Xn),a([.482,1,0],[.342,.983,.384],.025,Xn),a([-.205,.389,-.144],[-.205,.389,.144],.121,To,12),s(-.222,.326,0,.33,.147,.289,Xn),a([-.84,.349,.153],[-.123,.254,.153],.061,To,12),a([-.802,.352,.185],[-.276,.285,.185],.048,Mi,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,To),s(-.844,.557,0,.036,.146,.245,Xn),s(.62,.828,0,.043,.097,.275,Xn);for(const d of[-1,1]){const l=d*.182;a([.426,1.052,l],[.417,1.261,l*1.83],.009,To),c([[.38,1.27,0,0,l*1.85],[.397,1.27,.052,.087,l*1.85],[.441,1.27,.043,.076,l*1.85],[.451,1.27,0,0,l*1.85]],Xn,8),a([.52,1.01,l],[.577,1.01,l],.038,"#db932e"),a([-.682,.699,l*.76],[-.23,.615,l*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,l*1.35],.019,Xn,5)}i&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function k2(){Si(5.64,-8.94,.134,"#493b38"),Si(-8.12,Ze(-8.12)+1.118,-.173,"#394857",!0),Si(ye(-124)+4.8,-124,Ie*.48,"#853326"),Si(ye(39)-2.72,39,-Ie*.62,"#283333",!0),Si(-34.6,Ze(-34.6)+1.91,-.58,"#873836")}function H2(e,n,t){const o=new Me(0,1,0),i=new kc().setFromNormalAndCoplanarPoint(o,new Me(0,.038,0)),r=new Oo,a=new Me,s=new Me,c=new Me,f=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid"]);for(const g of n.children)(g.isLight||g===t||f.has(g.name))&&g.layers.enable(1);r.layers.set(1);let d,l="",u=-10;function m(g,_,p,h,E){if(!e||h==="Rendah"||E<.76||_.water<.07){Ln.reflection.value=0;return}const v=h==="Tinggi"?512:320,x=_.key+":"+v+":"+g.aspect+":"+g.fov;if(g.getWorldDirection(a),d&&l===x&&p-u<.95&&(p-u<(h==="Tinggi"?.088:.142)||s.distanceToSquared(g.position)<.006&&a.distanceToSquared(c)<7e-5))return;l=x,u=p,c.copy(a),s.copy(g.position),d||(d=new Ho(v,Math.round(v*.67)),Ln.sheet.value=d.texture),d.setSize(v,Math.round(v*.67));const A=s.x+c.x*6,b=s.z+c.z*6,S=Na(A,b);o.set(-S.x,1,-S.z).normalize(),i.setFromNormalAndCoplanarPoint(o,new Me(A,lt(A,b)+.038,b)),r.position.copy(s).addScaledVector(o,-2*i.distanceToPoint(s)),r.up.set(0,1,0).applyQuaternion(g.quaternion).reflect(o),r.lookAt(a.reflect(o).add(r.position)),r.projectionMatrix.copy(g.projectionMatrix),r.projectionMatrixInverse.copy(g.projectionMatrixInverse),r.updateMatrixWorld(),Ln.mirrorProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const w=e.getRenderTarget(),M=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(d),e.render(n,r),Ln.reflection.value=.94}finally{e.setRenderTarget(w),e.shadowMap.needsUpdate=M}}return{update:m,dispose(){Ln.sheet.value=null,d?.dispose()}}}function z2(e){const t=new jt,o=new Float32Array(8500*6),i=new Float32Array(8500*2);for(let l=0;l<8500;l++){const u=Math.random(),m=Math.random(),g=Math.random();o.set([u,m,g,u,m,g],6*l),i[2*l+1]=1}t.setAttribute("position",new Yt(o,3)),t.setAttribute("tip",new Yt(i,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new Re}},a=new oo({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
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
    }`}),s=new Ia(t,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",e.add(s);let c=0,f=0,d=0;return(l,u,m,g)=>{const _=Math.min(.25,Math.max(0,u-d));if(d=u,s.visible=l.rain>.001,!s.visible)return;const p=m==="Rendah"?3100:m==="Sedang"?6400:8500;t.setDrawRange(0,2*Math.floor(p*l.rain*(g?.36:1))),c+=_,f+=_*l.wind*(.86+.14*Math.sin(u*.57)),r.tick.value=c,r.wind.value=l.wind,r.drift.value=f,r.strength.value=l.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*l.day)}}const Zo=(e,n,t)=>new Re(e).lerp(new Re(n),t),Gi=e=>Math.max(0,Math.min(1,e)),ba=2*Math.PI,Ta={seconds:{value:0},strength:{value:.14}},Tc=["foliage","fronds","meadow","verge"];function V2(e){e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Ye.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),e.fragmentShader=e.fragmentShader.replace("#include <fog_fragment>",Ye.fog_fragment.replace("fogColor, fogFactor","fogColor * vec3(.72,.84,.86), fogFactor")),Object.assign(e.uniforms,Ta),e.vertexShader=`uniform float seconds; uniform float strength;
`+e.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.65+.22*sin(dot(position.xz,vec2(.13,.19))-.87*seconds)+.13*sin(dot(position.xz,vec2(.23,-.08))-.42*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function W2(e){const n=e.material.map,t=Bn(1536,768,()=>{}),o=t.image,i=o.getContext("2d"),r=o.width,a=o.height;t.name="liveSky",e.material.color.set(16777215),nt.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:t},c.uniforms.skyYaw={value:e.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const f=c.key+"-"+!!n.image;if(f===s)return;s=f;const{gold:d,day:l,night:u,cloud:m,fog:g,dir:_}=c,p=1-l,h=Zo(1334714,12898010,m).lerp(new Re(330788),p),E=c.mist.clone().lerp(new Re(16751698),d*.76).lerp(new Re(2635863),u*.6),v=i.createLinearGradient(0,0,0,.56*a);if(v.addColorStop(0,h.getStyle()),v.addColorStop(.53,h.clone().lerp(E,.21).getStyle()),v.addColorStop(.89,E.getStyle()),v.addColorStop(1,c.mist.getStyle()),i.fillStyle=v,i.fillRect(0,0,r,a),n.image?.width>4&&(i.globalAlpha=(.82-.32*d-m*.47*(1-c.rain))*(.13+l*.87)*(1-.72*g),i.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12+m*.17-.46*c.rain)+")",i.drawImage(n.image,0,0,r,a),i.filter="none",i.globalAlpha=1),u>.1&&m<.8)for(let S=1;S<720;S++){const w=Math.sin(S*78.298)*5261.133;i.fillStyle="rgba(234,243,255,"+u*(1-m)*(.23+.65*(w-Math.floor(w)))+")",i.fillRect(S*271.147%r,Math.abs(Math.cos(S*31.181))*a*.449,S%7?1:1.74,S%7?1:1.74)}const x=_.clone().applyAxisAngle(new Me(0,1,0),-e.rotation.y),A=(Math.atan2(x.z,-x.x)/ba+1)%1*r,b=a*(.5-Math.asin(x.y)/Math.PI);i.globalAlpha=(1-m*.99)*(1-g)*Gi(l+u+.1);for(const S of[A-r,A,A+r]){const w=i.createRadialGradient(S,b,1,S,b,u>.6?64:170);w.addColorStop(0,u>.6?"#f8faff":"#fff8da"),w.addColorStop(.11,u>.6?"#9abced87":"#ffdc867d"),w.addColorStop(1,u>.6?"#73a5fc00":"#ffab4700"),i.fillStyle=w,i.fillRect(S-180,b-180,360,360),i.fillStyle=u>.6?"#e1edff":"#fff7d9",i.beginPath(),i.ellipse(S,b,5.4/Math.max(.23,Math.hypot(_.x,_.z)),5.4,0,0,ba),i.fill()}i.globalAlpha=1,t.needsUpdate=!0,e.material.map=t}}function X2(e){const{altitude:n,cloud:t,day:o,gold:i,night:r,fog:a,rain:s,sun:c,heat:f}=e,d=n<-.09?-1:1,l=new Me(d*Math.cos(e.a),Math.max(.07,n*d),.145+.14*Math.cos(e.a)).normalize(),u=Zo(13623519,12569297,t).lerp(new Re(16758147),i*.75).lerp(new Re(2373199),1-o),m=Zo(15200255,15528442,t).lerp(new Re(16763301),i*.47).lerp(new Re(9547483),1-o),g=Zo(16047300,15391946,t).lerp(new Re(7834802),1-o),_=Zo(16774375,16747335,i).lerp(new Re(10865407),1-o),p=o*c*3.12*f+r*.32*(1-t*.79),h=.625+o*(.73+t*1.19-1.02*s-.2*i),E=Zo(16185847,14936303,t).lerp(new Re(16623477),i*.66).lerp(new Re(8560083),1-o).multiplyScalar(.16+o*(.91-.25*t-.22*s)*f);return{...e,dir:l,mist:u,hemi:h,power:p,tint:E,ambient:m,ground:g,sun:_,glow:Math.max(r,1-o),shadow:Gi(p/2.4)}}function K2(e,n,t,o){const i=W2(n);let r="",a,s="";const c=Bn(96,96,(g,_,p)=>{const h=g.createRadialGradient(48,48,1,48,48,48);h.addColorStop(0,"#fffcef"),h.addColorStop(.14,"#ffde9ca1"),h.addColorStop(.38,"#ffae5d3b"),h.addColorStop(1,"#ff993300"),g.fillStyle=h,g.fillRect(0,0,_,p)}),f=Array.from({length:7},()=>{const g=new at(new Fn(3.85,3.85),new Ft({map:c,transparent:!0,blending:gr,depthWrite:!1}));return g.visible=!1,e.add(g),g}),d=new ua(16759402,0,12,1.87),l=new ua(16760692,0,11,1.78);o&&e.add(l,d);for(const g of Tc)nt[g].onBeforeCompile=V2;const u=Y2(o?z2(e):null);return(g,_,p,h,E)=>{const v=E?"ref":Math.floor(Vi.minute)+Vi.preset+Vi.values.join("/"),x=v!==r||h!==s;if(x){r=v,s=h,a=X2(Ku(E?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:Vi)),e.userData.weather=a,Object.assign(e.fog,sl(a.fog,h)),e.fog.color.copy(a.mist),e.background.copy(a.mist),nt.far.color.copy(a.mist).multiplyScalar(1.23),nt.far.color.r*=1.24,nt.far.color.lerp(a.mist,.5),nt.far.color.multiplyScalar(1.02+.29*a.cloud*a.day);for(const A of Tc){const b=nt[A];b.isMeshBasicMaterial?b.color.copy(a.tint).multiplyScalar(.86):b.color.setRGB(.91,.91,1.13).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}nt.asphalt.roughness=1-.39*a.water,nt.asphalt.normalScale.setScalar(.57-.27*a.water),nt.asphalt.color.setScalar(1-.16*a.water),Ln.water.value=a.water,Ln.haze.value.copy(a.mist),nt.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.025+.58*a.glow),nt.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),nt.pools.opacity=a.glow*(o?.38:.68),nt.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),Ta.strength.value=a.wind}if(i(a),t(g.x,g.z,a,x),a.glow>.015){const A=[];for(const[b,S,w]of Ba){const M=Math.hypot(b-g.x,S-g.z);M<58&&A.push({x:b,z:S,y:lt(b,S)+w,d:M})}A.sort((b,S)=>b.d-S.d);for(let b=0;b<f.length;b++){const S=f[b],w=A[b];if(S.visible=!!w,w&&(S.position.set(w.x,w.y-.066,w.z),S.quaternion.copy(_.quaternion),S.material.opacity=a.glow*.81*Gi((58-w.d)/22)),b>1||!o)continue;const M=b===0?l:d;w?(M.position.set(w.x,w.y-.18,w.z),M.intensity=a.glow*(b?50:55)*Gi((27-w.d)/7)):M.intensity=0}}else{l.intensity=d.intensity=0;for(const A of f)A.visible=!1}return Ln.rainClock.value.set(p,a.rain),Ta.seconds.value=p,u(a,p,h,_),a}}function Y2(e){const n=document.getElementById("weatherFX"),t=n.getContext("2d"),o=matchMedia("(prefers-reduced-motion:reduce)").matches,i=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,f,d,l)=>{if(e&&e(c,f,d,o),c.rain<=0){s||t.clearRect(0,0,n.width,n.height),s=!0,r=f+5,Ds(c);return}const u=Math.min(d==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*u),g=Math.ceil(innerHeight*u);(n.width!==m||n.height!==g)&&(n.width=m,n.height=g),t.clearRect(0,0,m,g),s=!1;let _=!1;if(c.storm&&f>r&&(r=f+6+Math.random()*9,a=f,_=!0),c.storm&&!o&&f-a<.29&&(t.fillStyle="rgba(204,220,255,"+.19*(1-(f-a)/.29)+")",t.fillRect(0,0,m,g)),Ds(c,_),e)return;const p=Math.min(i.length,(d==="Rendah"?344:d==="Sedang"?584:850)*(o?.52:1)*c.rain),h=c.wind*.47*(.85+.15*Math.sin(f*.56));t.lineCap="round";for(let v=0;v<3;v++){t.lineWidth=(.62+.35*v)*u,t.strokeStyle="rgba(209,227,243,"+(.16+v*.084)*(.68+c.day*.32)+")",t.beginPath();for(let x=v;x<p;x+=3){const[A,b,S,w]=i[x],M=.64+v*.63+.48*S,T=f*M+b,R=T%1,y=(A+h*T*g/(m+80)+Math.floor(T)*.431)%1*(m+80)-40,U=R*(g+60)-30,D=(5+5.4*v+7*w)*(c.rain*.57+.62)*u;t.moveTo(y,U),t.lineTo(y+h*D,U+D)}t.stroke()}const E=Gi(.53+l.matrixWorld.elements[9]*l.projectionMatrix.elements[5]*.5);t.lineWidth=u,t.strokeStyle="rgba(218,231,242,.24)",t.beginPath();for(let v=0;v<p*.16;v++){const[x,A,b,S]=i[v],w=f*2.8+x,M=w%1;if(M>.57)continue;const T=g*(E+(1-E)*(.21+b*.79)),R=m*((A+Math.floor(w)*.192)%1);Math.abs(R-m*.5)<m*.084&&T<g*.91||(t.moveTo(R+M*12*b,T),t.ellipse(R,T,M*12*b,M*2.7*b,0,0,ba))}t.stroke()}}function j2(e,n){const t=(.87+.064*Math.cos(e*4.7+n*17.1))*(e===0?.51:e===1?.71:1);return[.81*t,.803*t,.764*t]}function q2(e){const{x:n,z:t,d:o,yaw:i}=e,r=e.w-2.74,a=new qe(n,t,i).at(-.86,-.18);a.levelHouse(r,o,.4);const s=new qe(n,t,i);s.level=a.level,s.box(0,.08,0,e.w,.42,e.d,"#827868","cement",4);const c=o/2,f=r/2,d=3.39,l=c-2.54;a.box(0,-.36,0,r-.04,.82,o-.04,"#595442","cement",1.8),a.box(0,.2,0,r,.4,o,"#827769","cement",2),a.box(0,1.81,-1.27,r,2.98,o-2.54,"#afa79a","cement",3),Tt(a,0,.4,l+.02,r,2.94,!1,[.63,1.68,1.24]);const u=a.at(0,l+.08);u.box(0,1.55,0,1.28,2.32,.12,"#38251f");for(const E of[-1,1]){u.box(E*.517,1.56,.071,.096,2.22,.05,"#684135"),a.box(E*(f-.29),1.73,c-.16,.23,2.91,.23,"#60b08a");const v=a.at(E*f,-1.27,E*Ie/2);Tt(v,0,.43,.012,o-2.56,2.87,!1,[1.67,1.64,1.53]),v.box(0,.54,.045,o-2.54,.24,.07,"#746d62");for(const x of[-1.85,-.42,.86,2.13])v.box(x,2.83,.061,.84,.28,.062,"#3d3b37")}const m=f+.45,g=c+.47,_=6.06;for(const E of[-1,1])a.face([-f,d,E*c],[f,d,E*c],[0,_,E*c],null,"#57bd96"),a.face([0,_,-g],[0,_,g],[E*m,d,g],[E*m,d,-g],"#ad8f7e","roof",[4,2]),a.rod([E*m,d,g],[0,_,g],.095,.09,"#544135",5);a.face([-m,2.91,g+.36],[m,2.91,g+.36],[m,3.47,l],[-m,3.47,l],"#7a6555"),a.box(0,2.89,g+.34,2*m,.13,.137,"#4b3729");const p=a.at(-r*.068,c+.03);for(const E of[-.31*r,.22*r,.462*r])a.box(E,1.754,c-.24,.159,2.802,.182,"#613f30"),a.box(E,.518,c-.24,.27,.38,.274,"#7c7863","cement");for(let E=0;E<3;E++)a.box(-3.6,.345-E*.112,c+.152+E*.31,2.81,.109,.325,"#a5967c","cement",1.2);a.box(0,3.264,c-.55,r,.128,1.61,"#483631"),a.box(.63,3.251,c+.035,r-.92,.235,.174,"#563e2a");for(const E of[2.1,3.51])a.box(E,1.84,l+.082,1.13,1.69,.082,"#4b3526"),a.box(E,1.84,l+.127,.977,1.48,.048,"#25343a"),a.box(E,1.84,l+.157,.056,1.51,.028,"#735444");a.box(0,.123,c+.008,r,.51,.15,"#686353","cement",2.7),p.box(0,1.64,0,r*.34,2.78,.15,"#8a8477");const h=r*.34;for(let E=0;E<12;E++){let v=-h/2,x=0;for(;v<h/2-.001;){const A=Math.min(h/2,v+(E%2&&x===0?.267:.534)),b=j2(E,x);p.face([v+.006,.267+E*.23,.082],[A-.006,.267+E*.23,.082],[A-.006,.484+E*.23,.082],[v+.006,.484+E*.23,.082],b,"solid"),v=A,x++}}p.box(0,.44,.099,h,.17,.085,"#786650","cement",1.6);for(const E of[-.76,.64])p.box(E,2.635,.112,.811,.303,.055,"#948e82"),p.box(E,2.636,.15,.693,.201,.032,"#30312a"),p.box(E,2.516,.167,.794,.041,.076,"#b4a995"),p.box(E,2.636,.17,.032,.21,.027,"#716f66");a.rod([-.3,3.36,c+.09],[-.3,5.31,c+.09],.068,.073,"#5cb88d");for(let E=-9;E<=9;E++)a.box(E*.64,2.864,g+.394,.048,.087,.39,"#655040");p.box(0,2.98,.08,r*.35,.14,.25,"#604c3c"),a.box(0,_,0,.24,.15,2*g,"#754f40")}function $2(){for(let i=0;i<6;i++){const r=-56.82+(i+.5)*11.619999999999997/6,a=(-45.2- -56.82)/6*1.008+.01,s=new qe(ye(r)-3.59,r,Ie/2+Math.atan((ye(r+1)-ye(r-1))/2));s.box(0,.15,0,a,.56,.245,"#716e64","cement",1.5),Tt(s,0,.005,.132,a,.43,!0,[.77,.81,.71]),s.box(0,.741,0,a,.67,.154,"#e8e7df"),s.box(0,1.083,0,a,.046,.19,"#d3d0be");for(const c of i===5?[-a/2,a/2]:[-a/2])s.box(c,.701,0,.275,1.37,.284,"#f1f0e9"),s.box(c,.183,.011,.29,.41,.29,"#8d897b","cement",1.6);s.block(0,0,a,.3,1.39);for(let c=0;c<9;c++){const f=-a/2+(c+.5)*a/9,d=.025+.046*(1+Math.cos(i*13+c*1.8));s.face([f-.14,.41,.151],[f+.14,.41,.151],[f+.16,.41+d,.152],[f-.135,.41+d*.7,.153],["#434a2f","#4e5437","#707052","#5d6045"],"leaf")}if(i===5){s.box(a/2,.26,.019,.293,.545,.3,"#938367","cement",1),s.box(a/2,1.395,.005,.294,.048,.302,"#ede9e2");for(const c of[-1,1])s.box(a/2+c*.102,.62,.155,.016,.211,.006,"#b7ad89")}}for(let i=0;i<5;i++){const r=-67.92+i*1.97,a=new qe(ye(r)-4.42,r,Ie/2-.123);a.box(0,.18,0,2.02,.51,.21,"#776958","cement",1.6),a.box(0,.731,0,2.02,.71,.19,"#aaca84"),a.box(.95,.7,0,.237,1.36,.27,"#bddf94"),a.box(.95,1.38,0,.277,.061,.31,"#c4c5a7"),a.block(0,0,2,.24,1.46)}const t=new qe(ye(81.8)+3.53,81.8,Ie/2-.148);for(let i=0;i<6;i++){const r=t.at(-4.1+1.64*i,0,Ie);r.box(0,.27,0,1.65,.77,.27,"#676656","cement",1.6),Tt(r,0,.005,.14,1.65,.647,!0,[.8,.87,.73]),r.box(0,.66,0,1.65,.046,.32,"#ada494"),r.block(0,0,1.65,.3,.68)}const o=t.at(-4.93,2.72,-Ie/2);o.box(0,.26,0,5.8,.76,.32,"#777263","cement",2),Tt(o,0,0,.17,5.79,.64,!0,[.89,.89,.83]),o.block(0,0,5.8,.34,.68);for(let i=0;i<4;i++)for(let r=0;r<19;r++){const a=Math.sin(i*7+r*2.14),s=-2.765+r*.299+.084*(i%2),c=.077+i*.159+.018*a;o.bulb(s,c,.156,.135+.014*a,.073+.009*a,.058,["#696655","#89836f","#63604e","#7f785e","#787762"][(r+3*i)%5])}o.box(0,.65,0,5.84,.047,.346,"#b0a68d","cement",.7)}const{sin:xn,cos:Aa,PI:xr}=Math;function zl(e,n,t,o,i,r=0){if(nn()&&e.level!==void 0&&Math.hypot(e.x,e.z)<98){const[c,f]=e.xz(n,o);Kt("potted_plant",c,e.level+t,f,e.yaw+r,i*2.45,35);return}const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[f,d]=a[c-1],[l,u]=a[c];e.rod([n,t+f*i,o],[n,t+l*i,o],d*i,u*i,we(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}e.rod([n,t+.86*i,o],[n,t+.87*i,o],.43*i,.003,"#392a20",16);for(let c=0;c<17;c++){const f=c*2.399+r,d=i*(.49+.72*c/16),l=i*(2.77-1.03*c/16+.24*xn(c*23)),u=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(g,_)=>{const p=_*i*Math.pow(Math.sin(xr*g),.63)*.135,h=g*d;return[n+h*Aa(f)-p*xn(f),t+.86*i+l*(g-.48*g*g)-.8*d*g**4+.27*Math.abs(p),o+h*xn(f)+p*Aa(f)]};for(let g=0;g<5;g++)for(const _ of[-1,1]){const p=g/5,h=(g+1)/5;e.face(m(p,0),m(h,0),m(h,_),m(p,_),[we(u,.55+p),we(u,.55+h),we(u,1.12+.48*h),we(u,1.02+.38*p)],"leaf")}}}function Z2(){const e=Bn(512,512,(n,t,o)=>{const i=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=i[r],n.fillRect(0,0,t,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,t,2),n.fillRect(0,57,t,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=i[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*xn(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});Dt("wrap",{map:e,emissiveMap:e})}function Ac(e,n,t,o,i,r,a){const s=[.48,.43,.38],c=(f,d)=>[n+(f-.5)*i,t+d*r,o+.019*xn(f*xr)+.015*xn(d*xr)];for(let f=0;f<3;f++){const d=f/3,l=(f+1)/3;e.face(c(d,0),c(l,0),c(l,1),c(d,1),s,"wrap",null,[[d,0],[l,0],[l,1],[d,1]].map(([u,m])=>[.003+.24*u,1-(a+.97-.94*m)/8]))}}function Rc(e,n,t,o,i,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let f=1;f<c.length;f++){const[d,l]=c[f-1],[u,m]=c[f];e.rod([n,t+r*d,o],[n,t+r*u,o],i*l,i*m,f>5?s:a,9)}e.rod([n,t+.21*r,o],[n,t+.59*r,o],i*1.023,i*1.023,"#e1ddbf",9),e.rod([n,t+.28*r,o],[n,t+.44*r,o],i*1.032,i*1.032,s,9),e.rod([n,t+r,o],[n,t+r+.002,o],i*.47,3e-4,s,9)}function Q2(e){Z2(),Tm("tokoBanner",[],"#952738","#c05e62",4.7,(i,r,a)=>{i.fillStyle="#b64e55",i.fillRect(0,0,r,.095*a),i.fillStyle="#82253a",i.fillRect(0,.79*a,r,.21*a),i.fillStyle="#e3c5a2",i.fillRect(.09*r,.165*a,.214*r,.547*a),i.fillStyle="#f7e8d2",i.beginPath(),i.moveTo(.56*r,.16*a),i.lineTo(.985*r,.16*a),i.lineTo(.985*r,.746*a),i.lineTo(.603*r,.746*a),i.fill(),i.font="bold "+Math.round(a*.32)+"px sans-serif",i.fillStyle="#382938",i.fillText("TOKO GP",r*.786,a*.437,r*.34),i.fillStyle="#fff1c4",i.fillRect(0,.03*a,r,.026*a)});for(let i=0;i<32;i++){const r=l=>[-2.013+4.066*l,3.155-.051*xn(l*xr),5.185+.024*xn(l*24)],a=i/32,s=(i+1)/32,c=r(a),f=r(s),d=l=>[l[0],l[1]-.818,l[2]+.078];e.face(d(c),d(f),f,c,"#ffffff","tokoBanner",null,[[a,0],[s,0],[s,1],[a,1]])}for(const i of[-1,1])e.rod([2.02*i,3.16,5.185],[2.12*i,3.35,5.12],.011,.011,"#574e40",4),e.rod([2.58*i,.23,4.74],[2.58*i,3.31,4.74],.045,.048,"#473f36",12),e.rod([2.58*i,2.01,4.74],[2.58*i,3.22,5.12],.019,.022,"#3d3631"),zl(e,i*2.21,.232,3.77,.395,i+1);const n=e.at(2.31,4.37);n.box(0,4.19,0,1.436,.929,.033,"#326579");for(const i of[3.79,4.59])n.box(0,i,.027,1.32,.03,.013,"#e8e4cd");for(const i of[-1,1])n.box(.672*i,4.19,.025,.018,.81,.012,"#cbdacc");for(let i=0;i<4;i++)for(let r=0;r<12;r++){const a=.038+.033*(1+xn(i+r*19.8))*.5;n.box(-.57+r*.103,4.45-.16*i,.03,a,.084-.011*i,.017,i<2?"#c5d5ce":"#92b2b2")}if(n.box(0,4.18,.029,1.307,.029,.016,"#b3c6c5"),n.box(0,3.852,.029,1.255,.057,.016,"#789da7"),!nn())for(let i=0;i<4;i++)for(let r=0;r<9;r++)Ac(e,-1.99+r*.206,.641+.49*i,2.346,.181,.218+.06*(.5+.5*xn(r+i)),(i*3+r)%8);for(let i=0;i<6;i++)for(let r=0;r<7;r++)Ac(e,-1.89+i*.154,2.61-r*.145+.011*xn(i*2),3.91+.04*xn(r*.48+i),.147,.141,(i+1)%8);for(let i=0;i<11;i++)nn()||Rc(e,.31+i*.135,1.385,3.17,.051,.28+.06*Aa(i),["#6a913f","#824b21","#6fadb4"][i%3],["#933723","#247867","#b87922"][i%3]),e.box(.27+i*.15,.806,3.51,.136,.9,.038,i%2?"#92633d":"#724b32");if(!nn())for(let i=0;i<3;i++)Rc(e,-1.61+i*.349,.245,3.38,.152,.53,"#47819a","#2f526c");Tt(e,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let i=0;i<Sn.steps;i++){const r=e.at(.14,4.06+(i+.5)*Sn.tread);r.level=Sn.floor-(i+1)*Sn.rise-.136,r.box(0,.068,0,3.26,.136,.295,[1.43,1.32,1.19],"cement",1.52),r.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const t=e.at(0,0);for(const i of[-1,1])t.box(i*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);e.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),e.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),Ba.push([...e.xz(.35,4.48),e.level+2.08-.45]);const o=e.at(.23,5.81);o.level=void 0,o.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function J2(){const e=new qe(Sn.x,Sn.z,Sn.yaw);e.level=Sn.floor-.24,e.block(0,-.55,5.56,6.94,4.4),e.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),e.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const n of[-1,1]){const t=e.at(n*2.76,-.5,n*Math.PI/2);for(let o=0;o<4;o++){t.box(-3+o*2,2.08,.025,.115,3.89,.078,"#adada7");for(let i=0;i<4;i++)t.box(-2.64+o*2+i*.22,3.39,.032,.12,.145,.08,"#565651")}Tt(t,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),t.box(0,.43,.034,7,.54,.08,"#8d8779"),t.box(0,3.81,.034,7,.105,.08,"#a19b90")}e.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const n of[-1,1]){e.box(n*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),e.block(n*2.6,4.75,.12,.12,3.22),e.box(n*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let t=0;t<8;t++)e.box(n*(2.41-.054*t),1.75,3.94,.036,3,.06,"#54504d")}if(nn())gm(e);else for(let n=0;n<4;n++){e.box(-1.17,.61+.49*n,2.22,1.94,.05,.46,"#84624a");for(let t=0;t<9;t++)e.box(-1.99+t*.206,.763+.49*n,2.25,.154,.235+.07*Math.sin(t+n),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(t+3*n)%5])}e.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),e.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),e.box(0,4,0,5.85,.18,8.31,"#7e8081"),e.box(0,3.88,4.02,5.74,1.19,.24,"#9396a1"),e.box(0,3.913,4.156,5.69,1.072,.032,"#a0a4af"),e.box(-2.71,2.134,4.256,.515,4.32,.186,"#b9b9b5","cement",2);for(let n=0;n<22;n++){const t=-2.71+.257*n;e.box(t,3.343,5.159,.223,.067,.09,n%2?"#716e64":"#78766c")}for(let n=0;n<8;n++)e.box(-2.26+n*.644,3.229,4.616,.039,.043,1.059,"#443e38");e.box(0,3.217,5.151,5.731,.071,.076,"#544e46"),e.face([2.52,3.159,5.092],[2.57,3.13,4.133],[2.561,1.768,4.177],null,"#736d6a","solid"),e.rod([2.52,3.159,5.092],[2.561,1.768,4.177],.021,.021,"#a4776e"),e.box(2.284,3.35,4.361,.958,.445,.045,"#717e54"),e.box(2.284,3.35,4.395,.872,.323,.014,"#bcbf93"),e.box(0,4.51,4.02,5.92,.105,.35,"#575c60"),e.box(0,3.35,4.175,5.87,.096,.15,"#383939");for(const n of[-2.66,2.66])e.box(n,2.31,4.16,.144,4.36,.17,"#626569");e.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let n=0;n<26;n++)e.box(-2.84+n*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");e.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),Q2(e),e.rod([2.51,4.4,4.05],[3.43,4.84,4.52],.023,.023,"#454644"),e.rod([3.43,4.84,4.52],[3.47,4.71,4.53],.02,.021,"#454644"),e.rod([3.47,4.755,4.53],[3.47,4.646,4.53],.071,.169,"#434745",12),e.bulb(3.47,4.631,4.53,.098,.057,.097,"#dbd6bd","bulbs"),e.ao(0,3.65,5.48,.72,.244)}function Qi(e,n,t,o){const i=Math.ceil((n-e)/2.1);for(let r=0;r<i;r++){const a=e+(n-e)*r/i,s=e+(n-e)*(r+1)/i,c=(a+s)/2,f=ye(s)-ye(a),d=new qe(ye(c)+t*3.03,c,Math.PI/2+Math.atan2(f,s-a)),l=Math.hypot(f,s-a)+.012,u=.65;d.box(0,u/2,0,l,u,.27,"#77786e","cement",1.8),Tt(d,0,0,-t*.141,l,u,!0,[.82,.85,.84]),d.box(0,u+.035,0,l,.07,.33,"#c0b8a6"),d.block(0,0,l,.27,u)}}function eg(){const e=new qe(70,-464.6,-.096),n="#d5ddbe",t="#47765a",o="#767362";for(let i=-17;i<6;i++)e.ground(0,i*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const i of[-1,1]){const r=i*2.79;e.block(r,0,.88,.84,4.51),e.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){e.box(r,a,0,.89,1.4,.88,o,"cement",1.6);for(let s=0;s<8;s++)e.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}e.box(r,2.22,.405,.16,1.08,.05,t),e.box(5.84*i,.31,0,5.36,.62,.32,t),e.box(5.84*i,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)e.box(i*(3.33+a*.45),.82,0,.26,.51,.21,n);e.block(5.84*i,0,5.36,.34,1.18);for(let a=0;a<7;a++)e.box(i*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])e.box(i*1.92,a,0,.82,.049,.07,"#302f2e");e.block(i*1.92,0,.83,.08,1.7)}e.box(0,4.51,0,6.73,.24,1.02,t),e.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let i=0;i<40;i++)e.box(-3.47+i*.178,4.92,0,.14,.18,1.5,"#434640");e.box(5.4,1.82,0,3.29,1.1,.16,t),e.box(5.4,2.42,0,3.46,.13,.32,"#426047"),e.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),e.block(-5.46,-8.74,14.36,2.84,4);for(let i=0;i<6;i++){const r=-11.7+i*2.39;e.box(r,1.99,-5.91,.19,3.98,.21,t),mo(e,r+.78,1.02,-7.29,1.36,1.83,1)}e.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),e.box(-5.5,3.96,-5.56,15,.2,.2,t)}function tg(){J2(),ng()}function ng(){$2(),Qi(-210,-195,-1),Qi(-208,-194,1),Qi(-330,-309,-1),Qi(98,117,1),eg()}function Vl(e){if(!e.outline)return!1;const n=e.points.map(([l,u])=>[l-e.x,u-e.z]);Yu(n)<0&&n.reverse();const t=new qe(e.x,e.z),o=3.32+.147*(e.id%4),i=.32;t.level=Math.max(...e.points.map(([l,u])=>lt(l,u)))-.126;const r=we(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][e.id%5],1.281),a=n.map(([l,u],m)=>{const[g,_]=n[(m+1)%n.length],p=Math.hypot(g-l,_-u),h=t.at((l+g)*.5,(u+_)*.5,Math.atan2(_-u,l-g)),E=p<2.1?1e5:Nt(...h.xz(0,1.64))-.105*Math.min(p,13);return{q:h,L:p,score:E}}),s=a.reduce((l,u)=>u.score<l.score?u:l);for(const l of a){const{q:u,L:m}=l;Tt(u,0,0,0,m,i,!0,[.89,.88,.79]),Tt(u,0,i,0,m,o-i,!1,r),u.box(0,o-.08,.064,m+.12,.172,.246,"#674937");const g=Math.floor(m/2.64)||1;if(!(m<1.63))for(let _=0;_<g;_++){const p=m*((_+.5)/g-.5),h=l===s&&_===Math.floor(g/2);if(!h&&l!==s&&_%2===1)continue;const E=Math.min(1.488,m/g-.416),v=h?2.309:1.438,x=h?i:i+.728;u.box(p,x+v/2,.022,E+.115,v+.13,.074,"#714e3b"),mo(u,p,x,.064,E,v,h?0:1),h&&(u.face([p-1.017,2.789,.71],[p+1.017,2.789,.71],[p+1.017,3.142,0],[p-1.017,3.142,0],"#bd9480","roof",[.71,.33]),u.box(p,2.75,.683,2.047,.076,.108,"#735340"))}}const c=ju.triangulateShape(n.map(([l,u])=>new Bt(l,u)),[]),f=Math.max(5,Math.min(13,Math.ceil(Math.max(e.w,e.d)/1.9))),d=["#c3a790","#bd9183","#ddc0aa","#cda190"][e.id%4];for(const[l,u,m]of c){let E=function(v,x,A){t.face(v,x,A,null,d,"roof",null,[v,x,A].map(([b,,S])=>[b/3.63,S/3.63]))};const g=n[l],_=n[u],p=n[m],h=[];for(let v=0;v<=f;v++){const x=[];for(let A=0;A<=f-v;A++){const b=(g[0]*(f-v-A)+_[0]*v+p[0]*A)/f,S=(g[1]*(f-v-A)+_[1]*v+p[1]*A)/f,w=Math.min(3.65,Math.abs(qu(n,b,S))*.534);x.push([b,o+w,S])}h.push(x)}for(let v=0;v<f;v++)for(let x=0;x<f-v;x++){const A=h[v],b=h[v+1];E(A[x],A[x+1],b[x]),x<f-v-1&&E(b[x],A[x+1],b[x+1])}}return!0}const Vo="#65412c",og="#989588",ig="#f0e8d2";function li(e,n,t,o,i,r){e.box(0,o/2,0,n+.09,o,t+.09,"#868071","cement",1.6),e.box(0,(i+o)/2,0,n,i-o,t,r);for(const[a,s,c]of[[0,t/2,n],[Ie,t/2,n],[Ie/2,n/2,t],[-Ie/2,n/2,t]]){const f=e.at(0,0,a);Tt(f,0,o,s+.012,c,i-o,!1,we(r,1.48)),Tt(f,0,0,s+.058,c+.08,o,!0,[.93,.88,.81])}}function Un(e,n,t,o,i,r,a=1,s=Vo,c=!1){e.box(n,o+r/2,t+.038,i+.13,r+.13,.088,s);const f=i/a;for(let d=0;d<a;d++){const l=n+f*(d+.5-a/2);e.box(l,o+r/2,t+.085,f-.052,r,.031,"#252425"),c?mo(e,l,o+.018,t+.104,f-.06,r-.29,0,[.91,.73,.62]):(e.box(l,o+.435*r,t+.105,f-.098,.81*r,.024,"#34413e"),e.box(l,o+.445*r,t+.121,f-.062,.036,.029,s),e.box(l,o+.81*r,t+.126,f-.09,.027,.02,"#887a61")),e.box(l,o+r-.236,t+.122,f,.056,.056,s),e.box(l,o+r-.118,t+.124,.03,.214,.023,s)}e.box(n,o-.042,t+.109,i+.21,.074,.18,s)}function Mr(e,n,t,o,i,r,a="#bda392",s=0,c=0){const f=-n/2,d=n/2,l=o+i,u=t/2+.52;for(const m of[-1,1]){const g=m<0?f:d,_=o-(m>0?c:0),p=g+.46*m,h=_-(l-_)*.46/Math.abs(g-s),E=u*m;e.face([p,h,E],[p,h,-E],[s,l,-E],[s,l,E],we(a,1.29),"roof",[2*u/3.6,Math.hypot(s-p,l-h)/3.6]),e.box(p,h-.075,0,.095,.17,u*2+.05,"#50372b");for(const x of[-u,u])e.rod([p,h-.04,x],[s,l-.04,x],.102,.102,Vo,6),e.rod([p,h+.04,x],[s,l+.04,x],.05,.064,"#986047",7);const v=e.at(0,m*t/2,m<0?Ie:0);v.face([m*f,o-c,0],[m*d,o-c,0],[s*m,l,0],null,r),c&&v.face([m*f,o-c,0],[s*m,l,0],[m*f,o,0],null,r),e.box(0,o-c-.015,m*t/2,n,.115,.11,Vo)}e.rod([s,l,-u-.11],[s,l,u+.11],.112,.112,"#995338",8)}function Sr(e,n,t,o,i,r,a,s=!0){const c=e.at(n,t),f=i/2,d=r+a;c.face([-f,r,o],[f,r,o],[f,d,0],[-f,d,0],s?og:"#d4ad99",s?"solid":"roof",[i/3.1,o/3.1]),c.box(0,r-.064,o,i+.06,.123,.097,s?"#898578":"#764533");const l=Math.ceil(i/(s?.135:.44));for(let u=0;u<=l;u++){const m=i*(u/l-.5),g=s?.006:-.094;c.rod([m,d+g,0],[m,r+g,o],s?.017:.05,s?.017:.05,s?"#b5b3a9":Vo,4)}c.box(0,r-.128,o-.49,i-.15,.145,.102,"#514436")}function Er(e,n,t,o,i,r=.19,a=ig){e.box(n,(i+o)/2,t,r,i-o,r,a);for(const[s,c,f]of[[o+.17,.34,.095],[o+.368,.056,.123],[i-.169,.162,.062],[i-.058,.057,.138]])e.box(n,s,t,r+f,c,r+f,a)}function rg(e,n,t,o){const a=t/2,s=2.14,c=a-s,f=e.at(0,-s/2);li(f,n,t-s,.36,3.58,"#e2c597"),o(f,3.58,n,t-s,1.95,"#b29582");const d=e.at(-n/2,-s/2,-Ie/2),l=t-s;d.box(0,.36+.2,.034,l,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const g=(m+.5)/77-.5;d.box(l*g,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])Un(d,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])Un(e,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,Vo,m===-1.05);e.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),e.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),e.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),e.block(-n/2+.91,a+.207,1.871,.404,.144),e.block(-.97,a+.22,1.83,.423,.18);const u=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,g]of u.entries()){if(Er(e,g,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const _=(g+u[m-1])/2,p=g-u[m-1];e.box(_,.36+.378,a-.12,p,.756,.18,"#e6dfcc"),e.box(_,.36+.78,a-.12,p,.088,.218,"#9b8064")}e.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),e.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),Sr(e,0,c-.035,2.79,n+1.06,3.05,.51)}function ag(e,n,t){const o=t/2,i=.29,r=-.89,a=o-1.43,s=n-1.72,c=e.at(.86,(a+r)/2);li(c,s,a-r,i,3.03,"#c14d36");const f=e.at(.86,a);Mr(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),f.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let u=0;u<8;u++)f.box(-.98,3.76+u*.145,.047,5.1-.45*u,.052,.058,"#785636");for(const[u,m,g,_]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])f.rod([u,m,.102],[g,_,.102],.055,.055,"#c19665",4);f.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),Un(f,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),Un(f,.42,.018,i+.033,1.02,2.31,1,"#824526",!0),Un(f,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const u of[-3.69,1.491,3.691])f.box(u,1.681,.031,.075,2.719,.089,"#8e3c29");f.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),f.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),f.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const u of[-3.556,1.37])Er(f,u,1.283,i,2.777,.181,"#f6ebd8");Sr(f,-1.062,-.083,1.97,6.011,2.883,.543,!1);const d=e.at(-.156,(r-o)/2);li(d,n-.312,o+r,.203,3.058,"#e3ab86"),Mr(d,n-.312,o+r,3.058,1.69,"#b66f53");const l=d.at(0,(o+r)/2);Un(l,-3.81,.015,.91,1.31,1.52,2,"#964333"),Un(l,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),Sr(l,-2.78,0,1.41,4.23,2.694,.358),Er(l,-4.18,1.04,.205,2.65,.125),l.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),l.block(-3.55,.566,1.89,1.196,.214);for(const u of[2.89,4.53])f.rod([u,0,4.15],[u+.065,2.25,4.15],.041,.029,Vo),f.block(u,4.15,.08,.08,2.25);f.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function sg(e,n,t){const i=n-2.38,r=t/2,a=3.52,s=e.at(2.38/2,0);li(s,i,t,.44,a,"#b7694a"),Mr(s.at(0,0,Ie/2),t,i,a,2.49,"#ac5e40","#b6937e");const c=s.at(i/2,0,Ie/2);for(let d=0;d<55;d++){const l=.47+d*.099,u=Math.min(t,Math.max(0,(6-l)/2.49*t));c.box(0,l,.025,u,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const g=m*.891+d%2*.448;Math.abs(g)<u/2&&c.box(g,l+.045,.027,.012,.089,.009,"#a57e61")}}for(const d of[-5.738,-2.69,.34,3.326,5.738])c.box(d,1.82,.06,.145,3.64,.162,"#a29683");for(const d of[.98,3.96])Un(c,d,.061,1.491,.78,1.196,1,"#6d513b");Tt(s,0,.44,r+.032,i,a-.44,!1,[1.48,1.21,.85]);for(let d=-3.43;d<3.8;d+=.66)s.box(d,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const d of[-2.03,-.27])s.box(d,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),Un(s,2.05,r+.041,1.131,1.609,1.532,2);const f=e.at(-i/2,-.4);li(f,2.38,t-.8,.313,3.071,"#d5b995"),Mr(f.at(0,0,Ie/2),t-.8,2.38,3.071,1.823,"#b88963"),Un(f,0,r-.4,.985,1.31,1.47,2)}function cg(e,n,t,o,i=!1){const r=i?1.707:2.321,a=t/2,s=a-r,c=i?3.89:3.348,f=.29,d=e.at(0,-r/2);li(d,n,t-r,f,c,i?"#faf6e8":"#b2d7bd"),o(d,c,n,t-r,i?2.311:2.14,i?"#cba893":"#a28a78"),e.box(0,f/2,a-r/2,n,f,r,"#898277");for(let l=-2;l<=2;l++){const u=l*n/5;l===0?e.box(0,f+1.154,s+.039,1.049,2.31,.106,"#352e29"):(Un(e,u,s,.914,1.223,1.59,2,Vo),e.box(u,.642,a-.144,n/5,.701,.153,i?"#ccc9b6":"#88877d"),e.box(u,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let l=0;l<6;l++)Er(e,(l/5-.5)*(n-.223),a-.147,f,2.843,.132);Sr(e,0,s-.03,r+.573,n+.904,2.943,.485,!i)}function lg(e,n){if(![12,14,15,16,28].includes(e.id))return!1;const t=new qe(e.x,e.z,e.yaw);return t.levelHouse(e.w,e.d,.29),t.ao(0,0,e.w*1.32,e.d*1.24),e.id===28?rg(t,e.w,e.d,n):e.id===14?ag(t,e.w,e.d):e.id===15?sg(t,e.w,e.d):cg(t,e.w,e.d,n,e.id===12),!0}const wc="#c7bca8",fg="#78412b",Wl=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function Ra(e,n,t,o,i,r,a=!1){const s=t/2+.55,c=o/2+.56,f=[-s,n,c],d=[s,n,c],l=[s,n,-c],u=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),g=[-m,n+i,0],_=[m,n+i,0],p=2*s/3.7,h=2*c/3.7,E=(s-m)/3.7,v=Math.hypot(c,i)/3.7,x=Math.hypot(s-m,i)/3.7,A=we(r,1.35);if(e.face(f,d,_,g,A,"roof",null,[[0,0],[p,0],[p-E,v],[E,v]]),e.face(l,u,g,_,A,"roof",null,[[0,0],[p,0],[p-E,v],[E,v]]),e.face(d,l,_,null,A,"roof",null,[[0,0],[h,0],[h/2,x]]),e.face(u,f,g,null,A,"roof",null,[[0,0],[h,0],[h/2,x]]),a){e.box(0,n-.095,0,s*2,.2,c*2,wc);return}for(const[b,S]of[[f,g],[d,_],[l,_],[u,g],[g,_]])e.rod(b,S,.099,.098,"#854e3e");e.box(0,n-.102,0,s*2,.205,c*2,"#714630"),e.box(0,n-.09,0,s*2+.04,.085,c*2+.04,wc)}function Cc(e,n,t,o,i,r,a){e.box(n,t,o+.027,i+.13,r+.14,.13,"#574233"),mo(e,n,t-r/2,o+.103,i,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])e.box(n+s*(i/2+.017),t,o+.1,.065,r+.08,.083,a);e.box(n,t-r/2-.064,o+.112,i+.28,.098,.23,"#b3a698"),e.box(n,t+r/2+.056,o+.083,i+.18,.08,.157,a)}function ug(e){if(e.osm==851182190)return q2(e);if(lg(e,Ra)||Vl(e))return;const{x:n,z:t,yaw:o,w:i,d:r,id:a}=e,s=new qe(n,t,o),c=$u.includes(a),f=r/2,d=bt(n,t)<51,l=V(.19,.47),u=l+(c?3.48:V(2.83,3.47)),m=Math.min(r*.25,V(1.24,2.13)),g=f-m;s.levelHouse(i,r,l);const _=c?"#edcc92":$t(Wl),p=c?"#447260":$t([fg,"#5b473c","#876348","#607772","#4c564a"]),h=we(_,1.17);s.box(0,(u+l)/2-.059,-m/2,i,u-l-.08,r-m,"#bdb4a1"),s.box(0,l/2,0,i+.27,l,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,l-.045,0,i+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,i*1.6,r*1.5);const E=u-.18;Tt(s,0,l,g+.014,i,E-l,!1,we(h,.68)),l>.3&&Tt(s,0,0,f+.104,i+.245,l-.098,!0);const v=s.at(0,-f,Ie);Tt(v,0,l,.014,i,E-l,!1,h);for(const S of[-1,1]){const w=s.at(S*i/2,-m/2,S*Ie/2);if(Tt(w,0,l,.014,r-m,E-l,!1,h),d&&Tt(w,S*-m/2,0,.14,r+.185,l-.088,!0),d||r>13)for(const M of[-1,1])Cc(w,M*(r-m)*.226,l+1.585,.021,1.47,1.53,p);a%2===0&&w.box(0,l+.19,.027,r-m,.38,.056,"#807465")}if(Ra(s,u,i,r,Math.min(3.28,Math.min(i,r)*V(.21,.32)),$t(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),bt(n,t)>112)return;const x=Math.max(2,Math.round(i/3.5)),A=c?"#538471":$t(["#dad1bc","#a6987c","#d7c8b0","#786459"]),b=c?"#4e8065":"#877461";for(let S=0;S<=x;S++){const w=(i-.45)*(S/x-.5);if(a%3!==2)for(const[T,R,y,U]of[[l+.66,l+.81,.146,.106],[l+.81,u-.45,.106,.092],[u-.45,u-.37,.092,.133],[u-.37,u-.29,.134,.14]])s.rod([w,T,f-.16],[w,R,f-.16],y,U,A,14);else s.box(w,(l+u)/2-.08,f-.16,.2,u-l-.09,.22,A);if(s.box(w,l+.34,f-.16,.28,.68,.3,b),s.box(w,l+.697,f-.16,.32,.095,.36,"#d7c9b4"),s.box(w,u-.36,f-.16,.28,.24,.34,p),d&&S!==0&&(S+a)%2===0&&zl(s,w-.49,l+.02,f-.47,.365,a%4),S===x)continue;const M=(i-.45)*((S+.5)/x-.5);if(d){const T=u-.52;if(T-.165>l+2.45){s.box(M,T,g+.03,1.28,.235,.063,"#3a322a");for(let R=-1;R<=1;R++)s.box(M,T+.082*R,g+.074,1.32,.039,.08,p)}}if(S===Math.floor(x/2)||c&&S%2===1){s.box(M,l+1.225,g+.044,1.67,2.45,.151,"#514339"),mo(s,M,l+.01,g+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const R of[-1,1])s.box(M+R*.124,l+1.14,g+.154,.032,.188,.056,"#af9155");if(d){const R=f-.7;s.rod([M,u-.16,R],[M,u-.47,R],.014,.014,"#39382e",5),s.rod([M,u-.55,R],[M,u-.43,R],.179,.046,"#475142",10),s.bulb(M,u-.574,R,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(M,g+.48,1.03,.55,"#8e643d","solid",l+.023);for(const y of[-1,1])s.ground(M+.39*y,g+.48,.041,.54,"#443927","solid",l+.027)}const T=Math.max(1,Math.ceil(l/.18)-1);for(let R=1;R<=T;R++){const y=l*(1-R/(T+1));s.box(M,y/2,f+.12+R*.274,2.06,y,.287,[1.08,1.06,1.02],"cement",1.55),s.box(M,y-.016,f+.134+R*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(M,f+.23+T*.138,2.09,.29*T+.16,l)}else if(Cc(s,M,l+1.54,g+.02,Math.min(i/x-.6,2.04),1.66,p),d&&S%2===0){const T=l+.021,R=f-.52;for(const y of[-1,1]){const U=M+y*.59,D=R,I=s.at(U,D,.14*S),O=y===-1?"#9a5540":"#77543a";I.rod([0,T,0],[0,T+.247,0],.109,.163,O,9),I.rod([0,T+.212,0],[0,T+.26,0],.177,.177,"#b56f4d",9),I.bulb(0,T+.24,0,.16,.039,.16,"#332e20","solid",0);const B=.59+.126*Math.sin(S+a+y);for(let F=0;F<3;F++)I.at(0,0,F*Ie/3).face([-B*.66,T+.15,0],[B*.66,T+.15,0],[B*.66,T+.15+B,.035],[-B*.66,T+.15+B,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(d){s.box(0,u-.29,f-.13,i+.14,.22,.25,b);for(let w=-i/2;w<i/2;w+=.53)s.box(w,u-.235,f-m/2,.082,.124,m+.81,"#5d4b3a");const S=s.at(0,f+.4);S.rod([-i/2-.54,u-.133,0],[i/2+.56,u-.133,0],.054,.054,"#746d62"),S.rod([i/2-.15,0,-.51],[i/2-.15,u-.13,0],.051,.051,"#7a756e")}c||s.ground(0,f+1.37,i+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function yc(e,n,t,o,i,r=!1){const a=new qe(e,n,t);a.box(0,i/2-.03,0,o,i+.06,.32,"#6e695d");for(const s of[0,Ie])Tt(a.at(0,0,s),0,0,.166,o,i,!0,[.916,.978,.93]);for(const s of[-1,1])Tt(a.at(s*(o/2+.003),0,s*Ie/2),0,0,0,.324,i,!0,[.82,.865,.87]);r&&a.box(0,i,0,o+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,o,.326,i+.04)}function dg(){const e=-Math.atan2(19.354,111.79);yc(-3.156,Ze(-3.156)+2.087,e,17.605,.473);for(let i=0;i<127;i++){const r=V(-11.34,5.44),a=V(.043,.111);Ge.bulb(r,V(.043,.427),Ze(r)+1.94,a*1.27,a,.087,$t(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}yc(-21.98,Ze(-21.98)-2.93,e,11.53,.52,!0);const n=Ie/2-.132;for(const i of[-101])for(const r of i===-101?[1,-1]:[1]){const a=new qe(ye(i)-2.547*r,i,n),s=i===-101?2.18:1.71;a.level=Is(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[i,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-i)/1.34);for(let s=0;s<a;s++){const c=i+(s+.5)/a*(r-i),f=ye(c)-3.18,d=Ie/2-Math.atan((ye(c-.56)-ye(c+.56))/1.12),l=new qe(f,c,d),u=(c<0?.917:.55)+V(-.018,.021),m=(r-i)*1.015/a;l.level=Is(f,c),l.box(0,u/2,0,m,u,.372,"#79694e"),Tt(l,0,0,.194,m,u,!0,[.99,.931,.779]);for(let g=0;g<9;g++)l.bulb(V(-.57,.57),V(.085,u-.061),.17,V(.093,.173),V(.071,.121),.081,$t(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);l.block(0,0,m,.401,u)}}for(let i=0;i<102;i++){const r=-14.6+.197*i;if(r>0)continue;const a=new qe(r,Ze(r)-2.369,e);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),i%3===0&&a.bulb(0,.038,V(-.29,.27),.089,.057,.071,"#6e654c")}const t=new qe(-.594,-26.62,-.116);for(let i=0;i<40;i++){const r=(i-19.5)*.465;t.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let i=0;i<36;i++){const r=26.004+.38*i,a=ye(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+V(-.24,.24)),s=r<32?21.93:14.23,c=new qe((s+a)/2,r),f=(s-a)/2;c.face([-f,.016,-.19],[f,.016,-.19],[f,.016,.19],[-f,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[i,r]of[[9.38,10.26],[21.28,9.85]])new qe(13.73,i,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const o=new qe(-13.69,Ze(-13.69)+2.43,e);for(const i of[-1.41,1.41])o.box(i,1.06,0,.38,2.12,.38,"#965338"),o.box(i,2.075,0,.54,.139,.52,"#815034"),o.box(i,2.207,0,.47,.135,.47,"#c99771"),o.block(i,0,.41,.41,2.3)}function pg(){const e=new qe(-36,Ze(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let t=0;t<12;t++){if(t===5)continue;const o=(t-5.5)*3.18;e.box(o,.31,0,3.18,.62,.19,"#777c70"),e.box(o,.807,0,3.18,.38,.169,n[t%5]),e.box(o,1.03,0,3.22,.07,.213,"#72795a"),e.box(o-1.54,.556,0,.175,1.11,.257,"#977155"),e.block(o,0,3.18,.18,1.08)}}function hg(e=mg){cl.slice(ll).forEach(e)}function mg(e){{if(Vl(e))return;const{x:n,z:t,w:o,d:i,yaw:r,id:a}=e,s=new qe(n,t,r),c=V(.16,.5),f=c+V(2.95,3.62),d=i/2,l=Math.min(i*.23,1.38),u=d-l;s.levelHouse(o,i,c);const m=we($t(Wl),1.04);s.box(0,c/2,0,o+.19,c,i+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,o*1.52,i*1.5),Tt(s,0,c,u,o,f-c,!1,we(m,.74)),Tt(s.at(0,0,Ie),0,c,d,o,f-c,!1,m),mo(s,0,c,u+.023,Math.min(1.55,o*.45),2.36,0);for(const g of[-1,1]){const _=s.at(g*o/2,-l/2,g*Ie/2);Tt(_,0,c,0,i-l,f-c,!1,m),i>4.5&&mo(_,0,c+.71,.026,1.48,1.49,1),o>5.5&&mo(s,g*o*.304,c+.71,u+.027,Math.min(1.85,o*.236),1.49,1),s.box(g*(o/2-.21),f/2,d-.14,.19,f,.19,a%3===0?"#8e7250":"#e8ddc2")}Ra(s,f,o,i,Math.min(3.18,Math.min(o,i)*V(.21,.35)),$t(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function gg(e=ug){cl.slice(0,ll).forEach(e),pg(),dg(),tg()}function _g(){const e=[[-145,-111,-81,-44.1,-18,18,42,66,96,120,143].map(n=>[ye(n)-(n===-44.1?3.48:2.87),n]),[-117,-93,-63,-39].map(n=>[n,Ze(n)+2.37])];for(const n of e)n.forEach(([t,o],i)=>{const r=new qe(t,o);if(r.post(0,0,o===-44.1?.09:.13,7.42,o===-44.1?"#373937":"#756f63",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),o!==-44.1&&(!nn()||o!==-18&&o!==66)&&r.box(0,5.41,0,.38,.42,.33,"#5a5851"),Math.abs(o)>100)for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===e[1];if(o===-44.1){r.box(.095,2.72,.089,.31,.473,.135,"#cbcabe"),r.box(.095,2.962,.1,.34,.036,.16,"#a4a393");for(const c of[2.54,2.88,3.36])r.rod([0,c,0],[0,c+.036,0],.105,.105,"#949684",9);for(const c of[2.57,2.71,2.85])r.box(.098,c,.159,.036,.036,.016,"#303b35");const s=[[.14,2.95,.108],[.2,3.12,.102],[.18,3.25,.09],[.1,3.43,.03],[.086,5.51,.02]];for(let c=1;c<s.length;c++)r.rod(s[c-1],s[c],.013,.013,"#373832",5)}if(i%2===1&&o!==-44.1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),Fa(s,1.852,0,c+.401)}if(i)for(let s=0;s<4;s++){const c=(s-1.5)*.264,f=s<3?7.03:5.43;r.box(c,f,0,.085,.196,.093,"#362f2e");const[d,l]=n[i-1];let u;const m=lt(d+c,l),g=lt(t+c,o),_=Math.hypot(t-d,o-l),p=Math.ceil(_/2);for(let h=0;h<=p;h++){const E=h/p,v=d+(t-d)*E+c,x=l+(o-l)*E,A=Math.min(.97,_*(s===3?.023:.014))*(1+.05*s),b=[v,f+m+(g-m)*E-4*A*E*(1-E)-lt(v,x),x];u&&Ge.rod(u,b,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),u=b}}})}const{sin:yt,cos:Dn,PI:fi}=Math;function vg(e,n,t,o,i,r,a,s){const c=(f,d)=>{const l=a*d*yt(fi*f),u=r*(f-.5);return[n+Dn(i)*u+l*yt(i),t+.004+.004*f+.015*d*d*yt(f*fi),o-yt(i)*u+l*Dn(i)]};for(const f of[-1,1])for(let d=0;d<2;d++){const l=d*.5,u=l+.5;e.face(c(l,0),c(l,f),c(u,f),c(u,0),we(s,f<0?.81:1.04),"leaf")}}function xg(){for(const[a,s,c]of[[1,-19,-16],[1,-13,-8.6],[-1,-35,-30],[-1,-44,-39],[1,-44,-40],[1,90.5,94],[-1,81,86],[-1,91.9,94.1]])for(let f=0;f<18;f++){const d=s+(c-s)*(f+.5+.4*Dn(39*f+s))/18,l=lo(d,a,.13+.081*yt(f*33)+.059*Dn(f*1.48));vg(Ge,l,Qe(l,d)-lt(l,d)+.005,d,f*2.4,.091+.042*Dn(d),.029,["#765633","#957240","#916634","#aca25d","#625434"][f%5])}const e=(a,s)=>{const c=-3.76+5.82*a,f=lo(c,-1)+.028+1.03*yt(a*1.49)+s;return[f,Qe(f,c)-lt(f,c)+.0028,c]};for(let a=0;a<32;a++){const s=a/32,c=s+1/32,f=.004+.005*yt(fi*s);a>24&&a%2||Ge.face(e(s,-f),e(c,-f),e(c,f),e(s,f),we("#aa9478",.67+.17*yt(a*2.63)),"leaf")}for(let a=0;a<6;a++){const s=-40.8-a*.49,c=ye(s)-3.74,f=new qe(c,s,1.446);f.box(0,.081,0,.51,.224,.269,"#675f49","cement",.6),f.block(0,0,.51,.269,.204);for(let d=0;d<5;d++){const l=.093*d-.19;f.face([l-.05,.196,-.13],[l+.051,.196,-.131],[l+.046,.196,.142],[l-.049,.196,.142],we("#717344",.65+.31*yt(a*4.2+d)),"leaf"),f.face([l-.05,.197,.141],[l+.051,.197,.141],[l+.053,.14+.045*yt(d),.141],[l-.041,.11,.143],we("#5b6239",.75+.28*yt(a+d*2.14)),"leaf")}}const n=-42.56,t=new qe(ye(n)+5.08,n,-.21),o=(a,s)=>[(a-.5)*1.35,.413+.164*yt(s*fi)+.039*Dn(29*a+s*2.4)-.081*a-.12*(2*a-1)**4,s*.86];for(let a=0;a<7;a++)for(let s=0;s<28;s++){const c=s/28,f=a/7;t.face(o(c,f),o(c+1/28,f),o(c+1/28,f+1/7),o(c,f+1/7),we(s<21?"#b57695":"#50798b",.89+.14*yt(s*1.01)),"leaf")}const i=ye(-5.97)+3.96,r=new qe(i,-5.97);r.post(0,0,.064,7.38,"#96948a",9),r.block(0,0,.13,.13,7.38),r.box(0,7.22,0,.23,.074,1.04,"#585957");for(let a=0;a<3;a++){const s=-5.97+.365*(a-1),c=ye(-18)-2.87,f=lt(i,s)+7.369,d=lt(c,-18)+7.03;r.rod([0,7.22,s+5.97],[0,7.38,s+5.97],.037,.031,"#585247");let l;for(let u=0;u<=16;u++){const m=u/16,g=i+(c-i)*m,_=s+(-18-s)*m,p=[g,f+(d-f)*m-.98*m*(1-m)-lt(g,_),_];l&&Ge.rod(l,p,.008,.008,"#4f4d48",4),l=p}}}function Mg(e,n,t){const o=new qe(e,n);o.level=lt(e,n);const i=t*.56;for(let r=0;r<12;r++){const a=r*2.4,s=i*(.63+.31*(r%4)/3),c=.057+.041*yt(r*3.81),f=[.081*Dn(a),.012,.081*yt(a)],d=[.048*Dn(a),s,.048*yt(a)];o.rod(f,d,.056,.047,r%3===0?"#7c7846":"#856b40",6,"palm",1.42);const l=(u,m)=>{const g=.108+u*c+.114*yt(u*fi)+u*u*.134,_=(.059+.035*yt(4*u+r))*(1-.58*u)*m;return[g*Dn(a)-_*yt(a),s+.021*yt(24*u+r)-u*(.46+.051*r)+.07*yt(fi*u),g*yt(a)+_*Dn(a)]};for(let u=0;u<5;u++)for(const m of[-1,1]){const g=u*.2;o.face(l(g,0),l(g,m),l(g+.2,m),l(g+.2,0),we(["#b69868","#84633e","#836447","#9b7b5d"][r%4],.72+.15*m+.17*Dn(8*u+r)),"leaf")}}}function Sg(e,n,t){const o=t===1,i=n*.5,r=fl(t),a=e.slice(1).map(([d,l],u)=>{const[m,g]=e[u],_=Math.hypot(d-m,l-g);return{x:(g-l)/_,z:(d-m)/_,len:_}});function s(d){const l=a[Math.max(0,d-1)],u=a[Math.min(a.length-1,d)],m=Math.max(.75,1+l.x*u.x+l.z*u.z);return{x:(l.x+u.x)/m,z:(l.z+u.z)/m}}let c=0;const f=[];for(let d=0;d<a.length;d++){const l=a[d],u=s(d),m=s(d+1),[g,_]=e[d],p=o&&d===a.length-1?(Ns-g)/l.z:l.len,h=Math.min(Math.abs(_),Math.abs(e[d+1][1]))<125,E=Math.ceil(p/(o?.285:h?.46:1.07));for(let v=d?1:0;v<=E;v++){const x=v*p/E,A=x/l.len,b=c+x,S=g+l.z*x,w=_-l.x*x,M=u.x+(m.x-u.x)*A,T=u.z+(m.z-u.z)*A,R=ul(t,i,S),y=o&&v===E&&d===a.length-1,U=o?Math.max(0,Math.min(1,(S-5.38)/(Ns-5.38))):0,D=(I,O=0)=>{const B=w+I*T,F=y?lo(B,-1)+.004:S+I*M,X=Math.abs(I)-R;let ne=_r(t,X,R);return o&&(ne+=(_r(0,0,dl)-ne)*U+.0018*U),[F,ne+O,B]};f.push({X:S,Z:w,nx:M,nz:T,point:D,w:R,sw:r,l:b,seg:d})}c+=p}return f}const{sin:zt,cos:kn,PI:$r,abs:Zr,hypot:Pc}=Math,Jn=e=>Math.min(1,Math.max(0,e)),Qr=(e,n,t)=>e.map((o,i)=>o+(n[i]-o)*t);function Lc({path:e,width:n},t){const o=t===1,i=Sg(e,n,t);let r,a=19;const s=o?[1.6,1.39,1.115]:[1.53,1.407,1.164];for(const c of i){const{X:f,Z:d,w:l,sw:u,point:m,l:g}=c,_=Pc(f,d)<114,p=.44+.16*zt(g*1.86)+.079*kn(7.45*g),E=[-l-u,-l-.105,-l,-l+.065,-l+.23,-l*.68,-l*.48,-l*.26,0,l*.26,l*.48,l*.68,l-.23,l-.065,l,l+.105,l+u].map((v,x)=>{const A=Zr(v)-l,b=A>0,S=m(v),w=Math.sign(v),M=g*w,T=Jn(p+.13*zt(M*2.41)+.21*kn(M*.38+.48)),R=.034*zt(g*.88+v*.15)+.023*kn(g*.5-v*3.2)+.018*zt(g*3.73+x*8.56),y=.066*Math.exp(-(((Zr(v)/l-.5)/.176)**2)),U=Jn(1+A/(.13+.24*T)),D=we(Qr(s,[1.42,1.21,.93],U),1.03-y+R+U*(.11*T-.05)),I=we(Qr([1.15,1.09,.985],[.62,.54,.38],T),1.05+R-.19*Jn(A/u));return{u:v,l:g,p:S,color:D,concrete:I,edge:A,outer:b}});if(r){for(let v=0;v<E.length-1;v++){const x=[r[v],r[v+1],E[v+1],E[v]],A=E[v].outer||E[v+1].outer,b=o&&f>2.7&&!A,S=A?o?"gravel":"cement":b?"gravel":"asphalt",w=A?1.54:o?2.88:3.91;Ge.face(...x.map(M=>M.p),x.map(M=>A?M.concrete:b?Qr([.87,.81,.69],[1.93,1.72,1.43],Jn((M.p[0]-2.72)*.95+.09*zt(M.p[2]*3.5)+.066*kn(M.p[0]*2.55))):M.color),S,null,x.map(M=>[M.u/w+.14,M.l/w+.31]))}if(_&&(!o||f<4.83))for(const v of[-1,1]){const x=o?v:-v;if(!o&&x<0&&Zr(d-Ze(f-2.25))<2.45)continue;const A=v<0?2:14,b=r[A],S=E[A],w=.031+.024*(.5+.5*zt(g*2.17+v))+.032*(.5+.5*kn(g*7+v)),M=(R,y,U)=>{const D=b.p[0]+R*(S.p[0]-b.p[0])+v*c.nx*y,I=b.p[2]+R*(S.p[2]-b.p[2])+v*c.nz*y;return[D,_r(t,y,l)+U,I]},T=we([1.31,1.14,.884],.79+.15*kn(g*3.42));if(Ge.face(M(0,-w*.45,.002),M(1,-w,.002),M(1,.037+w,.003),M(0,.09,.003),T,"gravel",[.23,.086]),!o&&Math.floor(g/2.93)!==Math.floor(b.l/2.93)){const R=(Math.floor(g/2.93)*2.93-b.l)/(g-b.l);Ge.face(M(R,.032,.004),M(R+.026,.032,.004),M(R+.11,u,.004),M(R+.084,u,.004),["#827a6c","#807668","#625545","#645540"])}for(let R=0;R<3;R++){const y=zt(g*81.29+R*27+v),U=(R+.45+.3*y)/3,D=.105+.101*zt(R*16+g*34+v),I=.007+.01*(y+1),O=M(U,D,.003),B=we([.31,.26,.192],1+.33*y);Ge.face([O[0]-I,O[1],O[2]],[O[0]+.2*I,O[1]+.42*I,O[2]+I],[O[0]+I,O[1],O[2]-I],null,B,"leaf")}}}if(!o&&g>a&&(a=g+36,!_&&Pc(f,d)>137)){const[v,,x]=m(l+1.42);if(Nt(v,x)>.28&&!Lt(v,x,.4)){const A=new qe(v,x,Math.atan2(-c.nx,-c.nz));A.post(0,0,.102,6.2,"#928473",6),A.block(0,0,.19,.19,6.2),A.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),A.box(0,5.99,1.8,.43,.12,.62,"#494b49"),Fa(A,0,1.8,5.9)}}r=E}}function Eg(e){Lc(e[0],0),Lc(e[1],1)}function bg(){const e=a=>Ze(a)-ul(1,Zu,a)*1.015,n=(a,s)=>{let c=-12.15+7.4*s,f=.42+(lo(c,-1)-.43)*a;for(let l=0;l<3;l++)c=-12.15+(e(f)+12.17)*s,f=.42+.38*zt($r*s)*(1-a)+(lo(c,-1)-.43)*a;const d=.032*Jn((lo(c,-1)-f)/.46)*Jn((f-.1)/1.05)*Jn((c+12.4)/.7);return[f,Math.max(d,.021*Jn((f-3.6)/.55))+.002,c]};function t(a,s,c,f,d,l){for(let u=0;u<s;u++)for(let m=0;m<a;m++){const g=[c(m/a,u/s),c(m/a,(u+1)/s),c((m+1)/a,(u+1)/s),c((m+1)/a,u/s)],_=g.map(([p,,h])=>we(f,.9+.055*kn(4*p+h)+.076*zt(3*h+p)+.028*kn(p*17+h*24)));Ge.face(...g,_,d,null,g.map(([p,,h])=>[p/l,-h/l]))}for(const u of[0,1])for(const m of[0,1]){const g=m?s:a,_=h=>m?c(u,h/g):c(h/g,u),p=([h,E,v])=>[h,Math.min(-.07,E-.124),v];for(let h=0;h<g;h++){const E=_(h),v=_(h+1);Ge.face(E,v,p(v),p(E),[we(f,.74),we(f,.74),we(f,.32),we(f,.32)],d,[.15,.11])}}}t(23,25,n,[1.98,1.78,1.5],"gravel",2.58);for(const a of[-1,1])t(19,10,(c,f)=>{const d=a>0?86.8+f*2.73+.054*c:88.52+c*.71+f*(2.87-.83*c)+.095*zt(c*14+f*3),l=lo(d,a,.06+c*(a>0?4.86:5.39)),u=Jn(8*Math.min(f,1-f,1-c));return[l,.006+.013*(1-c)**9+u*(.015+.008*zt(c*$r)+.003*zt(f*$r))-Math.min(0,Mn(l,d)),d]},a>0?[1.92,1.73,1.49]:[1.15,.99,.794],"gravel",2.46);const o=new qe(ye(86.79)+3.06,86.79,-.148);for(const a of[-1,1])o.box(.41*a,-.053,0,.136,.324,.19,"#958e78","cement",.6),o.box(.41*a,.099,0,.172,.046,.214,"#c7bea7","cement",.5);o.box(0,.03,.056,1.04,.086,.23,"#b0a88c","cement",.65),o.box(0,-.097,.09,.69,.168,.03,"#393728");const i=new qe(ye(-14.68)+2.91,-14.68,-.2);i.post(0,0,.033,1.4,"#81796b",7),i.box(0,1.16,.046,.257,.371,.036,"#d6d5c4");for(const a of[1.05,1.27])i.box(0,a,.066,.018,.018,.01,"#655f50");const r=new qe(ye(-6.8)+2.79,-6.8,-.13);r.box(.55,.127,0,1.12,.48,.28,"#8e836b","cement",.8),r.box(.085,.122,0,.163,.489,.307,"#796e5a","cement",.45);for(let a=0;a<3;a++){const s=.18*a;r.box(.055,-.059+s,.157,.077,.046,.011,"#736954","cement",.16)}r.box(.55,.347,0,1.17,.063,.314,"#ada286","cement",.5),r.block(.55,0,1.12,.28,.39);for(const a of[-1,1])for(let s=0;s<838;s++){const c=-104.75+s*.25;if(da(a,c)||da(a,c+.25))continue;const f=(d,l)=>{const u=c+d,m=.5+.25*zt(u*2.09+a)+.18*zt(u*.84)+.07*kn(u*8.9),g=l===0?.185+.111*m:l===1?.343:.405+.117*m;return[lo(u,a,g),_r(0,g,dl)+.003,u]};for(let d=0;d<2;d++){const l=[f(0,d),f(.25,d),f(.25,d+1),f(0,d+1)],u=we([1.01,.89,.69],.81+.117*zt(c*3.1)+.094*kn(c*4.2+a)+.063*zt(c*.8));Ge.face(...l,[u,u,we(u,.8),we(u,.8)],"gravel",null,l.map(([m,,g])=>[m/1.14,g/1.14]))}}}function Xl(e,n,t,o){const[i,r]=ed(e,n,t);return[i,o-Mn(i,r),r]}function Uc(e,n=!1){const t=Math.ceil((e.end-e.start)/(n?.45:1.19)),o=(i,r,a)=>Xl(e,i,r,a);for(let i=0;i<t;i++){let m=function(p,h,E,v,x,A,b,S="solid",w=[1,1]){const[M,T]=u(p,h,E),[R,y]=u(v,x,A);Ge.face(M,T,y,R,b,S,w)};const r=e.start+(e.end-e.start)*i/t,a=e.start+(e.end-e.start)*(i+1)/t,s=Os(e,r),c=Os(e,a),f=n?.091:.184,d=-e.depth*.55*s+.012,l=-e.depth*.55*c+.012,u=(p,h,E)=>[o(r,p,h),o(a,p,E)],g=we(n?"#302e21":"#233733",V(.81,1.07)),_=we(n?"#4f513c":"#5b7872",V(.82,1.15));if(m(-f,d,l,0,d+.004,l+.004,[g,g,_,_],"stream"),m(0,d+.004,l+.004,f,d,l,[_,_,g,g],"stream"),s*c>.5&&V()>.18){const p=r+V(.1,.7)*(a-r),h=d+(l-d)*(p-r)/(a-r)+.008;Ge.face(o(p,-f*.62,h),o(p+.013,-.01,h),o(p+.04,f*.47,h),null,"#8ba195")}if(n){for(const p of[-1,1]){const h=x=>.28+.044*Math.sin(2.14*x+p)+.022*Math.sin(7.34*x),E=o(r,p*h(r),-.043),v=o(a,p*h(a),-.043);Ge.face(o(r,p*.084,d-.018),o(a,p*.084,l-.018),v,E,[[.17,.14,.092],[.19,.15,.09],[.86,.78,.48],[.77,.67,.46]],"gravel",[.51,.28]),Ge.face(E,v,o(a,p*.439,.004),o(r,p*.439,.004),[[.47,.56,.32],[.42,.53,.29],[1.18,1.43,.84],[1.12,1.29,.8]],"grass",[.19,.1])}continue}for(const p of[-1,1]){const h=.045+.006*Math.sin(r*.74+p),E=.045+.006*Math.sin(a*.74+p),v=V(.8,1.07),x=we([1.2,1.15,1.07],v),A=we([.48,.54,.38],v);m(p*.116,d-.07,l-.07,p*.302,h,E,[[.095,.12,.1],[.092,.11,.1],A,A],"cement",[.64,.29]),m(p*.302,h,E,p*.443,h-.007,E-.007,[A,A,x,x],"cement",[.69,.115]),m(p*.443,h-.007,E-.007,p*.48,-.042,-.042,[x,x,A,A],"cement",[.72,.09]),i%2===0&&Ge.face(o(r,p*.302,h+.002),o(r+.016,p*.302,h+.002),o(r+.018,p*.443,h-.004),o(r,p*.443,h-.004),"#524f41")}}}function Tg(){const e=Dt("stream");e.onBeforeCompile=n=>{n.uniforms.rainClock=Ln.rainClock,n.uniforms.haze=Ln.haze,n.vertexShader=`varying vec3 riverPos;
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
        #include <opaque_fragment>`)},Qu.forEach(n=>Uc(n,!n.lane)),Uc({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t,half:o,grate:i}of Ju){const r=t-o,a=t+o,s=(f,d,l)=>Xl(n,f,d,l),c=(f,d,l,u,m,g,_="solid")=>Ge.face(s(f,l,m),s(d,l,m),s(d,u,m),s(f,u,m),g,_,[(d-f)/1.8,(u-l)/1.8]);if(i){for(const f of[-1,1])c(r,a,.237*f,.387*f,.065,"#302f29");for(let f=r;f<a;f+=.088)c(f,f+.038,-.354,.354,.072,"#706c5b"),Ge.face(s(f,-.354,.072),s(f,.354,.072),s(f,.354,.033),s(f,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(t-.012,t+.012,-.492,.492,.074,"#45453e");for(const f of[r,a])Ge.face(s(f,-.505,.072),s(f,.505,.072),s(f,.505,-.04),s(f,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function dt(e,n,t,o,i,r,a,s,c,f=0,d="foliage"){const l=new qe(e,t,r),u=s%2*.5,m=s<2?.5:0,g=we(c,s===0?.76:.48),_=we(c,1.19),p=f?2:1;for(let h=0;h<p;h++){const E=h/p,v=(h+1)/p,x=(S,w)=>[(S-.5)*o,n+w*i,f*(1-Math.abs(2*S-1))+w*a],A=u+.006+.488*E,b=u+.006+.488*v;l.face(x(E,0),x(v,0),x(v,1),x(E,1),[g,g,_,_],d,null,[[A,m+.006],[b,m+.006],[b,m+.494],[A,m+.494]])}}function mt(e,n,t,o=!1,i=0){Um(e,n,t,o,i);const r=V(0,Ie),a=t*V(1.09,1.49);pl(e,n,.334*a,i+t),i<.08&&t>.65&&Ge.ao(e,n,a*1.22,a*.95,.025);const s=o?[1.17,1.11,1.23]:$t([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const f=r+c*Ie/2;dt(e,i-.056,n,a*.83,t*.81,f,V(-.26,.26)*t,o?2:3,we(s,.8),t>.95?.15*t:0)}}function uo(e,n,t){const o=nn()&&[-1.33,-43.66,86.5,84,-45.2,-47.2,-53,-5.87,-11,-28,-49.1,1.045,-4.42,72].includes(n);if(o){const r=n===-1.33?-1.12:n*.78,a=Kt("banana_plant",e,lt(e,n)-.024,n,r,t/4.85,79);n===-1.33&&a.scale.multiplyScalar(1.12)}else Nl(e,n,t,"banana",0);bt(e,n)<103&&Math.abs(e-ye(n))<9&&Mg(e,n,t),Bi(e,n,t*.85,.75),pl(e,n,t*.524,t);const i=V(0,Ie);for(let r=0;r<2;r++){const a=i+r*Ie/2,s=t*V(.81,1.13),c=t*V(.91,1.06),f=V(-.094,.094)*t;!o&&bt(e,n)>18&&dt(e,0,n,s*.67,c*.8,a,f,1,[.87,.85,.78],.05*t)}o||Ge.rod([e,0,n],[e+.07,1.19,n],.125,.076,"#a59856",6,"palm"),Ge.ao(e,n,t*.77,t*.82),Ge.block(e,n,.21,.21,1.6)}function wo(e,n,t,o=!0){const i=e+V(-.56,.56),r=n+V(-.6,.62),a=t*V(.34,.458),s=t*V(.017,.027)*(bt(e,n)<26?.648:1);Bi(i,r,t*.55,1.4);const c=$t([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(Ge.rod([e,-.05,n],[i,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),Ge.block(e,n,s*1.87,s*1.87,a),o&&(Ge.ao(e,n,4.5,4.5),bt(e,n)<32))for(let u=0;u<5;u++)Ge.rod([e+Xe(u*2.4)*s*2.84,.014,n+We(u*2.4)*s*2.84],[e,s*3.8,n],.026,.121,"#574b35",5);const f=o?5:3,d=V()>.41,l=d?[.587,.61,.6]:[.861,.828,.786];for(let u=0;u<f;u++){const m=u*2.4,g=t*(u?V(.13,.269):.02),_=t*(u?V(.53,.74):.84),p=i+g*Xe(m),h=r+g*We(m),E=t*V(.365,.514),v=.52+.2*Xe(u*7.91+e),x=a*v,A=x+(_-x)*.69,b=[e+(i-e)*v,x,n+(r-n)*v],S=[i+(p-i)*.68+.422*Xe(e+u*4.811),A,r+(h-r)*.59+.3*We(n+u)],w=[.586,.528,.461];if(o&&bt(e,n)<101&&Math.abs(ye(n)-e)<9&&u%2===0){const T=A*.72,R=.47*Xe(m+n),y=.77*We(m+n),U=[S[0]+R,T+.6,S[2]+y];Ge.rod(b,U,s*.42,.018,w,5,"palm");for(let D=0;D<3;D++){const I=m+D*1.81;dt(U[0]+.47*Xe(I),U[1]-.63,U[2]+.58*We(I),E*.57,E*.54,I,.15,3,[.51,.56,.53],.22,"fronds")}}if(o&&bt(e,n)<55){if(Ge.rod(b,S,s*.706,s*.39,w,6,"palm",1.56),Ge.rod(S,[p,_,h],s*.39,s*.085,w,5,"palm"),u%2===1){const T=[S[0]+.86*We(m),A+1.07,S[2]-.62*Xe(m)];Ge.rod(S,T,s*.25,.023,w,4,"palm"),dt(T[0],T[1]-.77,T[2],E*.6,E*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else Ge.rod([i,a-.12,r],[p,_,h],s*.61,s*.115,w,4,"palm");const M=2;for(let T=0;T<M;T++){const R=m+T*Ie/M,y=E*V(-.18,.2),U=d||u===0;dt(p+y*Xe(R),_-.31*E,h+y*We(R),E*(o?1.04:1.5),E*V(.83,1.22),R,V(-.38,.38)*E,U?u%2?1:3:0,U?we(l,V(.71,1.11)):we(c,.774),0,U?"fronds":"foliage")}}}function Ji(e,n,t){const o=V(-.13,.13)*t,i=V(-.11,.11)*t,r=e+o,a=n+i;if(Ge.block(e,n,.33,.33,t),nn()&&[79.2,69,54,-51.3,-69,-78,-97,-22.15,-9.13,6.9,-33.2].includes(n)){const f=Kt("coconut_palm",e,lt(e,n)-.035,n,Math.atan2(-i,o),t/9.76,132);f.scale.x*=.93,f.scale.z*=.93,Bi(r,a,t*.51,.88);return}const s=[e+o*.62,t*.56,n+i*.62];Ge.rod([e,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",t*.28),Ge.rod(s,[r,t,a],.16,.121,"#c1b7ae",8,"palm",t*.23);const c=Math.min(8.75,t*.79);Nl(r,a,t+lt(e,n)-lt(r,a),"palm",c),Bi(r,a,c*.68,.88);for(let f=0;f<3;f++){const d=Ie*f/3;dt(r,t-c*.32,a,c*.62,c*.61,d,0,0,[.62,.69,.56],0,"fronds")}for(let f=0;f<4;f++)Ge.bulb(r+Xe(f*2)*.17,t-.26,a+We(f*2)*.15,.14,.185,.14,"#677142")}function Ag(e,n,t){const o=t*.44;for(let i=0;i<4;i++){const r=e+V(-.31,.28),a=n+V(-.32,.31);Ge.rod([r,0,a],[r+V(-.13,.19),o+.28,a+.065],.025,.019,"#887557",4)}mt(e,n,t-o,!1,o-.117),dt(e,o-.191,n,t*.64,t*.61,Ie*.44,.083,0,[.74,.87,.58],.117)}const wa=(e,n)=>n>=-103&&n<=103&&Math.abs(e-ye(n))<11.5,En=(e,n)=>wa(e,n)||e>3.8&&e<8.4&&Math.abs(n-Ze(e))<1.93||Mn(e,n)<-.05||e>0&&e<8.4&&n<-5.1&&n>-21||e>65&&e<75&&n<-459&&n>-476||n>26&&n<39.5&&e>ye(n)+2.3&&e<22;function Jr(e,n,t){Ge.rod([e,0,n],[e+.067,t*.82,n+.25],.059,.013,"#7d7355",5);for(let o=0;o<7;o++){const i=o*2.4,r=t*(.59+.059*o),a=e+.73*Xe(i),s=n+.71*We(i);Ge.rod([e+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),dt(a,r-.27,s,1.46,.89,i,.1,0,[.77,.86,.54],.125)}Ge.block(e,n,.084,.094,t*.9)}function Rg(){const e=(n,t,o,i,r,a=!1)=>{const s=ye(t)+n*o,c=new qe(s,t,0);c.level=lt(s,t);for(let f=0;f<17;f++){const d=f*2.4+t*1.65,l=i*(.69+.27*We(f*4.177)+.065*Xe(f*3+t)),u=r*(.32+.67*f/16),m=_=>{const p=(a?.058:.022)*(.06+.94*Xe(Ie*_)**.66),h=.02+l*(1.3*_-.46*_*_)-_*_*_*.76*u;return[-1,1].map(E=>[u*_*_*We(d)+E*p*Xe(d),h,u*_*_*Xe(d)-E*p*We(d)])},g=a?["#913441","#b74949","#9e4056"][f%3]:["#67803b","#638a49","#95a54b","#62753c"][f%4];for(let _=0;_<4;_++){const[p,h]=m(_/4),[E,v]=m((_+1)/4),x=we(g,.34+_*.24);c.face(p,h,v,E,[x,we(x,.91),we(x,1.2),we(x,1.36)],"leaf")}}};for(let n=0;n<10;n++)mt(ye(86.27)+3.98+.49*n,86.27-.071*n,.91+.07*We(n),!1,.59);for(let n=0;n<10;n++)mt(ye(87.2)-4.3-.43*n,87.2-.061*n,.79+.09*Xe(n),!1,.06);for(const[n,t,o,i,r,a]of[[-1,91.82,3.11,.38,.28],[-1,92.18,3.68,.56,.36],[-1,92.49,4.07,.61,.3],[-1,83.6,3.9,1.63,.83],[-1,84.3,4.38,1.58,.8],[-1,83.2,4.75,1.53,.74],[1,90.27,4.28,.71,.58],[1,90.78,4.45,.51,.71],[1,91.4,3.89,.55,.45],[-1,-.46,4.73,1.39,.54,!0],[-1,-.02,4.6,1.05,.47,!0],[1,2.17,3.45,.92,.54],[1,1.8,3.63,1.04,.53],[1,-.1,3.41,.65,.46],[1,-3.99,4.26,1.26,.71],[1,-3.34,3.79,.84,.64],[1,-2.99,4.11,1.12,.61],[1,-2.02,3.72,.76,.52],[1,-1.61,4.41,.95,.61],[1,-.96,4.08,.86,.68],[1,-.68,3.86,.78,.59],[1,-5.68,3.49,.78,.53],[1,-6.21,3.58,.81,.57],[1,-11.27,3.37,1.29,.47],[1,-42.02,4.08,1.35,.54,!0],[1,-42.89,4.1,1.11,.54,!0],[1,-43.35,3.62,.87,.53],[-1,-45.15,4.23,1.13,.54],[-1,-39.94,3.42,1.18,.53]])e(n,t,o,i,r,a);for(const[n,t,o,i]of[[1,89.6,99,.43],[1,72,85.62,.52],[-1,72.5,87.8,.67],[1,-5.93,4.36,.46],[1,-13.18,-7.58,1.04],[1,-23.7,-15.44,.98],[1,-37.9,-26.3,.56],[1,-63,-42.98,.97],[-1,-43,-37.2,.81],[-1,-56.8,-45.25,.32],[1,-94,-69,.61],[-1,14,24,.51],[1,44,68,.71],[-1,91.73,96.6,.42]])for(let r=t;r<o;r+=.51){const a=ye(r)+n*(3.46+.085*Xe(r*4.02));if(Lt(a,r,.09))continue;const s=n>0&&r>-15.9&&r<-4.55?.48:1,c=i*s*(.89+.18*We(r*1.92)+.19*Xe(3.88*r));mt(a,r,c,!1,.012),c>.48&&dt(a-n*.34,.09,r,1.12,c*.78,.76*Xe(r*4),-.14,3,[1.16,1.21,.96],.14)}for(const[n,t,o]of[[-1,91.55,97.3],[-1,86.54,88.29],[1,89.87,96.4]])for(let i=t;i<o;i+=.183)for(let r=0;r<5;r++){const a=(n>0?3.49:2.77)+r*.333+.066*We(i*15),s=ye(i)+n*a,c=.22+.091*We(i*4+r*5)+.043*Xe(i*17);dt(s,-.017,i,.65,c,.9*Xe(i*8.61+r),.027,1,[.78,.94,.66],.079,"verge")}for(const[n,t,o,i,r]of[[1,-44,3.91,1.92,2.18],[1,-44.45,4.23,2.4,2.52],[-1,-41.22,4.32,2.43,2.08],[-1,-43.71,4.23,3.11,2.54],[1,-6.3,5.4,1.75,2.14],[1,-3.48,5.35,1.12,1.71],[1,-1.31,6.24,.93,1.67],[1,1.43,4.96,.79,1.26],[-1,82.42,4.69,2.65,2.02]])for(let a=0;a<3;a++)dt(ye(t)+n*o,-.018,t,r,i,.48+a*1.05,.15,3,[.55,.65,.58],.159,"fronds");for(let n=0;n<37;n++){const t=-4.65+n*.161,o=ye(t)+3.83+.22*Xe(n);dt(o,-.05,t,1.21,.67+.18*We(n*.85),n*.818,.082,3,[.57,.65,.57],.131,"fronds")}for(let n=0;n<19;n++){const t=-44.64-n*1.015;mt(ye(t)-5.1,t,2.72+.49*We(n*2.21),!1,.23)}}function wg(){const e=(o,i,r=1)=>!En(o,i)&&Nt(o,i)>r&&!Lt(o,i,Math.min(.97,r)),n=(o,i,r,a)=>{(!wa(o,i)&&e(o,i,.39)||wa(o,i)&&i<46&&i>-39&&Nt(o,i)>.69&&!Lt(o,i,.33))&&a(o,i,r)};for(const[o,i,r]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(o,i,r,wo);for(const[o,i,r]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(o,i,r,Ji);for(const[o,i,r]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(o,i,r,uo);Jr(-3.61,Ze(-3.61)-3.8,4.561),Jr(-1.52,Ze(-1.52)-3.774,4.396);for(let o=0;o<26;o++){const i=-9.77+.39*o,r=Ze(i)-3.09;mt(i,r,V(.26,.595))}for(let o=0;o<195;o++){const i=-11.84+o%65*.2,r=Ze(i)-(2.91+.58*Math.floor(o/65)),a=V(.225,.61),s=V(0,Ie);if(i+.84*a>.27)continue;const c=.81+.19*Xe(1.86*i-.96*r);dt(i,-.035,r,a*1.68,a*c,s,.15*We(o*2.4),2,[.51*c,.72*c,.62*c],.084,"meadow"),o%3===0&&dt(i,-.035,r,a*1.32,a*.83,s+Ie/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let o=0;o<26;o++){const i=V(-8.8,5.28);mt(i,Ze(i)+V(2.08,2.45),V(.57,1.126),!1,V(.186,.332))}for(const o of[-.33,1.23,1.91,2.84])mt(o,Ze(o)+2.16,V(.89,1.319),!0,.341);for(let o=-24;o<-21.4;o+=.776)mt(ye(o)-4.64,o,V(1.46,2.227),!1,.345),mt(ye(o)-3.59,o,V(.312,.688));for(let o=38;o<45;o+=.87)mt(10.8,o,V(1.13,2.224));for(let o=0;o<11;o++)mt(28+.64*o,31.235,V(1.05,2.244));Jr(11.49,26.256,4.47);for(let o=0;o<7;o++)mt(4.44+.57*We(o),-1.117+.85*Xe(o),1.157,!1,.129);for(let o=26.7;o<39.2;o+=.615)o>28.6&&o<36.7||mt(ye(o)+4.293,o,.47);for(let o=-11.79;o<4.39;o+=.88)mt(o,Ze(o)+V(2.51,2.89),V(.91,1.53),!1,.358),o>-5&&Ag(o,Ze(o)+V(3.53,3.97),V(1.99,2.93));for(const o of[3.75,-3.79,-8.76])mt(o,Ze(o)+2.25,V(.71,1.255),!0,.326);for(let o=-18;o<5;o+=.773){const i=o>0?-.37-.14*We(o*3):o;(o<-6.19||o>2.15)&&mt(i,Ze(i)-V(3.81,4.07)-Math.max(0,o)*.79,V(.412,1.186)),o<3.3&&mt(i,Ze(i)-V(2.741,3.28)-Math.max(0,o)*.72,V(.23,.517))}for(const[o,i,r]of[[-1.33,4.93,3.68],[-43.66,6.21,3.01],[86.5,7,4.4]])uo(ye(o)+i,o,r);for(const[o,i,r]of[[83.6,-5.56,2.43],[83.7,-6.3,1.8],[84,-4.8,1.63],[-1.2,-4.3,1.45],[-.5,-4,1.44],[.3,-4.35,1.17],[1,-4,1.05],[-39.5,-4.1,1.81],[-40.2,4,1.84],[-43.8,4.5,1.34]])mt(ye(o)+i,o,r,o===-.5);for(let o=92.9;o<97.2;o+=.51)mt(ye(o)-5.65,o,.97,!1,.045);for(let o=77.4;o<86.4;o+=.56)mt(ye(o)+4.44,o,1.14,!1,.34);const t=(o,i,r,a)=>{const s=ye(i)+r;Lt(s,i,.23)||o(s,i,a)};for(const[o,i,r]of[[3.9,7.45,11.9],[-12,7.8,10],[-45,6.4,10.4],[-54.3,-5.6,9.9],[87.9,8,11],[82,6,8.3],[74.5,-6.35,7.5],[72,6,10],[61,5,8],[52,-6,9.6],[47,7,12],[-5.3,5.4,9],[-14,5.9,9.3],[-26,5.5,11],[-35,6.4,9.7],[-44.5,4.95,13.15],[-50.6,5.3,9.6],[-56,6,9.4],[-68,5,12],[-76,-7,11],[-86,4.9,9],[-95,-6,9]])t(wo,o,i,r);for(const[o,i]of[[79.2,7.2],[69,-9],[54,6],[-51.3,-6.65],[-69,7],[-78,8],[-97,-6]])t(Ji,o,i,12.8);for(const[o,i,r]of[[.25,7.77,4.6],[-48.8,5,4.7],[84,7,4.2],[72,4.9,4],[57,-4,4.5],[-5.87,5.64,3.92],[-11,4.5,4],[-23,4.8,4.9],[-28,-4.5,4.1],[-45.2,-5,5.3],[-47.2,5.78,5.15],[-53,-5,4.8],[-59,-6,4.1],[-71,5.6,4.3],[-98,6,4.9]])t(uo,o,i,r);for(const[o,i,r,a]of[[84,88,-6.1,.75],[68,80,-4.6,1.12],[51,76,4.2,1.42],[47,61,-4.5,1.3],[-24,3,4.73,1.57],[-42,-24,4.73,1.41],[-90,-53,4.3,1.94],[-53,-42,4.6,1.33],[-97,-72,-4.1,1.6],[-42,-36,-4,1.2],[-65,-56.92,-5.17,2.01],[-35,-25,-5.2,1.42],[2,14,-3.9,1.5],[23,35,-3.9,1.5]])for(let s=o;s<=i;s+=.72){const c=s>-5.9&&s<1.13&&r>0,f=ye(s)+r+(c?1.67:.18*We(s*1.24)),d=c?.84+.54*We(s*1.87):a*(.96+.17*We(s*1.8)+.13*Xe(s*.84)+.073*We(s*3.8));Lt(f,s,.11)||mt(f,s,d,!1,0)}for(const[o,i,r,a]of[[84,87.41,-5.37,.95],[10.32,16.2,4.19,.72],[72.62,78.13,4.43,1.28],[-55,-48,-4.34,.65]])for(let s=o;s<i;s+=.55)mt(ye(s)+r,s,a+.051*Xe(s*6),!1,.012);for(const[o,i,r]of[[77.76,-5.94,3.57],[81.21,-5.47,2.89],[-49.1,5.8,4.71],[9.3,5.44,4.12],[15.11,-5.67,5.46]])t(uo,o,i,r);for(let o=-99;o<=99;o+=.38)for(const i of[-1,1]){if(da(i,o))continue;const r=ye(o)+i*(2.76+.067*We(2*o));Nt(r,o)>.22&&!Lt(r,o,.12)&&dt(r,-.021,o,.64,.155+.065*We(o*3),1.14+1.7*Xe(o*6.8),.08,2,[.6,.76,.54],.06,"meadow")}for(let o=0;o<176;o++){const i=V(-124,61),r=V(-123,124);!e(i,r,3.4)||i>-25&&i<26&&r>-42&&r<45||(o%4===0?Ji(i,r,V(8,15)):wo(i,r,V(7,14),bt(i,r)<78))}for(let o=0;o<82;o++){const i=o*2.4,r=V(113,144);e(Xe(i)*r,We(i)*r,1.4)&&wo(Xe(i)*r,We(i)*r,V(10,19),!1)}for(const o of[!1,!0])for(let i=-107;i<(o?109:-16);i+=1.56)for(const r of[-1,1]){if(o&&i>-41&&i<47)continue;const a=o?ye(i)+r*V(3.44,6.37):i,s=o?i:Ze(i)+r*V(2.43,5.41);if(!e(a,s,.74))continue;const c=V();c<.113?wo(a,s,V(6.5,11.81)):c<.158?Ji(a,s,V(7,14)):c<.266?uo(a,s,V(2.9,4.76)):c<.88&&mt(a,s,V(.77,1.87),c<.321)}for(let o=-76;o<-38;o+=4.6)for(const i of[-1,1]){const r=Ze(o)+i*3.05;e(o,r,.51)&&wo(o,r,8.32+1.72*We(o),!1),mt(o,Ze(o)+i*2.71,1.93)}for(let o=0;o<83;o++){const i=5-o*.365;for(const r of[-1,1]){const a=Ze(i)+r*(1.702+.185*Xe(o*4.251+r));En(i,a)||dt(i,-.016,a,.384+.13*We(o*5),.168+.08*Xe(o*2),Ie*(.4+.354*We(o*7.6+r)),.015,2,[.48,.53,.45],0,"meadow")}}for(let o=0;o<1710;o++){const i=V()<.61,r=o<668?V(-21,5):i?V(-108,108):V(-110,4),a=$t([-1,1])*(V(.13,1.73)+(i?2.25:1.24)),s=i?ye(r)+a:r,c=i?r:Ze(r)+a;if(En(s,c)||Nt(s,c)<.13)continue;const f=V(.103,.387),d=V(0,Ie);dt(s,-.026,c,.47,f,d,.023,2,[.55,.7,.53],0,"meadow"),o<360&&dt(s,-.015,c,.51,f,d+Ie/2,0,2,[.51,.58,.47],0,"meadow")}for(const o of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const i of[-1,1]){const r=Ze(o)+i*3.12;dt(o,0,r,6.81,6.62,Ie/2+.22*i,.4,0,[.7,.82,.73],0),dt(o,0,r,4.75,3.81,Ie/2-.27*i,.15,3,[.78,.8,.73],0)}Rg()}function Cg(){function e(o,i,r){const a=.017*r,s=V(0,Ie),c=V()>.78,f=r*(c?.54:.34),d=r*(c?.68:.85);Ge.rod([o,0,i],[o,f+.18*r,i],a,a*.62,[.79,.73,.65],5,"palm",r/4),Ge.block(o,i,a*1.9,a*1.9,f+.12*r),Ge.ao(o,i,3.1,3.1,.024);const l=c?0:$t([1,3]),u=we([.61,.64,.57],V(.88,1.27));for(let m=0;m<3;m++)dt(o,f-r*.08,i,d,r-f,s+m*Ie/3,V(-.46,.46),l,u,0,"fronds");c||dt(o,f-r*.16,i,d*.77,r*.53,s+Ie*.57,.47,0,[.74,.81,.74])}function n(o,i){return i<-457&&i>-475&&Math.abs(o-70)<8?!1:bt(o,i)>114&&bt(o,i)<563&&!Lt(o,i,1.45)&&Nt(o,i)>1.5}for(let o=0;o<1300;o++){const i=V(-555,555),r=V(-555,555);n(i,r)&&(e(i,r,V(5.8,14.7)),o%4===0&&n(i+4,r+3)&&e(i+4,r+3,V(6,12)))}for(const{x:o,z:i,len:r,dx:a,dz:s,half:c}of pa)for(let f=.32;f<r;f+=V(.65,1.63)){const d=o+a*f/r,l=i+s*f/r;if(!(bt(d,l)<106||bt(d,l)>536))for(const u of[-1,1]){const m=x=>[d-s*x*u/r,l+a*x*u/r],[g,_]=m(c+V(.23,1.57));if(En(g,_)||Nt(g,_)<.15||Lt(g,_,.13))continue;const p=V(0,Ie);dt(g,-.01,_,V(.58,1.56),V(.15,.65),p,.18,2,[.6,.68,.54],0,"meadow");const[h,E]=m(c+V(2.2,5.67));if(!n(h,E))continue;const v=V();if(v<.066)e(h,E,V(6.7,13.5));else if(v<.087)uo(h,E,V(3.5,4.8));else if(v<.36){const x=V(.77,1.84);for(let A=0;A<2;A++)dt(h,0,E,x*1.68,x,p+Ie*.5*A,.05,3,[.85,1,.87])}}}const t=new Set;for(const{x:o,z:i,dx:r,dz:a,len:s,half:c,idx:f}of pa)for(const d of[-1,1])for(let l=0;l<(f<2?5:4);l++){const u=[4.3,5.4,6.3,7.8,9.1][l];for(let m=V(.1,u);m<s;m+=u*V(.76,1.15)){const g=m/s,_=d*(c+[4.4,9.9,16.8,25.6,37][l]+V(-1.7,1.7))/s,p=o+r*g-a*_,h=i+a*g+r*_;if(bt(p,h)>539||En(p,h)||Nt(p,h)<2.42||Lt(p,h,1.48)||p>-25&&p<23&&h>-32&&h<39&&l===0)continue;const E=Math.floor(p/3.88)*4096+Math.floor(h/3.88);if(t.has(E))continue;t.add(E);const v=V(6.9,12.4)+l*1.16;l<2&&V()<.26?uo(p,h,V(3.2,5.6)):(e(p,h,v),bt(p,h)<137&&Bi(p,h,v*.45,.57));const x=l===0?3:2;for(let A=0;A<x;A++){const b=p+V(-2.41,2.41),S=h+V(-2.41,2.41);if(En(b,S)||Lt(b,S,.59)||Nt(b,S)<1.48)continue;const w=V(0,Ie),M=V(1.5,3.2)+.5*l,T=we([.73,.86,.73],V(.67,1.06)),R=$t([0,1,3,3]);for(const y of[w,w+Ie/2])dt(b,-.067,S,M*1.45,M,y,.16,R,T,l===0?.16:0)}}}}function yg(){for(let e=-536;e<536;e+=9)for(let n=-536;n<536;n+=9){const t=e+V(-3.5,3.5),o=n+V(-3.5,3.5);if(bt(t,o)>540||En(t,o)||Nt(t,o)<26||Lt(t,o,1.7))continue;const i=V(0,Ie),r=V(4.7,9.1),a=we([.63,.75,.68],V(.83,1.14)),s=V()<.31?1:0;for(const d of[i,i+Ie/2])dt(t,-.09,o,r*1.28,r,d,.27,s,a);const c=t+3.6,f=o+V(-4,4);if(!Lt(c,f,.64)&&!En(c,f))for(const d of[i,i+Ie/2])dt(c,-.075,f,5.3,r*.45,d,.19,3,[.71,.79,.69])}}function Pg(){for(const[e,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let t=e;t<n;t+=.88)for(const o of[-1,1]){const i=ye(t)+o*V(3.57,4.42);En(i,t)||Lt(i,t,.48)||Nt(i,t)<1.08||(V()<.06?wo(i,t,V(7.1,11.9),!1):V()<.09?uo(i,t,V(2.69,4.7)):mt(i,t,V(.72,1.85)))}}function Lg(){Pg();for(const{x:e,z:n,len:t,dx:o,dz:i,half:r}of pa){const a=Math.atan2(-i,o);for(let s=0;s<t;s+=V(1.27,2.37)){const c=e+o*s/t,f=n+i*s/t;if(bt(c,f)>528)continue;const d=bt(c,f)<132;for(const l of[-1,1]){const u=new qe(c,f,a),m=r+V(.23,.56),[g,_]=u.xz(0,m*l);if(En(g,_)||Nt(g,_)<.14||Lt(g,_,.18))continue;const p=V(.14,.54),h=V();if(h>.56&&Mn(...u.xz(0,l*(m+.48)))>-.025){const E=V(.68,1.56),v=m*l;u.face([-E*.55,.022,v+l*.54],[E*.5,.019,v+l*.47],[E*.36,.021,v-l*.21],[-E*.23,.019,v-l*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[E*.42,.41])}for(let E=0;E<(d?5:3);E++){const v=m+.53*E/3,[x,A]=u.xz(V(-.61,.61),l*v);if(En(x,A)||Nt(x,A)<.12||Lt(x,A,.17))continue;const[b,S]=u.xz(0,l*(v+.3)),[w,M]=u.xz(0,l*(v-.3));if(Mn(b,S)<-.025||Mn(w,M)<-.025)continue;const T=p*V(.67,1.28)*(E===0?.68:1),R=E>0&&h<.27;dt(x,-T*(R?.15:.061),A,T*(R?1.21:1.06),T*.71,a+V(-1.34,1.34),T*V(-.13,.12),R?2:1,we([.74,.79,.84],V(.53,.99)),0,"verge")}if(h>.83){const[E,v]=u.xz(0,l*V(r+1.26,r+2.27));if(En(E,v)||Nt(E,v)<.95||Lt(E,v,.79))continue;const x=V(.94,2.12);Ge.ao(E,v,x*.87,x*.83,.022);for(let A=0;A<2;A++)dt(E,-.099*x,v,x,x,a+A*Ie*.5,.08,3,[.52,.64,.67],.06,"verge")}if(d&&h>.4)for(let E=0;E<5;E++){const v=V(-.9,.91),x=l*(r+V(-.29,.26)),A=u.at(v,x,V(0,Ie)),b=V(.03,.097),S=$t(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);A.face([-b,.047,0],[0,.048,.48*b],[b,.054,0],[.15*b,.053,-.31*b],[S,S,we(S,.63),we(S,.48)],"leaf")}}}}}const Ug=[[1367,1347,1329,1317,1320,1333,1318,1279,1273,1252,1239,1244,1239,1237,1244,1249,1256,1257,1276,1306,1334,1353,1405,1424,1428,1450,1444,1443,1452,1447,1482,1497,1509,1516,1519,1534,1581,1637,1663,1684,1703,1689,1665,1639,1582,1524,1474,1435,1391,1354,1315,1277,1239,1198,1163,1129,1097,1065,1030,999,966,936,904,868,829,798,763,729,702,691,683,647,607,584,566,545,527,506,487,469,450,437,426,412,388,374,356,346,333,321,308,303,288,277,269,260,253,243,240,230,223,216,209,205,199,192,185,177,185,207,197,188,188,165,173,160,147,141,133,127,121,99,95,89,84,79,72,70,64,58,53,49,45,39,35,30,26,22,18,13,9,2,0,-6,-7,-13,-17,-24,-23,-21,-27,-40,-43,-45,-52,-55,-58,-61,-61,-54,-57,-61,-68,-75,-73,-75,-80,-82,-85,-87,-87,-89,-89,-91,-93,-94,-94,-93,-95,-96,-96,-95,-95,-96,-95,-94,-97,-97,-95,-97,-96,-94,-97,-97,-98,-98,-94,-96,-95,-96,-95,-94,-92,-91,-90,-92,-90,-94,-96,-96,-97,-97,-97,-97,-93,-94,-93,-92,-93,-92,-93,-92,-91,-89,-90,-92,-93,-94,-92,-93,-92,-89,-88,-88,-84,-73,-61,-57,-51,-35,-19,-28,-24,4,21,20,63,66,69,71,71,67,50,56,56,52,46,42,40,35,35,30,24,25,20,18,13,15,7,5,3,1,-1,0,3,-6,-6,-10,-8,-13,-24,-3,23,45,57,34,30,43,33,45,60,82,88,96,99,91,102,115,114,111,92,70,48,32,10,-2,-15,-19,-24,-30,-44,-34,-31,-19,0,-5,2,1,3,15,29,24,26,22,8,23,27,34,35,36,22,3,0,-6,-2,-32,-34,-4,22,36,59,68,40,-2,40,63,17,-29,-35,-50,-43,-37,-42,-45,-38,-18,-1,7,-29,-76,-106,-107,-106,-107,-107,-107,-104,-104,-105,-103,-104,-103,-104,-102,-96,-89,-89,-82,-76,-70,-67,-62,-59,-54,-50,-40,-39,-31,-24,-22,-33,-38,-44,-29,-30,-27,-20,-15,-14,2,2,12,13,12,30,30,35,42,42,44,52,51,35,30,16,28,32,31,32,33,20,0,-2,0,7,7,4,0,12,6,10,6,-12,-13,-10,-33,-39,-25,-31,-32,-23,-25,-13,-29,-25,-35,-27,12,33,27,45,76,96,94,96,91,100,117,129,125,134,147,165,186,187,194,185,160,130,118,106,81,80,54,61,60,48,53,51,63,78,92,110,125,107,94,104,149,150,149,147,156,158,158,145,149,140,133,128,124,120,136,135,116,117,117,109,107,79,58,76,58,29,45,33,66,74,58,48,42,75,87,67,56,43,20,-4,-23,-7,3,18,9,5,-13,-19,6,12,18,18,34,52,75,75,59,46,40,41,46,66,69,62,96,110,130,147,144,155,165,203,207,205,209,216,201,188,170,154,160,183,183,193,203,192,190,164,157,152,149,136,134,140,155,162,175,180,177,178,186,186,181,171,165,159,155,144,149,156,163,163,153,160,175,173,156,170,159,161,170,180,202,212,221,235,251,267,267,269,273,276,280,294,308,320,332,342,352,359,362,392,421,431,436,456,469,483,523,536,550,567,576,601,614,605,647,676,675,677,714,748,789,802,820,861,879,902,907,914,933,950,961,978,991,1021,1039,1043,1036,1039,1054,1054,1056,1062,1057,1061,1047,1032,1014,1019,1017,1022,1025,1038,1059,1063,1070,1078,1070,1056,1069,1106,1127,1155,1162,1188,1209,1218,1239,1246,1264,1273,1298,1323,1331,1321,1329,1317,1314,1321,1321,1315,1318,1317,1322,1333,1354,1368,1372,1357,1374,1382,1370],[1004,1034,1058,1060,1049,1035,1011,970,942,937,929,901,900,877,835,807,791,783,768,799,802,800,828,841,841,832,832,824,841,845,848,823,775,736,700,667,624,589,536,487,462,447,398,376,343,310,291,278,288,278,278,335,366,384,384,375,353,344,327,312,303,293,288,275,274,271,262,258,253,245,242,246,245,257,266,274,282,290,295,297,299,297,291,287,281,272,253,240,214,196,191,180,171,176,181,162,155,135,102,68,57,52,45,39,27,30,25,17,13,12,-1,-10,-22,-33,-46,-70,-82,-82,-88,-99,-88,-84,-78,-87,-88,-93,-97,-101,-102,-104,-112,-110,-118,-122,-125,-127,-129,-131,-132,-123,-136,-132,-135,-143,-145,-148,-150,-153,-156,-159,-160,-163,-164,-167,-169,-171,-170,-172,-178,-180,-182,-185,-185,-190,-196,-198,-199,-202,-205,-204,-205,-208,-210,-209,-209,-209,-210,-211,-212,-210,-214,-216,-218,-217,-219,-219,-223,-224,-226,-228,-228,-230,-230,-231,-234,-238,-240,-241,-239,-240,-243,-246,-249,-252,-253,-253,-253,-253,-253,-251,-254,-258,-258,-260,-261,-260,-262,-264,-267,-269,-269,-271,-274,-270,-269,-275,-275,-275,-272,-275,-279,-278,-278,-277,-277,-275,-272,-271,-269,-267,-266,-265,-265,-265,-258,-255,-253,-255,-254,-254,-254,-245,-242,-246,-250,-250,-250,-245,-260,-268,-281,-276,-269,-261,-269,-260,-250,-243,-237,-226,-223,-215,-208,-201,-197,-201,-203,-209,-219,-240,-242,-236,-229,-207,-188,-181,-171,-159,-162,-171,-179,-204,-222,-219,-237,-226,-234,-255,-245,-232,-254,-254,-248,-236,-221,-216,-215,-223,-219,-209,-217,-225,-227,-225,-221,-216,-215,-216,-229,-233,-238,-237,-230,-219,-218,-218,-226,-231,-224,-222,-219,-216,-218,-216,-223,-215,-207,-204,-205,-202,-188,-176,-167,-162,-162,-165,-162,-152,-149,-145,-141,-138,-135,-132,-132,-132,-134,-124,-123,-126,-115,-110,-109,-109,-108,-112,-106,-103,-101,-95,-93,-90,-92,-99,-104,-109,-112,-111,-112,-120,-145,-166,-189,-196,-194,-194,-199,-201,-187,-177,-171,-164,-159,-163,-153,-149,-130,-114,-93,-81,-60,-61,-74,-85,-84,-111,-140,-152,-120,-94,-114,-154,-142,-100,-83,-103,-117,-132,-158,-178,-195,-204,-224,-238,-232,-216,-199,-192,-197,-209,-215,-215,-220,-218,-219,-228,-223,-214,-210,-201,-199,-201,-176,-174,-174,-182,-188,-158,-131,-115,-104,-101,-97,-100,-98,-97,-98,-97,-103,-103,-99,-100,-99,-100,-108,-107,-101,-102,-102,-101,-100,-100,-103,-106,-104,-102,-95,-104,-101,-97,-95,-70,-46,-25,-19,-16,-5,-26,-39,-50,-61,-66,-73,-80,-77,-78,-77,-73,-81,-80,-80,-80,-79,-72,-65,-59,-56,-58,-43,-29,-29,-27,-31,-39,-29,-23,-33,-26,-15,-10,-13,-14,-13,-4,7,1,-6,-8,4,5,-7,6,-5,-3,7,18,10,16,32,47,39,33,28,30,42,48,49,45,47,45,50,55,60,64,67,69,69,68,72,78,83,82,80,81,83,83,80,80,95,111,113,113,110,103,102,98,97,95,95,96,104,103,97,105,108,113,116,118,125,135,140,138,133,133,137,143,148,149,141,133,129,123,108,87,70,81,102,116,112,117,117,118,119,123,131,141,147,151,160,169,176,183,184,191,197,209,214,218,231,239,251,258,261,268,276,291,290,296,307,323,343,369,393,422,462,489,510,524,522,521,516,484,451,441,434,468,505,536,548,556,558,556,562,560,551,557,574,591,587,598,628,659,682,687,702,722,737,746,756,782,782,788,798,814,793,821,858,879,880,851,797,778,783,795,818,841,842,853,851,842,807,773,762,769,773,759,715,674,654,659,675,705,724,782,798,821,868,887,918,963],[317,315,312,310,305,296,288,280,272,264,257,249,242,234,227,233,238,243,248,253,253,253,254,255,257,253,247,240,233,226,219,211,206,201,196,191,187,186,185,183,180,179,180,181,183,182,181,184,190,195,199,202,204,204,203,202,200,197,190,177,168,159,151,143,136,130,123,113,105,100,95,96,99,102,104,105,105,104,103,102,100,99,97,96,93,90,85,79,76,74,74,75,77,75,59,47,51,54,42,41,44,45,47,54,56,54,32,12,-6,-19,-32,-41,-35,-32,-35,-40,-46,-52,-58,-66,-72,-61,-47,-30,-11,0,10,22,34,36,29,13,-1,-14,-27,-38,-48,-53,-59,-71,-83,-94,-104,-111,-116,-121,-125,-129,-137,-137,-139,-139,-137,-134,-135,-145,-155,-164,-169,-177,-187,-191,-195,-197,-203,-203,-204,-211,-227,-240,-245,-253,-253,-255,-260,-265,-270,-275,-277,-278,-282,-285,-289,-292,-294,-297,-299,-301,-307,-314,-317,-319,-320,-322,-323,-326,-338,-348,-353,-359,-364,-370,-366,-363,-360,-359,-362,-366,-366,-364,-363,-366,-368,-373,-380,-387,-390,-386,-382,-380,-384,-387,-392,-397,-396,-393,-396,-415,-423,-425,-428,-420,-416,-412,-407,-401,-402,-407,-404,-390,-394,-393,-396,-383,-381,-374,-366,-361,-366,-380,-388,-381,-380,-384,-395,-398,-398,-404,-412,-423,-417,-419,-425,-431,-423,-423,-431,-424,-418,-420,-423,-417,-413,-413,-406,-395,-387,-401,-406,-406,-408,-404,-399,-397,-404,-417,-420,-424,-431,-432,-428,-428,-427,-411,-393,-391,-392,-391,-395,-396,-399,-405,-406,-407,-401,-388,-380,-373,-370,-372,-374,-377,-385,-385,-386,-384,-386,-386,-392,-402,-414,-410,-392,-380,-362,-353,-353,-351,-359,-372,-388,-387,-384,-380,-365,-354,-345,-346,-353,-356,-348,-341,-339,-340,-339,-340,-358,-382,-392,-388,-375,-362,-356,-356,-355,-357,-355,-352,-356,-348,-339,-332,-326,-324,-322,-318,-312,-307,-305,-305,-312,-311,-306,-307,-307,-311,-322,-317,-308,-297,-296,-297,-301,-310,-309,-302,-295,-298,-300,-304,-289,-277,-274,-277,-279,-269,-265,-261,-256,-249,-244,-239,-235,-231,-226,-220,-215,-215,-216,-216,-217,-223,-220,-218,-216,-224,-235,-222,-200,-184,-181,-173,-164,-158,-149,-142,-135,-126,-121,-116,-104,-108,-104,-104,-109,-114,-125,-125,-128,-127,-130,-125,-131,-135,-136,-138,-142,-141,-138,-118,-100,-92,-90,-88,-94,-99,-104,-99,-91,-84,-85,-88,-96,-108,-119,-117,-109,-114,-125,-143,-148,-150,-156,-163,-152,-154,-157,-142,-126,-113,-109,-110,-106,-100,-98,-95,-98,-93,-87,-82,-87,-96,-88,-86,-84,-82,-76,-78,-79,-79,-78,-76,-90,-91,-89,-87,-85,-77,-73,-70,-68,-65,-60,-49,-36,-43,-58,-51,-47,-44,-40,-39,-40,-41,-38,-38,-34,-30,-25,-20,-17,-13,-14,-14,-4,-5,-4,0,5,12,11,14,15,16,19,22,26,29,30,40,45,50,54,56,53,52,55,58,65,71,69,62,64,64,63,63,75,89,99,104,109,114,119,123,128,133,137,142,147,150,151,153,154,155,156,158,161,164,168,172,174,175,175,175,175,175,177,179,182,185,187,189,187,194,198,201,201,200,200,202,202,207,212,204,204,206,207,214,220,226,231,234,233,232,232,233,234,237,236,234,231,233,238,245,250,249,248,244,239,233,227,219,210,204,198,196,193,204,217,219,220,221,222,227,237,247,257,266,277,289,302,316,327,330,327,324,321,319,323,324,324,323,321,319,316,314,312,311,309,306,303,299,297,297,296,296,297,301,305,306,311,315,318,318,315,311,307,301,299,300,301,302,304,306,311,316,322,328,334,335,336,338,339,341,338,334,330,326,322,319]],Dg={ridges:Ug};function Ig(e){const n=new at(new Xt(490,64,42),new Ft({map:Vt("kloofendal_48d_partly_cloudy_puresky"),side:fn,fog:!1,depthWrite:!1,color:new Re(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,e.add(n),e.background=new Re(10935802),e.fog=new ha(13161421,31,103),Dt("far",{fog:!1},!0),Dg.ridges.forEach((t,o)=>{const i=326-o*53;let r;for(let a=0;a<=t.length;a++){const s=vn*a/t.length,c=Xe(s)*i,f=-We(s)*i,d=t[a%t.length]*i/1e4-lt(c,f),l=[[c,-95-lt(c,f),f],[c,d,f]];if(r){const u=["#a7bac8","#849eac","#678b86"][o],m=t[(a+1)%t.length]-t[(a+t.length-1)%t.length],g=we(u,1+Math.max(-.11,Math.min(.11,m*.0016)));Ge.face(r[0],l[0],l[1],r[1],["#f2f0dc","#f2f0dc",g,g],"far")}r=l}}),n}function Ng({path:e,width:n},t){const o=n/2;let i=0,r;const a=e.slice(1).map(([m,g],_)=>{const[p,h]=e[_],E=bt(m-p,g-h);return{x:(h-g)/E,z:(m-p)/E,len:E}}),s=fl(t),c=[-o-s,-o,-o+.135,-o*.69,-o*.52,-o*.32,0,o*.34,o*.52,o*.69,o-.135,o,o+s],f=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],d=ad(t),l=[1.57,1.34,1.08];let u=19;for(let m=0;m<a.length;m++){const[g,_]=e[m],p=a[m],h=Math.ceil(p.len/1.89);for(let E=m?1:0;E<=h;E++){const v=E/h,x=i+p.len*v;let A=p.x,b=p.z;if(E===h&&a[m+1]){const y=a[m+1],U=Math.max(.8,1+p.x*y.x+p.z*y.z);A=(A+y.x)/U,b=(b+y.z)/U}const S=g+p.z*p.len*v,w=_-p.x*p.len*v,M=o,T=(y,U=0,D=d)=>[S+A*y+p.z*U,(D-rd(t,y,M))*Math.min(1,Math.max(0,(o+s-Math.abs(y))/s)),w+b*y-p.x*U],R=c.map((y,U)=>{const D=U<=2||U>=10,I=U===0||U===12,O=V(-1,1)*(I?.064:D?.024:.031)+.023*Xe(x*.91+U*.065)+(I?Math.sign(y)*.056*We(x*.57+U):0),B=(.98+.055*Xe(.86*x+y)+.041*We(x*.36-y*3.9)+V(-.034,.034))*f[U],F=U===1||U===11||I?y:y+O;return{u:F,l:x,point:T(F),color:we(l,B)}});if(r)for(let y=0;y<R.length-1;y++){const U=y===0||y===R.length-2,D=[r[y],r[y+1],R[y+1],R[y]],I=D.map(B=>B.point),O=U?2.2:5.6;Ge.face(...I,D.map(B=>U?we([1.32,1.13,.97],V(.94,1.05)):B.color),U?"gravel":"asphalt",null,D.map(B=>[B.u/O,B.l/O]))}if(r&&bt(S,w)<121)for(const y of[-1,1]){const U=y*M;for(let D=0;D<7;D++){const I=-D*p.len/(h*7),O=V(.02,.105),B=U+y*(.032*Xe(x*5.73+D)+V(-.034,.03)),F=B-y*O,X=B+y*V(.02,.15);Ge.face(T(F,I,d+.002),T(X,I+.08,d+.002),T(X,I-.179,d+.002),T(B,I-.084,d+.002),we([.82,.76,.64],V(.8,1.38)),"gravel",[.13,.162])}}if(V()<.105&&E>0){let y=V(-.72,.72)*o,U=-.65;const D=V(-.4,.4);for(let I=0;I<10;I++){const O=Math.min(o-.07,Math.max(-o+.07,y+V(-.126,.13)+D*.23)),B=U+V(.055,.214),F=V(.003,.014);Ge.face(T(y-F,U,d+.002),T(y+F,U,d+.002),T(O+F,B,d+.002),T(O-F,B,d+.002),"#383839","cracks"),y=O,U=B}}if(E%2===0)for(let y=0;y<2;y++){const U=(V()>.5?-1:1)*(o+V(-.22,.58)),[D,I,O]=T(U,V(-.54,.54),d+.008),B=V(.008,.046);Nt(D,O)<-.28||Ge.face([D-B,I,O],[D,I+.005,O+B*.6],[D+B,I,O-B*.55],null,$t(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(x>u&&(u=x+36,bt(S,w)>137)){const[y,,U]=T(M+1.42);if(Nt(y,U)>.28&&!Lt(y,U,.4)){const D=new qe(y,U,Math.atan2(-p.x,-p.z));D.post(0,0,.102,6.2,"#928473",6),D.block(0,0,.19,.19,6.2),D.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),D.box(0,5.99,1.8,.43,.12,.62,"#494b49"),Fa(D,0,1.8,5.9)}}r=R}i+=p.len}}function Og(e){const t=56/Nr;for(let o=-Wi;o<Wi;o+=56)for(let i=-Wi;i<Wi;i+=56){if(o>=560||i<-560||o<-560||i>=560)continue;const r=[],a=[],s=[],c=[],f=[];for(let u=0;u<=t;u++)for(let m=0;m<=t;m++){const g=o+m*Nr,_=i+u*Nr,p=Na(g,_),h=1/Math.hypot(p.x,1,p.z),E=.86+.14*We(.123*g+.059*_)+.06*Xe(.33*_)*Xe(.22*g);r.push(g,bt(g,_)>576?tn(g,_):lt(g,_),_);const v=Math.min(1,Math.max(0,(Math.hypot(p.x,p.z)-.075)*6.6));a.push((1.18+.2*v)*E,(1.33-.19*v)*E,(.97-.23*v)*E),s.push(g/6.08,-_/6.08),f.push(-p.x*h,h,-p.z*h);const x=m+u*(t+1);m<t&&u<t&&!id(g,_)&&c.push(x,x+t+1,x+1,x+t+1,x+t+2,x+1)}const d=new jt;for(const[u,m,g]of[["position",r,3],["normal",f,3],["color",a,3],["uv",s,2]])d.setAttribute(u,new Nn(m,g));d.setIndex(c),d.computeBoundingSphere();const l=new at(d,nt.grass);l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.name="grass",e.add(l),Uo.push([l,"grass"])}}function Fg(e){Dt("cracks"),Og(e);const n=new Map;for(const{x:o,z:i,n:r,step:a}of nd){const s=Math.floor(o/16)*2048+Math.floor(i/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:f,uv:d,index:l}=n.get(s),u=c.length/3;for(let m=0;m<=r;m++)for(let g=0;g<=r;g++){const _=o+g*a,p=i+m*a,h=Mn(_,p),E=Math.min(1,-Math.min(0,h)*4),v=Math.min(1,Math.max(0,h)*2),x=Math.min(1,Math.hypot(Mn(_+.125,p)-Mn(_-.125,p),Mn(_,p+.125)-Mn(_,p-.125))*4.2);c.push(_,bt(_,p)>576?tn(_,p):lt(_,p),p),d.push(_/6.08,-p/6.08);const A=.86+.14*We(.123*_+.059*p)+.06*Xe(.33*p)*Xe(.22*_);f.push(A*(1.18-E*.94+v*.14+x*.21),A*(1.33-E*.94-v*.26-x*.22),A*(.97-E*.56-v*.06-x*.24));const b=u+m*(r+1)+g;g<r&&m<r&&l.push(b,b+r+1,b+1,b+r+1,b+r+2,b+1)}}for(const{v:o,color:i,uv:r,index:a}of n.values()){const s=new jt;for(const[f,d,l]of[["position",o,3],["color",i,3],["uv",r,2]])s.setAttribute(f,new Nn(d,l));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new at(s,nt.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",e.add(c),Uo.push([c,"grass"])}Eg(Fs),Fs.forEach((o,i)=>{i>1&&Ng(o,i)});const t=Math.ceil(gi*vn/2.32);for(let o=0;o<t;o++){const i=o*vn/t;od(gi*Xe(i),gi*We(i))>.1||new qe((gi-.18)*Xe(i),(gi-.18)*We(i),i).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function Bg(e,n,t){const o=new td(15199999,15850176,1.26),i=new Da(16773082,3.15);e.add(o,i,i.target),i.castShadow=!0;const r=19;Object.assign(i.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),i.shadow.mapSize.setScalar(1024),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-25e-5,i.shadow.normalBias=.025,i.shadow.radius=2,n.shadowMap.type=La,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,f,d,l=!1)=>{o.color.copy(d.ambient),o.groundColor.copy(d.ground),o.intensity=d.hemi,i.color.copy(d.sun),i.intensity=d.power,!(!l&&bt(c-a,f-s)<5)&&(a=c,s=f,i.position.set(c,Qe(c,f),f).addScaledVector(d.dir,57),i.target.position.set(c,Qe(c,f),f),n.shadowMap.needsUpdate=!0)}}function Gg(e,n=gn.maps,t=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":e?t?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function Dc(e){return e===401||e===403||e===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":e===429?"Kuota Google Maps habis.":e===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function kg(e,n,t,o,i){const r=()=>new Promise(j=>requestAnimationFrame(()=>j())),a=async j=>{o(j),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),f=c?.getExtension("WEBGL_debug_renderer_info"),d=f&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const l=d&&gn.maps.source!=="google"?null:e.getContext("webgl2",s),u=l?new $h({canvas:e,context:l,...s}):null,m=u??(await Bs(async()=>{const{software:j}=await import("./cpu-CYEZ1l2a.js");return{software:j}},__vite__mapDeps([0,1,2]),import.meta.url)).software(e),g=new sd,_=new Oo(55,1,.055,2850);await a("Membentuk jalan dan permukaan tanah…");const p=mm(g,e);cd();const h=Ig(g),E=Bg(g,m);Fg(g),Ko(10876),Tg(),bg(),xg(),Mo(g),await a("Menempatkan bangunan dan penghalang…"),Ko(126483),await p,gg(),_g(),k2(),Mo(g),Ko(84679),await a("Menata pohon pisang, kelapa dan semak…"),wg(),Mo(g),await a("Menyiapkan jalan dan rumah hingga 500 m…"),Ko(81481),hg(),Mo(g),await a("Menyiapkan kebun dan lampu jalan…"),Ko(42361),Cg(),Mo(g),await a("Merapikan bahu jalan dan rumput…"),Lg(),Mo(g),Ko(19771),yg(),Mo(g),vm(),Zm(Uo);const v=K2(g,h,E,u),x=Nm(g,u),A=ld(u),b=H2(u,g,h);await a("Menata Kali Logawa dan batuan sungai…");const S=await Lm(g,!!u,a);let w=!1;function M(j){w=j}Reflect.get(nt,"far").depthWrite=!1;const T=Uo.filter(([,j])=>j==="far").map(([j])=>j);await a("Memuat karakter dan animasi…");const R=await F2((j,le)=>({x:Qe(j+.5,le)-Qe(j-.5,le),z:Qe(j,le+.5)-Qe(j,le-.5)})),y=Ym(g,R.pedestrian);g.add(R.root);const U=g.children.find(j=>j instanceof Da);let D={k:1,good:0},I=1,O=60,B=1/0,F=1/0,X=-1,ne=!1,ae=0,se=0;const Se=matchMedia("(prefers-reduced-motion: reduce)");let H,J=4/3,ce=!1,te;function Ee(j,le){te={fov:Or(j,le).fov,bias:j.y-Qe(j.x,j.z)-gn.camera.eye,x:j.x,z:j.z,zoom:n.zoom,portrait:le<1}}function ee(j,le=4/3,Q=!1){ce=Q,j&&(te=void 0);const fe=!!H!=!!j||le!==J;H=j,J=le,fe&&(B=1/0,Ne())}function de(){const j=_.aspect<=1;te&&(!n.firstPerson||n.zoom!==te.zoom||n.riding||ne)&&(te=void 0);const le=H?Or(H,J).fov:!ne&&n.portrait?j?47:33:ne?j?77:Math.min(76,360/Math.PI*Math.atan(1.072/_.aspect)):n.firstPerson?te&&te.portrait===j?te.fov:(j?81:69)+(n.zoom-gn.camera.distance)*5:j?64:55;_.fov!==le&&(_.fov=le,_.updateProjectionMatrix())}let He=gn.reference.junction,Be=gn.reference.heading,Le=gn.reference.tilt;function N(j,le){ne&&(Be-=j*.13,Le=Math.max(-62,Math.min(64,Le+le*.117)))}function ot(j,le=gn.reference){He=le.junction,Be=le.heading,Le=le.tilt,ne=j,B=1/0,Ne()}function Ne(){if(H){const fe=document.getElementById("stage").getBoundingClientRect(),Ue=Math.min(fe.width,fe.height*J);for(const Ae of[e,document.getElementById("weatherFX")])Object.assign(Ae.style,{inset:"auto",left:fe.left+(fe.width-Ue)/2+"px",top:fe.top+(fe.height-Ue/J)/2+"px",width:Ue+"px",height:Ue/J+"px"})}else for(const fe of[e,document.getElementById("weatherFX")])for(const Ue of["inset","left","top","width","height"])fe.style.removeProperty(Ue);const j=e.clientWidth||innerWidth,le=e.clientHeight||innerHeight;_.aspect=j/le,de(),_.updateProjectionMatrix();const Q=gn.quality[t];"setMotionBudget"in m&&m.setMotionBudget(t==="Tinggi"?282e3:t==="Sedang"?76e3:73500),I=u?dd(t,j,le,devicePixelRatio)*D.k:Math.min(Q.ratio,devicePixelRatio),m.setPixelRatio(I),m.setSize(j,le,!1)}function ze(j){B=1/0,t=j,D={k:1,good:0};const le=gn.quality[j];if(I=Math.min(devicePixelRatio,le.ratio),O=u?le.detail:Math.min(le.detail,36),u){for(const[fe,Ue]of Object.entries({roof:.023,cement:.009,palm:.016,teras:.006,gravel:.014})){const Ae=Reflect.get(nt,fe);Ae.bumpMap=j==="Rendah"?null:Ae.map,Ae.bumpScale=Ue}const Q=U.shadow;Q.map?.dispose(),Q.map=null,Q.mapSize.setScalar(le.shadow||512),u.shadowMap.enabled=!0,u.shadowMap.type=j==="Rendah"?ya:La,u.shadowMap.needsUpdate=!0,g.traverse(fe=>{fe instanceof at&&(fe.material.needsUpdate=!0)})}g.fog instanceof ha&&(g.fog.far=j==="Rendah"?98:j==="Sedang"?122:139),Ne()}ze(t),addEventListener("resize",Ne);const Pe=Uo.filter(([,j])=>j!=="far");function Je(j){if(!(Math.hypot(B-j.x,F-j.z)<2)){B=j.x,F=j.z;for(const[le,Q]of Pe){const fe=le.geometry.boundingSphere,Ue=Q==="verge"||Q==="litter"?Math.min(O,u?t==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(Q)?O:u?t==="Rendah"?98:t==="Sedang"?122:146:91;le.visible=Math.hypot(fe.center.x-j.x,fe.center.z-j.z)<Ue+fe.radius}}}let me;const L=Gg(!!u,gn.maps,navigator.onLine);function C(j){g.add(R.root),me?.dispose(),me=void 0,i(j+" Menggunakan rekonstruksi.")}if(L)C(L);else if(gn.maps.source==="google"&&u){await a("Menghubungkan Google Maps…");try{me=(await Bs(async()=>{const{createStream:j}=await import("./tiles--jgnzSsB.js");return{createStream:j}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(u,_,o),me.scene.add(R.root)}catch{C(Dc())}}const W=()=>{me&&C("Koneksi terputus.")};addEventListener("offline",W);let Z=0,re=0;function $(j,le){de();const Q=H??(ne?He:n);if(R.root.visible=!ne&&!H,H){const oe=Or(H,J).heading*Math.PI/180;_.position.set(H.x,H.y,H.z),_.lookAt(H.x+Math.sin(oe),H.y+Math.tan(H.tilt*Math.PI/180),H.z-Math.cos(oe))}else if(ne){const oe=Be*Math.PI/180;_.position.set(Q.x,Qe(Q.x,Q.z)+2.26,Q.z),_.lookAt(Q.x+Math.sin(oe),_.position.y+Math.tan(Le*Math.PI/180),Q.z-Math.cos(oe))}else if(n.portrait){R.update(n,j,!1);const oe=n.facing+n.orbit,ke=n.y+(n.riding?1.628:1.596),De=n.portraitZoom;_.position.set(n.x+Math.sin(oe)*De,ke+n.portraitTilt*De,n.z-Math.cos(oe)*De),_.lookAt(n.x,ke,n.z)}else if(n.firstPerson){ae=n.stride*Math.PI*2,se+=(Math.min(1,n.speed/1.55)-se)*(1-Math.exp(-16*j));const oe=n.eyePose(ae,Se.matches||se<.01?0:se);if(te?.bias){const ke=Math.hypot(n.x-te.x,n.z-te.z),De=te.bias*Math.max(0,1-ke/1.6);oe.y+=De,oe.ty+=De,ke>1.6&&(te.bias=0)}_.position.set(oe.x,oe.y,oe.z),_.lookAt(oe.tx,oe.ty,oe.tz),R.update(n,j,!0)}else{const oe=n.camera(j,_.aspect);if(_.position.set(oe.x,oe.y,oe.z),!Se.matches&&!oe.hide){const ke=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),De=n.stride*Math.PI*2,et=.024*Math.sin(De)*ke+(n.cinema?.008*Math.sin(le*2.83):0);_.position.x+=Math.cos(n.lookYaw)*et,_.position.z+=Math.sin(n.lookYaw)*et,_.position.y+=.019*ke*Math.sin(2*De)+(n.cinema?.008*Math.sin(le*2.1):0)}_.lookAt(oe.tx,oe.target,oe.tz),R.update(n,j,oe.hide)}if(me){try{if(me.update())return m.render(me.scene,_),!0}catch(oe){C(oe instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(oe.message)?oe.message:Dc())}if(me)return!1}const fe=w&&!H&&!ne,Ue=fe&&n.z<-525;if(fe){R.root.visible=!1;const oe=n.x>en.x-70&&n.z>-180,ke=oe?en.x+an(n.z-en.z-34):n.x,De=n.z-(oe?34:0),et=Ue?162:oe?42:66,G=n.lookYaw+.22*Math.sin(le*.08);_.position.set(ke-et*Math.sin(G),n.y+et*(.78+n.lookPitch*.44),De+et*Math.cos(G)),_.lookAt(ke,n.y+2,De)}Je(Q);for(const oe of T)oe.renderOrder=-4,oe.visible=_.position.y<70,oe.position.copy(_.position),oe.updateMatrix();_.updateMatrixWorld();const Ae=v(Q,_,le,t,ne);if(g.fog instanceof ha){const oe=sl(Ae.fog,t),ke=Math.min(1,Math.max(0,(Math.hypot(Q.x,Q.z)-470)/110));g.fog.near=oe.near,g.fog.far=fe?Math.max(oe.far,Ue?440:235):oe.far+(165-oe.far)*ke*(1-Ae.fog)}if(S(_,Ae,le,fe),xm(Q,le,Ae,t,!!u),x(Q,le,Ae,t),y(H?{x:H.x,z:H.z,cinema:!1}:n,_,j,Ae,ne||!!H&&!ce,!!H&&ce),pd(Q,_,Ae,!ne&&(H?ce:fa.life)),R.shadows(Ae.dir,Ae.shadow,Ae.day),u&&le-X>(t==="Tinggi"?.1:t==="Sedang"?.24:.45)&&(u.shadowMap.needsUpdate=!0,X=le),h.position.copy(_.position),b.update(_,Ae,le,D.k<.83?"Rendah":t,I),A&&fa.natural&&(H||D.k>.7)?A.draw(g,_,Ae,t,I,Se.matches?0:n.turning):m.render(g,_),u&&!H&&!ne&&le>1&&(Z+=j,re++,Z>2.4)){const oe=D.k;D=hd(oe,re/Z,D.good),Math.abs(D.k-oe)>.001&&Ne(),Z=0,re=0}return!0}await a("Memeriksa material dan jalur awal…");let Te;const pe=await Promise.race([Promise.all(wl).then(()=>!0),new Promise(j=>Te=window.setTimeout(()=>j(!1),9500))]);for(clearTimeout(Te),(!pe||Cl.length)&&i("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!$(.016,0);)await r();return n.connected=!me,n.ready(),{draw:$,aerial:M,studyView:ot,filmView:ee,matchView:Ee,panStudy:N,change:ze,get mode(){return me?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return me?.credits()},backend:u?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:j}=fd();return{blocked:j,obstacles:ud.length,ground:Qe(n.x,n.z)}},dispose(){removeEventListener("resize",Ne),removeEventListener("offline",W),R.dispose(),g.add(R.root),me?.dispose(),g.traverse(j=>{(j instanceof at||j instanceof Ia)&&(j.geometry.dispose(),j.material.map?.dispose(),j.material.normalMap?.dispose(),j.material.roughnessMap?.dispose(),j.material.dispose())}),Uo.length=0,A?.dispose(),b.dispose(),U.shadow.dispose(),u?.dispose(),g.clear()}}}const Vg=Object.freeze(Object.defineProperty({__proto__:null,createWorld:kg},Symbol.toStringTag,{value:"Module"}));export{n2 as G,$h as W,zg as e,Dc as m,Vg as w};
