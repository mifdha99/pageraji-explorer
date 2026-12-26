const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-dUDmzDub.js","./index-OjbIwgvB.js","./index-Cs7S1OPy.css","./tiles-BLNxlVmj.js"])))=>i.map(i=>d[i]);
import{c as zc,N as Gn,S as In,C as we,R as Wc,V as Yt,w as _o,M as mn,F as Os,W as fi,a as Mt,L as ti,H as Bo,U as ui,D as yt,B as Zt,b as Ai,t as Xc,d as Kc,e as ge,f as Qt,p as Yc,g as qc,E as jc,h as Lt,P as ai,A as $c,i as Wo,j as Ln,k as Ro,l as Br,m as Yi,n as qi,o as Fs,q as Zc,r as Jn,s as wo,u as Qc,v as Jc,x as Di,O as el,y as tl,z as nl,G as il,I as ol,J as rl,K as al,Q as sl,T as cl,X as ll,Y as fl,Z as ul,_ as dl,$ as pl,a0 as hl,a1 as Bs,a2 as Gs,a3 as ji,a4 as vo,a5 as Un,a6 as Bi,a7 as Hs,a8 as si,a9 as ml,aa as gl,ab as _l,ac as vl,ad as ks,ae as xl,af as Ml,ag as Sl,ah as Vs,ai as nt,aj as zs,ak as Ws,al as El,am as zn,an as sn,ao as rn,ap as ct,aq as Gr,ar as ci,as as Rn,at as Co,au as Xs,av as Ks,aw as $i,ax as gn,ay as Tl,az as bl,aA as Al,aB as Ys,aC as ni,aD as Rl,aE as wl,aF as Cl,aG as qs,aH as yl,aI as js,aJ as $s,aK as Xo,aL as Ko,aM as Yo,aN as qo,aO as dt,aP as ra,aQ as aa,aR as sa,aS as ca,aT as la,aU as fa,aV as ua,aW as da,aX as pa,aY as ha,aZ as ma,a_ as ga,a$ as _a,b0 as va,b1 as xa,b2 as Ma,b3 as Sa,b4 as Ea,b5 as Ta,b6 as ba,b7 as Aa,b8 as jo,b9 as Ra,ba as wa,bb as Pl,bc as Ca,bd as ya,be as Pa,bf as hr,bg as mr,bh as gr,bi as _r,bj as vr,bk as xr,bl as Mr,bm as Ll,bn as La,bo as Ul,bp as xo,bq as Dl,br as Ua,bs as Da,bt as yo,bu as Sr,bv as Er,bw as Il,bx as Zs,by as Nl,bz as Go,bA as Ol,bB as Fl,bC as Qs,bD as Pi,bE as Ia,bF as Hr,bG as Na,bH as Js,bI as Zi,bJ as Ri,bK as ec,bL as Ht,bM as Bl,bN as Gl,bO as Hl,bP as Oa,bQ as Kt,bR as kl,bS as kr,bT as Vl,bU as zl,bV as Wl,bW as Xl,bX as Kl,bY as Yl,bZ as ql,b_ as jl,b$ as $l,c0 as Zl,c1 as Ql,c2 as Jl,c3 as ef,c4 as tf,c5 as nf,c6 as Dn,c7 as tc,c8 as Vr,c9 as bt,ca as of,cb as nc,cc as rf,cd as pi,ce as Sn,cf as zt,cg as Pt,ch as Ne,ci as af,cj as Hn,ck as wt,cl as sf,cm as cf,cn as Ct,co as lf,cp as Tr,cq as ic,cr as Qi,cs as wi,ct as oc,cu as Gt,cv as it,cw as br,cx as Fa,cy as En,cz as kn,cA as ff,cB as uf,cC as zi,cD as rc,cE as Tn,cF as df,cG as Ar,cH as zr,cI as pf,cJ as hf,cK as ac,cL as mf,cM as gf,cN as _f,cO as $o,cP as vf,cQ as xf,cR as Mf,cS as Wr,cT as Sf,cU as Ef,cV as Tf,cW as bf,cX as sc,cY as Af,cZ as Rf,c_ as cc,c$ as wf,d0 as Ba,d1 as Ga,d2 as Ha,d3 as Cf,d4 as yf,d5 as Pf,d6 as Po,d7 as Lf,d8 as Uf,d9 as ka,da as no,db as Df,dc as Bn,dd as If,de as Nf,df as Of,dg as lc,dh as fc,di as Tt,dj as Va,dk as Ff,dl as za,dm as uc,dn as dc,dp as _i,dq as Lo,dr as pc,ds as Rr,dt as Bf,du as Gf,dv as Hf,dw as Wa,dx as kf,dy as wr,dz as hc,dA as mc,dB as Vf,dC as zf,dD as Wf,dE as Xa,dF as Zo,dG as io,dH as Xf,dI as Qo,dJ as Kf,dK as Yf,dL as jt,dM as Ka,dN as qf,dO as jf,dP as $f,dQ as Zf,dR as Qf}from"./index-OjbIwgvB.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gc(){let e=null,n=!1,t=null,i=null;function o(r,a){t(r,a),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Jf(e){const n=new WeakMap;function t(s,c){const f=s.array,p=s.usage,l=f.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,f,p),s.onUploadCallback();let m;if(f instanceof Float32Array)m=e.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=e.SHORT;else if(f instanceof Uint32Array)m=e.UNSIGNED_INT;else if(f instanceof Int32Array)m=e.INT;else if(f instanceof Int8Array)m=e.BYTE;else if(f instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:l}}function i(s,c,f){const p=c.array,l=c.updateRanges;if(e.bindBuffer(f,s),l.length===0)e.bufferSubData(f,0,p);else{l.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<l.length;m++){const g=l[d],v=l[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,l[d]=v)}l.length=d+1;for(let m=0,g=l.length;m<g;m++){const v=l[m];e.bufferSubData(f,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const p=n.get(s);(!p||p.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,t(s,c));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,s,c),f.version=s.version}}return{get:o,remove:r,update:a}}var eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tu=`#ifdef USE_ALPHAHASH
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
#endif`,nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,au=`#ifdef USE_AOMAP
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
#endif`,su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cu=`#ifdef USE_BATCHING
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
#endif`,lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,du=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pu=`#ifdef USE_IRIDESCENCE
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
#endif`,hu=`#ifdef USE_BUMPMAP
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
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tu=`#define PI 3.141592653589793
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
} // validated`,bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Au=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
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
}`,Vu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xu=`uniform bool receiveShadow;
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
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Yu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zu=`PhysicalMaterial material;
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
#endif`,Qu=`struct PhysicalMaterial {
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
}`,Ju=`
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ld=`#if defined( USE_POINTS_UV )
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
#endif`,fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,md=`#ifdef USE_MORPHTARGETS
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
#endif`,gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ed=`#ifdef USE_NORMALMAP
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
#endif`,Td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ad=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ud=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bd=`float getShadowMask() {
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
}`,Gd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,kd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vd=`#ifdef USE_SKINNING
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
#endif`,zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yd=`#ifdef USE_TRANSMISSION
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
#endif`,qd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,x0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,A0=`#define TOON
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
}`,R0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,U0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:eu,alphahash_pars_fragment:tu,alphamap_fragment:nu,alphamap_pars_fragment:iu,alphatest_fragment:ou,alphatest_pars_fragment:ru,aomap_fragment:au,aomap_pars_fragment:su,batching_pars_vertex:cu,batching_vertex:lu,begin_vertex:fu,beginnormal_vertex:uu,bsdfs:du,iridescence_fragment:pu,bumpmap_pars_fragment:hu,clipping_planes_fragment:mu,clipping_planes_pars_fragment:gu,clipping_planes_pars_vertex:_u,clipping_planes_vertex:vu,color_fragment:xu,color_pars_fragment:Mu,color_pars_vertex:Su,color_vertex:Eu,common:Tu,cube_uv_reflection_fragment:bu,defaultnormal_vertex:Au,displacementmap_pars_vertex:Ru,displacementmap_vertex:wu,emissivemap_fragment:Cu,emissivemap_pars_fragment:yu,colorspace_fragment:Pu,colorspace_pars_fragment:Lu,envmap_fragment:Uu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Iu,envmap_pars_vertex:Nu,envmap_physical_pars_fragment:Ku,envmap_vertex:Ou,fog_vertex:Fu,fog_pars_vertex:Bu,fog_fragment:Gu,fog_pars_fragment:Hu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Vu,lights_lambert_fragment:zu,lights_lambert_pars_fragment:Wu,lights_pars_begin:Xu,lights_toon_fragment:Yu,lights_toon_pars_fragment:qu,lights_phong_fragment:ju,lights_phong_pars_fragment:$u,lights_physical_fragment:Zu,lights_physical_pars_fragment:Qu,lights_fragment_begin:Ju,lights_fragment_maps:ed,lights_fragment_end:td,logdepthbuf_fragment:nd,logdepthbuf_pars_fragment:id,logdepthbuf_pars_vertex:od,logdepthbuf_vertex:rd,map_fragment:ad,map_pars_fragment:sd,map_particle_fragment:cd,map_particle_pars_fragment:ld,metalnessmap_fragment:fd,metalnessmap_pars_fragment:ud,morphinstance_vertex:dd,morphcolor_vertex:pd,morphnormal_vertex:hd,morphtarget_pars_vertex:md,morphtarget_vertex:gd,normal_fragment_begin:_d,normal_fragment_maps:vd,normal_pars_fragment:xd,normal_pars_vertex:Md,normal_vertex:Sd,normalmap_pars_fragment:Ed,clearcoat_normal_fragment_begin:Td,clearcoat_normal_fragment_maps:bd,clearcoat_pars_fragment:Ad,iridescence_pars_fragment:Rd,opaque_fragment:wd,packing:Cd,premultiplied_alpha_fragment:yd,project_vertex:Pd,dithering_fragment:Ld,dithering_pars_fragment:Ud,roughnessmap_fragment:Dd,roughnessmap_pars_fragment:Id,shadowmap_pars_fragment:Nd,shadowmap_pars_vertex:Od,shadowmap_vertex:Fd,shadowmask_pars_fragment:Bd,skinbase_vertex:Gd,skinning_pars_vertex:Hd,skinning_vertex:kd,skinnormal_vertex:Vd,specularmap_fragment:zd,specularmap_pars_fragment:Wd,tonemapping_fragment:Xd,tonemapping_pars_fragment:Kd,transmission_fragment:Yd,transmission_pars_fragment:qd,uv_pars_fragment:jd,uv_pars_vertex:$d,uv_vertex:Zd,worldpos_vertex:Qd,background_vert:Jd,background_frag:e0,backgroundCube_vert:t0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:o0,depth_vert:r0,depth_frag:a0,distanceRGBA_vert:s0,distanceRGBA_frag:c0,equirect_vert:l0,equirect_frag:f0,linedashed_vert:u0,linedashed_frag:d0,meshbasic_vert:p0,meshbasic_frag:h0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:_0,meshmatcap_frag:v0,meshnormal_vert:x0,meshnormal_frag:M0,meshphong_vert:S0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:b0,meshtoon_vert:A0,meshtoon_frag:R0,points_vert:w0,points_frag:C0,shadow_vert:y0,shadow_frag:P0,sprite_vert:L0,sprite_frag:U0},ce={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},vn={basic:{uniforms:Kt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Kt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new we(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Kt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Kt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Kt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new we(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Kt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Kt([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Kt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Kt([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Kt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Kt([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Kt([ce.common,ce.displacementmap,{referencePosition:{value:new ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Kt([ce.lights,ce.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};vn.physical={uniforms:Kt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const oo={r:0,b:0,g:0},Kn=new Hr,D0=new mn;function I0(e,n,t,i,o,r,a){const s=new we(0);let c=r===!0?0:1,f,p,l=null,d=0,m=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:n).get(x)),x}function v(_){let x=!1;const A=g(_);A===null?u(s,c):A&&A.isColor&&(u(A,1),x=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(_,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Go)?(p===void 0&&(p=new ct(new Pi(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ia(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(w,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),Kn.copy(x.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),p.material.uniforms.envMap.value=A,p.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(Kn)),p.material.toneMapped=Mt.getTransfer(A.colorSpace)!==dt,(l!==A||d!==A.version||m!==e.toneMapping)&&(p.material.needsUpdate=!0,l=A,d=A.version,m=e.toneMapping),p.layers.enableAll(),_.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new ct(new gn(2,2),new zn({name:"BackgroundMaterial",uniforms:Ia(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.toneMapped=Mt.getTransfer(A.colorSpace)!==dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(l!==A||d!==A.version||m!==e.toneMapping)&&(f.material.needsUpdate=!0,l=A,d=A.version,m=e.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null))}function u(_,x){_.getRGB(oo,Qs(e)),i.buffers.color.setClear(oo.r,oo.g,oo.b,x,a)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,x=1){s.set(_),c=x,u(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,u(s,c)},render:v,addToRenderList:h,dispose:M}}function N0(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=d(null);let r=o,a=!1;function s(S,R,L,D,N){let I=!1;const O=l(D,L,R);r!==O&&(r=O,f(r.object)),I=m(S,D,L,N),I&&g(S,D,L,N),N!==null&&n.update(N,e.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(S,R,L,D),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(N).buffer))}function c(){return e.createVertexArray()}function f(S){return e.bindVertexArray(S)}function p(S){return e.deleteVertexArray(S)}function l(S,R,L){const D=L.wireframe===!0;let N=i[S.id];N===void 0&&(N={},i[S.id]=N);let I=N[R.id];I===void 0&&(I={},N[R.id]=I);let O=I[D];return O===void 0&&(O=d(c()),I[D]=O),O}function d(S){const R=[],L=[],D=[];for(let N=0;N<t;N++)R[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:S,attributes:{},index:null}}function m(S,R,L,D){const N=r.attributes,I=R.attributes;let O=0;const V=L.getAttributes();for(const F in V)if(V[F].location>=0){const te=N[F];let ue=I[F];if(ue===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function g(S,R,L,D){const N={},I=R.attributes;let O=0;const V=L.getAttributes();for(const F in V)if(V[F].location>=0){let te=I[F];te===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));const ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),N[F]=ue,O++}r.attributes=N,r.attributesNum=O,r.index=D}function v(){const S=r.newAttributes;for(let R=0,L=S.length;R<L;R++)S[R]=0}function h(S){u(S,0)}function u(S,R){const L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[S]=1,D[S]===0&&(e.enableVertexAttribArray(S),D[S]=1),N[S]!==R&&(e.vertexAttribDivisor(S,R),N[S]=R)}function M(){const S=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==S[L]&&(e.disableVertexAttribArray(L),R[L]=0)}function _(S,R,L,D,N,I,O){O===!0?e.vertexAttribIPointer(S,R,L,N,I):e.vertexAttribPointer(S,R,L,D,N,I)}function x(S,R,L,D){v();const N=D.attributes,I=L.getAttributes(),O=R.defaultAttributeValues;for(const V in I){const F=I[V];if(F.location>=0){let X=N[V];if(X===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),X!==void 0){const te=X.normalized,ue=X.itemSize,me=n.get(X);if(me===void 0)continue;const ke=me.buffer,$=me.type,ee=me.bytesPerElement,le=$===e.INT||$===e.UNSIGNED_INT||X.gpuType===Ys;if(X.isInterleavedBufferAttribute){const ie=X.data,xe=ie.stride,Q=X.offset;if(ie.isInstancedInterleavedBuffer){for(let ae=0;ae<F.locationSize;ae++)u(F.location+ae,ie.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ae=0;ae<F.locationSize;ae++)h(F.location+ae);e.bindBuffer(e.ARRAY_BUFFER,ke);for(let ae=0;ae<F.locationSize;ae++)_(F.location+ae,ue/F.locationSize,$,te,xe*ee,(Q+ue/F.locationSize*ae)*ee,le)}else{if(X.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)u(F.location+ie,X.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ie=0;ie<F.locationSize;ie++)h(F.location+ie);e.bindBuffer(e.ARRAY_BUFFER,ke);for(let ie=0;ie<F.locationSize;ie++)_(F.location+ie,ue/F.locationSize,$,te,ue*ee,ue/F.locationSize*ie*ee,le)}}else if(O!==void 0){const te=O[V];if(te!==void 0)switch(te.length){case 2:e.vertexAttrib2fv(F.location,te);break;case 3:e.vertexAttrib3fv(F.location,te);break;case 4:e.vertexAttrib4fv(F.location,te);break;default:e.vertexAttrib1fv(F.location,te)}}}}M()}function A(){P();for(const S in i){const R=i[S];for(const L in R){const D=R[L];for(const N in D)p(D[N].object),delete D[N];delete R[L]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const R=i[S.id];for(const L in R){const D=R[L];for(const N in D)p(D[N].object),delete D[N];delete R[L]}delete i[S.id]}function T(S){for(const R in i){const L=i[R];if(L[S.id]===void 0)continue;const D=L[S.id];for(const N in D)p(D[N].object),delete D[N];delete L[S.id]}}function P(){E(),a=!0,r!==o&&(r=o,f(r.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:h,disableUnusedAttributes:M}}function O0(e,n,t){let i;function o(f){i=f}function r(f,p){e.drawArrays(i,f,p),t.update(p,i,1)}function a(f,p,l){l!==0&&(e.drawArraysInstanced(i,f,p,l),t.update(p,i,l))}function s(f,p,l){if(l===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,p,0,l);let m=0;for(let g=0;g<l;g++)m+=p[g];t.update(m,i,1)}function c(f,p,l,d){if(l===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)a(f[g],p[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,f,0,p,0,d,0,l);let g=0;for(let v=0;v<l;v++)g+=p[v]*d[v];t.update(g,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function F0(e,n,t,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const T=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(T){return!(T!==Ln&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(T){const P=T===Bo&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(T!==ui&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ni&&!P)}function c(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const p=c(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const l=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function B0(e){const n=this;let t=null,i=0,o=!1,r=!1;const a=new Vs,s=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){const m=l.length!==0||d||i!==0||o;return o=d,i=l.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){t=p(l,d,0)},this.setState=function(l,d,m){const g=l.clippingPlanes,v=l.clipIntersection,h=l.clipShadows,u=e.get(l);if(!o||g===null||g.length===0||r&&!h)r?p(null):f();else{const M=r?0:i,_=M*4;let x=u.clippingState||null;c.value=x,x=p(g,d,_,m);for(let A=0;A!==_;++A)x[A]=t[A];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function p(l,d,m,g){const v=l!==null?l.length:0;let h=null;if(v!==0){if(h=c.value,g!==!0||h===null){const u=m+v*4,M=d.matrixWorldInverse;s.getNormalMatrix(M),(h===null||h.length<u)&&(h=new Float32Array(u));for(let _=0,x=m;_!==v;++_,x+=4)a.copy(l[_]).applyMatrix4(M,s),a.normal.toArray(h,x),h[x+3]=a.constant}c.value=h,c.needsUpdate=!0}return n.numPlanes=v,n.numIntersection=0,h}}function G0(e){let n=new WeakMap;function t(a,s){return s===Sr?a.mapping=Zi:s===Er&&(a.mapping=Ri),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Sr||s===Er)if(n.has(a)){const c=n.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const f=new Il(c.height);return f.fromEquirectangularTexture(e,a),n.set(a,f),a.addEventListener("dispose",o),t(f.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const Mi=4,Ya=[.125,.215,.35,.446,.526,.582],ei=20,Jo=new ec,qa=new we;let er=null,tr=0,nr=0,ir=!1;const Zn=(1+Math.sqrt(5))/2,mi=1/Zn,ja=[new ge(-Zn,mi,0),new ge(Zn,mi,0),new ge(-mi,0,Zn),new ge(mi,0,Zn),new ge(0,Zn,-mi),new ge(0,Zn,mi),new ge(-1,1,-1),new ge(1,1,-1),new ge(-1,1,1),new ge(1,1,1)],H0=new ge;class $a{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100,r={}){const{size:a=256,position:s=H0}=r;er=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),nr=this._renderer.getActiveMipmapLevel(),ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,o,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(er,tr,nr),this._renderer.xr.enabled=ir,n.scissorTest=!1,ro(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Zi||n.mapping===Ri?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),er=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),nr=this._renderer.getActiveMipmapLevel(),ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Bo,format:Ln,colorSpace:Qt,depthBuffer:!1},o=Za(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Za(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(r)),this._blurMaterial=V0(r,n,t)}return o}_compileMaterial(n){const t=new ct(this._lodPlanes[0],n);this._renderer.compile(t,Jo)}_sceneToCubeUV(n,t,i,o,r){const c=new ai(90,1,t,i),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,m=l.toneMapping;l.getClearColor(qa),l.toneMapping=Gn,l.autoClear=!1;const g=new Ht({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),v=new ct(new Pi,g);let h=!1;const u=n.background;u?u.isColor&&(g.color.copy(u),n.background=null,h=!0):(g.color.copy(qa),h=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,f[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+p[M],r.y,r.z)):_===1?(c.up.set(0,0,f[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+p[M],r.z)):(c.up.set(0,f[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+p[M]));const x=this._cubeSize;ro(o,_*x,M>2?x:0,x,x),l.setRenderTarget(o),h&&l.render(v,c),l.render(n,c)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=m,l.autoClear=d,n.background=u}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===Zi||n.mapping===Ri;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qa());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;ro(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Jo)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=ja[(o-r-1)%ja.length];this._blur(n,r-1,r,a,s)}t.autoClear=i}_blur(n,t,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,i,o,"latitudinal",r),this._halfBlur(a,n,i,i,o,"longitudinal",r)}_halfBlur(n,t,i,o,r,a,s){const c=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,l=new ct(this._lodPlanes[o],f),d=f.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ei-1),v=r/g,h=isFinite(r)?1+Math.floor(p*v):ei;h>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${ei}`);const u=[];let M=0;for(let T=0;T<ei;++T){const P=T/v,E=Math.exp(-P*P/2);u.push(E),T===0?M+=E:T<h&&(M+=2*E)}for(let T=0;T<u.length;T++)u[T]=u[T]/M;d.envMap.value=n.texture,d.samples.value=h,d.weights.value=u,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;const x=this._sizeLods[o],A=3*x*(o>_-Mi?o-_+Mi:0),w=4*(this._cubeSize-x);ro(t,A,w,3*x,2*x),c.setRenderTarget(t),c.render(l,Jo)}}function k0(e){const n=[],t=[],i=[];let o=e;const r=e-Mi+1+Ya.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);t.push(s);let c=1/s;a>e-Mi?c=Ya[a-e+Mi-1]:a===0&&(c=0),i.push(c);const f=1/(s-2),p=-f,l=1+f,d=[p,p,l,p,l,l,p,p,l,l,p,l],m=6,g=6,v=3,h=2,u=1,M=new Float32Array(v*g*m),_=new Float32Array(h*g*m),x=new Float32Array(u*g*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,P=w>2?0:-1,E=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];M.set(E,v*g*w),_.set(d,h*g*w);const S=[w,w,w,w,w,w];x.set(S,u*g*w)}const A=new sn;A.setAttribute("position",new rn(M,v)),A.setAttribute("uv",new rn(_,h)),A.setAttribute("faceIndex",new rn(x,u)),n.push(A),o>Mi&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Za(e,n,t){const i=new fi(e,n,t);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ro(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function V0(e,n,t){const i=new Float32Array(ei),o=new ge(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Qa(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ja(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Xr(){return`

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
	`}function z0(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const c=s.mapping,f=c===Sr||c===Er,p=c===Zi||c===Ri;if(f||p){let l=n.get(s);const d=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return t===null&&(t=new $a(e)),l=f?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),l.texture;if(l!==void 0)return l.texture;{const m=s.image;return f&&m&&m.height>0||p&&m&&o(m)?(t===null&&(t=new $a(e)),l=f?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),s.addEventListener("dispose",r),l.texture):null}}}return s}function o(s){let c=0;const f=6;for(let p=0;p<f;p++)s[p]!==void 0&&c++;return c===f}function r(s){const c=s.target;c.removeEventListener("dispose",r);const f=n.get(c);f!==void 0&&(n.delete(c),f.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function W0(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&_o("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function X0(e,n,t,i){const o={},r=new WeakMap;function a(l){const d=l.target;d.index!==null&&n.remove(d.index);for(const g in d.attributes)n.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete o[d.id];const m=r.get(d);m&&(n.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(l,d){return o[d.id]===!0||(d.addEventListener("dispose",a),o[d.id]=!0,t.memory.geometries++),d}function c(l){const d=l.attributes;for(const m in d)n.update(d[m],e.ARRAY_BUFFER)}function f(l){const d=[],m=l.index,g=l.attributes.position;let v=0;if(m!==null){const M=m.array;v=m.version;for(let _=0,x=M.length;_<x;_+=3){const A=M[_+0],w=M[_+1],T=M[_+2];d.push(A,w,w,T,T,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const A=_+0,w=_+1,T=_+2;d.push(A,w,w,T,T,A)}}else return;const h=new(Hl(d)?Bl:Gl)(d,1);h.version=v;const u=r.get(l);u&&n.remove(u),r.set(l,h)}function p(l){const d=r.get(l);if(d){const m=l.index;m!==null&&d.version<m.version&&f(l)}else f(l);return r.get(l)}return{get:s,update:c,getWireframeAttribute:p}}function K0(e,n,t){let i;function o(d){i=d}let r,a;function s(d){r=d.type,a=d.bytesPerElement}function c(d,m){e.drawElements(i,m,r,d*a),t.update(m,i,1)}function f(d,m,g){g!==0&&(e.drawElementsInstanced(i,m,r,d*a,g),t.update(m,i,g))}function p(d,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let h=0;for(let u=0;u<g;u++)h+=m[u];t.update(h,i,1)}function l(d,m,g,v){if(g===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<d.length;u++)f(d[u]/a,m[u],v[u]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,g);let u=0;for(let M=0;M<g;M++)u+=m[M]*v[M];t.update(u,i,1)}}this.setMode=o,this.setIndex=s,this.render=c,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=l}function Y0(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function q0(e,n,t){const i=new WeakMap,o=new Yt;function r(a,s,c){const f=a.morphTargetInfluences,p=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=p!==void 0?p.length:0;let d=i.get(s);if(d===void 0||d.count!==l){let E=function(){T.dispose(),i.delete(s),s.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=s.attributes.position.count*_,A=1;x>n.maxTextureSize&&(A=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const w=new Float32Array(x*A*4*l),T=new Zs(w,x,A,l);T.type=ni,T.needsUpdate=!0;const P=_*4;for(let S=0;S<l;S++){const R=h[S],L=u[S],D=M[S],N=x*A*4*S;for(let I=0;I<R.count;I++){const O=I*P;m===!0&&(o.fromBufferAttribute(R,I),w[N+O+0]=o.x,w[N+O+1]=o.y,w[N+O+2]=o.z,w[N+O+3]=0),g===!0&&(o.fromBufferAttribute(L,I),w[N+O+4]=o.x,w[N+O+5]=o.y,w[N+O+6]=o.z,w[N+O+7]=0),v===!0&&(o.fromBufferAttribute(D,I),w[N+O+8]=o.x,w[N+O+9]=o.y,w[N+O+10]=o.z,w[N+O+11]=D.itemSize===4?o.w:1)}}d={count:l,texture:T,size:new Lt(x,A)},i.set(s,d),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<f.length;v++)m+=f[v];const g=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",f)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function j0(e,n,t,i){let o=new WeakMap;function r(c){const f=i.render.frame,p=c.geometry,l=n.get(c,p);if(o.get(l)!==f&&(n.update(l),o.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),o.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),o.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==f&&(d.update(),o.set(d,f))}return l}function a(){o=new WeakMap}function s(c){const f=c.target;f.removeEventListener("dispose",s),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:a}}const _c=new $i,es=new Fs(1,1),vc=new Zs,xc=new $l,Mc=new jl,ts=[],ns=[],is=new Float32Array(16),os=new Float32Array(9),rs=new Float32Array(4);function Li(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let r=ts[o];if(r===void 0&&(r=new Float32Array(o),ts[o]=r),n!==0){i.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(r,s)}return r}function Ut(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Dt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ho(e,n){let t=ns[n];t===void 0&&(t=new Int32Array(n),ns[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function $0(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Z0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ut(t,n))return;e.uniform2fv(this.addr,n),Dt(t,n)}}function Q0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Ut(t,n))return;e.uniform3fv(this.addr,n),Dt(t,n)}}function J0(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ut(t,n))return;e.uniform4fv(this.addr,n),Dt(t,n)}}function ep(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Ut(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Dt(t,n)}else{if(Ut(t,i))return;rs.set(i),e.uniformMatrix2fv(this.addr,!1,rs),Dt(t,i)}}function tp(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Ut(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Dt(t,n)}else{if(Ut(t,i))return;os.set(i),e.uniformMatrix3fv(this.addr,!1,os),Dt(t,i)}}function np(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Ut(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Dt(t,n)}else{if(Ut(t,i))return;is.set(i),e.uniformMatrix4fv(this.addr,!1,is),Dt(t,i)}}function ip(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function op(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ut(t,n))return;e.uniform2iv(this.addr,n),Dt(t,n)}}function rp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ut(t,n))return;e.uniform3iv(this.addr,n),Dt(t,n)}}function ap(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ut(t,n))return;e.uniform4iv(this.addr,n),Dt(t,n)}}function sp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function cp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ut(t,n))return;e.uniform2uiv(this.addr,n),Dt(t,n)}}function lp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ut(t,n))return;e.uniform3uiv(this.addr,n),Dt(t,n)}}function fp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ut(t,n))return;e.uniform4uiv(this.addr,n),Dt(t,n)}}function up(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(es.compareFunction=ks,r=es):r=_c,t.setTexture2D(n||r,o)}function dp(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||xc,o)}function pp(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||Mc,o)}function hp(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||vc,o)}function mp(e){switch(e){case 5126:return $0;case 35664:return Z0;case 35665:return Q0;case 35666:return J0;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return ip;case 35667:case 35671:return op;case 35668:case 35672:return rp;case 35669:case 35673:return ap;case 5125:return sp;case 36294:return cp;case 36295:return lp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return hp}}function gp(e,n){e.uniform1fv(this.addr,n)}function _p(e,n){const t=Li(n,this.size,2);e.uniform2fv(this.addr,t)}function vp(e,n){const t=Li(n,this.size,3);e.uniform3fv(this.addr,t)}function xp(e,n){const t=Li(n,this.size,4);e.uniform4fv(this.addr,t)}function Mp(e,n){const t=Li(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Sp(e,n){const t=Li(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Ep(e,n){const t=Li(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Tp(e,n){e.uniform1iv(this.addr,n)}function bp(e,n){e.uniform2iv(this.addr,n)}function Ap(e,n){e.uniform3iv(this.addr,n)}function Rp(e,n){e.uniform4iv(this.addr,n)}function wp(e,n){e.uniform1uiv(this.addr,n)}function Cp(e,n){e.uniform2uiv(this.addr,n)}function yp(e,n){e.uniform3uiv(this.addr,n)}function Pp(e,n){e.uniform4uiv(this.addr,n)}function Lp(e,n,t){const i=this.cache,o=n.length,r=Ho(t,o);Ut(i,r)||(e.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==o;++a)t.setTexture2D(n[a]||_c,r[a])}function Up(e,n,t){const i=this.cache,o=n.length,r=Ho(t,o);Ut(i,r)||(e.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==o;++a)t.setTexture3D(n[a]||xc,r[a])}function Dp(e,n,t){const i=this.cache,o=n.length,r=Ho(t,o);Ut(i,r)||(e.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==o;++a)t.setTextureCube(n[a]||Mc,r[a])}function Ip(e,n,t){const i=this.cache,o=n.length,r=Ho(t,o);Ut(i,r)||(e.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==o;++a)t.setTexture2DArray(n[a]||vc,r[a])}function Np(e){switch(e){case 5126:return gp;case 35664:return _p;case 35665:return vp;case 35666:return xp;case 35674:return Mp;case 35675:return Sp;case 35676:return Ep;case 5124:case 35670:return Tp;case 35667:case 35671:return bp;case 35668:case 35672:return Ap;case 35669:case 35673:return Rp;case 5125:return wp;case 36294:return Cp;case 36295:return yp;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Ip}}class Op{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mp(t.type)}}class Fp{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Np(t.type)}}class Bp{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(n,t[s.id],i)}}}const or=/(\w+)(\])?(\[|\.)?/g;function as(e,n){e.seq.push(n),e.map[n.id]=n}function Gp(e,n,t){const i=e.name,o=i.length;for(or.lastIndex=0;;){const r=or.exec(i),a=or.lastIndex;let s=r[1];const c=r[2]==="]",f=r[3];if(c&&(s=s|0),f===void 0||f==="["&&a+2===o){as(t,f===void 0?new Op(s,e,n):new Fp(s,e,n));break}else{let l=t.map[s];l===void 0&&(l=new Bp(s),as(t,l)),t=l}}}class Mo{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=n.getActiveUniform(t,o),a=n.getUniformLocation(t,r.name);Gp(r,a,this)}}setValue(n,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let r=0,a=t.length;r!==a;++r){const s=t[r],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,r=n.length;o!==r;++o){const a=n[o];a.id in t&&i.push(a)}return i}}function ss(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Hp=37297;let kp=0;function Vp(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const cs=new nt;function zp(e){Mt._getMatrix(cs,Mt.workingColorSpace,e);const n=`mat3( ${cs.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(e)){case Js:return[n,"LinearTransferOETF"];case dt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ls(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=e.getShaderInfoLog(n).trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+Vp(e.getShaderSource(n),a)}else return o}function Wp(e,n){const t=zp(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xp(e,n){let t;switch(n){case ql:t="Linear";break;case Yl:t="Reinhard";break;case Kl:t="Cineon";break;case Xl:t="ACESFilmic";break;case Wl:t="AgX";break;case zl:t="Neutral";break;case Vl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ao=new ge;function Kp(){Mt.getLuminanceCoefficients(ao);const e=ao.x.toFixed(4),n=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gi).join(`
`)}function qp(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function jp(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=e.getActiveAttrib(n,o),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[a]={type:r.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Gi(e){return e!==""}function fs(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function us(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const $p=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cr(e){return e.replace($p,Qp)}const Zp=new Map;function Qp(e,n){let t=We[n];if(t===void 0){const i=Zp.get(n);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Cr(t)}const Jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ds(e){return e.replace(Jp,eh)}function eh(e,n,t,i){let o="";for(let r=parseInt(n);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function ps(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function th(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Gr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===kr?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Rn&&(n="SHADOWMAP_TYPE_VSM"),n}function nh(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Zi:case Ri:n="ENVMAP_TYPE_CUBE";break;case Go:n="ENVMAP_TYPE_CUBE_UV";break}return n}function ih(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ri:n="ENVMAP_MODE_REFRACTION";break}return n}function oh(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ef:n="ENVMAP_BLENDING_MULTIPLY";break;case Jl:n="ENVMAP_BLENDING_MIX";break;case Ql:n="ENVMAP_BLENDING_ADD";break}return n}function rh(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ah(e,n,t,i){const o=e.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=th(t),f=nh(t),p=ih(t),l=oh(t),d=rh(t),m=Yp(t),g=qp(r),v=o.createProgram();let h,u,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gi).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gi).join(`
`),u.length>0&&(u+=`
`)):(h=[ps(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gi).join(`
`),u=[ps(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?We.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Xp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Wp("linearToOutputTexel",t.outputColorSpace),Kp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gi).join(`
`)),a=Cr(a),a=fs(a,t),a=us(a,t),s=Cr(s),s=fs(s,t),s=us(s,t),a=ds(a),s=ds(s),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",t.glslVersion===Oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=M+h+a,x=M+u+s,A=ss(o,o.VERTEX_SHADER,_),w=ss(o,o.FRAGMENT_SHADER,x);o.attachShader(v,A),o.attachShader(v,w),t.index0AttributeName!==void 0?o.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function T(R){if(e.debug.checkShaderErrors){const L=o.getProgramInfoLog(v).trim(),D=o.getShaderInfoLog(A).trim(),N=o.getShaderInfoLog(w).trim();let I=!0,O=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,v,A,w);else{const V=ls(o,A,"vertex"),F=ls(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+V+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(O=!1);O&&(R.diagnostics={runnable:I,programLog:L,vertexShader:{log:D,prefix:h},fragmentShader:{log:N,prefix:u}})}o.deleteShader(A),o.deleteShader(w),P=new Mo(o,v),E=jp(o,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=o.getProgramParameter(v,Hp)),S},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kp++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let sh=0;class ch{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new lh(n),t.set(n,i)),i}}class lh{constructor(n){this.id=sh++,this.code=n,this.usedTimes=0}}function fh(e,n,t,i,o,r,a){const s=new kl,c=new ch,f=new Set,p=[],l=o.logarithmicDepthBuffer,d=o.vertexTextures;let m=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return f.add(E),E===0?"uv":`uv${E}`}function h(E,S,R,L,D){const N=L.fog,I=D.geometry,O=E.isMeshStandardMaterial?L.environment:null,V=(E.isMeshStandardMaterial?t:n).get(E.envMap||O),F=V&&V.mapping===Go?V.image.height:null,X=g[E.type];E.precision!==null&&(m=o.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ue=te!==void 0?te.length:0;let me=0;I.morphAttributes.position!==void 0&&(me=1),I.morphAttributes.normal!==void 0&&(me=2),I.morphAttributes.color!==void 0&&(me=3);let ke,$,ee,le;if(X){const at=vn[X];ke=at.vertexShader,$=at.fragmentShader}else ke=E.vertexShader,$=E.fragmentShader,c.update(E),ee=c.getVertexShaderID(E),le=c.getFragmentShaderID(E);const ie=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),Q=D.isInstancedMesh===!0,ae=D.isBatchedMesh===!0,Ve=!!E.map,Re=!!E.matcap,Ae=!!V,U=!!E.aoMap,Ze=!!E.lightMap,Pe=!!E.bumpMap,De=!!E.normalMap,Me=!!E.displacementMap,je=!!E.emissiveMap,Te=!!E.metalnessMap,C=!!E.roughnessMap,b=E.anisotropy>0,G=E.clearcoat>0,j=E.dispersion>0,Y=E.iridescence>0,q=E.sheen>0,se=E.transmission>0,re=b&&!!E.anisotropyMap,Le=G&&!!E.clearcoatMap,Ie=G&&!!E.clearcoatNormalMap,ne=G&&!!E.clearcoatRoughnessMap,_e=Y&&!!E.iridescenceMap,Oe=Y&&!!E.iridescenceThicknessMap,Ge=q&&!!E.sheenColorMap,Se=q&&!!E.sheenRoughnessMap,$e=!!E.specularMap,Ke=!!E.specularColorMap,lt=!!E.specularIntensityMap,B=se&&!!E.transmissionMap,de=se&&!!E.thicknessMap,Z=!!E.gradientMap,J=!!E.alphaMap,he=E.alphaTest>0,pe=!!E.alphaHash,ze=!!E.extensions;let _t=Gn;E.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_t=e.toneMapping);const Bt={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:ke,fragmentShader:$,defines:E.defines,customVertexShaderID:ee,customFragmentShaderID:le,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:ae,batchingColor:ae&&D._colorsTexture!==null,instancing:Q,instancingColor:Q&&D.instanceColor!==null,instancingMorph:Q&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qt,alphaToCoverage:!!E.alphaToCoverage,map:Ve,matcap:Re,envMap:Ae,envMapMode:Ae&&V.mapping,envMapCubeUVHeight:F,aoMap:U,lightMap:Ze,bumpMap:Pe,normalMap:De,displacementMap:d&&Me,emissiveMap:je,normalMapObjectSpace:De&&E.normalMapType===Fl,normalMapTangentSpace:De&&E.normalMapType===Ol,metalnessMap:Te,roughnessMap:C,anisotropy:b,anisotropyMap:re,clearcoat:G,clearcoatMap:Le,clearcoatNormalMap:Ie,clearcoatRoughnessMap:ne,dispersion:j,iridescence:Y,iridescenceMap:_e,iridescenceThicknessMap:Oe,sheen:q,sheenColorMap:Ge,sheenRoughnessMap:Se,specularMap:$e,specularColorMap:Ke,specularIntensityMap:lt,transmission:se,transmissionMap:B,thicknessMap:de,gradientMap:Z,opaque:E.transparent===!1&&E.blending===xo&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:he,alphaHash:pe,combine:E.combine,mapUv:Ve&&v(E.map.channel),aoMapUv:U&&v(E.aoMap.channel),lightMapUv:Ze&&v(E.lightMap.channel),bumpMapUv:Pe&&v(E.bumpMap.channel),normalMapUv:De&&v(E.normalMap.channel),displacementMapUv:Me&&v(E.displacementMap.channel),emissiveMapUv:je&&v(E.emissiveMap.channel),metalnessMapUv:Te&&v(E.metalnessMap.channel),roughnessMapUv:C&&v(E.roughnessMap.channel),anisotropyMapUv:re&&v(E.anisotropyMap.channel),clearcoatMapUv:Le&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(E.sheenRoughnessMap.channel),specularMapUv:$e&&v(E.specularMap.channel),specularColorMapUv:Ke&&v(E.specularColorMap.channel),specularIntensityMapUv:lt&&v(E.specularIntensityMap.channel),transmissionMapUv:B&&v(E.transmissionMap.channel),thicknessMapUv:de&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(De||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ve||J),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,decodeVideoTexture:Ve&&E.map.isVideoTexture===!0&&Mt.getTransfer(E.map.colorSpace)===dt,decodeVideoTextureEmissive:je&&E.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(E.emissiveMap.colorSpace)===dt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===yt,flipSided:E.side===Zt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ze&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&E.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bt.vertexUv1s=f.has(1),Bt.vertexUv2s=f.has(2),Bt.vertexUv3s=f.has(3),f.clear(),Bt}function u(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)S.push(R),S.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(M(S,E),_(S,E),S.push(e.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){s.disableAll(),S.supportsVertexTextures&&s.enable(0),S.instancing&&s.enable(1),S.instancingColor&&s.enable(2),S.instancingMorph&&s.enable(3),S.matcap&&s.enable(4),S.envMap&&s.enable(5),S.normalMapObjectSpace&&s.enable(6),S.normalMapTangentSpace&&s.enable(7),S.clearcoat&&s.enable(8),S.iridescence&&s.enable(9),S.alphaTest&&s.enable(10),S.vertexColors&&s.enable(11),S.vertexAlphas&&s.enable(12),S.vertexUv1s&&s.enable(13),S.vertexUv2s&&s.enable(14),S.vertexUv3s&&s.enable(15),S.vertexTangents&&s.enable(16),S.anisotropy&&s.enable(17),S.alphaHash&&s.enable(18),S.batching&&s.enable(19),S.dispersion&&s.enable(20),S.batchingColor&&s.enable(21),E.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reverseDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),E.push(s.mask)}function x(E){const S=g[E.type];let R;if(S){const L=vn[S];R=Nl.clone(L.uniforms)}else R=E.uniforms;return R}function A(E,S){let R;for(let L=0,D=p.length;L<D;L++){const N=p[L];if(N.cacheKey===S){R=N,++R.usedTimes;break}}return R===void 0&&(R=new ah(e,S,E,r),p.push(R)),R}function w(E){if(--E.usedTimes===0){const S=p.indexOf(E);p[S]=p[p.length-1],p.pop(),E.destroy()}}function T(E){c.remove(E)}function P(){c.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:p,dispose:P}}function uh(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function o(a,s,c){e.get(a)[s]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:r}}function dh(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function hs(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ms(){const e=[];let n=0;const t=[],i=[],o=[];function r(){n=0,t.length=0,i.length=0,o.length=0}function a(l,d,m,g,v,h){let u=e[n];return u===void 0?(u={id:l.id,object:l,geometry:d,material:m,groupOrder:g,renderOrder:l.renderOrder,z:v,group:h},e[n]=u):(u.id=l.id,u.object=l,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=l.renderOrder,u.z=v,u.group=h),n++,u}function s(l,d,m,g,v,h){const u=a(l,d,m,g,v,h);m.transmission>0?i.push(u):m.transparent===!0?o.push(u):t.push(u)}function c(l,d,m,g,v,h){const u=a(l,d,m,g,v,h);m.transmission>0?i.unshift(u):m.transparent===!0?o.unshift(u):t.unshift(u)}function f(l,d){t.length>1&&t.sort(l||dh),i.length>1&&i.sort(d||hs),o.length>1&&o.sort(d||hs)}function p(){for(let l=n,d=e.length;l<d;l++){const m=e[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:s,unshift:c,finish:p,sort:f}}function ph(){let e=new WeakMap;function n(i,o){const r=e.get(i);let a;return r===void 0?(a=new ms,e.set(i,[a])):o>=r.length?(a=new ms,r.push(a)):a=r[o],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function hh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ge,color:new we};break;case"SpotLight":t={position:new ge,direction:new ge,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ge,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ge,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new ge,halfWidth:new ge,halfHeight:new ge};break}return e[n.id]=t,t}}}function mh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let gh=0;function _h(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function vh(e){const n=new hh,t=mh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new ge);const o=new ge,r=new mn,a=new mn;function s(f){let p=0,l=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,v=0,h=0,u=0,M=0,_=0,x=0,A=0,w=0,T=0;f.sort(_h);for(let E=0,S=f.length;E<S;E++){const R=f[E],L=R.color,D=R.intensity,N=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)p+=L.r*D,l+=L.g*D,d+=L.b*D;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],D);T++}else if(R.isDirectionalLight){const O=n.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,F=t.get(R);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=R.shadow.matrix,M++}i.directional[m]=O,m++}else if(R.isSpotLight){const O=n.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(L).multiplyScalar(D),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[v]=O;const V=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,V.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=V.matrix,R.castShadow){const F=t.get(R);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=I,x++}v++}else if(R.isRectAreaLight){const O=n.get(R);O.color.copy(L).multiplyScalar(D),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[h]=O,h++}else if(R.isPointLight){const O=n.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const V=R.shadow,F=t.get(R);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=O,g++}else if(R.isHemisphereLight){const O=n.get(R);O.skyColor.copy(R.color).multiplyScalar(D),O.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[u]=O,u++}}h>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=l,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==h||P.hemiLength!==u||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=h,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=h,P.hemiLength=u,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=T,i.version=gh++)}function c(f,p){let l=0,d=0,m=0,g=0,v=0;const h=p.matrixWorldInverse;for(let u=0,M=f.length;u<M;u++){const _=f[u];if(_.isDirectionalLight){const x=i.directional[l];x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),l++}else if(_.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),m++}else if(_.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),a.identity(),r.copy(_.matrixWorld),r.premultiply(h),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(h),d++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(h),v++}}}return{setup:s,setupView:c,state:i}}function gs(e){const n=new vh(e),t=[],i=[];function o(p){f.camera=p,t.length=0,i.length=0}function r(p){t.push(p)}function a(p){i.push(p)}function s(){n.setup(t)}function c(p){n.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function xh(e){let n=new WeakMap;function t(o,r=0){const a=n.get(o);let s;return a===void 0?(s=new gs(e),n.set(o,[s])):r>=a.length?(s=new gs(e),a.push(s)):s=a[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Mh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sh=`uniform sampler2D shadow_pass;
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
}`;function Eh(e,n,t){let i=new Os;const o=new Lt,r=new Lt,a=new Yt,s=new zs({depthPacking:Ws}),c=new El,f={},p=t.maxTextureSize,l={[Ai]:Zt,[Zt]:Ai,[yt]:yt},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Mh,fragmentShader:Sh}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ct(g,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let u=this.type;this.render=function(w,T,P){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;const E=e.getRenderTarget(),S=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),L=e.state;L.setBlending(ci),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=u!==Rn&&this.type===Rn,N=u===Rn&&this.type!==Rn;for(let I=0,O=w.length;I<O;I++){const V=w[I],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);const X=F.getFrameExtents();if(o.multiply(X),r.copy(F.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(r.x=Math.floor(p/X.x),o.x=r.x*X.x,F.mapSize.x=r.x),o.y>p&&(r.y=Math.floor(p/X.y),o.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||D===!0||N===!0){const ue=this.type!==Rn?{minFilter:si,magFilter:si}:{};F.map!==null&&F.map.dispose(),F.map=new fi(o.x,o.y,ue),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();const te=F.getViewportCount();for(let ue=0;ue<te;ue++){const me=F.getViewport(ue);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),L.viewport(a),F.updateMatrices(V,ue),i=F.getFrustum(),x(T,P,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Rn&&M(F,P),F.needsUpdate=!1}u=this.type,h.needsUpdate=!1,e.setRenderTarget(E,S,R)};function M(w,T){const P=n.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new fi(o.x,o.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(T,null,P,d,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(T,null,P,m,v,null)}function _(w,T,P,E){let S=null;const R=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)S=R;else if(S=P.isPointLight===!0?c:s,e.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=S.uuid,D=T.uuid;let N=f[L];N===void 0&&(N={},f[L]=N);let I=N[D];I===void 0&&(I=S.clone(),N[D]=I,T.addEventListener("dispose",A)),S=I}if(S.visible=T.visible,S.wireframe=T.wireframe,E===Rn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:l[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=e.properties.get(S);L.light=P}return S}function x(w,T,P,E,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Rn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const D=n.update(w),N=w.material;if(Array.isArray(N)){const I=D.groups;for(let O=0,V=I.length;O<V;O++){const F=I[O],X=N[F.materialIndex];if(X&&X.visible){const te=_(w,X,E,S);w.onBeforeShadow(e,w,T,P,D,te,F),e.renderBufferDirect(P,null,D,te,w,F),w.onAfterShadow(e,w,T,P,D,te,F)}}}else if(N.visible){const I=_(w,N,E,S);w.onBeforeShadow(e,w,T,P,D,I,null),e.renderBufferDirect(P,null,D,I,w,null),w.onAfterShadow(e,w,T,P,D,I,null)}}const L=w.children;for(let D=0,N=L.length;D<N;D++)x(L[D],T,P,E,S)}function A(w){w.target.removeEventListener("dispose",A);for(const P in f){const E=f[P],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Th={[Mr]:xr,[vr]:mr,[_r]:hr,[wo]:gr,[xr]:Mr,[mr]:vr,[hr]:_r,[gr]:wo};function bh(e,n){function t(){let B=!1;const de=new Yt;let Z=null;const J=new Yt(0,0,0,0);return{setMask:function(he){Z!==he&&!B&&(e.colorMask(he,he,he,he),Z=he)},setLocked:function(he){B=he},setClear:function(he,pe,ze,_t,Bt){Bt===!0&&(he*=_t,pe*=_t,ze*=_t),de.set(he,pe,ze,_t),J.equals(de)===!1&&(e.clearColor(he,pe,ze,_t),J.copy(de))},reset:function(){B=!1,Z=null,J.set(-1,0,0,0)}}}function i(){let B=!1,de=!1,Z=null,J=null,he=null;return{setReversed:function(pe){if(de!==pe){const ze=n.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),de=pe;const _t=he;he=null,this.setClear(_t)}},getReversed:function(){return de},setTest:function(pe){pe?ie(e.DEPTH_TEST):xe(e.DEPTH_TEST)},setMask:function(pe){Z!==pe&&!B&&(e.depthMask(pe),Z=pe)},setFunc:function(pe){if(de&&(pe=Th[pe]),J!==pe){switch(pe){case Mr:e.depthFunc(e.NEVER);break;case xr:e.depthFunc(e.ALWAYS);break;case vr:e.depthFunc(e.LESS);break;case wo:e.depthFunc(e.LEQUAL);break;case _r:e.depthFunc(e.EQUAL);break;case gr:e.depthFunc(e.GEQUAL);break;case mr:e.depthFunc(e.GREATER);break;case hr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}J=pe}},setLocked:function(pe){B=pe},setClear:function(pe){he!==pe&&(de&&(pe=1-pe),e.clearDepth(pe),he=pe)},reset:function(){B=!1,Z=null,J=null,he=null,de=!1}}}function o(){let B=!1,de=null,Z=null,J=null,he=null,pe=null,ze=null,_t=null,Bt=null;return{setTest:function(at){B||(at?ie(e.STENCIL_TEST):xe(e.STENCIL_TEST))},setMask:function(at){de!==at&&!B&&(e.stencilMask(at),de=at)},setFunc:function(at,cn,bn){(Z!==at||J!==cn||he!==bn)&&(e.stencilFunc(at,cn,bn),Z=at,J=cn,he=bn)},setOp:function(at,cn,bn){(pe!==at||ze!==cn||_t!==bn)&&(e.stencilOp(at,cn,bn),pe=at,ze=cn,_t=bn)},setLocked:function(at){B=at},setClear:function(at){Bt!==at&&(e.clearStencil(at),Bt=at)},reset:function(){B=!1,de=null,Z=null,J=null,he=null,pe=null,ze=null,_t=null,Bt=null}}}const r=new t,a=new i,s=new o,c=new WeakMap,f=new WeakMap;let p={},l={},d=new WeakMap,m=[],g=null,v=!1,h=null,u=null,M=null,_=null,x=null,A=null,w=null,T=new we(0,0,0),P=0,E=!1,S=null,R=null,L=null,D=null,N=null;const I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=V>=2);let X=null,te={};const ue=e.getParameter(e.SCISSOR_BOX),me=e.getParameter(e.VIEWPORT),ke=new Yt().fromArray(ue),$=new Yt().fromArray(me);function ee(B,de,Z,J){const he=new Uint8Array(4),pe=e.createTexture();e.bindTexture(B,pe),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ze=0;ze<Z;ze++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(de,0,e.RGBA,1,1,J,0,e.RGBA,e.UNSIGNED_BYTE,he):e.texImage2D(de+ze,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,he);return pe}const le={};le[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ie(e.DEPTH_TEST),a.setFunc(wo),Pe(!1),De(La),ie(e.CULL_FACE),U(ci);function ie(B){p[B]!==!0&&(e.enable(B),p[B]=!0)}function xe(B){p[B]!==!1&&(e.disable(B),p[B]=!1)}function Q(B,de){return l[B]!==de?(e.bindFramebuffer(B,de),l[B]=de,B===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=de),B===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=de),!0):!1}function ae(B,de){let Z=m,J=!1;if(B){Z=d.get(de),Z===void 0&&(Z=[],d.set(de,Z));const he=B.textures;if(Z.length!==he.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let pe=0,ze=he.length;pe<ze;pe++)Z[pe]=e.COLOR_ATTACHMENT0+pe;Z.length=he.length,J=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,J=!0);J&&e.drawBuffers(Z)}function Ve(B){return g!==B?(e.useProgram(B),g=B,!0):!1}const Re={[Di]:e.FUNC_ADD,[Jc]:e.FUNC_SUBTRACT,[Qc]:e.FUNC_REVERSE_SUBTRACT};Re[tf]=e.MIN,Re[nf]=e.MAX;const Ae={[hl]:e.ZERO,[pl]:e.ONE,[dl]:e.SRC_COLOR,[ul]:e.SRC_ALPHA,[fl]:e.SRC_ALPHA_SATURATE,[ll]:e.DST_COLOR,[cl]:e.DST_ALPHA,[sl]:e.ONE_MINUS_SRC_COLOR,[al]:e.ONE_MINUS_SRC_ALPHA,[rl]:e.ONE_MINUS_DST_COLOR,[ol]:e.ONE_MINUS_DST_ALPHA,[il]:e.CONSTANT_COLOR,[nl]:e.ONE_MINUS_CONSTANT_COLOR,[tl]:e.CONSTANT_ALPHA,[el]:e.ONE_MINUS_CONSTANT_ALPHA};function U(B,de,Z,J,he,pe,ze,_t,Bt,at){if(B===ci){v===!0&&(xe(e.BLEND),v=!1);return}if(v===!1&&(ie(e.BLEND),v=!0),B!==Dl){if(B!==h||at!==E){if((u!==Di||x!==Di)&&(e.blendEquation(e.FUNC_ADD),u=Di,x=Di),at)switch(B){case xo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case yo:e.blendFunc(e.ONE,e.ONE);break;case Da:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ua:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case xo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case yo:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Da:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ua:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,_=null,A=null,w=null,T.set(0,0,0),P=0,h=B,E=at}return}he=he||de,pe=pe||Z,ze=ze||J,(de!==u||he!==x)&&(e.blendEquationSeparate(Re[de],Re[he]),u=de,x=he),(Z!==M||J!==_||pe!==A||ze!==w)&&(e.blendFuncSeparate(Ae[Z],Ae[J],Ae[pe],Ae[ze]),M=Z,_=J,A=pe,w=ze),(_t.equals(T)===!1||Bt!==P)&&(e.blendColor(_t.r,_t.g,_t.b,Bt),T.copy(_t),P=Bt),h=B,E=!1}function Ze(B,de){B.side===yt?xe(e.CULL_FACE):ie(e.CULL_FACE);let Z=B.side===Zt;de&&(Z=!Z),Pe(Z),B.blending===xo&&B.transparent===!1?U(ci):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const J=B.stencilWrite;s.setTest(J),J&&(s.setMask(B.stencilWriteMask),s.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),s.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),je(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(B){S!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),S=B)}function De(B){B!==Ll?(ie(e.CULL_FACE),B!==R&&(B===La?e.cullFace(e.BACK):B===Ul?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xe(e.CULL_FACE),R=B}function Me(B){B!==L&&(O&&e.lineWidth(B),L=B)}function je(B,de,Z){B?(ie(e.POLYGON_OFFSET_FILL),(D!==de||N!==Z)&&(e.polygonOffset(de,Z),D=de,N=Z)):xe(e.POLYGON_OFFSET_FILL)}function Te(B){B?ie(e.SCISSOR_TEST):xe(e.SCISSOR_TEST)}function C(B){B===void 0&&(B=e.TEXTURE0+I-1),X!==B&&(e.activeTexture(B),X=B)}function b(B,de,Z){Z===void 0&&(X===null?Z=e.TEXTURE0+I-1:Z=X);let J=te[Z];J===void 0&&(J={type:void 0,texture:void 0},te[Z]=J),(J.type!==B||J.texture!==de)&&(X!==Z&&(e.activeTexture(Z),X=Z),e.bindTexture(B,de||le[B]),J.type=B,J.texture=de)}function G(){const B=te[X];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{e.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{e.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{e.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{e.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{e.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{e.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{e.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{e.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{e.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(B){ke.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),ke.copy(B))}function Se(B){$.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function $e(B,de){let Z=f.get(de);Z===void 0&&(Z=new WeakMap,f.set(de,Z));let J=Z.get(B);J===void 0&&(J=e.getUniformBlockIndex(de,B.name),Z.set(B,J))}function Ke(B,de){const J=f.get(de).get(B);c.get(de)!==J&&(e.uniformBlockBinding(de,J,B.__bindingPointIndex),c.set(de,J))}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),p={},X=null,te={},l={},d=new WeakMap,m=[],g=null,v=!1,h=null,u=null,M=null,_=null,x=null,A=null,w=null,T=new we(0,0,0),P=0,E=!1,S=null,R=null,L=null,D=null,N=null,ke.set(0,0,e.canvas.width,e.canvas.height),$.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:ie,disable:xe,bindFramebuffer:Q,drawBuffers:ae,useProgram:Ve,setBlending:U,setMaterial:Ze,setFlipSided:Pe,setCullFace:De,setLineWidth:Me,setPolygonOffset:je,setScissorTest:Te,activeTexture:C,bindTexture:b,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:Y,texImage2D:_e,texImage3D:Oe,updateUBOMapping:$e,uniformBlockBinding:Ke,texStorage2D:Ie,texStorage3D:ne,texSubImage2D:q,texSubImage3D:se,compressedTexSubImage2D:re,compressedTexSubImage3D:Le,scissor:Ge,viewport:Se,reset:lt}}function Ah(e,n,t,i,o,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Lt,p=new WeakMap;let l;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Zl("canvas")}function v(C,b,G){let j=1;const Y=Te(C);if((Y.width>G||Y.height>G)&&(j=G/Math.max(Y.width,Y.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(j*Y.width),se=Math.floor(j*Y.height);l===void 0&&(l=g(q,se));const re=b?g(q,se):l;return re.width=q,re.height=se,re.getContext("2d").drawImage(C,0,0,q,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+q+"x"+se+")."),re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function h(C){return C.generateMipmaps}function u(C){e.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(C,b,G,j,Y=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=b;if(b===e.RED&&(G===e.FLOAT&&(q=e.R32F),G===e.HALF_FLOAT&&(q=e.R16F),G===e.UNSIGNED_BYTE&&(q=e.R8)),b===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.R8UI),G===e.UNSIGNED_SHORT&&(q=e.R16UI),G===e.UNSIGNED_INT&&(q=e.R32UI),G===e.BYTE&&(q=e.R8I),G===e.SHORT&&(q=e.R16I),G===e.INT&&(q=e.R32I)),b===e.RG&&(G===e.FLOAT&&(q=e.RG32F),G===e.HALF_FLOAT&&(q=e.RG16F),G===e.UNSIGNED_BYTE&&(q=e.RG8)),b===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.RG8UI),G===e.UNSIGNED_SHORT&&(q=e.RG16UI),G===e.UNSIGNED_INT&&(q=e.RG32UI),G===e.BYTE&&(q=e.RG8I),G===e.SHORT&&(q=e.RG16I),G===e.INT&&(q=e.RG32I)),b===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.RGB8UI),G===e.UNSIGNED_SHORT&&(q=e.RGB16UI),G===e.UNSIGNED_INT&&(q=e.RGB32UI),G===e.BYTE&&(q=e.RGB8I),G===e.SHORT&&(q=e.RGB16I),G===e.INT&&(q=e.RGB32I)),b===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),G===e.UNSIGNED_INT&&(q=e.RGBA32UI),G===e.BYTE&&(q=e.RGBA8I),G===e.SHORT&&(q=e.RGBA16I),G===e.INT&&(q=e.RGBA32I)),b===e.RGB&&G===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),b===e.RGBA){const se=Y?Js:Mt.getTransfer(j);G===e.FLOAT&&(q=e.RGBA32F),G===e.HALF_FLOAT&&(q=e.RGBA16F),G===e.UNSIGNED_BYTE&&(q=se===dt?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&n.get("EXT_color_buffer_float"),q}function x(C,b){let G;return C?b===null||b===qi||b===Yi?G=e.DEPTH24_STENCIL8:b===ni?G=e.DEPTH32F_STENCIL8:b===Co&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===Yi?G=e.DEPTH_COMPONENT24:b===ni?G=e.DEPTH_COMPONENT32F:b===Co&&(G=e.DEPTH_COMPONENT16),G}function A(C,b){return h(C)===!0||C.isFramebufferTexture&&C.minFilter!==si&&C.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){const b=C.target;b.removeEventListener("dispose",w),P(b),b.isVideoTexture&&p.delete(b)}function T(C){const b=C.target;b.removeEventListener("dispose",T),S(b)}function P(C){const b=i.get(C);if(b.__webglInit===void 0)return;const G=C.source,j=d.get(G);if(j){const Y=j[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&E(C),Object.keys(j).length===0&&d.delete(G)}i.remove(C)}function E(C){const b=i.get(C);e.deleteTexture(b.__webglTexture);const G=C.source,j=d.get(G);delete j[b.__cacheKey],a.memory.textures--}function S(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Y=0;Y<b.__webglFramebuffer[j].length;Y++)e.deleteFramebuffer(b.__webglFramebuffer[j][Y]);else e.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)e.deleteFramebuffer(b.__webglFramebuffer[j]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=C.textures;for(let j=0,Y=G.length;j<Y;j++){const q=i.get(G[j]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(G[j])}i.remove(C)}let R=0;function L(){R=0}function D(){const C=R;return C>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+o.maxTextures),R+=1,C}function N(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function I(C,b){const G=i.get(C);if(C.isVideoTexture&&Me(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,C,b);return}}t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function O(C,b){const G=i.get(C);if(C.version>0&&G.__version!==C.version){$(G,C,b);return}t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function V(C,b){const G=i.get(C);if(C.version>0&&G.__version!==C.version){$(G,C,b);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function F(C,b){const G=i.get(C);if(C.version>0&&G.__version!==C.version){ee(G,C,b);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}const X={[ji]:e.REPEAT,[Gs]:e.CLAMP_TO_EDGE,[Bs]:e.MIRRORED_REPEAT},te={[si]:e.NEAREST,[Hs]:e.NEAREST_MIPMAP_NEAREST,[Bi]:e.NEAREST_MIPMAP_LINEAR,[Un]:e.LINEAR,[vo]:e.LINEAR_MIPMAP_NEAREST,[ti]:e.LINEAR_MIPMAP_LINEAR},ue={[Sl]:e.NEVER,[Ml]:e.ALWAYS,[xl]:e.LESS,[ks]:e.LEQUAL,[vl]:e.EQUAL,[_l]:e.GEQUAL,[gl]:e.GREATER,[ml]:e.NOTEQUAL};function me(C,b){if(b.type===ni&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===vo||b.magFilter===Bi||b.magFilter===ti||b.minFilter===Un||b.minFilter===vo||b.minFilter===Bi||b.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,X[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,X[b.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,X[b.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,te[b.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ue[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===si||b.minFilter!==Bi&&b.minFilter!==ti||b.type===ni&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ke(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));const j=b.source;let Y=d.get(j);Y===void 0&&(Y={},d.set(j,Y));const q=N(b);if(q!==C.__cacheKey){Y[q]===void 0&&(Y[q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Y[q].usedTimes++;const se=Y[C.__cacheKey];se!==void 0&&(Y[C.__cacheKey].usedTimes--,se.usedTimes===0&&E(b)),C.__cacheKey=q,C.__webglTexture=Y[q].texture}return G}function $(C,b,G){let j=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=e.TEXTURE_3D);const Y=ke(C,b),q=b.source;t.bindTexture(j,C.__webglTexture,e.TEXTURE0+G);const se=i.get(q);if(q.version!==se.__version||Y===!0){t.activeTexture(e.TEXTURE0+G);const re=Mt.getPrimaries(Mt.workingColorSpace),Le=b.colorSpace===Jn?null:Mt.getPrimaries(b.colorSpace),Ie=b.colorSpace===Jn||re===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ne=v(b.image,!1,o.maxTextureSize);ne=je(b,ne);const _e=r.convert(b.format,b.colorSpace),Oe=r.convert(b.type);let Ge=_(b.internalFormat,_e,Oe,b.colorSpace,b.isVideoTexture);me(j,b);let Se;const $e=b.mipmaps,Ke=b.isVideoTexture!==!0,lt=se.__version===void 0||Y===!0,B=q.dataReady,de=A(b,ne);if(b.isDepthTexture)Ge=x(b.format===Ro,b.type),lt&&(Ke?t.texStorage2D(e.TEXTURE_2D,1,Ge,ne.width,ne.height):t.texImage2D(e.TEXTURE_2D,0,Ge,ne.width,ne.height,0,_e,Oe,null));else if(b.isDataTexture)if($e.length>0){Ke&&lt&&t.texStorage2D(e.TEXTURE_2D,de,Ge,$e[0].width,$e[0].height);for(let Z=0,J=$e.length;Z<J;Z++)Se=$e[Z],Ke?B&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Se.width,Se.height,_e,Oe,Se.data):t.texImage2D(e.TEXTURE_2D,Z,Ge,Se.width,Se.height,0,_e,Oe,Se.data);b.generateMipmaps=!1}else Ke?(lt&&t.texStorage2D(e.TEXTURE_2D,de,Ge,ne.width,ne.height),B&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,Oe,ne.data)):t.texImage2D(e.TEXTURE_2D,0,Ge,ne.width,ne.height,0,_e,Oe,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ke&&lt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,de,Ge,$e[0].width,$e[0].height,ne.depth);for(let Z=0,J=$e.length;Z<J;Z++)if(Se=$e[Z],b.format!==Ln)if(_e!==null)if(Ke){if(B)if(b.layerUpdates.size>0){const he=Na(Se.width,Se.height,b.format,b.type);for(const pe of b.layerUpdates){const ze=Se.data.subarray(pe*he/Se.data.BYTES_PER_ELEMENT,(pe+1)*he/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,pe,Se.width,Se.height,1,_e,ze)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Se.width,Se.height,ne.depth,_e,Se.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Ge,Se.width,Se.height,ne.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?B&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Se.width,Se.height,ne.depth,_e,Oe,Se.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,Ge,Se.width,Se.height,ne.depth,0,_e,Oe,Se.data)}else{Ke&&lt&&t.texStorage2D(e.TEXTURE_2D,de,Ge,$e[0].width,$e[0].height);for(let Z=0,J=$e.length;Z<J;Z++)Se=$e[Z],b.format!==Ln?_e!==null?Ke?B&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,Se.width,Se.height,_e,Se.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,Ge,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?B&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Se.width,Se.height,_e,Oe,Se.data):t.texImage2D(e.TEXTURE_2D,Z,Ge,Se.width,Se.height,0,_e,Oe,Se.data)}else if(b.isDataArrayTexture)if(Ke){if(lt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,de,Ge,ne.width,ne.height,ne.depth),B)if(b.layerUpdates.size>0){const Z=Na(ne.width,ne.height,b.format,b.type);for(const J of b.layerUpdates){const he=ne.data.subarray(J*Z/ne.data.BYTES_PER_ELEMENT,(J+1)*Z/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,_e,Oe,he)}b.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Oe,ne.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Ge,ne.width,ne.height,ne.depth,0,_e,Oe,ne.data);else if(b.isData3DTexture)Ke?(lt&&t.texStorage3D(e.TEXTURE_3D,de,Ge,ne.width,ne.height,ne.depth),B&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Oe,ne.data)):t.texImage3D(e.TEXTURE_3D,0,Ge,ne.width,ne.height,ne.depth,0,_e,Oe,ne.data);else if(b.isFramebufferTexture){if(lt)if(Ke)t.texStorage2D(e.TEXTURE_2D,de,Ge,ne.width,ne.height);else{let Z=ne.width,J=ne.height;for(let he=0;he<de;he++)t.texImage2D(e.TEXTURE_2D,he,Ge,Z,J,0,_e,Oe,null),Z>>=1,J>>=1}}else if($e.length>0){if(Ke&&lt){const Z=Te($e[0]);t.texStorage2D(e.TEXTURE_2D,de,Ge,Z.width,Z.height)}for(let Z=0,J=$e.length;Z<J;Z++)Se=$e[Z],Ke?B&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,_e,Oe,Se):t.texImage2D(e.TEXTURE_2D,Z,Ge,_e,Oe,Se);b.generateMipmaps=!1}else if(Ke){if(lt){const Z=Te(ne);t.texStorage2D(e.TEXTURE_2D,de,Ge,Z.width,Z.height)}B&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Oe,ne)}else t.texImage2D(e.TEXTURE_2D,0,Ge,_e,Oe,ne);h(b)&&u(j),se.__version=q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ee(C,b,G){if(b.image.length!==6)return;const j=ke(C,b),Y=b.source;t.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+G);const q=i.get(Y);if(Y.version!==q.__version||j===!0){t.activeTexture(e.TEXTURE0+G);const se=Mt.getPrimaries(Mt.workingColorSpace),re=b.colorSpace===Jn?null:Mt.getPrimaries(b.colorSpace),Le=b.colorSpace===Jn||se===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ie=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let J=0;J<6;J++)!Ie&&!ne?_e[J]=v(b.image[J],!0,o.maxCubemapSize):_e[J]=ne?b.image[J].image:b.image[J],_e[J]=je(b,_e[J]);const Oe=_e[0],Ge=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),$e=_(b.internalFormat,Ge,Se,b.colorSpace),Ke=b.isVideoTexture!==!0,lt=q.__version===void 0||j===!0,B=Y.dataReady;let de=A(b,Oe);me(e.TEXTURE_CUBE_MAP,b);let Z;if(Ie){Ke&&lt&&t.texStorage2D(e.TEXTURE_CUBE_MAP,de,$e,Oe.width,Oe.height);for(let J=0;J<6;J++){Z=_e[J].mipmaps;for(let he=0;he<Z.length;he++){const pe=Z[he];b.format!==Ln?Ge!==null?Ke?B&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,Ge,pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,$e,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,Ge,Se,pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,$e,pe.width,pe.height,0,Ge,Se,pe.data)}}}else{if(Z=b.mipmaps,Ke&&lt){Z.length>0&&de++;const J=Te(_e[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,de,$e,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Ke?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_e[J].width,_e[J].height,Ge,Se,_e[J].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$e,_e[J].width,_e[J].height,0,Ge,Se,_e[J].data);for(let he=0;he<Z.length;he++){const ze=Z[he].image[J].image;Ke?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,ze.width,ze.height,Ge,Se,ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,$e,ze.width,ze.height,0,Ge,Se,ze.data)}}else{Ke?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ge,Se,_e[J]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$e,Ge,Se,_e[J]);for(let he=0;he<Z.length;he++){const pe=Z[he];Ke?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Ge,Se,pe.image[J]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,$e,Ge,Se,pe.image[J])}}}h(b)&&u(e.TEXTURE_CUBE_MAP),q.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function le(C,b,G,j,Y,q){const se=r.convert(G.format,G.colorSpace),re=r.convert(G.type),Le=_(G.internalFormat,se,re,G.colorSpace),Ie=i.get(b),ne=i.get(G);if(ne.__renderTarget=b,!Ie.__hasExternalTextures){const _e=Math.max(1,b.width>>q),Oe=Math.max(1,b.height>>q);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,q,Le,_e,Oe,b.depth,0,se,re,null):t.texImage2D(Y,q,Le,_e,Oe,0,se,re,null)}t.bindFramebuffer(e.FRAMEBUFFER,C),De(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Y,ne.__webglTexture,0,Pe(b)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Y,ne.__webglTexture,q),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(C,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){const j=b.depthTexture,Y=j&&j.isDepthTexture?j.type:null,q=x(b.stencilBuffer,Y),se=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=Pe(b);De(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,q,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,re,q,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,q,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,C)}else{const j=b.textures;for(let Y=0;Y<j.length;Y++){const q=j[Y],se=r.convert(q.format,q.colorSpace),re=r.convert(q.type),Le=_(q.internalFormat,se,re,q.colorSpace),Ie=Pe(b);G&&De(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie,Le,b.width,b.height):De(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ie,Le,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Le,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I(b.depthTexture,0);const Y=j.__webglTexture,q=Pe(b);if(b.depthTexture.format===Br)De(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0);else if(b.depthTexture.format===Ro)De(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Q(C){const b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Y)};j.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const j=C.texture.mipmaps;j&&j.length>0?xe(b.__webglFramebuffer[0],C):xe(b.__webglFramebuffer,C)}else if(G){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=e.createRenderbuffer(),ie(b.__webglDepthbuffer[j],C,!1);else{const Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,q)}}else{const j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ie(b.__webglDepthbuffer,C,!1);else{const Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,q)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(C,b,G){const j=i.get(C);b!==void 0&&le(j.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Q(C)}function Ve(C){const b=C.texture,G=i.get(C),j=i.get(b);C.addEventListener("dispose",T);const Y=C.textures,q=C.isWebGLCubeRenderTarget===!0,se=Y.length>1;if(se||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=b.version,a.memory.textures++),q){G.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[re]=[];for(let Le=0;Le<b.mipmaps.length;Le++)G.__webglFramebuffer[re][Le]=e.createFramebuffer()}else G.__webglFramebuffer[re]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)G.__webglFramebuffer[re]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(se)for(let re=0,Le=Y.length;re<Le;re++){const Ie=i.get(Y[re]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&De(C)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let re=0;re<Y.length;re++){const Le=Y[re];G.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[re]);const Ie=r.convert(Le.format,Le.colorSpace),ne=r.convert(Le.type),_e=_(Le.internalFormat,Ie,ne,Le.colorSpace,C.isXRRenderTarget===!0),Oe=Pe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,_e,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,G.__webglColorRenderbuffer[re])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),me(e.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let Le=0;Le<b.mipmaps.length;Le++)le(G.__webglFramebuffer[re][Le],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le);else le(G.__webglFramebuffer[re],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);h(b)&&u(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let re=0,Le=Y.length;re<Le;re++){const Ie=Y[re],ne=i.get(Ie);t.bindTexture(e.TEXTURE_2D,ne.__webglTexture),me(e.TEXTURE_2D,Ie),le(G.__webglFramebuffer,C,Ie,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,0),h(Ie)&&u(e.TEXTURE_2D)}t.unbindTexture()}else{let re=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(re,j.__webglTexture),me(re,b),b.mipmaps&&b.mipmaps.length>0)for(let Le=0;Le<b.mipmaps.length;Le++)le(G.__webglFramebuffer[Le],C,b,e.COLOR_ATTACHMENT0,re,Le);else le(G.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,re,0);h(b)&&u(re),t.unbindTexture()}C.depthBuffer&&Q(C)}function Re(C){const b=C.textures;for(let G=0,j=b.length;G<j;G++){const Y=b[G];if(h(Y)){const q=M(C),se=i.get(Y).__webglTexture;t.bindTexture(q,se),u(q),t.unbindTexture()}}}const Ae=[],U=[];function Ze(C){if(C.samples>0){if(De(C)===!1){const b=C.textures,G=C.width,j=C.height;let Y=e.COLOR_BUFFER_BIT;const q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(C),re=b.length>1;if(re)for(let Ie=0;Ie<b.length;Ie++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);const Le=C.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Ie=0;Ie<b.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[Ie]);const ne=i.get(b[Ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,G,j,0,0,G,j,Y,e.NEAREST),c===!0&&(Ae.length=0,U.length=0,Ae.push(e.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ae.push(q),U.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,U)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let Ie=0;Ie<b.length;Ie++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.RENDERBUFFER,se.__webglColorRenderbuffer[Ie]);const ne=i.get(b[Ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.TEXTURE_2D,ne,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Pe(C){return Math.min(o.maxSamples,C.samples)}function De(C){const b=i.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Me(C){const b=a.render.frame;p.get(C)!==b&&(p.set(C,b),C.update())}function je(C,b){const G=C.colorSpace,j=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Qt&&G!==Jn&&(Mt.getTransfer(G)===dt?(j!==Ln||Y!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(f.width=C.naturalWidth||C.width,f.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(f.width=C.displayWidth,f.height=C.displayHeight):(f.width=C.width,f.height=C.height),f}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=ae,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=le,this.useMultisampledRTT=De}function Rh(e,n){function t(i,o=Jn){let r;const a=Mt.getTransfer(o);if(i===ui)return e.UNSIGNED_BYTE;if(i===Xs)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ks)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Tl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===bl)return e.BYTE;if(i===Al)return e.SHORT;if(i===Co)return e.UNSIGNED_SHORT;if(i===Ys)return e.INT;if(i===qi)return e.UNSIGNED_INT;if(i===ni)return e.FLOAT;if(i===Bo)return e.HALF_FLOAT;if(i===Rl)return e.ALPHA;if(i===wl)return e.RGB;if(i===Ln)return e.RGBA;if(i===Br)return e.DEPTH_COMPONENT;if(i===Ro)return e.DEPTH_STENCIL;if(i===Cl)return e.RED;if(i===qs)return e.RED_INTEGER;if(i===yl)return e.RG;if(i===js)return e.RG_INTEGER;if(i===$s)return e.RGBA_INTEGER;if(i===Xo||i===Ko||i===Yo||i===qo)if(a===dt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ra||i===aa||i===sa||i===ca)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===la||i===fa||i===ua)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===la||i===fa)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ua)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===da||i===pa||i===ha||i===ma||i===ga||i===_a||i===va||i===xa||i===Ma||i===Sa||i===Ea||i===Ta||i===ba||i===Aa)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===da)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ha)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ma)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ga)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_a)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===va)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ma)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ea)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ta)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ba)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Aa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jo||i===Ra||i===wa)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===jo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pl||i===Ca||i===ya||i===Pa)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const wh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ch=`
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

}`;class yh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const o=new $i,r=n.properties.get(o);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new zn({vertexShader:wh,fragmentShader:Ch,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ph extends jc{constructor(n,t){super();const i=this;let o=null,r=1,a=null,s="local-floor",c=1,f=null,p=null,l=null,d=null,m=null,g=null;const v=new yh,h=t.getContextAttributes();let u=null,M=null;const _=[],x=[],A=new Lt;let w=null;const T=new ai;T.viewport=new Yt;const P=new ai;P.viewport=new Yt;const E=[T,P],S=new $c;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=_[$];return ee===void 0&&(ee=new Wo,_[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=_[$];return ee===void 0&&(ee=new Wo,_[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=_[$];return ee===void 0&&(ee=new Wo,_[$]=ee),ee.getHandSpace()};function D($){const ee=x.indexOf($.inputSource);if(ee===-1)return;const le=_[ee];le!==void 0&&(le.update($.inputSource,$.frame,f||a),le.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){o.removeEventListener("select",D),o.removeEventListener("selectstart",D),o.removeEventListener("selectend",D),o.removeEventListener("squeeze",D),o.removeEventListener("squeezestart",D),o.removeEventListener("squeezeend",D),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",I);for(let $=0;$<_.length;$++){const ee=x[$];ee!==null&&(x[$]=null,_[$].disconnect(ee))}R=null,L=null,v.reset(),n.setRenderTarget(u),m=null,d=null,l=null,o=null,M=null,ke.stop(),i.isPresenting=!1,n.setPixelRatio(w),n.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function($){f=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return l},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function($){if(o=$,o!==null){if(u=n.getRenderTarget(),o.addEventListener("select",D),o.addEventListener("selectstart",D),o.addEventListener("selectend",D),o.addEventListener("squeeze",D),o.addEventListener("squeezestart",D),o.addEventListener("squeezeend",D),o.addEventListener("end",N),o.addEventListener("inputsourceschange",I),h.xrCompatible!==!0&&await t.makeXRCompatible(),w=n.getPixelRatio(),n.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ie=null,xe=null;h.depth&&(xe=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=h.stencil?Ro:Br,ie=h.stencil?Yi:qi);const Q={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};l=new XRWebGLBinding(o,t),d=l.createProjectionLayer(Q),o.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),M=new fi(d.textureWidth,d.textureHeight,{format:Ln,type:ui,depthTexture:new Fs(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:h.stencil,colorSpace:n.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(o,t,le),o.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new fi(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:ui,colorSpace:n.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await o.requestReferenceSpace(s),ke.setContext(o),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I($){for(let ee=0;ee<$.removed.length;ee++){const le=$.removed[ee],ie=x.indexOf(le);ie>=0&&(x[ie]=null,_[ie].disconnect(le))}for(let ee=0;ee<$.added.length;ee++){const le=$.added[ee];let ie=x.indexOf(le);if(ie===-1){for(let Q=0;Q<_.length;Q++)if(Q>=x.length){x.push(le),ie=Q;break}else if(x[Q]===null){x[Q]=le,ie=Q;break}if(ie===-1)break}const xe=_[ie];xe&&xe.connect(le)}}const O=new ge,V=new ge;function F($,ee,le){O.setFromMatrixPosition(ee.matrixWorld),V.setFromMatrixPosition(le.matrixWorld);const ie=O.distanceTo(V),xe=ee.projectionMatrix.elements,Q=le.projectionMatrix.elements,ae=xe[14]/(xe[10]-1),Ve=xe[14]/(xe[10]+1),Re=(xe[9]+1)/xe[5],Ae=(xe[9]-1)/xe[5],U=(xe[8]-1)/xe[0],Ze=(Q[8]+1)/Q[0],Pe=ae*U,De=ae*Ze,Me=ie/(-U+Ze),je=Me*-U;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(je),$.translateZ(Me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),xe[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Te=ae+Me,C=Ve+Me,b=Pe-je,G=De+(ie-je),j=Re*Ve/C*Te,Y=Ae*Ve/C*Te;$.projectionMatrix.makePerspective(b,G,j,Y,Te,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function X($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(o===null)return;let ee=$.near,le=$.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(le=v.depthFar)),S.near=P.near=T.near=ee,S.far=P.far=T.far=le,(R!==S.near||L!==S.far)&&(o.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,L=S.far),T.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,S.layers.mask=T.layers.mask|P.layers.mask;const ie=$.parent,xe=S.cameras;X(S,ie);for(let Q=0;Q<xe.length;Q++)X(xe[Q],ie);xe.length===2?F(S,T,P):S.projectionMatrix.copy(T.projectionMatrix),te($,S,ie)};function te($,ee,le){le===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(le.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let ue=null;function me($,ee){if(p=ee.getViewerPose(f||a),g=ee,p!==null){const le=p.views;m!==null&&(n.setRenderTargetFramebuffer(M,m.framebuffer),n.setRenderTarget(M));let ie=!1;le.length!==S.cameras.length&&(S.cameras.length=0,ie=!0);for(let ae=0;ae<le.length;ae++){const Ve=le[ae];let Re=null;if(m!==null)Re=m.getViewport(Ve);else{const U=l.getViewSubImage(d,Ve);Re=U.viewport,ae===0&&(n.setRenderTargetTextures(M,U.colorTexture,U.depthStencilTexture),n.setRenderTarget(M))}let Ae=E[ae];Ae===void 0&&(Ae=new ai,Ae.layers.enable(ae),Ae.viewport=new Yt,E[ae]=Ae),Ae.matrix.fromArray(Ve.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ve.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Re.x,Re.y,Re.width,Re.height),ae===0&&(S.matrix.copy(Ae.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ie===!0&&S.cameras.push(Ae)}const xe=o.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&l){const ae=l.getDepthInformation(le[0]);ae&&ae.isValid&&ae.texture&&v.init(n,ae,o.renderState)}}for(let le=0;le<_.length;le++){const ie=x[le],xe=_[le];ie!==null&&xe!==void 0&&xe.update(ie,ee,f||a)}ue&&ue($,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const ke=new gc;ke.setAnimationLoop(me),this.setAnimationLoop=function($){ue=$},this.dispose=function(){}}}const Yn=new Hr,Lh=new mn;function Uh(e,n){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,Qs(e)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function o(h,u,M,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(h,u):u.isMeshToonMaterial?(r(h,u),l(h,u)):u.isMeshPhongMaterial?(r(h,u),p(h,u)):u.isMeshStandardMaterial?(r(h,u),d(h,u),u.isMeshPhysicalMaterial&&m(h,u,x)):u.isMeshMatcapMaterial?(r(h,u),g(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),v(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(a(h,u),u.isLineDashedMaterial&&s(h,u)):u.isPointsMaterial?c(h,u,M,_):u.isSpriteMaterial?f(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===Zt&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===Zt&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const M=n.get(u),_=M.envMap,x=M.envMapRotation;_&&(h.envMap.value=_,Yn.copy(x),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),h.envMapRotation.value.setFromMatrix4(Lh.makeRotationFromEuler(Yn)),h.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function a(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function s(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function c(h,u,M,_){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*M,h.scale.value=_*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function f(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function p(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function l(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function m(h,u,M){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Zt&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,u){u.matcap&&(h.matcap.value=u.matcap)}function v(h,u){const M=n.get(u).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Dh(e,n,t,i){let o={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const x=_.program;i.uniformBlockBinding(M,x)}function f(M,_){let x=o[M.id];x===void 0&&(g(M),x=p(M),o[M.id]=x,M.addEventListener("dispose",h));const A=_.program;i.updateUBOMapping(M,A);const w=n.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function p(M){const _=l();M.__bindingPointIndex=_;const x=e.createBuffer(),A=M.__size,w=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,A,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,x),x}function l(){for(let M=0;M<s;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=o[M.id],x=M.uniforms,A=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,T=x.length;w<T;w++){const P=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,S=P.length;E<S;E++){const R=P[E];if(m(R,w,E,A)===!0){const L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let I=0;I<D.length;I++){const O=D[I],V=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,L+N,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,N),N+=V.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(M,_,x,A){const w=M.value,T=_+"_"+x;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{const P=A[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(M){const _=M.uniforms;let x=0;const A=16;for(let T=0,P=_.length;T<P;T++){const E=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,R=E.length;S<R;S++){const L=E[S],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,I=D.length;N<I;N++){const O=D[N],V=v(O),F=x%A,X=F%V.boundary,te=F+X;x+=X,te!==0&&A-te<V.storage&&(x+=A-te),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=V.storage}}}const w=x%A;return w>0&&(x+=A-w),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function h(M){const _=M.target;_.removeEventListener("dispose",h);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),e.deleteBuffer(o[_.id]),delete o[_.id],delete r[_.id]}function u(){for(const M in o)e.deleteBuffer(o[M]);a=[],o={},r={}}return{bind:c,update:f,dispose:u}}class Ih{constructor(n={}){const{canvas:t=zc(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:d=!1}=n;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let h=null,u=null;const M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=In;let w=0,T=0,P=null,E=-1,S=null;const R=new Yt,L=new Yt;let D=null;const N=new we(0);let I=0,O=t.width,V=t.height,F=1,X=null,te=null;const ue=new Yt(0,0,O,V),me=new Yt(0,0,O,V);let ke=!1;const $=new Os;let ee=!1,le=!1;const ie=new mn,xe=new mn,Q=new ge,ae=new Yt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function Ae(){return P===null?F:1}let U=i;function Ze(y,H){return t.getContext(y,H)}try{const y={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wc}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const H="webgl2";if(U=Ze(H,y),U===null)throw Ze(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Pe,De,Me,je,Te,C,b,G,j,Y,q,se,re,Le,Ie,ne,_e,Oe,Ge,Se,$e,Ke,lt,B;function de(){Pe=new W0(U),Pe.init(),Ke=new Rh(U,Pe),De=new F0(U,Pe,n,Ke),Me=new bh(U,Pe),De.reverseDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),je=new Y0(U),Te=new uh,C=new Ah(U,Pe,Me,Te,De,Ke,je),b=new G0(x),G=new z0(x),j=new Jf(U),lt=new N0(U,j),Y=new X0(U,j,je,lt),q=new j0(U,Y,j,je),Ge=new q0(U,De,C),ne=new B0(Te),se=new fh(x,b,G,Pe,De,lt,ne),re=new Uh(x,Te),Le=new ph,Ie=new xh(Pe),Oe=new I0(x,b,G,Me,q,m,c),_e=new Eh(x,q,De),B=new Dh(U,je,De,Me),Se=new O0(U,Pe,je),$e=new K0(U,Pe,je),je.programs=se.programs,x.capabilities=De,x.extensions=Pe,x.properties=Te,x.renderLists=Le,x.shadowMap=_e,x.state=Me,x.info=je}de();const Z=new Ph(x,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=Pe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Pe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(y){y!==void 0&&(F=y,this.setSize(O,V,!1))},this.getSize=function(y){return y.set(O,V)},this.setSize=function(y,H,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=y,V=H,t.width=Math.floor(y*F),t.height=Math.floor(H*F),W===!0&&(t.style.width=y+"px",t.style.height=H+"px"),this.setViewport(0,0,y,H)},this.getDrawingBufferSize=function(y){return y.set(O*F,V*F).floor()},this.setDrawingBufferSize=function(y,H,W){O=y,V=H,F=W,t.width=Math.floor(y*W),t.height=Math.floor(H*W),this.setViewport(0,0,y,H)},this.getCurrentViewport=function(y){return y.copy(R)},this.getViewport=function(y){return y.copy(ue)},this.setViewport=function(y,H,W,K){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,H,W,K),Me.viewport(R.copy(ue).multiplyScalar(F).round())},this.getScissor=function(y){return y.copy(me)},this.setScissor=function(y,H,W,K){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,H,W,K),Me.scissor(L.copy(me).multiplyScalar(F).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(y){Me.setScissorTest(ke=y)},this.setOpaqueSort=function(y){X=y},this.setTransparentSort=function(y){te=y},this.getClearColor=function(y){return y.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(y=!0,H=!0,W=!0){let K=0;if(y){let k=!1;if(P!==null){const oe=P.texture.format;k=oe===$s||oe===js||oe===qs}if(k){const oe=P.texture.type,fe=oe===ui||oe===qi||oe===Co||oe===Yi||oe===Xs||oe===Ks,ve=Oe.getClearColor(),Ee=Oe.getClearAlpha(),He=ve.r,Fe=ve.g,Ce=ve.b;fe?(g[0]=He,g[1]=Fe,g[2]=Ce,g[3]=Ee,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=He,v[1]=Fe,v[2]=Ce,v[3]=Ee,U.clearBufferiv(U.COLOR,0,v))}else K|=U.COLOR_BUFFER_BIT}H&&(K|=U.DEPTH_BUFFER_BIT),W&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Oe.dispose(),Le.dispose(),Ie.dispose(),Te.dispose(),b.dispose(),G.dispose(),q.dispose(),lt.dispose(),B.dispose(),se.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Qr),Z.removeEventListener("sessionend",Jr),Wn.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const y=je.autoReset,H=_e.enabled,W=_e.autoUpdate,K=_e.needsUpdate,k=_e.type;de(),je.autoReset=y,_e.enabled=H,_e.autoUpdate=W,_e.needsUpdate=K,_e.type=k}function pe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ze(y){const H=y.target;H.removeEventListener("dispose",ze),_t(H)}function _t(y){Bt(y),Te.remove(y)}function Bt(y){const H=Te.get(y).programs;H!==void 0&&(H.forEach(function(W){se.releaseProgram(W)}),y.isShaderMaterial&&se.releaseShaderCache(y))}this.renderBufferDirect=function(y,H,W,K,k,oe){H===null&&(H=Ve);const fe=k.isMesh&&k.matrixWorld.determinant()<0,ve=Fc(y,H,W,K,k);Me.setMaterial(K,fe);let Ee=W.index,He=1;if(K.wireframe===!0){if(Ee=Y.getWireframeAttribute(W),Ee===void 0)return;He=2}const Fe=W.drawRange,Ce=W.attributes.position;let Qe=Fe.start*He,ot=(Fe.start+Fe.count)*He;oe!==null&&(Qe=Math.max(Qe,oe.start*He),ot=Math.min(ot,(oe.start+oe.count)*He)),Ee!==null?(Qe=Math.max(Qe,0),ot=Math.min(ot,Ee.count)):Ce!=null&&(Qe=Math.max(Qe,0),ot=Math.min(ot,Ce.count));const Rt=ot-Qe;if(Rt<0||Rt===1/0)return;lt.setup(k,K,ve,W,Ee);let vt,tt=Se;if(Ee!==null&&(vt=j.get(Ee),tt=$e,tt.setIndex(vt)),k.isMesh)K.wireframe===!0?(Me.setLineWidth(K.wireframeLinewidth*Ae()),tt.setMode(U.LINES)):tt.setMode(U.TRIANGLES);else if(k.isLine){let Ue=K.linewidth;Ue===void 0&&(Ue=1),Me.setLineWidth(Ue*Ae()),k.isLineSegments?tt.setMode(U.LINES):k.isLineLoop?tt.setMode(U.LINE_LOOP):tt.setMode(U.LINE_STRIP)}else k.isPoints?tt.setMode(U.POINTS):k.isSprite&&tt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)_o("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))tt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ue=k._multiDrawStarts,Nt=k._multiDrawCounts,rt=k._multiDrawCount,ln=Ee?j.get(Ee).bytesPerElement:1,hi=Te.get(K).currentProgram.getUniforms();for(let qt=0;qt<rt;qt++)hi.setValue(U,"_gl_DrawID",qt),tt.render(Ue[qt]/ln,Nt[qt])}else if(k.isInstancedMesh)tt.renderInstances(Qe,Rt,k.count);else if(W.isInstancedBufferGeometry){const Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nt=Math.min(W.instanceCount,Ue);tt.renderInstances(Qe,Rt,Nt)}else tt.render(Qe,Rt)};function at(y,H,W){y.transparent===!0&&y.side===yt&&y.forceSinglePass===!1?(y.side=Zt,y.needsUpdate=!0,to(y,H,W),y.side=Ai,y.needsUpdate=!0,to(y,H,W),y.side=yt):to(y,H,W)}this.compile=function(y,H,W=null){W===null&&(W=y),u=Ie.get(W),u.init(H),_.push(u),W.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),y!==W&&y.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();const K=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const oe=k.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){const ve=oe[fe];at(ve,W,k),K.add(ve)}else at(oe,W,k),K.add(oe)}),u=_.pop(),K},this.compileAsync=function(y,H,W=null){const K=this.compile(y,H,W);return new Promise(k=>{function oe(){if(K.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&K.delete(fe)}),K.size===0){k(y);return}setTimeout(oe,10)}Pe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let cn=null;function bn(y){cn&&cn(y)}function Qr(){Wn.stop()}function Jr(){Wn.start()}const Wn=new gc;Wn.setAnimationLoop(bn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(y){cn=y,Z.setAnimationLoop(y),y===null?Wn.stop():Wn.start()},Z.addEventListener("sessionstart",Qr),Z.addEventListener("sessionend",Jr),this.render=function(y,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,H,P),u=Ie.get(y,_.length),u.init(H),_.push(u),xe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(xe),le=this.localClippingEnabled,ee=ne.init(this.clippingPlanes,le),h=Le.get(y,M.length),h.init(),M.push(h),Z.enabled===!0&&Z.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&Vo(oe,H,-1/0,x.sortObjects)}Vo(y,H,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(X,te),Re=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Re&&Oe.addToRenderList(h,y),this.info.render.frame++,ee===!0&&ne.beginShadows();const W=u.state.shadowsArray;_e.render(W,y,H),ee===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=h.opaque,k=h.transmissive;if(u.setupLights(),H.isArrayCamera){const oe=H.cameras;if(k.length>0)for(let fe=0,ve=oe.length;fe<ve;fe++){const Ee=oe[fe];ta(K,k,y,Ee)}Re&&Oe.render(y);for(let fe=0,ve=oe.length;fe<ve;fe++){const Ee=oe[fe];ea(h,y,Ee,Ee.viewport)}}else k.length>0&&ta(K,k,y,H),Re&&Oe.render(y),ea(h,y,H);P!==null&&T===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(x,y,H),lt.resetDefaultState(),E=-1,S=null,_.pop(),_.length>0?(u=_[_.length-1],ee===!0&&ne.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function Vo(y,H,W,K){if(y.visible===!1)return;if(y.layers.test(H.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(H);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||$.intersectsSprite(y)){K&&ae.setFromMatrixPosition(y.matrixWorld).applyMatrix4(xe);const fe=q.update(y),ve=y.material;ve.visible&&h.push(y,fe,ve,W,ae.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||$.intersectsObject(y))){const fe=q.update(y),ve=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ae.copy(y.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ae.copy(fe.boundingSphere.center)),ae.applyMatrix4(y.matrixWorld).applyMatrix4(xe)),Array.isArray(ve)){const Ee=fe.groups;for(let He=0,Fe=Ee.length;He<Fe;He++){const Ce=Ee[He],Qe=ve[Ce.materialIndex];Qe&&Qe.visible&&h.push(y,fe,Qe,W,ae.z,Ce)}}else ve.visible&&h.push(y,fe,ve,W,ae.z,null)}}const oe=y.children;for(let fe=0,ve=oe.length;fe<ve;fe++)Vo(oe[fe],H,W,K)}function ea(y,H,W,K){const k=y.opaque,oe=y.transmissive,fe=y.transparent;u.setupLightsView(W),ee===!0&&ne.setGlobalState(x.clippingPlanes,W),K&&Me.viewport(R.copy(K)),k.length>0&&eo(k,H,W),oe.length>0&&eo(oe,H,W),fe.length>0&&eo(fe,H,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ta(y,H,W,K){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new fi(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Bo:ui,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const oe=u.state.transmissionRenderTarget[K.id],fe=K.viewport||R;oe.setSize(fe.z*x.transmissionResolutionScale,fe.w*x.transmissionResolutionScale);const ve=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(N),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Re&&Oe.render(W);const Ee=x.toneMapping;x.toneMapping=Gn;const He=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),ee===!0&&ne.setGlobalState(x.clippingPlanes,K),eo(y,W,K),C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ce=0,Qe=H.length;Ce<Qe;Ce++){const ot=H[Ce],Rt=ot.object,vt=ot.geometry,tt=ot.material,Ue=ot.group;if(tt.side===yt&&Rt.layers.test(K.layers)){const Nt=tt.side;tt.side=Zt,tt.needsUpdate=!0,na(Rt,W,K,vt,tt,Ue),tt.side=Nt,tt.needsUpdate=!0,Fe=!0}}Fe===!0&&(C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe))}x.setRenderTarget(ve),x.setClearColor(N,I),He!==void 0&&(K.viewport=He),x.toneMapping=Ee}function eo(y,H,W){const K=H.isScene===!0?H.overrideMaterial:null;for(let k=0,oe=y.length;k<oe;k++){const fe=y[k],ve=fe.object,Ee=fe.geometry,He=fe.group;let Fe=fe.material;Fe.allowOverride===!0&&K!==null&&(Fe=K),ve.layers.test(W.layers)&&na(ve,H,W,Ee,Fe,He)}}function na(y,H,W,K,k,oe){y.onBeforeRender(x,H,W,K,k,oe),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(x,H,W,K,y,oe),k.transparent===!0&&k.side===yt&&k.forceSinglePass===!1?(k.side=Zt,k.needsUpdate=!0,x.renderBufferDirect(W,H,K,k,y,oe),k.side=Ai,k.needsUpdate=!0,x.renderBufferDirect(W,H,K,k,y,oe),k.side=yt):x.renderBufferDirect(W,H,K,k,y,oe),y.onAfterRender(x,H,W,K,k,oe)}function to(y,H,W){H.isScene!==!0&&(H=Ve);const K=Te.get(y),k=u.state.lights,oe=u.state.shadowsArray,fe=k.state.version,ve=se.getParameters(y,k.state,oe,H,W),Ee=se.getProgramCacheKey(ve);let He=K.programs;K.environment=y.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(y.isMeshStandardMaterial?G:b).get(y.envMap||K.environment),K.envMapRotation=K.environment!==null&&y.envMap===null?H.environmentRotation:y.envMapRotation,He===void 0&&(y.addEventListener("dispose",ze),He=new Map,K.programs=He);let Fe=He.get(Ee);if(Fe!==void 0){if(K.currentProgram===Fe&&K.lightsStateVersion===fe)return oa(y,ve),Fe}else ve.uniforms=se.getUniforms(y),y.onBeforeCompile(ve,x),Fe=se.acquireProgram(ve,Ee),He.set(Ee,Fe),K.uniforms=ve.uniforms;const Ce=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ce.clippingPlanes=ne.uniform),oa(y,ve),K.needsLights=Gc(y),K.lightsStateVersion=fe,K.needsLights&&(Ce.ambientLightColor.value=k.state.ambient,Ce.lightProbe.value=k.state.probe,Ce.directionalLights.value=k.state.directional,Ce.directionalLightShadows.value=k.state.directionalShadow,Ce.spotLights.value=k.state.spot,Ce.spotLightShadows.value=k.state.spotShadow,Ce.rectAreaLights.value=k.state.rectArea,Ce.ltc_1.value=k.state.rectAreaLTC1,Ce.ltc_2.value=k.state.rectAreaLTC2,Ce.pointLights.value=k.state.point,Ce.pointLightShadows.value=k.state.pointShadow,Ce.hemisphereLights.value=k.state.hemi,Ce.directionalShadowMap.value=k.state.directionalShadowMap,Ce.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ce.spotShadowMap.value=k.state.spotShadowMap,Ce.spotLightMatrix.value=k.state.spotLightMatrix,Ce.spotLightMap.value=k.state.spotLightMap,Ce.pointShadowMap.value=k.state.pointShadowMap,Ce.pointShadowMatrix.value=k.state.pointShadowMatrix),K.currentProgram=Fe,K.uniformsList=null,Fe}function ia(y){if(y.uniformsList===null){const H=y.currentProgram.getUniforms();y.uniformsList=Mo.seqWithValue(H.seq,y.uniforms)}return y.uniformsList}function oa(y,H){const W=Te.get(y);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function Fc(y,H,W,K,k){H.isScene!==!0&&(H=Ve),C.resetTextureUnits();const oe=H.fog,fe=K.isMeshStandardMaterial?H.environment:null,ve=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qt,Ee=(K.isMeshStandardMaterial?G:b).get(K.envMap||fe),He=K.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Fe=!!W.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ce=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color;let Rt=Gn;K.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Rt=x.toneMapping);const vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,tt=vt!==void 0?vt.length:0,Ue=Te.get(K),Nt=u.state.lights;if(ee===!0&&(le===!0||y!==S)){const kt=y===S&&K.id===E;ne.setState(K,y,kt)}let rt=!1;K.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Nt.state.version||Ue.outputColorSpace!==ve||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==Ee||K.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==He||Ue.vertexTangents!==Fe||Ue.morphTargets!==Ce||Ue.morphNormals!==Qe||Ue.morphColors!==ot||Ue.toneMapping!==Rt||Ue.morphTargetsCount!==tt)&&(rt=!0):(rt=!0,Ue.__version=K.version);let ln=Ue.currentProgram;rt===!0&&(ln=to(K,H,k));let hi=!1,qt=!1,Ui=!1;const mt=ln.getUniforms(),Jt=Ue.uniforms;if(Me.useProgram(ln.program)&&(hi=!0,qt=!0,Ui=!0),K.id!==E&&(E=K.id,qt=!0),hi||S!==y){Me.buffers.depth.getReversed()?(ie.copy(y.projectionMatrix),Xc(ie),Kc(ie),mt.setValue(U,"projectionMatrix",ie)):mt.setValue(U,"projectionMatrix",y.projectionMatrix),mt.setValue(U,"viewMatrix",y.matrixWorldInverse);const Xt=mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(U,Q.setFromMatrixPosition(y.matrixWorld)),De.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&mt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,qt=!0,Ui=!0)}if(k.isSkinnedMesh){mt.setOptional(U,k,"bindMatrix"),mt.setOptional(U,k,"bindMatrixInverse");const kt=k.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),mt.setValue(U,"boneTexture",kt.boneTexture,C))}k.isBatchedMesh&&(mt.setOptional(U,k,"batchingTexture"),mt.setValue(U,"batchingTexture",k._matricesTexture,C),mt.setOptional(U,k,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",k._indirectTexture,C),mt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",k._colorsTexture,C));const en=W.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Ge.update(k,W,ln),(qt||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,mt.setValue(U,"receiveShadow",k.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Jt.envMap.value=Ee,Jt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Jt.envMapIntensity.value=H.environmentIntensity),qt&&(mt.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&Bc(Jt,Ui),oe&&K.fog===!0&&re.refreshFogUniforms(Jt,oe),re.refreshMaterialUniforms(Jt,K,F,V,u.state.transmissionRenderTarget[y.id]),Mo.upload(U,ia(Ue),Jt,C)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Mo.upload(U,ia(Ue),Jt,C),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&mt.setValue(U,"center",k.center),mt.setValue(U,"modelViewMatrix",k.modelViewMatrix),mt.setValue(U,"normalMatrix",k.normalMatrix),mt.setValue(U,"modelMatrix",k.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const kt=K.uniformsGroups;for(let Xt=0,zo=kt.length;Xt<zo;Xt++){const Xn=kt[Xt];B.update(Xn,ln),B.bind(Xn,ln)}}return ln}function Bc(y,H){y.ambientLightColor.needsUpdate=H,y.lightProbe.needsUpdate=H,y.directionalLights.needsUpdate=H,y.directionalLightShadows.needsUpdate=H,y.pointLights.needsUpdate=H,y.pointLightShadows.needsUpdate=H,y.spotLights.needsUpdate=H,y.spotLightShadows.needsUpdate=H,y.rectAreaLights.needsUpdate=H,y.hemisphereLights.needsUpdate=H}function Gc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,H,W){const K=Te.get(y);K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Te.get(y.texture).__webglTexture=H,Te.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:W,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,H){const W=Te.get(y);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};const Hc=U.createFramebuffer();this.setRenderTarget=function(y,H=0,W=0){P=y,w=H,T=W;let K=!0,k=null,oe=!1,fe=!1;if(y){const Ee=Te.get(y);if(Ee.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(Ee.__webglFramebuffer===void 0)C.setupRenderTarget(y);else if(Ee.__hasExternalTextures)C.rebindTextures(y,Te.get(y.texture).__webglTexture,Te.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ce=y.depthTexture;if(Ee.__boundDepthTexture!==Ce){if(Ce!==null&&Te.has(Ce)&&(y.width!==Ce.image.width||y.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(y)}}const He=y.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(fe=!0);const Fe=Te.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Fe[H])?k=Fe[H][W]:k=Fe[H],oe=!0):y.samples>0&&C.useMultisampledRTT(y)===!1?k=Te.get(y).__webglMultisampledFramebuffer:Array.isArray(Fe)?k=Fe[W]:k=Fe,R.copy(y.viewport),L.copy(y.scissor),D=y.scissorTest}else R.copy(ue).multiplyScalar(F).floor(),L.copy(me).multiplyScalar(F).floor(),D=ke;if(W!==0&&(k=Hc),Me.bindFramebuffer(U.FRAMEBUFFER,k)&&K&&Me.drawBuffers(y,k),Me.viewport(R),Me.scissor(L),Me.setScissorTest(D),oe){const Ee=Te.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,W)}else if(fe){const Ee=Te.get(y.texture),He=H;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.__webglTexture,W,He)}else if(y!==null&&W!==0){const Ee=Te.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(y,H,W,K,k,oe,fe){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve){Me.bindFramebuffer(U.FRAMEBUFFER,ve);try{const Ee=y.texture,He=Ee.format,Fe=Ee.type;if(!De.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=y.width-K&&W>=0&&W<=y.height-k&&U.readPixels(H,W,K,k,Ke.convert(He),Ke.convert(Fe),oe)}finally{const Ee=P!==null?Te.get(P).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(y,H,W,K,k,oe,fe){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve)if(H>=0&&H<=y.width-K&&W>=0&&W<=y.height-k){Me.bindFramebuffer(U.FRAMEBUFFER,ve);const Ee=y.texture,He=Ee.format,Fe=Ee.type;if(!De.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(H,W,K,k,Ke.convert(He),Ke.convert(Fe),0);const Qe=P!==null?Te.get(P).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Qe);const ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Yc(U,ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(Ce),U.deleteSync(ot),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,H=null,W=0){const K=Math.pow(2,-W),k=Math.floor(y.image.width*K),oe=Math.floor(y.image.height*K),fe=H!==null?H.x:0,ve=H!==null?H.y:0;C.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,fe,ve,k,oe),Me.unbindTexture()};const kc=U.createFramebuffer(),Vc=U.createFramebuffer();this.copyTextureToTexture=function(y,H,W=null,K=null,k=0,oe=null){oe===null&&(k!==0?(_o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=k,k=0):oe=0);let fe,ve,Ee,He,Fe,Ce,Qe,ot,Rt;const vt=y.isCompressedTexture?y.mipmaps[oe]:y.image;if(W!==null)fe=W.max.x-W.min.x,ve=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,Fe=W.min.y,Ce=W.isBox3?W.min.z:0;else{const en=Math.pow(2,-k);fe=Math.floor(vt.width*en),ve=Math.floor(vt.height*en),y.isDataArrayTexture?Ee=vt.depth:y.isData3DTexture?Ee=Math.floor(vt.depth*en):Ee=1,He=0,Fe=0,Ce=0}K!==null?(Qe=K.x,ot=K.y,Rt=K.z):(Qe=0,ot=0,Rt=0);const tt=Ke.convert(H.format),Ue=Ke.convert(H.type);let Nt;H.isData3DTexture?(C.setTexture3D(H,0),Nt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),Nt=U.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),Nt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const rt=U.getParameter(U.UNPACK_ROW_LENGTH),ln=U.getParameter(U.UNPACK_IMAGE_HEIGHT),hi=U.getParameter(U.UNPACK_SKIP_PIXELS),qt=U.getParameter(U.UNPACK_SKIP_ROWS),Ui=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,He),U.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ce);const mt=y.isDataArrayTexture||y.isData3DTexture,Jt=H.isDataArrayTexture||H.isData3DTexture;if(y.isDepthTexture){const en=Te.get(y),kt=Te.get(H),Xt=Te.get(en.__renderTarget),zo=Te.get(kt.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Xn=0;Xn<Ee;Xn++)mt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(y).__webglTexture,k,Ce+Xn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,oe,Rt+Xn)),U.blitFramebuffer(He,Fe,fe,ve,Qe,ot,fe,ve,U.DEPTH_BUFFER_BIT,U.NEAREST);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||Te.has(y)){const en=Te.get(y),kt=Te.get(H);Me.bindFramebuffer(U.READ_FRAMEBUFFER,kc),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vc);for(let Xt=0;Xt<Ee;Xt++)mt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,k,Ce+Xt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,k),Jt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.__webglTexture,oe,Rt+Xt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kt.__webglTexture,oe),k!==0?U.blitFramebuffer(He,Fe,fe,ve,Qe,ot,fe,ve,U.COLOR_BUFFER_BIT,U.NEAREST):Jt?U.copyTexSubImage3D(Nt,oe,Qe,ot,Rt+Xt,He,Fe,fe,ve):U.copyTexSubImage2D(Nt,oe,Qe,ot,He,Fe,fe,ve);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jt?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Nt,oe,Qe,ot,Rt,fe,ve,Ee,tt,Ue,vt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,oe,Qe,ot,Rt,fe,ve,Ee,tt,vt.data):U.texSubImage3D(Nt,oe,Qe,ot,Rt,fe,ve,Ee,tt,Ue,vt):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,Qe,ot,fe,ve,tt,Ue,vt.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,Qe,ot,vt.width,vt.height,tt,vt.data):U.texSubImage2D(U.TEXTURE_2D,oe,Qe,ot,fe,ve,tt,Ue,vt);U.pixelStorei(U.UNPACK_ROW_LENGTH,rt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ln),U.pixelStorei(U.UNPACK_SKIP_PIXELS,hi),U.pixelStorei(U.UNPACK_SKIP_ROWS,qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ui),oe===0&&H.generateMipmaps&&U.generateMipmap(Nt),Me.unbindTexture()},this.copyTextureToTexture3D=function(y,H,W=null,K=null,k=0){return _o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,H,W,K,k)},this.initRenderTarget=function(y){Te.get(y).__webglFramebuffer===void 0&&C.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?C.setTextureCube(y,0):y.isData3DTexture?C.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?C.setTexture2DArray(y,0):C.setTexture2D(y,0),Me.unbindTexture()},this.resetState=function(){w=0,T=0,P=null,Me.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Mt._getUnpackColorSpace()}}let So=71979;function gi(e){So=e}function z(e=0,n=1){return So=Math.imul(So,1664525)+1013904223>>>0,e+(n-e)*So/4294967296}const Wt=e=>e[Math.floor(z(0,e.length))],ye=Math.PI,on=ye*2,Xe=Math.sin,Ye=Math.cos;function _n(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const o=i.getContext("2d");t(o,e,n);const r=new rf(i);return r.colorSpace=In,r.anisotropy=4,r}const Nh=new tc,Uo=[],Sc=[];function Ft(e){let n;Uo.push(new Promise(i=>n=i));const t=Nh.load("./../assets/"+e+".webp",n,void 0,()=>{Sc.push(e);const i=document.createElement("canvas");i.width=i.height=1;const o=i.getContext("2d");o.fillStyle="#ccc",o.fillRect(0,0,1,1),t.image=i,t.needsUpdate=!0,n()});return t.colorSpace=In,t.anisotropy=4,t.wrapS=t.wrapT=ji,t}const gt={};function At(e,n={},t=!1){const i=t?Ht:Vr;return gt[e]=new i({side:yt,vertexColors:!0,...n})}At("solid");At("cement",{map:Ft("beton")});At("litter",{map:Ft("serasah")});const Ec=Ft("pematang");Ec.anisotropy=1;At("verge",{map:Ec,alphaTest:.46},!0);At("teras",{map:Ft("teras")});for(const[e,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const t=e==="meadow"?gt.fronds.map:Ft(n);t.anisotropy=1,At(e,{map:t,alphaTest:e==="meadow"?.72:.52},e==="meadow")}function Vn(e,n,t,i,o,r,a,s="#fff"){const c=a%2*.5,f=a<2?.5:0,p=c+.006,l=c+.494,d=f+.006,m=f+.494;e.face([n-o/2,t,i],[n+o/2,t,i],[n+o/2,t+r,i],[n-o/2,t+r,i],s,a===1?"windows":"teras",null,[[p,d],[l,d],[l,m],[p,m]])}function ht(e,n,t,i,o,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(o/(a?1.44:3.3))),f=a?0:.5;for(let p=0;p<c;p++){const l=n+o*(p/c-.5),d=l+o/c,m=f+(p%2?.494:.006),g=f+(p%2?.006:.494),v=.006+Math.min(.488,r*(a?.32:.135)),h=be(s,.61);e.face([l,t,i],[d,t,i],[d,t+r,i],[l,t+r,i],[h,h,s,s],"teras",null,[[m,.006],[g,.006],[g,v],[m,v]])}}At("leaf");At("vehicle");At("grass",{map:Ft("grass_ground")});At("windows",{map:gt.teras.map,emissiveMap:gt.teras.map});At("bulbs",{},!0);At("pools",{map:_n(96,96,(e,n,t)=>{const i=e.createRadialGradient(48,48,1,48,48,48);i.addColorStop(0,"rgba(255,191,110,.73)"),i.addColorStop(.44,"rgba(255,159,76,.36)"),i.addColorStop(1,"rgba(254,171,78,0)"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1,blending:yo,opacity:0},!0);const Tc=Ft("worn_asphalt_nor_gl"),bc=Ft("worn_asphalt_rough");Tc.colorSpace=bc.colorSpace=Jn;const dn={sheet:{value:null},mirrorProjection:{value:new mn},reflection:{value:0},water:{value:0},rainClock:{value:new Lt},haze:{value:new we},aggregate:{value:Ft("worn_asphalt")}},Ac=gt.asphalt=new pi({map:Ft("aerial_asphalt_01"),normalMap:Tc,normalScale:new Lt(.52,.52),roughnessMap:bc,roughness:1,vertexColors:!0,side:yt});Ac.map.anisotropy=8;Ac.onBeforeCompile=e=>{Object.assign(e.uniforms,dn),e.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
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
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.184,.158,.126)*vColor.rgb,.22);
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
 `)};function Kr(e,n,t,i=5.86){e.bulb(n,i,t,.264,.076,.145,"#fff7d6","bulbs",0),e.face([n-4.9,.061,t+5.4],[n+4.9,.061,t+5.4],[n+4.9,.061,t-5.4],[n-4.9,.061,t-5.4],"#fff","pools"),Yr.push([...e.xz(n,t),i])}const Yr=[];At("gravel",{map:Ft("brown_mud_dry")});At("roof",{map:Ft("roof_tiles")});At("palm",{map:Ft("palm_tree_bark")});At("shadow",{map:_n(128,128,(e,n,t)=>{const i=e.createRadialGradient(64,64,3,64,64,64);i.addColorStop(0,"#1b1720b0"),i.addColorStop(.55,"#1b17204a"),i.addColorStop(1,"#1b172000"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1},!0);const rr=new Map;function be(e,n=1){if(typeof e!="string")return n===1?e:e.map(i=>i*n);rr.has(e)||rr.set(e,new we(e).toArray());const t=rr.get(e);return n===1?t:[t[0]*n,t[1]*n,t[2]*n]}const Wi=new Pi,Oh=new nc(1,0),Fh=new nc(1,1),Bh=(()=>{const e=Wi.attributes.position,n=Wi.attributes.normal,t=Array.from(Wi.index.array),i=[],o=[];for(let a=0;a<24;a++){const s=new ge().fromBufferAttribute(e,a),c=new ge().fromBufferAttribute(n,a),f=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(o[f]??=[]).push(a),i.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const f=i[a],p=i[s].clone().sub(f),l=i[c].clone().sub(f);p.cross(l).dot(f)<0?t.push(a,c,s):t.push(a,s,c)}for(let a=0;a<8;a++){r(...o[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>o[m].filter(g=>!n.getComponent(g,s)),[f,p]=c(a),[l,d]=c(a|1<<s);r(f,p,d),r(f,d,l)}}return t})(),ii=[],Xi=new Map;function qn(e){for(const[n,t]of Xi){const i=new sn;i.setAttribute("position",new Dn(t.v,3)),i.setAttribute("color",new Dn(t.col,3)),i.setAttribute("uv",new Dn(t.uv,2)),i.setIndex(t.i),i.computeVertexNormals(),i.computeBoundingSphere();const o=new ct(i,gt[t.name]);o.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(t.name),o.receiveShadow=!0,o.name=t.name,o.matrixAutoUpdate=!1,e.add(o),ii.push([o,t.name]),Xi.delete(n)}}function Ii(e,n,t){const i=e==="verge"||e==="litter"?23:e==="far"?999:Math.abs(n)>125||Math.abs(t)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(e)?21:73,o=e+Math.floor(n/i+.5)+"_"+Math.floor(t/i+.5);return Xi.has(o)||Xi.set(o,{name:e,v:[],col:[],uv:[],i:[]}),Xi.get(o)}class et{constructor(n=0,t=0,i=0){this.x=n,this.z=t,this.yaw=i,this.c=Ye(i),this.s=Xe(i)}xz(n,t){return[this.x+n*this.c+t*this.s,this.z+t*this.c-n*this.s]}at(n,t,i=0){const o=new et(...this.xz(n,t),this.yaw+i);return o.level=this.level,o}levelHouse(n,t,i){this.level=bt(this.x,this.z);for(const o of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,bt(...this.xz(o*n/2,r*t/2))-i+.16)}block(n,t,i,o,r=4){of(...this.xz(n,t),i,o,this.yaw,r)}vertex(n,t,i,o,r,a,s){const c=this.x+t*this.c+o*this.s,f=this.z+o*this.c-t*this.s,p=this.level!==void 0&&!["shadow","gravel"].includes(n.name),l=p&&i>.009?this.level:bt(c,f)-(p?.07:0);n.v.push(c,i+l,f),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,t,i,o,r,a="solid",s=[1,1],c){const f=Ii(a,...this.xz(n[0],n[2])),p=f.v.length/3,[l,d]=s||[1,1],m=c||[[0,0],[l,0],[l,d],[0,d]],g=Array.isArray(r)&&typeof r[0]!="number",v=o?[n,t,i,o]:[n,t,i];for(let h=0;h<v.length;h++){const u=v[h];this.vertex(f,u[0],u[1],u[2],be(g?r[h]:r),m[h][0],m[h][1])}f.i.push(p,p+1,p+2),o&&f.i.push(p,p+2,p+3)}plane(n,t,i,o,r,a,s="solid",c){this.face([n-o/2,t-r/2,i],[n+o/2,t-r/2,i],[n+o/2,t+r/2,i],[n-o/2,t+r/2,i],a,s,c)}ground(n,t,i,o,r,a="solid",s=.012,c=1){this.face([n-i/2,s,t+o/2],[n+i/2,s,t+o/2],[n+i/2,s,t-o/2],[n-i/2,s,t-o/2],r,a,[i/c,o/c])}ao(n,t,i,o,r=.038){this.ground(n,t,i,o,"#ffffff","shadow",r,1),Ii("shadow",...this.xz(n-i/2,t+o/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,t,i,o,r,a,s,c="solid",f=1){const p=Ii(c,...this.xz(n,i)),l=p.v.length/3,d=Wi.attributes,m=Math.min(o,r,a),g=Math.abs(this.x)<132&&Math.abs(this.z)<142,v=m>.018&&(g||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,h=be(s),u=be(h,t<=r*.52?.64:.91);for(let M=0;M<24;M++){const _=d.position.getX(M),x=d.position.getY(M),A=d.position.getZ(M);this.vertex(p,n+_*(o-(M<8?0:2*v)),t+x*(r-(M>=8&&M<16?0:2*v)),i+A*(a-(M>=16?0:2*v)),x<0?u:h,d.uv.getX(M)*(M<8?a:o)/f,d.uv.getY(M)*(M>=8&&M<16?a:r)/f)}for(const M of v?Bh:Wi.index.array)p.i.push(l+M)}bulb(n,t,i,o,r,a,s,c="leaf",f=.08){const p=Ii(c,...this.xz(n,i)),l=(Math.max(o,r,a)>.067&&Math.hypot(this.x+n,this.z+i)<102?Fh:Oh).attributes.position,d=p.v.length/3,m=be(s),g=z(-1,1);for(let v=0;v<l.count;v++){const h=l.getX(v),u=l.getY(v),M=l.getZ(v),_=1+f*Xe(21*h-56*u+93*M+5*g);this.vertex(p,n+h*o*_,t+u*r*_,i+M*a*_,be(m,.87+.28*u+.06*_),h,u),p.i.push(d+v)}}rod(n,t,i,o,r,a=6,s="solid",c=1){a>=5&&Math.max(i,o)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(i,o)>.085?14:10));const f=new ge(t[0]-n[0],t[1]-n[1],t[2]-n[2]).normalize(),p=new ge(Math.abs(f.x)<.8?1:0,Math.abs(f.x)<.8?0:1,0).cross(f).normalize(),l=new ge().crossVectors(f,p),d=Ii(s,...this.xz(n[0],n[2])),m=d.v.length/3,g=be(r),v=be(g,.86);for(let h=0;h<=a;h++){const u=Ye(on*h/a),M=Xe(on*h/a),_=u*p.x+M*l.x,x=u*p.y+M*l.y,A=u*p.z+M*l.z;this.vertex(d,n[0]+_*i,n[1]+x*i,n[2]+A*i,v,h/a,0),this.vertex(d,t[0]+_*o,t[1]+x*o,t[2]+A*o,g,h/a,c);let w=m+h*2;h<a&&d.i.push(w,w+2,w+1,w+2,w+3,w+1)}}post(n,t,i,o,r,a=7,s="solid"){this.rod([n,0,t],[n,o,t],i,i*.88,r,a,s,Math.max(o/3,1))}}const Be=new et;function Gh(e,n,t,i,o=3,r=null){const a=_n(1024,Math.round(1024/o),(s,c,f)=>{s.fillStyle=t,s.fillRect(0,0,c,f),s.strokeStyle=i,s.lineWidth=5,s.strokeRect(12,12,c-24,f-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=i;for(const[p,l,d,m]of n)s.fillStyle=m||i,s.font="bold "+Math.round(f*d)+"px sans-serif",s.fillText(p,c/2,f*l,c*.91);r&&r(s,c,f)});return At(e,{map:a}),e}const{sin:xt,cos:vi,PI:so,hypot:_s}=Math,Eo=new Map,yr=[],Ci=4,qr=(e,n)=>e*4096+n;function Hh(e,n,t,i,o){const r=qr(Math.floor(e/Ci),Math.floor(n/Ci));Eo.has(r)||Eo.set(r,[]),Eo.get(r).push({x:e,z:n,h:t,red:i,base:o})}function Rc(e,n,t,i,o){yr.push({x:e,z:n,h:t,kind:i,span:o})}function wc(e){let n=e|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const kh=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(e=>new we(e));class Cc{constructor(n){this.rand=wc(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,t,i,o,r,a,s,c){const f=kh[o];this.xyz.push(n,t,i),this.uv.push(a,s),this.rgb.push(f.r*r,f.g*r,f.b*r),this.flex.push(c)}blade(n,t,i,o,r,a,s,c,f,p,l,d=0,m=1){const g=xt(o),v=vi(o),h=(this.rand()-.5)*r*.22,u=l?3:2,M=(this.rand()-.5)*.79;for(let _=0;_<=p;_++){const x=_/p,A=r*x,w=h*x*x,T=a*(l?.05+.95*xt(so*(.015+.975*x))**.64:.055+.945*(1-x*x)),P=t+s*x-c*x*x,E=m*(.43+.62*x+.19*xt(x*so)),S=d+.32*x*(Math.abs(s)+r)*(.37+.63*x),R=this.flex.length;for(let L=0;L<u;L++){const D=2*L/(u-1)-1,N=w+T*D;if(this.vertex(n+g*A+v*N,P+T*(D*M-.24*Math.abs(D)*l),i+v*A-g*N,f,E*(D===0?1.28:D>0?.89:1.03),L/(u-1),x,S),_&&L){const I=R+L;this.ix.push(I-u-1,I-1,I,I-u-1,I,I-u)}}}}grass(n,t,i,o,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),f=.65+.46*a();for(let p=0;p<r;p++){const l=s+p*2.399+a()*.32,d=o*(.51+.65*a()),m=.05+.22*a(),g=a()<.055?12:(c+p)%8;this.blade(n+xt(l)*m*o,t-.012,i+vi(l)*m*o,l,d*(.13+.64*a()),.004+.011*a(),d*(.98+.31*a()),d*(.13+.57*a()),g,3,!1,0,f)}}bush(n,t,i,o,r){const a=this.rand,s=5+(o>.9?2:0);for(let c=0;c<s;c++){const f=c*2.4+xt(n+i)*3,p=o*(.17+.31*a()),l=o*(.57+.45*a()),d=o*(.14+.12*a());this.blade(n,t,i,f,p,.009*o,l,0,12,2,!1);for(let m=0;m<6;m++){const g=.28+m*.142,v=n+xt(f)*p*g,h=t+l*g,u=i+vi(f)*p*g,M=f+(m%2?-1:1)*(.29+a()*1.26),_=d*(.58+a()*.63);this.blade(v,h,u,M,_,_*(.135+a()*.17),_*(.45+.76*a()),_*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*g*(p+l),.7+.39*g)}}}banana(n){const t=this.rand,i=n*.57;for(let o=0;o<8;o++){const r=o*2.399+t()*.5,a=o/7,s=n*(.21+.27*a)*(.85+.26*t()),c=n*(.45+.23*t()),f=n*(.09+.73*a),p=o===7?12:o<3?3:[10,6,7,17][Math.floor(4*t())],l=n*(.05+.029*t()),d=i-.14*a,m=xt(r),g=vi(r);for(const v of[-1,1]){let h=-1;const u=18;for(let M=0;M<=u;M++){const _=M/u,x=.68+.46*_,A=l*(.04+.96*xt(_*so)**.57)*(.94+.09*t()),w=s*_*m,T=s*_*g,P=d+c*_-f*_*_,E=_*s*.55,S=this.flex.length;this.vertex(w,P,T,p,x*1.37,.5,_,E);const R=M>3&&M<u-1&&t()<.22,L=v*A*(R?.22:1);this.vertex(w+g*L+.03*m,P-.22*A+v*A*.31*xt(_*4+o)+.014*xt(7*M),T-m*L+.03*g,p,x*(v>0?.78:.99),v>0?1:0,_,E),h>=0&&this.ix.push(h,S,S+1,S+1,h+1,h),h=S}}this.blade(0,d+.004,0,r,s,.013,c,f,11,16,!1,0,1.06)}for(let o=0;o<6;o++)this.blade(0,-.074,0,o*1.047,.06,.084,i+.12,0,o%2?12:7,3,!1,0,.72)}palm(n,t){const i=this.rand;for(let o=0;o<12;o++){const r=o*2.399+.45*i(),a=o/11,s=t*(.3+i()*.18),c=s*(.63+.7*a),f=s*(1.31-.77*a),p=o===11?12:Math.floor(7*i());this.blade(0,n,0,r,s,.057,f,c,5,12,!1);for(let l=1;l<=18;l++){const d=l/19,m=xt(r)*s*d,g=vi(r)*s*d,v=n+f*d-c*d*d,h=s*(.087+.155*xt(so*d))*(.82+.26*i());for(const u of[-1,1])this.blade(m,v,g,r+u*(1.19-.72*d),h,.036+.022*i(),.058,h*(.66+.33*i()),p,3,!1,d*s*.78,.62+.39*i())}}}geometry(){const n=new sn;for(const[t,i,o]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(t,new Dn(i,o));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function Vh(e,n,t){const i=e*Ci,o=n*Ci,r=new Cc(Math.imul(e,10939)^Math.imul(n,19081)^29317),a=r.rand,s=Pt(i+2,o+2);if(s>7||s<-3)return;const c=bt(i,o);for(const f of Eo.get(qr(e,n))||[])r.bush(f.x-i,bt(f.x,f.z)-c+Math.max(-.045,f.base-.13),f.z-o,f.h,f.red);for(let f=0;f<109;f++){const p=Math.abs(o)<104&&Math.abs(i-Ne(o))<12,l=p?(f%11+.5)*4/11:a()*4,d=p?(Math.floor(f/11)+.5)*.4:a()*4,m=i+l,g=o+d;if(af(m,g))continue;const v=Pt(m,g);if(v<.335||v>3.4||Hn(m,g)<-.026||wt(m,g,.08)||v<1.5&&sf(m,g)||Number.isFinite(cf(m,g)))continue;const h=.52+.21*xt(2.75*m+1.2*g)+.18*vi(g*4.3-m)+.19*xt(g*7-m*3);if(h<.23||v>1.8&&a()>.33)continue;const u=(.07+h*.29)*Ct(v/.62,.47,1),M=zt(m,g)-c;if(r.grass(l,M,d,u,t?8:5),h>.64&&a()>.74)for(let _=0;_<5;_++)r.blade(l,M,d,_*2.4,u*.98,.025+.024*a(),u*1.11,u*(.45+.52*a()),_%2?8:10,4,!0)}if(r.ix.length)return{x:i,y:c,z:o,flora:r}}function zh(e,n){const t=new Sn;e.add(t);const i=_n(256,512,(v,h,u)=>{const M=wc(82),_=v.createImageData(h,u);for(let x=0;x<u;x++)for(let A=0;A<h;A++){const w=(A-128)/128,T=Math.abs(w),P=x/512,E=xt(451*P+71*T+1.7*xt(57*P)+2*xt(5*T)),S=(P*23+T*1.74+.12*xt(39*P)+.2*T*T)%1,R=Math.max(0,1-T*49),L=218+7*E+10*xt(58*P+28*T)+M()*13+(S<.093?19:0)-23*T**3-9*xt(T*13+P*51),D=(x*h+A)*4;_.data[D]=L+R*56,_.data[D+1]=L+6+R*38,_.data[D+2]=L-5+R*19,_.data[D+3]=255}v.putImageData(_,0,0)}),o=new pi({side:yt,map:i,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new ge},c=`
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
    `)};const p=new zs({depthPacking:Ws});p.onBeforeCompile=f;const l=new Map;function d(v,h,u=!1){if(!v){l.set(h,null);return}const{x:M,y:_,z:x,flora:A}=v,w=A.geometry(),T=new ct(w,o);T.name="botany",T.receiveShadow=!0,T.castShadow=u,u&&T.layers.enable(1),T.customDepthMaterial=p,T.position.set(M,_,x),t.add(T),T.userData.rest=n?null:w.attributes.position.array.slice(),T.userData.crown=u,l.set(h,T)}let m="",g=-1;return(v,h,u,M)=>{const _=Math.floor(v.x/Ci),x=Math.floor(v.z/Ci),A=_+"/"+x+"/"+M;if(A!==m){m=A;const w=new Set,T=n?M==="Rendah"?3:M==="Sedang"?4:5:2;for(let P=_-T;P<=_+T;P++)for(let E=x-T;E<=x+T;E++){if((P-_)**2+(E-x)**2>(T+.55)**2)continue;const S=qr(P,E)+"/"+M;w.add(S),l.has(S)||d(Vh(P,E,!!n&&M!=="Rendah"),S)}for(let P=0;P<yr.length;P++){const{x:E,z:S,h:R,kind:L,span:D}=yr[P];if(_s(E-v.x,S-v.z)>(n?52:28))continue;const N="c"+P;if(w.add(N),!l.has(N)){const I=new Cc(4201+P*17);L==="palm"?I.palm(R,D):I.banana(R),d({x:E,z:S,y:bt(E,S),flora:I},N,!0)}}for(const[P,E]of l)w.has(P)||(E&&(t.remove(E),E.geometry.dispose()),l.delete(P))}if(r.value=.12+.52*u.wind,a.value=h,s.value.set(v.x,v.y??zt(v.x,v.z),v.z),o.roughness=.82-.34*u.water,!(n||h-g<1/24)){g=h;for(const w of t.children){const T=w.geometry,P=T.attributes.position.array,E=w.userData.rest,S=T.attributes.flex.array,R=w.position.x,L=w.position.z,D=_s(R+2-v.x,L+2-v.z);if(w.visible=D<(w.userData.crown?21:8.4),!w.visible||D>14)continue;const N=h*(1.24+r.value)+R*.78+L*.36,I=r.value*(.66*xt(N)+.19*xt(N*2.13));for(let O=0,V=0;V<P.length;V+=3,O++){const F=S[O]*I,X=R+E[V]-v.x,te=L+E[V+2]-v.z,ue=w.userData.crown?0:Math.max(0,1-3.4*(X*X+te*te))*Math.min(1,S[O]*4);P[V]=E[V]+F*.66+X*ue,P[V+1]=E[V+1]-.11*ue-.14*Math.abs(F),P[V+2]=E[V+2]+F*.25+te*ue}}}}}const Ni=new ge;function tn(e,n,t,i,o,r){const a=2*Math.PI*o/4,s=Math.max(r-2*o,0),c=Math.PI/4;Ni.copy(n),Ni[i]=0,Ni.normalize();const f=.5*a/(a+s),p=1-Ni.angleTo(e)/c;return Math.sign(Ni[t])===1?p*f:s/(a+s)+f+f*(1-p)}class Wh extends Pi{constructor(n=1,t=1,i=1,o=2,r=.1){if(o=o*2+1,r=Math.min(n/2,t/2,i/2,r),super(1,1,1,o,o,o),o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new ge,c=new ge,f=new ge(n,t,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,l=this.attributes.normal.array,d=this.attributes.uv.array,m=p.length/6,g=new ge,v=.5/o;for(let h=0,u=0;h<p.length;h+=3,u+=2)switch(s.fromArray(p,h),c.copy(s),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),p[h+0]=f.x*Math.sign(s.x)+c.x*r,p[h+1]=f.y*Math.sign(s.y)+c.y*r,p[h+2]=f.z*Math.sign(s.z)+c.z*r,l[h+0]=c.x,l[h+1]=c.y,l[h+2]=c.z,Math.floor(h/m)){case 0:g.set(1,0,0),d[u+0]=tn(g,c,"z","y",r,i),d[u+1]=1-tn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[u+0]=1-tn(g,c,"z","y",r,i),d[u+1]=1-tn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[u+0]=1-tn(g,c,"x","z",r,n),d[u+1]=tn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),d[u+0]=1-tn(g,c,"x","z",r,n),d[u+1]=1-tn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),d[u+0]=1-tn(g,c,"x","y",r,n),d[u+1]=1-tn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[u+0]=tn(g,c,"x","y",r,n),d[u+1]=1-tn(g,c,"y","x",r,t);break}}}function jr(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),r={},a={},s=e[0].morphTargetsRelative,c=new sn;let f=0;for(let p=0;p<e.length;++p){const l=e[p];let d=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(l.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(l.morphAttributes[m])}if(n){let m;if(t)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,m,p),f+=m}}if(t){let p=0;const l=[];for(let d=0;d<e.length;++d){const m=e[d].index;for(let g=0;g<m.count;++g)l.push(m.getX(g)+p);p+=e[d].attributes.position.count}c.setIndex(l)}for(const p in r){const l=vs(r[p]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,l)}for(const p in a){const l=a[p][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let d=0;d<l;++d){const m=[];for(let v=0;v<a[p].length;++v)m.push(a[p][v][d]);const g=vs(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(g)}}return c}function vs(e){let n,t,i,o=-1,r=0;for(let f=0;f<e.length;++f){const p=e[f];if(n===void 0&&(n=p.array.constructor),n!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=p.gpuType),o!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*t}const a=new n(r),s=new rn(a,t,i);let c=0;for(let f=0;f<e.length;++f){const p=e[f];if(p.isInterleavedBufferAttribute){const l=c/t;for(let d=0,m=p.count;d<m;d++)for(let g=0;g<t;g++){const v=p.getComponent(d,g);s.setComponent(d+l,g,v)}}else a.set(p.array,c);c+=p.count*t}return o!==void 0&&(s.gpuType=o),s}function X1(e){let n=0;for(const i in e.attributes){const o=e.getAttribute(i);n+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}const t=e.getIndex();return n+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,n}function xs(e,n){if(n===lf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Tr||n===ic){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,o=[];if(n===Tr)for(let a=1;a<=i;a++)o.push(t.getX(0)),o.push(t.getX(a)),o.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(o.push(t.getX(a)),o.push(t.getX(a+1)),o.push(t.getX(a+2))):(o.push(t.getX(a+2)),o.push(t.getX(a+1)),o.push(t.getX(a)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(o),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const{PI:yn,sin:Et,cos:Hi,hypot:Pr}=Math,Si=(e,n=0,t=0,i=0)=>{const o=new Sn;return e.add(o),o.position.set(n,t,i),o},$t=(e,n=.7,t=0)=>new pi({color:e,roughness:n,metalness:t}),Do=e=>new Ht({color:e}),pt=(e,n,t,i=0,o=0,r=0)=>{const a=new ct(n,t);return e.add(a),a.position.set(i,o,r),a.receiveShadow=!t.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function It(e,n,t,i,o,r,a,s,c=.025){return pt(e,new Wh(r,a,s,1,c),n,t,i,o)}function $r(e,n,t){const i=pt(e,new gn(n,t),gt.shadow,0,.017,0);return i.rotation.x=-yn/2,i}function Xh(e){const n=Si(e),t=Si(n),i=[],o=$t(6589324,.28,.31),r=$t(2308420,.18,.28),a=$t(1383456),s=$t(1118998,.94),c=$t(13949143,.31,.59),f=Do(16772027),p=Do(14953234);function l(h,u){const M=[],_=[];h.forEach(([w,T,P,E],S)=>{for(let R=0;R<24;R++){const L=R*yn*2/24,D=Math.sign(Et(L))*Math.abs(Et(L))**.42;M.push(T*(1-.12*Math.max(D,0))*Math.sign(Hi(L))*Math.abs(Hi(L))**.36,(P+E+(E-P)*D)/2,w);const N=24*S+R,I=S*24+(R+1)%24;S&&_.push(N-24,I-24,N,N,I-24,I),S===0&&R>=2&&_.push(0,R,R-1),S===h.length-1&&R>=2&&_.push(S*24,N-1,N)}});const A=new sn;A.setAttribute("position",new Dn(M,3)),A.setIndex(_),A.computeVertexNormals(),u.side=yt,pt(t,A,u)}l([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],o),l([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),l([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],o),It(t,a,0,.497,2.008,1.22,.252,.103,.046),It(t,c,0,.6,2.064,1.13,.019,.012),It(t,a,0,.34,-1.99,1.46,.096,.11);for(const h of[-2.063,2.074])It(t,c,0,.476,h,.424,.13,.012);for(const h of[-1,1]){It(t,f,h*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*h,It(t,p,h*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*h,It(t,r,h*.849,.965,.759,.229,.11,.164,.052),It(t,a,h*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*h,It(t,o,h*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,It(t,o,h*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const u of[-.94,-.232])It(t,c,h*.818,.81,u,.043,.038,.16);for(const u of[-1.285,1.27]){const M=Si(n,.792*h,.323,u),_=Si(M),x=pt(_,new Qi(.253,.072,8,26),s);x.rotation.y=yn/2,pt(_,new wi(.209,.209,.152,22),a).rotation.z=yn/2;const A=pt(_,new Qi(.183,.013,6,22),c,.091*h,0,0);A.rotation.y=yn/2;const w=Array.from({length:6},(T,P)=>new Pi(.024,.181,.032).translate(.094*h,.091,0).rotateX(P*yn/3));pt(_,jr(w),c),w.forEach(T=>T.dispose()),i.push({axle:M,disk:_,z:u,s:h})}}const d=$r(n,2.72,5.1);let m=0,g=0,v=0;return(h,u,M,_,x)=>{const{x:A,z:w,dir:T}=h,P=A-u.x,E=w-u.z,S=Pr(P,E),R=(P*M.matrixWorld.elements[0]+E*M.matrixWorld.elements[2])/Math.max(.5,S);if(oc(S<28?.93/(1+.06*S*S):0,R),n.visible=S<66&&Pr(M.position.x-A,M.position.z-w)>1.21,!n.visible)return;const L=Math.atan2((Ne(w+.75)-Ne(w-.75))*T,1.5*T),D=zt(A,w);n.position.set(A,D,w),n.rotation.y=L;let N=0,I=0,O=0;for(const X of i){const te=A+X.s*.765*Hi(L)+X.z*Et(L),ue=w+X.z*Hi(L)-X.s*.765*Et(L),me=zt(te,ue)-D+.0045*Et(h.distance*3.31+X.z);X.axle.position.y=.325+me,N+=me*.25,I+=Math.sign(X.z)*me/5.1,O+=X.s*me/3.06,X.disk.rotation.x=h.distance/.325}const V=v>h.speed+.008||h.speed<.1;v=h.speed;const F=N+.012*Et(h.distance*1.68)*Math.min(1,h.speed/3);for(let X=_;X>0;X-=.01){const te=Math.min(.01,X);g+=((F-m)*136-g*15)*te,m+=g*te}t.position.y=m,t.rotation.x+=(-I+(V?.029:0)-t.rotation.x)*(1-Math.exp(-_*9)),t.rotation.z+=(O-t.rotation.z)*(1-Math.exp(-_*7)),d.rotation.x=-yn/2-I,p.color.setRGB(V?3.4:1.2,.034,.015),f.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+x.gold+x.glow)}}function Kh(e){const n=Si(e,5.13,bt(5.13,-8.93)+.048,-8.93);n.rotation.y=.29;const t=$t(8409910),i=$t(10002846,.4,.39),o=$t(8205863),r=Do(16760427);for(const p of[-.57,.57])for(const l of[-.27,.27])It(n,t,p,1.02,l,.047,2.05,.047);It(n,o,0,.51,0,1.19,.773,.63),It(n,t,0,.91,0,1.34,.074,.71),It(n,o,0,2,0,1.55,.073,1.13).rotation.x=.09;const a=_n(512,116,(p,l,d)=>{p.fillStyle="#331f18",p.fillRect(0,0,l,d),p.strokeStyle="#ff895a",p.lineWidth=6,p.strokeRect(7,7,l-14,d-14),p.font="bold 73px sans-serif",p.textAlign="center",p.fillStyle="#ffda83",p.shadowColor="#fa6824",p.shadowBlur=11,p.fillText("BAKSO",256,84)}),s=new Ht({map:a,side:yt});pt(n,new gn(1.33,.301),s,0,1.818,.544),It(n,r,0,1.833,.189,1.11,.035,.058),pt(n,new wi(.202,.186,.295,20),i,.306,1.09,0),pt(n,new Qi(.2,.012,6,22),i,.306,1.242,0).rotation.x=yn/2;for(let p=0;p<4;p++)pt(n,new wi(.107,.062,.069,16),i,-.316,1+p*.046,0);const c=_n(64,64,p=>{const l=p.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffaf2dd"),l.addColorStop(1,"#fffaf200"),p.fillStyle=l,p.fillRect(0,0,64,64)}),f=Array.from({length:8},()=>pt(n,new gn(1,1),new Ht({side:yt,transparent:!0,depthWrite:!1,map:c,opacity:.15})));return $r(n,2.1,1.16),(p,l,d)=>{const g=.68+Ct(l.gold+l.glow*2,0,1)*(.8+.05*Et(p*2.17));r.color.setRGB(1,.59,.32).multiplyScalar(g),s.color.setRGB(1,.96,.87).multiplyScalar(g),f.forEach((v,h)=>{const u=(h/8+p*.59)%1;v.position.set(.31+.14*u*Et(7*u+p)+l.wind*u*.31,1.25+.55*u,.066*Et(p*3+u*6)),v.scale.setScalar(.126+.32*u),v.material.opacity=.28*Et(u*yn),v.lookAt(d.position)})}}function Yh(e,n,t){const i=n.clone(!0),o=t===1,r=[2.28,3.42,3.98][t],a=[-9.65,-9.24,-8.08][t];e.add(i),i.scale.setScalar([.97,1.025,.935][t]),i.position.set(r,bt(r,a)+.049,a),i.rotation.y=[-1.92,1.16,-.54][t];const s=u=>i.getObjectByName(u);i.traverse(u=>{u.isMesh&&(u.layers.enable(1),u.receiveShadow=!0,u.castShadow=!0,(u.parent.name==="Chest"||u.parent.name.startsWith("UpperArm")&&u.geometry.attributes.color.getZ(0)>u.geometry.attributes.color.getX(0))&&(u.material=u.material.clone(),u.material.color.set([10245442,4745845,13412184][t])))});const c=s("Head"),f=s("Chest"),p=s("Pelvis"),l=$t([9919806,11959894,13079664][t]),d=$t(2235160);c.clear(),pt(c,new wi(.061,.066,.16,10),l,0,.042,0),pt(c,new Gt(1,16,12),l,0,.151,-.009).scale.set(.093,.124,.101),pt(c,new Gt(1,14,10),d,0,.208,.015).scale.set(.104,.094,.112),pt(c,new Gt(1,10,7),l,0,.143,-.104).scale.set(.017,.025,.019);for(const u of[-1,1])pt(c,new Gt(1,8,5),d,.038*u,.164,-.101).scale.set(.013,.004,.004);const m=$t(9193273);pt(c,new Gt(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const u of[-1,1])pt(c,new Gt(1,9,7),l,.089*u,.15,.007).scale.set(.019,.032,.021),pt(c,new Gt(1,9,7),d,.037*u,.183,-.1).scale.set(.022,.005,.006);if(pt(c,new Gt(1,12,9),d,0,.169,.066).scale.set(.09,.101,.065),t===1){const u=$t(2108982);pt(c,new Gt(1,14,9),u,0,.236,-.003).scale.set(.114,.083,.128),pt(c,new Gt(1,13,7),u,0,.216,-.113).scale.set(.102,.009,.084)}t===2&&pt(c,new Gt(1,12,8),d,0,.218,.132).scale.set(.058,.068,.064);const g=s("UpperArmR"),v=s("ForearmR"),h=s("UpperArmL");return o&&(It(v,d,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,It(v,Do(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),$r(i,1,.8),(u,M)=>{if(i.visible=i.position.distanceTo(M.position)<20,!i.visible)return;const _=u+t*1.4;p.position.x=.019*Et(_),f.rotation.y=Et(.77*_)*.086,c.rotation.x=o?-.31+.13*Et(_):-.065+.06*Et(_*2.6),c.rotation.y=.19*Hi(_*.88),g.rotation.x=o?.28:.12+.125*Et(_*1.82),v.rotation.x=o?1.95:.99+.55*Et(_*1.67),h.rotation.x=-.17+.1*Et(_)}}function qh(e,n){const t=Xh(e),i=Si(e),o=Kh(i),r=[0,1,2].map(c=>Yh(i,n,c)),a=$t(12165756),s=Array.from({length:11},()=>pt(i,new gn(.102,.061,2,1),a));return a.side=yt,(c,f,p,l,d,m)=>{t(m,c,f,l,d),i.visible=Pr(c.x-5,c.z+9)<31,i.visible&&(o(p,d,f),r.forEach(g=>g(p,f)),s.forEach((g,v)=>{const h=-12+v*1.54+.8*Et(v+p*.44),u=Ne(h)+(v%2?1:-1)*(1.96+d.wind*Et(1.38*p+v)*1.28),M=Math.max(0,Et(p*2.44+v*1.263));g.position.set(u,zt(u,h)+.017+d.wind*M*.12,h),g.rotation.set(-1.56+M*.33,v,.48*Et(v+p*1.9))}))}}function Ms(){const e=[];for(const n of[1,-1])for(let t=0;t<6;t++){const i=(n===1?-42:33)+(t-3)*155,o=n*1.07,r=5.25+(t*11+(n+1)*7)%17*.145;e.push({auto:n===1&&t===3,z:i,x:Ne(i)+o,speed:r,dir:n,desired:r,offset:o,distance:0})}return e}function jh(e,n,t,i,o){for(const r of e){const{dir:a}=r,s=(i-r.z)*a,c=t-Ne(i),f=Math.abs(c-r.offset),p=s>-.7&&s<15,l=a*(p&&!r.auto&&Math.abs(c)<.75?1.46:1.07);r.offset+=Ct(l-r.offset,-n*.82,n*.82);let d=p&&f<(r.auto?1.17:.91)?s-(r.auto?2.56:1.94):1/0;for(const v of e){if(v===r||v.dir!==a)continue;const h=(v.z-r.z)*a;h>0&&(d=Math.min(d,h-(r.auto||v.auto?5.14:3.2)))}const m=Math.min(r.desired*(1-o*.29),Math.sqrt(Math.max(0,6.5*d)));r.speed+=Ct(m-r.speed,-n*6.45,n*2.18);const g=Math.min(n*r.speed,Math.max(0,d));r.distance+=g,r.z+=g*a,r.z>529&&(r.z-=1018),r.z<-489&&(r.z+=1018),r.x=Ne(r.z)+r.offset}}const{PI:Ki,sin:St,cos:un,atan2:co,hypot:lo}=Math,ki=(...e)=>new ge(...e),$h=ki(0,1,0);function Mn(e,n=0,t=0,i=0){const o=new Sn;return e.add(o),o.position.set(n,t,i),o}function li(e){const n=[],t=(a,s,c,f,p)=>{const l=new Float32Array(a.attributes.position.count*3),d=new we(s);for(let m=0;m<l.length;m+=3)d.toArray(l,m);a.setAttribute("color",new rn(l,3)),a.clearGroups(),n.push(a.translate(c,f,p))};return{oval:(a,s,c,f,p,l,d,m=0,g=10)=>t(new Gt(1,g,Math.max(5,g/2|0)).scale(p,l,d).rotateX(m),a,s,c,f),rod:(a,s,c,f,p=f,l=7)=>{const d=ki(...c).sub(ki(...s)),m=new wi(p,f,d.length(),l);m.applyQuaternion(new En().setFromUnitVectors($h,d.normalize())),t(m,a,...ki(...s).lerp(ki(...c),.5).toArray())},add:t,done:()=>{const a=new ct(jr(n),new Vr({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,e.add(a),n.forEach(s=>s.dispose()),a}}}function yc(e,n,t){const i=new ct(new gn(n,t),gt.shadow);i.rotation.x=-Ki/2,i.position.y=.016,e.add(i)}function Zh(e,n){const t=Mn(e),i=Mn(t),o="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],f=["#8b6744","#335657","#5a6578","#6d4741"][n%4],p=[];for(const h of[-.61,.608]){const u=Mn(i,0,.295,h),M=li(u);for(const[_,x,A]of[[.242,.053,o],[.188,.021,a],[.112,.012,s]])M.add(new Qi(_,x,7,28).rotateY(Ki/2),A,0,0,0);for(let _=0;_<7;_++){const x=_*Ki*2/7;M.rod(s,[0,0,0],[0,.185*St(x),.185*un(x)],.019,.008,5)}M.rod(s,[-.095,0,0],[.095,0,0],.054),M.done(),p.push(u)}const{rod:l,oval:d,done:m}=li(i);d(c,0,.62,-.403,.202,.171,.534,-.19,16),d(o,0,.765,-.359,.194,.077,.449,-.11,14),d(r,0,.335,-.255,.149,.153,.28,.04),d(r,0,.321,.164,.21,.059,.31),d(c,0,.644,.421,.225,.365,.113,.31,14),d(c,0,.601,.617,.102,.053,.242,.085),d(c,0,1.002,.51,.215,.116,.157,.13,14),d("#fdf4d7",0,1.006,.633,.14,.073,.05),d("#e74927",0,.723,-.886,.122,.055,.042),l(s,[0,.74,.47],[0,1,.439],.044),l(s,[-.39,.974,.329],[.39,.974,.329],.022),l(s,[.144,.21,-.787],[.145,.25,-.166],.063),d("#313436",0,.861,-.18,.19,.134,.18),d(f,0,1.142,-.12,.237,.33,.167,.17,14),d("#383c40",0,1.348,-.076,.188,.079,.138),d(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),d("#203038",0,1.544,.055,.15,.099,.101),d("#414348",0,1.434,.05,.125,.056,.093);for(const h of[-1,1]){l(s,[.083*h,.295,.608],[h*.061,.843,.414],.023),l(s,[.094*h,.295,-.61],[.09*h,.345,-.17],.022),l(a,[.265*h,.96,.367],[.345*h,1.206,.343],.008),d(r,.346*h,1.202,.34,.083,.042,.019);const u=[.121*h,.843,-.168],M=[.181*h,.713,.206],_=[.161*h,.444,.097];l("#344052",u,M,.104,.081),d("#344052",...M,.082,.084,.08),l("#324055",M,_,.078,.057),d("#29262b",h*.162,.402,.157,.069,.044,.127);const x=[h*.191,1.306,-.079],A=[h*.28,1.036,.046],w=[h*.313,.99,.322];d(f,...x,.08,.08,.08),l(f,x,A,.079,.061),d(f,...A,.06,.062,.068),l(f,A,w,.062,.042),d(r,...w,.049,.045,.061)}m();const g=new ct(new Gt(1,10,6),new Ht({color:"#fff4be"}));g.scale.set(.114,.059,.036),g.position.set(0,1.01,.662),i.add(g),yc(t,1.05,2.82);const v=new ct(new gn(3.18,6.9),gt.pools.clone());return v.name="pools",v.material.color.setRGB(1,.99,.82),v.rotation.x=-Ki/2,v.position.set(0,.023,3.18),t.add(v),{root:t,body:i,wheels:p,lamp:g,beam:v}}function Qh(e,n){const t=Mn(e),i=Mn(t,0,.201,0),o=Mn(i,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=li(i),s=li(o);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const f of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",f*.078,0,-.027,.043,.083,.141,.17);for(let p=0;p<3;p++)a.oval(p%2?"#293a36":"#392820",(.026+p*.009)*f,.078+p*.019,-.159,.023,.029,.118,.53+.27*p);s.oval("#2f241f",f*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(f=>{const p=Mn(t,f*.043,.144,0),l=li(p);l.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const d of[-1,1])l.rod("#b98241",[0,-.129,.004],[.021*d,-.133,.054],.006,.002);return l.done(),p});return yc(t,.42,.58),{root:t,bird:i,face:o,feet:c}}function Jh(e){const n=Mn(e),t=li(n);t.oval("#2b3332",0,0,0,.032,.031,.136),t.done();const i=[-1,1].map(o=>{const r=Mn(n),a=li(r);return a.rod("#29312e",[0,0,.031],[o*.12,.03,0],.031,.021,4),a.rod("#29312e",[o*.12,.03,0],[o*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:i}}function em(e,n){const t=Mn(e),i=Ms(),o=Array.from({length:4},(d,m)=>Zh(t,m)),r=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[3.21,-1],[4.17,-1],[-42,-1],[-63,1]].map(([d,m],g)=>{const v=Qh(t,g);return g%3===1&&v.root.scale.setScalar(.73),{...v,x:d,z:g===4||g===5?-8.31:it(d)+m*1.02,phase:3*g}}),a=Array.from({length:6},()=>Jh(t)),s=new Ht({color:16773016}),c=Array.from({length:29},(d,m)=>{const g=new ct(new Gt(.013,5,4),s);t.add(g);const v=-27+35*Math.abs(St(m*8.1)),h=it(v)+(m%2?1:-1)*(2.8+1.3*St(m));return{m:g,x:v,z:h,y:zt(v,h)+1.41+St(m*.78)*.75}}),f=qh(t,n);let p=0,l=!1;return(d,m,g,v,h)=>{const u=(d.cinema||br.life)&&!h;if(t.visible=u,!u){Fa(0,0,0),oc(0,0);return}p+=g;const M=p;d.cinema&&!l&&(p=0,i.splice(0,i.length,...Ms()),i[3].z=-34,i[3].speed=i[3].desired=5.88),l=d.cinema,jh(i,g,d.x,d.z,v.rain),d.autoX=i[3].x,d.autoZ=i[3].z,f(d,m,M,g,v,i[3]);let _=0,x=45,A=0,w=0;for(const T of i){if(T===i[3])continue;const{x:P,z:E,dir:S}=T,R=P-d.x,L=E-d.z,D=lo(R,L);if(D>88||_>=o.length)continue;const{root:N,body:I,wheels:O,lamp:V,beam:F}=o[_++],X=co((Ne(E+.7)-Ne(E-.7))*S,1.4*S),te=zt(P+.6*St(X),E+.6*un(X))-zt(P-.6*St(X),E-.6*un(X));N.visible=lo(m.position.x-P,m.position.z-E)>.92,N.position.set(P,zt(P,E)+.009,E),N.rotation.set(-co(te,1.2),X,0,"YXZ"),I.rotation.z=.014*St(2.2*M+S),V.material.color.setRGB(1,.88,.61).multiplyScalar(.85+v.glow*2.5),F.visible=v.glow>.04,F.material.opacity=v.glow*.65,O.forEach(ue=>ue.rotation.x=T.distance/.295),D<x&&(x=D,A=(R*m.matrixWorld.elements[0]+L*m.matrixWorld.elements[2])/Math.max(1,D),w=T.speed)}for(;_<o.length;_++)o[_].root.visible=!1;Fa(x>=45?0:1/(1+.105*x*x),A,w),r.forEach(({root:T,bird:P,face:E,feet:S,x:R,z:L,phase:D},N)=>{const I=M*.68+D,O=un(I),V=M*11+D,F=R-d.x,X=L-d.z,te=lo(F,X);if(T.visible=te<31&&v.day>.18&&v.rain<.58,!T.visible)return;const ue=Ct(2.32-te,0,1);let me=R+.72*St(I)+ue*F/(te+.25),ke=L+.19*St(2*I)+ue*X/(te+.25);wt(me,ke,.095)&&(me=R,ke=L),T.position.set(me,zt(me,ke),ke);const $=co(.72*O,.38*un(I*2));T.rotation.y+=co(St($-T.rotation.y),un($-T.rotation.y))*(1-Math.exp(-g*7));const ee=Math.max(0,1-Math.abs(O)*2.8)*(.5+.5*un(13*M));P.rotation.x=ee*1.03+.04*St(V),P.position.y=.201+.009*Math.abs(St(V)*O),E.rotation.x=.82*ee+.1*St(V),S.forEach((le,ie)=>le.rotation.x=(ie?1:-1)*.5*St(V)*Math.abs(O))}),a.forEach(({obj:T,wings:P},E)=>{const S=.34*M+E*.19,R=9+22*St(S)+E*1.3,L=-7+23*un(S)-E*1.9;T.visible=v.day>.32&&v.rain<.45&&lo(R-d.x,L-d.z)<75;const D=Ct((p-1.38-E*.102)/6,0,1),N=D*D*(3-2*D),I=6.78-.244*E,O=-5.3-.32*E,V=zt(I,O)+.141;T.position.set(I+(R-I)*N,V+(12.3+.58*E+1.3*St(S*3.1)-V)*D,O+(L-O)*N),T.rotation.set(-.13*un(3.1*S),S+Ki/2,.21*St(S*2),"YXZ"),P.forEach((F,X)=>F.rotation.z=(X?1:-1)*(.13+.82*un(M*39+E)*Math.max(0,St(M*2.9+E))))}),c.forEach(({m:T,x:P,y:E,z:S},R)=>{const L=St(M*2.61+R*3.64);T.visible=v.night>.28&&v.rain<.27&&L>.02,T.visible&&(T.position.set(P+St(M*.66+R),E+.3*St(M*.93+R),S+.6*un(M*.45+R)),T.scale.setScalar(L))})}}const Ti=512,Ei=new Float32Array(Ti*Ti);function ko(e,n,t,i){const o=256+2*e,r=256+2*n,a=t*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let f=Math.max(0,Math.ceil(o-a));f<=Math.min(511,o+a);f++){const p=Math.max(0,1-((f-o)**2+(c-r)**2)*s);Ei[c*Ti+f]+=i*p*p}}function tm(e,n){const t=256+2*e,i=256+2*n,o=Math.floor(t),r=Math.floor(i),a=t-o,s=i-r,c=r*Ti+o,f=(1-s)*(Ei[c]*(1-a)+Ei[c+1]*a)+s*(Ei[c+Ti]*(1-a)+Ei[c+Ti+1]*a);return Math.min(1,(127-Math.max(Math.abs(e),Math.abs(n)))/16)*f/(1+f)}const nm=new Set(["far","shadow","bulbs","pools","meadow"]),im=new Set(["cement","teras","solid","palm"]);function om(e){for(const[n,t]of e){if(nm.has(t))continue;const i=n.geometry,o=i.boundingSphere;if(Math.max(Math.abs(o.center.x),Math.abs(o.center.z))>127+o.radius)continue;const r=i.attributes.position.array,a=i.attributes.color.array,s=im.has(t);for(let c=0;c<r.length;c+=3){const f=r[c],p=r[c+2];if(Math.abs(f)>=127||Math.abs(p)>=127)continue;const l=Math.max(0,r[c+1]-bt(f,p)),d=tm(f,p)*Math.max(0,1-l/7),m=s?1-.27*Math.max(0,1-l/.85):1;a[c]*=m*(1-.52*d),a[c+1]*=m*(1-.44*d),a[c+2]*=m*(1-.32*d)}}Ei.fill(0)}const{sin:ar,cos:fo,PI:uo}=Math,st=kn.lerp;function rm(e){const n=x=>e.getObjectByName(x),t=n("Pelvis"),i=n("Chest"),o=n("Head"),r=["L","R"].map((x,A)=>({s:A?1:-1,upper:n("Thigh"+x),lower:n("Calf"+x),shoe:n("Shoe"+x),arm:n("UpperArm"+x),elbow:n("Forearm"+x)})),a=new ge(0,-1,0),s=new ge,c=new ge,f=new ge,p=new En,l=new En,d=new En,m=new Hr;let g=0,v=0,h=0,u=0,M=1;function _(x,A,w,T){const P=-x.lower.position.y,E=-x.shoe.position.y,S=Ct(s.length(),.045,P+E-1e-4);s.normalize();const R=(P*P-E*E+S*S)/(2*S);c.addScaledVector(s,-c.dot(s)).normalize(),f.copy(s).multiplyScalar(R).addScaledVector(c,Math.sqrt(Math.max(0,P*P-R*R))),s.multiplyScalar(S).sub(f),p.setFromUnitVectors(a,f.normalize()),l.setFromUnitVectors(a,s.normalize()),d.setFromEuler(m.set(A,w,0)),x.upper.quaternion.slerp(p,T),x.lower.quaternion.slerp(p.invert().multiply(l),T),x.shoe.quaternion.slerp(l.invert().multiply(d),T)}return function(A,w){if(A.riding||A.portrait){g=v=h=u=0;return}const T=1-Math.exp(-w*19),P=Math.hypot(A.localRight,A.localForward);P>.09&&(v=st(v,A.localRight/P,T),g=st(g,A.localForward/P,T));const E=Ct(Math.abs(A.turning)*.32,0,1);h=st(h,Ct(P/.84,0,1),T),A.airborne&&u<.03&&(M=fo(A.stride*uo*2)>0?1:-1),u=st(u,A.airborne?1:0,1-Math.exp(-w*(A.airborne?17:23)));const{duck:S,prone:R,landing:L}=A,D=E*(1-h)*(1-R),N=1-u,I=Math.max(h,D,S,R,u,L),O=A.stride*2*uo,V=fo(O),F=ar(O),X=Ct((A.speed-1.8)/1.9,0,1)*(1-S),te=v*v,ue=te*h,me=N*h,ke=Math.max(0,-g),$=me*(1-R),ee=Ct(A.peekX,-1.12,1.12)*(1-.64*R),le=-V*g*$*(.15+.08*X);if(o.rotation.y-=ee*.68,o.rotation.x-=Ct(A.lookPitch-.105,-.44,.7)*.36,I<.001){i.rotation.y-=ee*.19;return}const ie=S*(1-R),xe=ar(O+X*.45)**2,Q=.811+.048*xe-.062*X-.035*ue,ae=st(st(.862,Q,h),.556+.035*xe*me,S);t.position.y=st(t.position.y,st(ae,.157+.015*me*fo(2*O),R)-.119*L-.072*u,Math.min(1,I*1.6)),t.position.x=st(t.position.x,.024*F*me+.031*me*R*V,I),t.position.z=.065*ie+.055*L,t.rotation.y=st(t.rotation.y,-.25*le+.082*R*V*h,I);const Ve=-.031-(.05+.17*X)*g*h-.36*ie-.17*u-.26*L,Re=st(Ve,-1.31,R);i.rotation.x=st(i.rotation.x,Re,I),i.rotation.z=st(i.rotation.z,-v*me*(.065+.1*X)+.026*$*F,I),i.rotation.y=st(i.rotation.y,le-.135*v*$-.115*R*V*h,I)-ee*.19,o.rotation.x=st(o.rotation.x,-Re*.85-.32*Ct(A.lookPitch-.105,-.45,.58),I),o.rotation.y=st(o.rotation.y,-le*.67+.09*v*$-ee*.68,I);for(const Ae of r){const{s:U,arm:Ze,elbow:Pe}=Ae,De=(A.stride+(U>0?0:.5))%1,Me=.5-.172*X,je=Math.max(0,(De-Me)/(1-Me)),Te=ar(uo*je)**2,C=je?-.5*fo(uo*je):.5-De/Me,b=(.7+.14*X-.208*ie)*(1-.41*te),G=me*b*C;let j=U*(.032+.052*ie+.029*ue)+v*G-.62*t.position.x;j=U*Math.max(-.035,U*j);let Y=-g*G+.057*v*me*U-.043*U*(1-h)+D*.085*V*U*Math.sign(A.turning),q=.112+.008-t.position.y+Te*((.106+.17*X)*me+.064*D);const se=M===U;j=st(j,U*.05,u),Y=st(Y,se?-.25:.23,u),q=st(q,se?-.34-.12*Ct(-A.vy/4,0,1):-.495,u);const re=U*V*me;s.set(st(j,U*(.089+.053*re),R),st(q,-.024+.052*Te*me,R),st(Y,.684-.072*re,R)),c.set(U*(.11+.22*ie+.9*R)+.34*v*$,-.07*R,-1+.91*R);const Le=st(-(.22+.31*X)*Te*me*(1-1.4*ke)-.29*u,-1.12,R);_(Ae,Le,-U*(.086+.13*ie+.23*R)-v*$*.23,I);const ne=-U*V*$*(.32+.36*X)*(g+.22*v)-.13-.26*X+.17*ie+.09*L+u*(se?-.5:.45),_e=.35+X*.89+.48*ie+.32*ue+.52*u;Ze.rotation.x=st(Ze.rotation.x,st(ne,1.61-.28*re,R),I),Ze.rotation.z=st(Ze.rotation.z,U*(.146+.19*ue+.32*u+.17*L+.21*R)-.16*V*v*me,I),Pe.rotation.x=st(Pe.rotation.x,st(_e,1.22+.29*re,R),I),Pe.rotation.z=st(Pe.rotation.z,-U*(.065+.16*ie+.27*R),I)}}}const oi=(...e)=>new ge(...e),{sin:To,cos:bo,PI:Zr}=Math,Fn="#b2b8b6",Ao="#191d22",am="#e9642f",wn="#243038",Pc="#ffa329",sm=oi(0,1,0);function Vi(e){const n=new Sn,t=[];e.add(n);function i(c,f,p){c.clearGroups();const l=new Float32Array(c.attributes.position.count*3),d=new we(f);for(let m=0;m<l.length;m+=3)d.toArray(l,m);c.setAttribute("color",new rn(l,3)),c.translate(...p),t.push(c)}function o(c,f,p,l=am,d=8){const m=oi(...f).sub(oi(...c)),g=oi(...c).lerp(oi(...f),.5),v=new wi(p,p,m.length(),d);v.applyQuaternion(new En().setFromUnitVectors(sm,m.normalize())),i(v,l,g.toArray())}function r(c,f,p,l=[0,0,0],d=36){i(new Qi(c,f,7,d).rotateY(Zr/2),p,l)}function a(c,f,p){i(new Pi(...f),p,c)}function s(){const c=new ct(jr(t),new pi({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const f of t)f.dispose();return n}return{group:n,tube:o,torus:r,box:a,put:i,finish:s}}function Ss(e,n){const t=Vi(e);t.torus(.317,.028,Ao),t.torus(.289,.014,Fn),t.torus(.283,.007,wn),t.tube([-.079,0,0],[.079,0,0],.024,Fn),t.torus(.071,.006,Fn,[-.041,0,0],18);for(let o=0;o<22;o++){const r=2*Zr*o/22;t.tube([o%2?.036:-.036,0,0],[0,.286*bo(r),.286*To(r)],.00165,"#929da4",4)}for(const o of[-1,1])t.box([0,o*.224,0],[.024,.046,.087],Pc);const i=t.finish();return i.position.set(0,.345,n),i}function cm(e){const n=new Sn;e.add(n);const t=Vi(n),i=[0,.304,.052],o=[0,.745,.168],r=[0,.789,-.397];t.tube(i,[0,.693,-.437],.038),t.tube(o,r,.026),t.tube(i,o,.03),t.tube(o,[0,.85,.19],.019,Fn),t.tube([0,.666,-.438],[0,.85,-.38],.034),t.tube([-.07,.304,.052],[.07,.304,.052],.041,wn),t.torus(.096,.009,wn,[.063,.304,.052],26),t.torus(.048,.008,Fn,[.063,.345,.55],20);for(const _ of[-1,1]){const x=[_*.062,.345,.55];t.tube([_*.037,.304,.052],x,.016),t.tube(o,x,.014),t.tube([.066,.304+_*.095,.052],[.066,.345+_*.048,.55],.005,wn,5)}t.put(new Gt(1,14,7).scale(.084,.032,.123),Ao,[0,.851,.19]),t.box([0,.845,.1],[.074,.038,.133],Ao),t.box([0,.795,.223],[.063,.035,.024],"#ea2316"),t.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),t.finish();const a=Vi(n);a.group.position.z=-.535;for(const _ of[-1,1])a.tube([.059*_,.345,0],[.047*_,.676,.095],.018,wn),a.tube([.047*_,.676,.095],[0,.691,.1],.019,wn),a.tube([0,.98,.065],[.203*_,1.011,.083],.014,Fn),a.tube([.194*_,1.01,.083],[.315*_,1.01,.101],.021,Ao),a.tube([.184*_,1.011,.072],[.274*_,.99,.024],.008,wn);a.tube([0,.808,.145],[0,.951,.167],.018,Fn),a.tube([0,.951,.167],[0,.98,.065],.021,wn),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=Ss(a.group,0),c=Ss(n,.55),f=[-1,1].map(_=>{const x=Vi(n);x.box([0,0,0],[.112,.024,.088],wn),x.box([0,0,.046],[.079,.012,.005],Pc);const A=Vi(n);return A.tube([0,0,0],[0,.164,0],.012,Fn),A.group.position.set(_*.081,.304,.052),{s:_,foot:x.finish(),lever:A.finish()}}),p=_=>e.getObjectByName(_),l=p("Pelvis"),d=p("Chest"),m=p("Head"),g=f.map(({s:_})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(x=>p(x+(_<0?"L":"R")))),v=new ge;function h(_,x,A,w,T,P,E){const S=E*Math.acos(kn.clamp((T*T+P*P-A*A-w*w)/(2*A*w),-1,1)),R=Math.atan2(P,T)-Math.atan2(w*To(S),A+w*bo(S));return _.rotation.set(R,0,0),x.rotation.set(S,0,0),R+S}let u=1;function M(_,x){if(n.visible=_.riding,!_.riding){u=1;return}u+=((_.speed<.22?1:0)-u)*(1-Math.exp(-x*13));const A=_.pedalPhase,w=Math.min(1,_.speed/2.4),T=.012*w*To(A);s.rotation.x=c.rotation.x=-_.odometer/.345,a.group.rotation.y=-_.steering*.41,l.position.set(T-.024*u,.955+.006*w*bo(A*2)-.079*u,.177-.069*u),l.rotation.set(0,0,T*1.2);const P=-.5-.11*w;d.rotation.set(P,T*1.8,-T*1.8),m.rotation.set(-P*.92,-_.steering*.28,T);for(let E=0;E<2;E++){const{s:S,foot:R,lever:L}=f[E],[D,N,I,O,V]=g[E],F=A+(S===1?0:Zr);L.rotation.x=-F,R.position.set(.114*S,.304+.164*bo(F),.052-.164*To(F));const X=E===0?u:0,te=l.position.y-.008-kn.lerp(R.position.y+.126,.113,X),ue=kn.lerp(l.position.z-R.position.z-.081,.061,X),me=h(D,N,.39,.377,te,ue,-1);D.rotation.z=(.034+.147*X)*S,I.rotation.set(-me,0,-D.rotation.z),v.set(.254*S,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(l.position).applyAxisAngle(oi(0,0,1),-l.rotation.z).sub(d.position).applyAxisAngle(oi(1,0,0),-P).sub(O.position),h(O,V,.288,.308,-v.y,-v.z,1),O.rotation.z=S*.088}}return{animate:M,vehicle:n}}const po=[[.012,.018,-.068,-.022,612,35,1060],[.018,.031,-.088,-.009,606,55,1056],[.028,.043,-.096,.003,588,82,1032],[.042,.055,-.098,.017,561,101,990],[.052,.062,-.096,.033,541,111,949],[.06,.066,-.099,.045,526,119,918],[.068,.069,-.097,.059,510,126,889],[.081,.073,-.094,.072,484,135,847],[.088,.076,-.094,.081,470,141,818],[.096,.079,-.095,.088,454,145,788],[.105,.081,-.095,.095,436,148,754],[.118,.083,-.095,.099,409,151,706],[.132,.083,-.093,.103,380,151,657],[.141,.082,-.093,.105,361,152,627],[.152,.082,-.097,.106,338,153,593],[.163,.083,-.1,.104,316,154,546],[.187,.085,-.098,.101,267,163,462],[.214,.083,-.092,.092,207,168,373],[.236,.078,-.074,.079,161,165,291],[.254,.065,-.051,.055,123,130,214],[.269,.042,-.032,.042,87,88,151],[.277,.001,.002,.003,69,2,117]],{sin:Je,cos:Vt,PI:Nn,exp:lm}=Math,fn=(e,n)=>lm(-(e*e)/(n*n));function fm(e){e.clear();const n=Ft("wajah"),t=Ft("profil"),i=[],o=new Sn;e.add(o);function r(u,M,_,x,A,w,T=.84){const P=[],E=[],S=[],R=[];for(let I=0;I<=x;I++)for(let O=0;O<=_;O++){const[V,F,X,te,ue,me=1]=A(O/_,I/x,I);P.push(V,F,X),E.push(te,1-ue),R.push(me,me,me);const ke=I*(_+1)+O;O<_&&I<x&&S.push(ke,ke+_+1,ke+1,ke+1,ke+_+1,ke+_+2)}const L=new sn;for(const[I,O,V]of[["position",P,3],["uv",E,2],["color",R,3]])L.setAttribute(I,new Dn(O,V));L.setIndex(S),L.computeVertexNormals();const D=new Vr({map:M,side:yt,vertexColors:!0});D.emissiveMap=M;const N=new ct(L,D);N.name=w,N.receiveShadow=!0,i.push([D,T,N]),u.add(N)}function a(u,M,_){const[x,A,w,T,P,E,S]=M,R=Vt(u),L=Je(u)*A,D=Math.abs(L),N=(T+w)*.5-(T-w)*.5*(R>0?R**.76:R),I=fn(L,.013)*(.024*fn(x-.098,.016)+.012*fn(x-.119,.028))+.009*fn(D-.013,.009)*fn(x-.093,.009),O=.007*fn(D-.034,.018)*fn(x-.137,.012),V=.006*fn(D-.045,.023)*fn(x-.114,.02),F=N+(O-I-V)*Math.max(0,R);if(_){const X=kn.clamp(694+F*3660,440,928);return[L,x,F,X/1152,S/2048,R<0?.52:.94]}return[L,x,F,(321-E*Je(u)*(1-.19*fn(x-.048,.052)))/639,(P+Je(u)*16-12*fn(x-.037,.036))/1137,1.16]}r(e.parent,n,30,7,(u,M)=>{const _=2*Nn*(u-.5),x=.057+.027*(1-M)**3+.003*M*M;return[Je(_)*x,.495+.117*M,-.015+.005*M-Vt(_)*x*.96,(319-60*Je(_))/639,(675-58*M)/1137,.95-.24*M]},"Leher",.75);const s=new $i;s.colorSpace=In;const c=Promise.all(Uo.slice(-2)).then(()=>{const u=document.createElement("canvas"),M=u.width=1024,_=u.height=560,x=u.getContext("2d"),A=x.createImageData(M,_);function w({image:S}){const R=document.createElement("canvas");R.width=S.width,R.height=S.height;const L=R.getContext("2d");L.drawImage(S,0,0);const D=L.getImageData(0,0,R.width,R.height).data;return(N,I,O)=>D[((N*R.width|0)+(I*R.height|0)*R.width)*4+O]}const T=w(n),P=w(t),E=po.length-1;for(let S=0;S<M;S++){const R=((S+.5)/M-.5)*Nn*2,L=kn.smoothstep(Math.abs(R),.88,1.53),D=po.map(N=>{const I=a(R,N,!1),O=a(R,N,!0);return[I[3],I[4],O[3],O[4]]});for(let N=0;N<_;N++){const I=(1-(N+.5)/_)*E,O=I|0,V=D[O],F=D[O+1],X=I-O,te=V[0]+X*(F[0]-V[0]),ue=V[1]+X*(F[1]-V[1]),me=V[2]+X*(F[2]-V[2]),ke=V[3]+X*(F[3]-V[3]),$=4*(N*M+S);for(let ee=0;ee<3;ee++)A.data[$+ee]=(1-L)*T(te,ue,ee)+L*P(me,ke,ee);A.data[$+3]=255}}x.putImageData(A,0,0),s.image=u,s.needsUpdate=!0});Uo.push(c),r(e,s,88,po.length-1,(u,M,_)=>{const x=(u-.5)*Nn*2,[A,w,T]=a(x,po[_],!1);return[A,w,T,u,1-M,.56+.56*kn.smoothstep(Vt(x),-.42,.48)]},"Wajah");for(const u of[-1,1])r(e,t,12,10,(M,_)=>{const x=(M-.5)*Nn,A=Math.sin(Nn*_)**.58,w=.004+.022*Je(x)*A+.006*(_-.5);return[u*(.076+.02*Vt(x)*A),.07+.065*_,w,(736+79*Je(x)*A)/1152,(854-205*_)/2048,.9]},"Telinga");r(e,t,40,12,(u,M)=>{const _=u*Nn*2,x=Vt(_),A=(1-M)*(1.72-1.08*x),w=Je(A)*(1+.032*Je(_*9+M*6)+.017*Je(_*17-M*4)),T=.011-.12*w*x;return[Je(_)*w*.106,.16+.13*Vt(A),T,(710+T*1470)/1152,(108+330*(1-M))/2048,.71]},"Rambut");const f=[],p=[],l=[],d=[];function m(u,M,_,x=.53){const A=new ff(u.map(S=>new ge(...S))),w=14,T=7,P=f.length/3,E=A.computeFrenetFrames(w,!1);for(let S=0;S<=w;S++){const R=S/w,L=A.getPointAt(R),D=M*(.03+Math.sin(Math.PI*(.21+.79*R))**.86)*(1-.38*R);for(let N=0;N<T;N++){const I=N*2*Nn/T,O=L.clone().addScaledVector(E.normals[S],D*Vt(I)).addScaledVector(E.binormals[S],x*D*Je(I));f.push(...O.toArray()),l.push(...new we(_).multiplyScalar((.62+.32*Je(R*Nn))*(N===1?1.4:1)).toArray()),d.push(N/T,R);const V=P+S*T+N,F=P+S*T+(N+1)%T;S<w&&p.push(V,F,V+T,V+T,F,F+T)}}}const g=["#252328","#191a20","#2c2c31","#121317","#35333a"];for(const u of[-1,1]){for(let M=0;M<14;M++){const _=M/13,x=u*(.012+.028*_),A=.013+.006*Je(2.4*M);m([[x,.269,-.046+.09*_],[u*(.042+.013*Je(M)),.275+.015*Je(4*M+.9*u),-.051+.11*_],[u*(.083+.016*Vt(3.4*M+u)),.241+.015*Je(M),-.041+.12*_],[u*(.096+.012*Je(M)),.194+.008*Vt(M+2*u),-.017+.103*_],[u*(.093+.012*Vt(1.8*M)),.124+.035*Je(5*M),.029+.068*_]],A,g[M%5])}for(let M=0;M<9;M++){const _=M/9,x=M<3;m([[u*(.006+.005*M),.25,-.085+.006*M],[u*(.021+_*.043+.006*Je(M+u)),.224+.03*_,-.103+.036*_],[u*(.041+.044*_+.007*Je(M+2*u)),.18+.021*_+.004*u,-.095+.034*_],[u*(.071+.019*_+.011*Je(M)),.147+.031*_+.006*Je(M*6+u),-.068+.038*_],[u*(.101+.005*Je(M)),.135+.032*_,-.014+.021*_]],x?.0017:.0085,x?["#bebcc0","#686973","#96949c"][M]:g[M%5],.44)}for(let M=0;M<6;M++){const _=u*(.075+.005*M);m([[_,.158,.038],[_,.091,.058],[_*.97,.03,.045],[_*1.11,-.025,.035],[_*1.21,-.037-.011*Vt(M),.041]],.011,M===2?"#77767b":g[M%5])}}for(const u of[-1,1])for(let M=0;M<13;M++){const _=M/13;m([[u*.009,.257,-.056+.07*_],[u*(.03+.021*_),.279+.016*Je(M*5+u),-.05+.096*_],[u*(.09+.014*Je(M*3+u)),.245+.017*Je(M*8),-.031+.081*_],[u*(.105+.01*Je(M*4+u)),.182+.028*Vt(M),.008+.083*_],[u*(.094+.019*Je(M)),.132+.033*Vt(M),.039+.07*_]],M%3===0?.0014:.0027,M===2?"#6e6762":g[M%5],.6)}for(let u=0;u<26;u++){const M=2*u/25-1,_=.095*M,x=.104-.044*M*M;m([[_*.81,.208,x*.92],[_,.117,x+.018],[_*.89,.019,x+.014],[_*1.16,-.08+.022*Vt(u*3),x+.045],[_*1.05+.009*Je(u),-.147+.047*Math.abs(M)+.027*Je(7*u),x+.061]],.012+.006*Je(u*4)**2,u===5||u===21?"#62636e":g[u%5])}const v=new sn;for(const[u,M,_]of[["position",f,3],["color",l,3],["uv",d,2]])v.setAttribute(u,new Dn(M,_));v.setIndex(p),v.computeVertexNormals();const h=new ct(v,new pi({vertexColors:!0,side:yt,roughness:.55}));return o.add(h),(u,M,_,x)=>{o.rotation.x=.026*M*Je(u*2-.7),o.rotation.z=.021*M*Vt(u-.3);for(const[A,w,T]of i){const P=T.name!=="Rambut";T.receiveShadow=!(P&&x),A.emissive.setRGB(1,.925,.85).multiplyScalar((.022+(P&&x?.49:.33)*_)*w)}}}class um extends uf{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gm(t)}),this.register(function(t){return new _m(t)}),this.register(function(t){return new Rm(t)}),this.register(function(t){return new wm(t)}),this.register(function(t){return new Cm(t)}),this.register(function(t){return new xm(t)}),this.register(function(t){return new Mm(t)}),this.register(function(t){return new Sm(t)}),this.register(function(t){return new Em(t)}),this.register(function(t){return new mm(t)}),this.register(function(t){return new Tm(t)}),this.register(function(t){return new vm(t)}),this.register(function(t){return new Am(t)}),this.register(function(t){return new bm(t)}),this.register(function(t){return new pm(t)}),this.register(function(t){return new ym(t)}),this.register(function(t){return new Pm(t)})}load(n,t,i,o){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const f=zi.extractUrlBase(n);a=zi.resolveURL(f,this.path)}else a=zi.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){o?o(f):console.error(f),r.manager.itemError(n),r.manager.itemEnd(n)},c=new rc(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(f){try{r.parse(f,a,function(p){t(p),r.manager.itemEnd(n)},s)}catch(p){s(p)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,o){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===Lc){try{a[qe.KHR_BINARY_GLTF]=new Lm(n)}catch(l){o&&o(l);return}r=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Wm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const l=this.pluginCallbacks[p](f);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[l.name]=l,a[l.name]=!0}if(r.extensionsUsed)for(let p=0;p<r.extensionsUsed.length;++p){const l=r.extensionsUsed[p],d=r.extensionsRequired||[];switch(l){case qe.KHR_MATERIALS_UNLIT:a[l]=new hm;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[l]=new Um(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[l]=new Dm;break;case qe.KHR_MESH_QUANTIZATION:a[l]=new Im;break;default:d.indexOf(l)>=0&&s[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}f.setExtensions(a),f.setPlugins(s),f.parse(i,o)}parseAsync(n,t){const i=this;return new Promise(function(o,r){i.parse(n,t,o,r)})}}function dm(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pm{constructor(n){this.parser=n,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,o=t.length;i<o;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let o=t.cache.get(i);if(o)return o;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let f;const p=new we(16777215);c.color!==void 0&&p.setRGB(c.color[0],c.color[1],c.color[2],Qt);const l=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new zr(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Ar(p),f.distance=l;break;case"spot":f=new df(p),f.distance=l,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),Cn(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=t.createUniqueName(c.name||"light_"+n),o=Promise.resolve(f),t.cache.add(i,o),o}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(t.cache,s,c)})}}class hm{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(n,t,i){const o=[];n.color=new we(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],Qt),n.opacity=a[3]}r.baseColorTexture!==void 0&&o.push(i.assignTexture(n,"map",r.baseColorTexture,In))}return Promise.all(o)}}class mm{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class gm{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Lt(s,s)}return Promise.all(r)}}class _m{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class vm{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class xm{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=o.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,In)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Mm{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Sm{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(s[0],s[1],s[2],Qt),Promise.all(r)}}class Em{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Tm{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(s[0],s[1],s[2],Qt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,In)),Promise.all(r)}}class bm{constructor(n){this.parser=n,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Am{constructor(n){this.parser=n,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Rm{constructor(n){this.parser=n,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,o=i.textures[n];if(!o.extensions||!o.extensions[this.name])return null;const r=o.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,a)}}class wm{constructor(n){this.parser=n,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(c=f)}return i.loadTextureImage(n,a.source,c)}}class Cm{constructor(n){this.parser=n,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(c=f)}return i.loadTextureImage(n,a.source,c)}}class ym{constructor(n){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const o=i.extensions[this.name],r=this.parser.getDependency("buffer",o.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=o.byteOffset||0,f=o.byteLength||0,p=o.count,l=o.byteStride,d=new Uint8Array(s,c,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(p,l,d,o.mode,o.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(p*l);return a.decodeGltfBuffer(new Uint8Array(m),p,l,d,o.mode,o.filter),m})})}else return null}}class Pm{constructor(n){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const o=t.meshes[i.mesh];for(const f of o.primitives)if(f.mode!==nn.TRIANGLES&&f.mode!==nn.TRIANGLE_STRIP&&f.mode!==nn.TRIANGLE_FAN&&f.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],c={};for(const f in a)s.push(this.parser.getDependency("accessor",a[f]).then(p=>(c[f]=p,c[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const p=f.pop(),l=p.isGroup?p.children:[p],d=f[0].count,m=[];for(const g of l){const v=new mn,h=new ge,u=new En,M=new ge(1,1,1),_=new pf(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&u.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,v.compose(h,u,M));for(const x in c)if(x==="_COLOR_0"){const A=c[x];_.instanceColor=new hf(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);ac.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),m.push(_)}return p.isGroup?(p.clear(),p.add(...m),p):m[0]}))}}const Lc="glTF",Oi=12,Es={JSON:1313821514,BIN:5130562};class Lm{constructor(n){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Oi),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-Oi,r=new DataView(n,Oi);let a=0;for(;a<o;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Es.JSON){const f=new Uint8Array(n,Oi+a,s);this.content=i.decode(f)}else if(c===Es.BIN){const f=Oi+a;this.body=n.slice(f,f+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Um{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,o=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},f={};for(const p in a){const l=Lr[p]||p.toLowerCase();s[l]=a[p]}for(const p in n.attributes){const l=Lr[p]||p.toLowerCase();if(a[p]!==void 0){const d=i.accessors[n.attributes[p]],m=bi[d.componentType];f[l]=m.name,c[l]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(p){return new Promise(function(l,d){o.decodeDracoFile(p,function(m){for(const g in m.attributes){const v=m.attributes[g],h=c[g];h!==void 0&&(v.normalized=h)}l(m)},s,f,Qt,d)})})}}class Dm{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Im{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}}class Uc extends Cf{constructor(n,t,i,o){super(n,t,i,o)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,o=this.valueSize,r=n*o*3+o;for(let a=0;a!==o;a++)t[a]=i[r+a];return t}interpolate_(n,t,i,o){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,f=s*3,p=o-t,l=(i-t)/p,d=l*l,m=d*l,g=n*f,v=g-f,h=-2*m+3*d,u=m-d,M=1-h,_=u-d+l;for(let x=0;x!==s;x++){const A=a[v+x+s],w=a[v+x+c]*p,T=a[g+x+s],P=a[g+x]*p;r[x]=M*A+_*w+h*T+u*P}return r}}const Nm=new En;class Om extends Uc{interpolate_(n,t,i,o){const r=super.interpolate_(n,t,i,o);return Nm.fromArray(r).normalize().toArray(r),r}}const nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},bi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ts={9728:si,9729:Un,9984:Hs,9985:vo,9986:Bi,9987:ti},bs={33071:Gs,33648:Bs,10497:ji},sr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},On={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fm={CUBICSPLINE:void 0,LINEAR:cc,STEP:Rf},cr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bm(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new pi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),e.DefaultMaterial}function jn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Cn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Gm(e,n,t){let i=!1,o=!1,r=!1;for(let f=0,p=n.length;f<p;f++){const l=n[f];if(l.POSITION!==void 0&&(i=!0),l.NORMAL!==void 0&&(o=!0),l.COLOR_0!==void 0&&(r=!0),i&&o&&r)break}if(!i&&!o&&!r)return Promise.resolve(e);const a=[],s=[],c=[];for(let f=0,p=n.length;f<p;f++){const l=n[f];if(i){const d=l.POSITION!==void 0?t.getDependency("accessor",l.POSITION):e.attributes.position;a.push(d)}if(o){const d=l.NORMAL!==void 0?t.getDependency("accessor",l.NORMAL):e.attributes.normal;s.push(d)}if(r){const d=l.COLOR_0!==void 0?t.getDependency("accessor",l.COLOR_0):e.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(f){const p=f[0],l=f[1],d=f[2];return i&&(e.morphAttributes.position=p),o&&(e.morphAttributes.normal=l),r&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function Hm(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,o=t.length;i<o;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function km(e){let n;const t=e.extensions&&e.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+lr(t.attributes):n=e.indices+":"+lr(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,o=e.targets.length;i<o;i++)n+=":"+lr(e.targets[i]);return n}function lr(e){let n="";const t=Object.keys(e).sort();for(let i=0,o=t.length;i<o;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Ur(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vm(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const zm=new mn;class Wm{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new dm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,o=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);o=i&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&o<17||r&&a<98?this.textureLoader=new tc(this.options.manager):this.textureLoader=new mf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,o=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][o.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:o.asset,parser:i,userData:{}};return jn(r,s,o),Cn(s,o),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let o=0,r=t.length;o<r;o++){const a=t[o].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let o=0,r=n.length;o<r;o++){const a=n[o];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const o=i.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[f,p]of a.children.entries())r(p,s.children[f])};return r(i,o),o.name+="_instance_"+n.uses[t]++,o}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const o=n(t[i]);if(o)return o}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let o=0;o<t.length;o++){const r=n(t[o]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let o=this.cache.get(i);if(!o){switch(n){case"scene":o=this.loadScene(t);break;case"node":o=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":o=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":o=this.loadAccessor(t);break;case"bufferView":o=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":o=this.loadBuffer(t);break;case"material":o=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":o=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":o=this.loadSkin(t);break;case"animation":o=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":o=this.loadCamera(t);break;default:if(o=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!o)throw new Error("Unknown type: "+n);break}this.cache.add(i,o)}return o}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,o=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(o.map(function(r,a){return i.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(r,a){i.load(zi.resolveURL(t.uri,o.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const o=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+o)})}loadAccessor(n){const t=this,i=this.json,o=this.json.accessors[n];if(o.bufferView===void 0&&o.sparse===void 0){const a=sr[o.type],s=bi[o.componentType],c=o.normalized===!0,f=new s(o.count*a);return Promise.resolve(new rn(f,a,c))}const r=[];return o.bufferView!==void 0?r.push(this.getDependency("bufferView",o.bufferView)):r.push(null),o.sparse!==void 0&&(r.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=sr[o.type],f=bi[o.componentType],p=f.BYTES_PER_ELEMENT,l=p*c,d=o.byteOffset||0,m=o.bufferView!==void 0?i.bufferViews[o.bufferView].byteStride:void 0,g=o.normalized===!0;let v,h;if(m&&m!==l){const u=Math.floor(d/m),M="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+u+":"+o.count;let _=t.cache.get(M);_||(v=new f(s,u*m,o.count*m/p),_=new gf(v,m/p),t.cache.add(M,_)),h=new wf(_,c,d%m/p,g)}else s===null?v=new f(o.count*c):v=new f(s,d,o.count*c),h=new rn(v,c,g);if(o.sparse!==void 0){const u=sr.SCALAR,M=bi[o.sparse.indices.componentType],_=o.sparse.indices.byteOffset||0,x=o.sparse.values.byteOffset||0,A=new M(a[1],_,o.sparse.count*u),w=new f(a[2],x,o.sparse.count*c);s!==null&&(h=new rn(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let T=0,P=A.length;T<P;T++){const E=A[T];if(h.setX(E,w[T*c]),c>=2&&h.setY(E,w[T*c+1]),c>=3&&h.setZ(E,w[T*c+2]),c>=4&&h.setW(E,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,a=t.images[r];let s=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,i){const o=this,r=this.json,a=r.textures[n],s=r.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(t,i).then(function(p){p.flipY=!1,p.name=a.name||s.name||"",p.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(p.name=s.uri);const d=(r.samplers||{})[a.sampler]||{};return p.magFilter=Ts[d.magFilter]||Un,p.minFilter=Ts[d.minFilter]||ti,p.wrapS=bs[d.wrapS]||ji,p.wrapT=bs[d.wrapT]||ji,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==si&&p.minFilter!==Un,o.associations.set(p,{textures:n}),p}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(n,t){const i=this,o=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(l=>l.clone());const a=o.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",f=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(l){f=!0;const d=new Blob([l],{type:a.mimeType});return c=s.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const p=Promise.resolve(c).then(function(l){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){const h=new $i(v);h.needsUpdate=!0,d(h)}),t.load(zi.resolveURL(l,r.path),g,void 0,m)})}).then(function(l){return f===!0&&s.revokeObjectURL(c),Cn(l,a),l.userData.mimeType=a.mimeType||Vm(a.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),l});return this.sourceCache[n]=p,p}assignTexture(n,t,i,o){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return o!==void 0&&(a.colorSpace=o),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const o=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new _f,$o.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new vf,$o.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(o||r||a){let s="ClonedMaterial:"+i.uuid+":";o&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),o&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return pi}loadMaterial(n){const t=this,i=this.json,o=this.extensions,r=i.materials[n];let a;const s={},c=r.extensions||{},f=[];if(c[qe.KHR_MATERIALS_UNLIT]){const l=o[qe.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),f.push(l.extendParams(s,r,t))}else{const l=r.pbrMetallicRoughness||{};if(s.color=new we(1,1,1),s.opacity=1,Array.isArray(l.baseColorFactor)){const d=l.baseColorFactor;s.color.setRGB(d[0],d[1],d[2],Qt),s.opacity=d[3]}l.baseColorTexture!==void 0&&f.push(t.assignTexture(s,"map",l.baseColorTexture,In)),s.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,s.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(s,"metalnessMap",l.metallicRoughnessTexture)),f.push(t.assignTexture(s,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=yt);const p=r.alphaMode||cr.OPAQUE;if(p===cr.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,p===cr.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ht&&(f.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new Lt(1,1),r.normalTexture.scale!==void 0)){const l=r.normalTexture.scale;s.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&a!==Ht&&(f.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ht){const l=r.emissiveFactor;s.emissive=new we().setRGB(l[0],l[1],l[2],Qt)}return r.emissiveTexture!==void 0&&a!==Ht&&f.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,In)),Promise.all(f).then(function(){const l=new a(s);return r.name&&(l.name=r.name),Cn(l,r),t.associations.set(l,{materials:n}),r.extensions&&jn(o,l,r),l})}createUniqueName(n){const t=xf.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,o=this.primitiveCache;function r(s){return i[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return As(c,s,t)})}const a=[];for(let s=0,c=n.length;s<c;s++){const f=n[s],p=km(f),l=o[p];if(l)a.push(l.promise);else{let d;f.extensions&&f.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(f):d=As(new sn,f,t),o[p]={primitive:f,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(n){const t=this,i=this.json,o=this.extensions,r=i.meshes[n],a=r.primitives,s=[];for(let c=0,f=a.length;c<f;c++){const p=a[c].material===void 0?Bm(this.cache):this.getDependency("material",a[c].material);s.push(p)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(c){const f=c.slice(0,c.length-1),p=c[c.length-1],l=[];for(let m=0,g=p.length;m<g;m++){const v=p[m],h=a[m];let u;const M=f[m];if(h.mode===nn.TRIANGLES||h.mode===nn.TRIANGLE_STRIP||h.mode===nn.TRIANGLE_FAN||h.mode===void 0)u=r.isSkinnedMesh===!0?new Mf(v,M):new ct(v,M),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),h.mode===nn.TRIANGLE_STRIP?u.geometry=xs(u.geometry,ic):h.mode===nn.TRIANGLE_FAN&&(u.geometry=xs(u.geometry,Tr));else if(h.mode===nn.LINES)u=new Wr(v,M);else if(h.mode===nn.LINE_STRIP)u=new Sf(v,M);else if(h.mode===nn.LINE_LOOP)u=new Ef(v,M);else if(h.mode===nn.POINTS)u=new Tf(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(u.geometry.morphAttributes).length>0&&Hm(u,r),u.name=t.createUniqueName(r.name||"mesh_"+n),Cn(u,r),h.extensions&&jn(o,u,h),t.assignFinalMaterial(u),l.push(u)}for(let m=0,g=l.length;m<g;m++)t.associations.set(l[m],{meshes:n,primitives:m});if(l.length===1)return r.extensions&&jn(o,l[0],r),l[0];const d=new Sn;r.extensions&&jn(o,d,r),t.associations.set(d,{meshes:n});for(let m=0,g=l.length;m<g;m++)d.add(l[m]);return d})}loadCamera(n){let t;const i=this.json.cameras[n],o=i[i.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ai(kn.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):i.type==="orthographic"&&(t=new ec(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Cn(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let o=0,r=t.joints.length;o<r;o++)i.push(this._loadNodeShallow(t.joints[o]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(o){const r=o.pop(),a=o,s=[],c=[];for(let f=0,p=a.length;f<p;f++){const l=a[f];if(l){s.push(l);const d=new mn;r!==null&&d.fromArray(r.array,f*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new bf(s,c)})}loadAnimation(n){const t=this.json,i=this,o=t.animations[n],r=o.name?o.name:"animation_"+n,a=[],s=[],c=[],f=[],p=[];for(let l=0,d=o.channels.length;l<d;l++){const m=o.channels[l],g=o.samplers[m.sampler],v=m.target,h=v.node,u=o.parameters!==void 0?o.parameters[g.input]:g.input,M=o.parameters!==void 0?o.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",h)),s.push(this.getDependency("accessor",u)),c.push(this.getDependency("accessor",M)),f.push(g),p.push(v))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(f),Promise.all(p)]).then(function(l){const d=l[0],m=l[1],g=l[2],v=l[3],h=l[4],u=[];for(let M=0,_=d.length;M<_;M++){const x=d[M],A=m[M],w=g[M],T=v[M],P=h[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=i._createAnimationTracks(x,A,w,T,P);if(E)for(let S=0;S<E.length;S++)u.push(E[S])}return new sc(r,void 0,u)})}createNodeMesh(n){const t=this.json,i=this,o=t.nodes[n];return o.mesh===void 0?null:i.getDependency("mesh",o.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,o.mesh,r);return o.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,f=o.weights.length;c<f;c++)s.morphTargetInfluences[c]=o.weights[c]}),a})}loadNode(n){const t=this.json,i=this,o=t.nodes[n],r=i._loadNodeShallow(n),a=[],s=o.children||[];for(let f=0,p=s.length;f<p;f++)a.push(i.getDependency("node",s[f]));const c=o.skin===void 0?Promise.resolve(null):i.getDependency("skin",o.skin);return Promise.all([r,Promise.all(a),c]).then(function(f){const p=f[0],l=f[1],d=f[2];d!==null&&p.traverse(function(m){m.isSkinnedMesh&&m.bind(d,zm)});for(let m=0,g=l.length;m<g;m++)p.add(l[m]);return p})}_loadNodeShallow(n){const t=this.json,i=this.extensions,o=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],a=r.name?o.createUniqueName(r.name):"",s=[],c=o._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(o.getDependency("camera",r.camera).then(function(f){return o._getNodeRef(o.cameraCache,r.camera,f)})),o._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let p;if(r.isBone===!0?p=new Af:f.length>1?p=new Sn:f.length===1?p=f[0]:p=new ac,p!==f[0])for(let l=0,d=f.length;l<d;l++)p.add(f[l]);if(r.name&&(p.userData.name=r.name,p.name=a),Cn(p,r),r.extensions&&jn(i,p,r),r.matrix!==void 0){const l=new mn;l.fromArray(r.matrix),p.applyMatrix4(l)}else r.translation!==void 0&&p.position.fromArray(r.translation),r.rotation!==void 0&&p.quaternion.fromArray(r.rotation),r.scale!==void 0&&p.scale.fromArray(r.scale);return o.associations.has(p)||o.associations.set(p,{}),o.associations.get(p).nodes=n,p}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],o=this,r=new Sn;i.name&&(r.name=o.createUniqueName(i.name)),Cn(r,i),i.extensions&&jn(t,r,i);const a=i.nodes||[],s=[];for(let c=0,f=a.length;c<f;c++)s.push(o.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let p=0,l=c.length;p<l;p++)r.add(c[p]);const f=p=>{const l=new Map;for(const[d,m]of o.associations)(d instanceof $o||d instanceof $i)&&l.set(d,m);return p.traverse(d=>{const m=o.associations.get(d);m!=null&&l.set(d,m)}),l};return o.associations=f(r),r})}_createAnimationTracks(n,t,i,o,r){const a=[],s=n.name?n.name:n.uuid,c=[];On[r.path]===On.weights?n.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(s);let f;switch(On[r.path]){case On.weights:f=Ga;break;case On.rotation:f=Ha;break;case On.translation:case On.scale:f=Ba;break;default:switch(i.itemSize){case 1:f=Ga;break;case 2:case 3:default:f=Ba;break}break}const p=o.interpolation!==void 0?Fm[o.interpolation]:cc,l=this._getArrayFromAccessor(i);for(let d=0,m=c.length;d<m;d++){const g=new f(c[d]+"."+On[r.path],t.array,l,p);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Ur(t.constructor),o=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)o[r]=t[r]*i;t=o}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const o=this instanceof Ha?Om:Uc;return new o(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Xm(e,n,t){const i=n.attributes,o=new yf;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],c=s.min,f=s.max;if(c!==void 0&&f!==void 0){if(o.set(new ge(c[0],c[1],c[2]),new ge(f[0],f[1],f[2])),s.normalized){const p=Ur(bi[s.componentType]);o.min.multiplyScalar(p),o.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new ge,c=new ge;for(let f=0,p=r.length;f<p;f++){const l=r[f];if(l.POSITION!==void 0){const d=t.json.accessors[l.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){const v=Ur(bi[d.componentType]);c.multiplyScalar(v)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(s)}e.boundingBox=o;const a=new Pf;o.getCenter(a.center),a.radius=o.min.distanceTo(o.max)/2,e.boundingSphere=a}function As(e,n,t){const i=n.attributes,o=[];function r(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(const a in i){const s=Lr[a]||a.toLowerCase();s in e.attributes||o.push(r(i[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});o.push(a)}return Mt.workingColorSpace!==Qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),Cn(e,n),Xm(e,n,t),Promise.all(o).then(function(){return n.targets!==void 0?Gm(e,n.targets,t):e})}async function Km(){const e=new AbortController,n=setTimeout(()=>e.abort(),18e3);try{let t=function(Q,ae,Ve){xe=.16+.84*Ve,N.material.opacity=.38*ae;const Re=Q.x/Math.max(.85,Q.y),Ae=Q.z/Math.max(.85,Q.y);Re===te&&Ae===ue||(te=Re,ue=Ae,N.position.set(-.88*Re,.019-.88*(Re*T.x+Ae*T.z),-.88*Ae),X=-1,i())},i=function(){if(!(ee<.02&&X>=0&&X<.02&&!me)){X=ee,L.updateMatrixWorld(!0),I.clearRect(0,0,128,128),I.strokeStyle="#121924",I.lineCap="round",I.lineJoin="round";for(const{nodes:Q,size:ae}of V)I.beginPath(),I.lineWidth=ae,Q.forEach((Ve,Re)=>{F.setFromMatrixPosition(Ve.matrixWorld).sub(L.position);const Ae=Ve.name==="Head"?.155:0,U=64+40*(F.x-te*(F.y+$+Ae-.88)),Ze=64+40*(F.z-ue*(F.y+$+Ae-.88));Re?I.lineTo(U,Ze):(I.moveTo(U,Ze),I.lineTo(U+.1,Ze))}),I.stroke();if(d.vehicle.visible){I.lineWidth=1.9;const Q=(ae,Ve,Re=!1)=>{F.set(0,ae,Ve).applyMatrix4(d.vehicle.matrixWorld).sub(L.position);const Ae=64+40*(F.x-te*(F.y-.88)),U=64+40*(F.z-ue*(F.y-.88));Re?I.moveTo(Ae,U):I.lineTo(Ae,U)};I.beginPath();for(const ae of[-.535,.55])for(let Ve=0;Ve<=24;Ve++){const Re=Ve*Math.PI/12;Q(.345+.317*Math.sin(Re),ae+.317*Math.cos(Re),!Ve)}Q(.345,.55,!0),Q(.306,.05),Q(.69,-.43),Q(.345,-.535),Q(.345,.55,!0),Q(.74,.16),Q(.78,-.4),Q(.96,-.43),I.stroke()}D.needsUpdate=!0}},o=function(Q,ae,Ve){if((L.position.x!==Q.x||L.position.z!==Q.z)&&(T=Po(Q.x,Q.z),T.x=Ct(T.x,-.18,.18),T.z=Ct(T.z,-.18,.18),R.quaternion.setFromUnitVectors(x,A.set(-T.x,1,-T.z).normalize()),h.setFromUnitVectors(v,A),N.quaternion.copy(R.quaternion),N.position.set(-.88*te,.019-.88*(te*T.x+ue*T.z),-.88*ue)),L.position.set(Q.x,Q.y+.003,Q.z),u.setFromAxisAngle(v,-Q.facing),s.quaternion.copy(h).multiply(u),Q.riding){const Ze=Math.sin(Q.facing),Pe=-Math.cos(Q.facing),De=zt(Q.x+Ze*.535,Q.z+Pe*.535),Me=zt(Q.x-Ze*.55,Q.z-Pe*.55),je=Math.atan2(De-Me,1.085);L.position.y=Math.max(L.position.y-.04,(De+Me)*.5+.003),s.quaternion.copy(u),s.rotateX(je),s.rotateZ(Q.lean)}s.visible=!Ve,$=Q.lift;const Re=Q.facing+Q.duck+2*Q.prone+Q.lift+Q.landing+Q.peekX;me=Math.abs(Re-ke)>5e-4,ke=Re,R.position.y=.013-$,R.material.opacity=1-.88*$,R.scale.y=1+Q.prone*.68,R.scale.x=1+Q.prone*.44,N.position.y=.019-.88*(te*T.x+ue*T.z)-$,ee+=(Q.speed-ee)*(1-Math.exp(-ae*23));const Ae=Ct(ee/.48,0,1),U=Ct((ee-1.8)/1.9,0,1);P.weight=1-Ae,E.weight=Ae*(1-U),S.weight=Ae*U,le=Q.stride,E.timeScale=S.timeScale=0,E.time=le*E.getClip().duration,S.time=le*S.getClip().duration;for(const{bone:Ze,q:Pe,pos:De}of w)Ze.quaternion.copy(Pe),Ze.position.copy(De);c.update(ae);for(const{bone:Ze,q:Pe,pos:De}of w)Pe.copy(Ze.quaternion),De.copy(Ze.position);m(Q,ae),M.copy(u).invert().multiply(h).multiply(u).invert(),_.quaternion.premultiply(M),ie+=(Q.turning-ie)*(1-Math.exp(-ae*10)),_.rotateZ(-ie*.022*Ae),_.rotateX(-.04*Ct((Q.speed-ee)*3,-1,1)),f.rotateY(-.085*ie),Q.riding!==d.vehicle.visible&&(X=-1),d.animate(Q,ae),l(Q.riding?Q.pedalPhase:le*Math.PI*2,Ae,xe,Q.portrait),i()};const r=await fetch(Uf("penjelajah.glb"),{signal:e.signal});if(!r.ok)throw Error();const a=await new um().parseAsync(await r.arrayBuffer(),""),s=a.scene,c=new Lf(s),f=s.getObjectByName("Head"),p=s.clone(!0),l=fm(f),d=cm(s),m=rm(s),g=Ft("kain");s.traverse(Q=>{Q instanceof ct&&(Q.receiveShadow=!0,Q.material.name==="Kain"&&(Q.material.map=g,Q.material.needsUpdate=!0))});const v=new ge(0,1,0),h=new En,u=new En,M=new En,_=s.getObjectByName("Chest"),x=new ge(0,0,1),A=new ge,w=["Pelvis","Chest","Head",...["L","R"].flatMap(Q=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(ae=>ae+Q))].map(Q=>{const ae=s.getObjectByName(Q);return{bone:ae,q:ae.quaternion.clone(),pos:ae.position.clone()}});let T=Po(0,0);const[P,E,S]=["Idle","Walk","Run"].map(Q=>c.clipAction(sc.findByName(a.animations,Q)).play()),R=new ct(new gn(1.26,1.07),new Ht({map:_n(96,96,Q=>{const ae=Q.createRadialGradient(48,48,0,48,48,48);ae.addColorStop(0,"#151323cc"),ae.addColorStop(.52,"#211d2c66"),ae.addColorStop(1,"#16132200"),Q.fillStyle=ae,Q.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));R.quaternion.setFromUnitVectors(new ge(0,0,1),new ge(-T.x,1,-T.z).normalize());const L=new Sn;L.add(s,R);const D=_n(128,128,()=>{});D.name="cast";const N=new ct(new gn(3.2,3.2),new Ht({map:D,transparent:!0,depthWrite:!1,opacity:.38}));N.quaternion.copy(R.quaternion),N.position.set(-.7,.019-.7*T.x-.35*T.z,-.35),L.add(N);const I=D.image.getContext("2d",{willReadFrequently:!0}),O=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const Q of["L","R"])O.push([["Thigh"+Q,"Calf"+Q,"Shoe"+Q],6.5],[["UpperArm"+Q,"Forearm"+Q],6]);const V=O.map(([Q,ae])=>({nodes:Q.map(Ve=>s.getObjectByName(Ve)),size:ae})),F=new ge;let X=-1,te=.84,ue=.4,me=!0,ke=0,$=0,ee=0,le=0,ie=0,xe=1;return{root:L,pedestrian:p,update:o,shadows:t,dispose(){c.stopAllAction(),c.uncacheRoot(s)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(n)}}const An="#191a1c",Fi="#a6a9aa",$n="#525657",Ym="#f5efc6",qm="#303033";function ho(e,n,t,i,o=!1){const r=new et(e,n,t),a=(p,l,d,m=$n,g=6)=>r.rod(p,l,d,d,m,g,"vehicle"),s=(p,l,d,m,g,v,h)=>r.box(p,l,d,m,g,v,h,"vehicle");r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049);function c(p,l,d=12){let m;for(const[g,v,h,u,M=0]of p){const _=Array.from({length:d},(x,A)=>[g,v+h*Ye(A*on/d),M+u*Xe(A*on/d)]);if(m)for(let x=0;x<d;x++){const A=(x+1)%d,w=be(l,.79+.32*Ye(x*on/d)),T=be(l,.79+.32*Ye(A*on/d));r.face(m[x],m[A],_[A],_[x],[w,T,T,w],"vehicle")}m=_}}function f(p,l,d,m,g,v=22){for(let h=0;h<v;h++){const u=on*h/v,M=on*(h+1)/v;for(const _ of[-1,1]){const x=(A,w,T)=>[p+Ye(A)*w,.328+Xe(A)*w,_*T];r.face(x(u,l-m,d*.82),x(M,l-m,d*.82),x(M,l,d),x(u,l,d),g,"vehicle"),r.face(x(u,l,d),x(M,l,d),x(M,l+m*.31,0),x(u,l+m*.31,0),g,"vehicle")}}}for(const p of[-.624,.624]){r.ao(p,0,.42,.31,.05),f(p,.269,.057,.069,An),f(p,.21,.039,.019,Fi),a([p,.328,-.084],[p,.328,.084],.056,$n,10);for(let l=0;l<10;l++){const d=l*on/10;a([p,.328,0],[p+.205*Ye(d),.328+.205*Xe(d),0],.01,Fi,4)}for(const l of[-1,1])s(p,.329,l*.087,.035,.038,.016,Fi),p>0?a([p,.33,l*.078],[.442,.846,l*.079],.027,Fi):(a([p,.33,l*.082],[-.42,.664,l*.113],.031,"#814536"),a([p,.33,l*.086],[-.089,.319,l*.091],.039,$n))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],i),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],qm),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],i),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],i,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],i,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],Ym,10),a([.373,.487,0],[.437,1.009,0],.055,An),a([.482,1,0],[.342,.983,-.384],.025,An),a([.482,1,0],[.342,.983,.384],.025,An),a([-.205,.389,-.144],[-.205,.389,.144],.121,$n,12),s(-.222,.326,0,.33,.147,.289,An),a([-.84,.349,.153],[-.123,.254,.153],.061,$n,12),a([-.802,.352,.185],[-.276,.285,.185],.048,Fi,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,$n),s(-.844,.557,0,.036,.146,.245,An),s(.62,.828,0,.043,.097,.275,An);for(const p of[-1,1]){const l=p*.182;a([.426,1.052,l],[.417,1.261,l*1.83],.009,$n),c([[.38,1.27,0,0,l*1.85],[.397,1.27,.052,.087,l*1.85],[.441,1.27,.043,.076,l*1.85],[.451,1.27,0,0,l*1.85]],An,8),a([.52,1.01,l],[.577,1.01,l],.038,"#db932e"),a([-.682,.699,l*.76],[-.23,.615,l*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,l*1.35],.019,An,5)}o&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function jm(){ho(-8.12,it(-8.12)+1.118,-.173,"#394857",!0),ho(Ne(-124)+4.8,-124,ye*.48,"#853326"),ho(Ne(39)-2.72,39,-ye*.62,"#283333",!0),ho(-34.6,it(-34.6)+1.91,-.58,"#873836")}function $m(e,n,t){const i=new ge(0,1,0),o=new Vs().setFromNormalAndCoplanarPoint(i,new ge(0,.038,0)),r=new ai,a=new ge,s=new ge,c=new ge,f=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid"]);for(const g of n.children)(g.isLight||g===t||f.has(g.name))&&g.layers.enable(1);r.layers.set(1);let p,l="",d=-10;function m(g,v,h,u,M){if(!e||u==="Rendah"||M<.76||v.water<.07){dn.reflection.value=0;return}const _=u==="Tinggi"?512:320,x=v.key+":"+_+":"+g.aspect+":"+g.fov;if(g.getWorldDirection(a),p&&l===x&&h-d<.95&&(h-d<(u==="Tinggi"?.088:.142)||s.distanceToSquared(g.position)<.006&&a.distanceToSquared(c)<7e-5))return;l=x,d=h,c.copy(a),s.copy(g.position),p||(p=new fi(_,Math.round(_*.67)),dn.sheet.value=p.texture),p.setSize(_,Math.round(_*.67));const A=s.x+c.x*6,w=s.z+c.z*6,T=Po(A,w);i.set(-T.x,1,-T.z).normalize(),o.setFromNormalAndCoplanarPoint(i,new ge(A,bt(A,w)+.038,w)),r.position.copy(s).addScaledVector(i,-2*o.distanceToPoint(s)),r.up.set(0,1,0).applyQuaternion(g.quaternion).reflect(i),r.lookAt(a.reflect(i).add(r.position)),r.projectionMatrix.copy(g.projectionMatrix),r.projectionMatrixInverse.copy(g.projectionMatrixInverse),r.updateMatrixWorld(),dn.mirrorProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const P=e.getRenderTarget(),E=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(p),e.render(n,r),dn.reflection.value=.94}finally{e.setRenderTarget(P),e.shadowMap.needsUpdate=E}}return{update:m,dispose(){dn.sheet.value=null,p?.dispose()}}}function Zm(e){const t=new sn,i=new Float32Array(8500*6),o=new Float32Array(8500*2);for(let l=0;l<8500;l++){const d=Math.random(),m=Math.random(),g=Math.random();i.set([d,m,g,d,m,g],6*l),o[2*l+1]=1}t.setAttribute("position",new rn(i,3)),t.setAttribute("tip",new rn(o,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new we}},a=new zn({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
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
    }`}),s=new Wr(t,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",e.add(s);let c=0,f=0,p=0;return(l,d,m,g)=>{const v=Math.min(.25,Math.max(0,d-p));if(p=d,s.visible=l.rain>.001,!s.visible)return;const h=m==="Rendah"?3100:m==="Sedang"?6400:8500;t.setDrawRange(0,2*Math.floor(h*l.rain*(g?.36:1))),c+=v,f+=v*l.wind*(.86+.14*Math.sin(d*.57)),r.tick.value=c,r.wind.value=l.wind,r.drift.value=f,r.strength.value=l.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*l.day)}}const xi=(e,n,t)=>new we(e).lerp(new we(n),t),Ji=e=>Math.max(0,Math.min(1,e)),Dr=2*Math.PI,Ir={seconds:{value:0},strength:{value:.14}},Rs=["foliage","fronds","meadow","verge"];function Qm(e){e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",We.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),Object.assign(e.uniforms,Ir),e.vertexShader=`uniform float seconds; uniform float strength;
`+e.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.71+.29*sin(dot(position.xz,vec2(.13,.19))+.83*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function Jm(e){const n=e.material.map,t=_n(1536,768,()=>{}),i=t.image,o=i.getContext("2d"),r=i.width,a=i.height;t.name="liveSky",e.material.color.set(16777215),gt.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:t},c.uniforms.skyYaw={value:e.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const f=c.key+"-"+!!n.image;if(f===s)return;s=f;const{gold:p,day:l,night:d,cloud:m,fog:g,dir:v}=c,h=1-l,u=xi(1334714,10266808,m).lerp(new we(330788),h),M=c.mist.clone().lerp(new we(16751698),p*.76).lerp(new we(2635863),d*.6),_=o.createLinearGradient(0,0,0,.56*a);if(_.addColorStop(0,u.getStyle()),_.addColorStop(.53,u.clone().lerp(M,.21).getStyle()),_.addColorStop(.89,M.getStyle()),_.addColorStop(1,c.mist.getStyle()),o.fillStyle=_,o.fillRect(0,0,r,a),n.image?.width>4&&(o.globalAlpha=(.83-.32*p)*(.13+l*.87)*(1-.72*g),o.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12+m*.17-.46*c.rain)+")",o.drawImage(n.image,0,0,r,a),o.filter="none",o.globalAlpha=1),d>.1&&m<.8)for(let T=1;T<720;T++){const P=Math.sin(T*78.298)*5261.133;o.fillStyle="rgba(234,243,255,"+d*(1-m)*(.23+.65*(P-Math.floor(P)))+")",o.fillRect(T*271.147%r,Math.abs(Math.cos(T*31.181))*a*.449,T%7?1:1.74,T%7?1:1.74)}const x=v.clone().applyAxisAngle(new ge(0,1,0),-e.rotation.y),A=(Math.atan2(x.z,-x.x)/Dr+1)%1*r,w=a*(.5-Math.asin(x.y)/Math.PI);o.globalAlpha=(1-m*.99)*(1-g)*Ji(l+d+.1);for(const T of[A-r,A,A+r]){const P=o.createRadialGradient(T,w,1,T,w,d>.6?64:170);P.addColorStop(0,d>.6?"#f8faff":"#fff8da"),P.addColorStop(.11,d>.6?"#9abced87":"#ffdc867d"),P.addColorStop(1,d>.6?"#73a5fc00":"#ffab4700"),o.fillStyle=P,o.fillRect(T-180,w-180,360,360),o.fillStyle=d>.6?"#e1edff":"#fff7d9",o.beginPath(),o.ellipse(T,w,5.4/Math.max(.23,Math.hypot(v.x,v.z)),5.4,0,0,Dr),o.fill()}o.globalAlpha=1,t.needsUpdate=!0,e.material.map=t}}function e1(e){const{altitude:n,cloud:t,day:i,gold:o,night:r,fog:a,rain:s,sun:c,heat:f}=e,p=n<-.09?-1:1,l=new ge(p*Math.cos(e.a),Math.max(.07,n*p),.145+.14*Math.cos(e.a)).normalize(),d=xi(13623519,9871268,t).lerp(new we(16758147),o*.75).lerp(new we(2373199),1-i),m=xi(15200255,14147309,t).lerp(new we(16763301),o*.47).lerp(new we(9547483),1-i),g=xi(16047300,12963796,t).lerp(new we(7834802),1-i),v=xi(16774375,16747335,o).lerp(new we(10865407),1-i),h=i*c*3.12*f+r*.32*(1-t*.79),u=.625+i*(.675+t*.74-.55*s-.2*o),M=xi(16185847,14936303,t).lerp(new we(16623477),o*.66).lerp(new we(8560083),1-i).multiplyScalar(.16+i*(.91-.25*t-.22*s)*f);return{...e,dir:l,mist:d,hemi:u,power:h,tint:M,ambient:m,ground:g,sun:v,glow:Math.max(r,1-i),shadow:Ji(h/2.4)}}function t1(e,n,t,i){const o=Jm(n);let r="",a,s="";const c=_n(96,96,(g,v,h)=>{const u=g.createRadialGradient(48,48,1,48,48,48);u.addColorStop(0,"#fffcef"),u.addColorStop(.14,"#ffde9ca1"),u.addColorStop(.38,"#ffae5d3b"),u.addColorStop(1,"#ff993300"),g.fillStyle=u,g.fillRect(0,0,v,h)}),f=Array.from({length:7},()=>{const g=new ct(new gn(3.85,3.85),new Ht({map:c,transparent:!0,blending:yo,depthWrite:!1}));return g.visible=!1,e.add(g),g}),p=new Ar(16759402,0,12,1.87),l=new Ar(16760692,0,11,1.78);i&&e.add(l,p);for(const g of Rs)gt[g].onBeforeCompile=Qm;const d=n1(i?Zm(e):null);return(g,v,h,u,M)=>{const _=M?"ref":Math.floor(no.minute)+no.preset+no.values.join("/"),x=_!==r||u!==s;if(x){r=_,s=u,a=e1(Df(M?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:no)),e.userData.weather=a,e.fog.near=1.2+25*(1-a.fog)**2;const A=u==="Rendah"?93:u==="Sedang"?115:139;e.fog.far=18+(A-18)*(1-a.fog)**1.5,e.fog.color.copy(a.mist),e.background.copy(a.mist),gt.far.color.copy(a.mist).multiplyScalar(1.23),gt.far.color.r*=1.24;for(const w of Rs){const T=gt[w];T.isMeshBasicMaterial?T.color.copy(a.tint).multiplyScalar(.86):T.color.setRGB(.86,.98,1.19).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}gt.asphalt.roughness=1-.39*a.water,gt.asphalt.normalScale.setScalar(.57-.27*a.water),gt.asphalt.color.setScalar(1-.16*a.water),dn.water.value=a.water,dn.haze.value.copy(a.mist),gt.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.12+.85*a.glow),gt.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),gt.pools.opacity=a.glow*(i?.38:.68),gt.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),Ir.strength.value=a.wind}if(o(a),t(g.x,g.z,a,x),a.glow>.015){const A=[];for(const[w,T,P]of Yr){const E=Math.hypot(w-g.x,T-g.z);E<58&&A.push({x:w,z:T,y:bt(w,T)+P,d:E})}A.sort((w,T)=>w.d-T.d);for(let w=0;w<f.length;w++){const T=f[w],P=A[w];if(T.visible=!!P,P&&(T.position.set(P.x,P.y-.066,P.z),T.quaternion.copy(v.quaternion),T.material.opacity=a.glow*.81*Ji((58-P.d)/22)),w>1||!i)continue;const E=w===0?l:p;P?(E.position.set(P.x,P.y-.18,P.z),E.intensity=a.glow*(w?50:55)*Ji((27-P.d)/7)):E.intensity=0}}else{l.intensity=p.intensity=0;for(const A of f)A.visible=!1}return dn.rainClock.value.set(h,a.rain),Ir.seconds.value=h,d(a,h,u,v),a}}function n1(e){const n=document.getElementById("weatherFX"),t=n.getContext("2d"),i=matchMedia("(prefers-reduced-motion:reduce)").matches,o=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,f,p,l)=>{if(e&&e(c,f,p,i),c.rain<=0){s||t.clearRect(0,0,n.width,n.height),s=!0,r=f+5,ka(c);return}const d=Math.min(p==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*d),g=Math.ceil(innerHeight*d);(n.width!==m||n.height!==g)&&(n.width=m,n.height=g),t.clearRect(0,0,m,g),s=!1;let v=!1;if(c.storm&&f>r&&(r=f+6+Math.random()*9,a=f,v=!0),c.storm&&!i&&f-a<.29&&(t.fillStyle="rgba(204,220,255,"+.19*(1-(f-a)/.29)+")",t.fillRect(0,0,m,g)),ka(c,v),e)return;const h=Math.min(o.length,(p==="Rendah"?344:p==="Sedang"?584:850)*(i?.52:1)*c.rain),u=c.wind*.47*(.85+.15*Math.sin(f*.56));t.lineCap="round";for(let _=0;_<3;_++){t.lineWidth=(.62+.35*_)*d,t.strokeStyle="rgba(209,227,243,"+(.16+_*.084)*(.68+c.day*.32)+")",t.beginPath();for(let x=_;x<h;x+=3){const[A,w,T,P]=o[x],E=.64+_*.63+.48*T,S=f*E+w,R=S%1,L=(A+u*S*g/(m+80)+Math.floor(S)*.431)%1*(m+80)-40,D=R*(g+60)-30,N=(5+5.4*_+7*P)*(c.rain*.57+.62)*d;t.moveTo(L,D),t.lineTo(L+u*N,D+N)}t.stroke()}const M=Ji(.53+l.matrixWorld.elements[9]*l.projectionMatrix.elements[5]*.5);t.lineWidth=d,t.strokeStyle="rgba(218,231,242,.24)",t.beginPath();for(let _=0;_<h*.16;_++){const[x,A,w,T]=o[_],P=f*2.8+x,E=P%1;if(E>.57)continue;const S=g*(M+(1-M)*(.21+w*.79)),R=m*((A+Math.floor(P)*.192)%1);Math.abs(R-m*.5)<m*.084&&S<g*.91||(t.moveTo(R+E*12*w,S),t.ellipse(R,S,E*12*w,E*2.7*w,0,0,Dr))}t.stroke()}}function i1(e){const{x:n,z:t,w:i,d:o,yaw:r}=e,a=new et(n,t,r);a.levelHouse(i,o,.4);const s=o/2,c=i/2,f=3.39,p=s-1.8;a.box(0,.2,0,i,.4,o,"#827769","cement",2),a.box(0,1.81,-.91,i,2.98,o-1.8,"#afa79a","cement",3),ht(a,0,.4,p+.02,i,2.94,!1,[.63,1.68,1.24]);const l=a.at(0,p+.08);l.box(0,1.55,0,1.28,2.32,.12,"#38251f");for(const h of[-1,1]){l.box(h*.517,1.56,.071,.096,2.22,.05,"#684135"),a.box(h*(c-.29),1.73,s-.16,.23,2.91,.23,"#60b08a");const u=a.at(h*c,-.91,h*ye/2);ht(u,0,.43,.012,o-1.82,2.87,!1,[1.67,1.64,1.53]),u.box(0,.54,.045,o-1.8,.24,.07,"#746d62");for(const M of[-1.85,-.42,.86,2.13])u.box(M,2.83,.061,.84,.28,.062,"#3d3b37")}const d=c+.45,m=s+.47,g=5.5;for(const h of[-1,1])a.face([-c,f,h*s],[c,f,h*s],[0,g,h*s],null,"#57bd96"),a.face([0,g,-m],[0,g,m],[h*d,f,m],[h*d,f,-m],"#ad8f7e","roof",[4,2]),a.rod([h*d,f,m],[0,g,m],.095,.09,"#544135",5);a.face([-d,2.91,m+.36],[d,2.91,m+.36],[d,3.47,p],[-d,3.47,p],"#7a6555"),a.box(0,2.89,m+.34,2*d,.13,.137,"#4b3729");const v=a.at(-i*.26,s+.03);v.box(0,1.64,0,i*.48,2.78,.15,"#c4bdaf","cement",2);for(const h of[-.76,.64])v.box(h,2.62,.092,.73,.23,.061,"#373731");v.box(0,2.98,.08,i*.49,.14,.25,"#604c3c"),a.box(0,g,0,.24,.15,2*m,"#754f40")}function o1(){for(let o=0;o<7;o++){const r=-62+(o+.5)*17.700000000000003/7,a=(-44.3- -62)/7*1.008+.01,s=new et(Ne(r)-3.59,r,ye/2+Math.atan((Ne(r+1)-Ne(r-1))/2));s.box(0,.15,0,a,.56,.245,"#716e64","cement",1.5),ht(s,0,.005,.132,a,.43,!0,[.77,.81,.71]),s.box(0,.735,0,a,.62,.154,"#e8e7df"),s.box(0,1.055,0,a,.046,.19,"#d3d0be");for(const c of o===6?[-a/2,a/2]:[-a/2])s.box(c,.7,0,.265,1.25,.284,"#f1f0e9"),s.box(c,.183,.011,.29,.41,.29,"#8d897b","cement",1.6);s.block(0,0,a,.3,1.32)}const t=new et(Ne(81.8)+3.53,81.8,ye/2-.148);for(let o=0;o<6;o++){const r=t.at(-4.1+1.64*o,0,ye);r.box(0,.27,0,1.65,.77,.27,"#676656","cement",1.6),ht(r,0,.005,.14,1.65,.647,!0,[.8,.87,.73]),r.box(0,.66,0,1.65,.046,.32,"#ada494"),r.block(0,0,1.65,.3,.68)}const i=t.at(-4.93,2.72,-ye/2);i.box(0,.26,0,5.8,.76,.32,"#777263","cement",2),ht(i,0,0,.17,5.79,.64,!0,[.89,.89,.83]),i.block(0,0,5.8,.34,.68)}const{sin:pn,cos:Nr,PI:Io}=Math;function Dc(e,n,t,i,o,r=0){const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[f,p]=a[c-1],[l,d]=a[c];e.rod([n,t+f*o,i],[n,t+l*o,i],p*o,d*o,be(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}e.rod([n,t+.86*o,i],[n,t+.87*o,i],.43*o,.003,"#392a20",16);for(let c=0;c<17;c++){const f=c*2.399+r,p=o*(.49+.72*c/16),l=o*(2.77-1.03*c/16+.24*pn(c*23)),d=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(g,v)=>{const h=v*o*Math.pow(Math.sin(Io*g),.63)*.135,u=g*p;return[n+u*Nr(f)-h*pn(f),t+.86*o+l*(g-.48*g*g)-.8*p*g**4+.27*Math.abs(h),i+u*pn(f)+h*Nr(f)]};for(let g=0;g<5;g++)for(const v of[-1,1]){const h=g/5,u=(g+1)/5;e.face(m(h,0),m(u,0),m(u,v),m(h,v),[be(d,.55+h),be(d,.55+u),be(d,1.12+.48*u),be(d,1.02+.38*h)],"leaf")}}}function r1(){const e=_n(512,512,(n,t,i)=>{const o=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=o[r],n.fillRect(0,0,t,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,t,2),n.fillRect(0,57,t,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=o[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*pn(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});At("wrap",{map:e,emissiveMap:e})}function ws(e,n,t,i,o,r,a){const s=[1.15,1.13,1.05],c=(f,p)=>[n+(f-.5)*o,t+p*r,i+.019*pn(f*Io)+.015*pn(p*Io)];for(let f=0;f<3;f++){const p=f/3,l=(f+1)/3;e.face(c(p,0),c(l,0),c(l,1),c(p,1),s,"wrap",null,[[p,0],[l,0],[l,1],[p,1]].map(([d,m])=>[.003+.24*d,1-(a+.97-.94*m)/8]))}}function Cs(e,n,t,i,o,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let f=1;f<c.length;f++){const[p,l]=c[f-1],[d,m]=c[f];e.rod([n,t+r*p,i],[n,t+r*d,i],o*l,o*m,f>5?s:a,9)}e.rod([n,t+.21*r,i],[n,t+.59*r,i],o*1.023,o*1.023,"#e1ddbf",9),e.rod([n,t+.28*r,i],[n,t+.44*r,i],o*1.032,o*1.032,s,9),e.rod([n,t+r,i],[n,t+r+.002,i],o*.47,3e-4,s,9)}function a1(e){r1(),Gh("tokoBanner",[],"#952738","#c05e62",4.7,(o,r,a)=>{o.fillStyle="#b64e55",o.fillRect(0,0,r,.095*a),o.fillStyle="#82253a",o.fillRect(0,.79*a,r,.21*a),o.fillStyle="#e3c5a2",o.fillRect(.09*r,.165*a,.214*r,.547*a),o.fillStyle="#f7e8d2",o.beginPath(),o.moveTo(.56*r,.16*a),o.lineTo(.985*r,.16*a),o.lineTo(.985*r,.746*a),o.lineTo(.603*r,.746*a),o.fill(),o.font="bold "+Math.round(a*.32)+"px sans-serif",o.fillStyle="#382938",o.fillText("TOKO GP",r*.786,a*.437,r*.34),o.fillStyle="#fff1c4",o.fillRect(0,.03*a,r,.026*a)});for(let o=0;o<32;o++){const r=l=>[-2.02+4.04*l,3.16-.045*pn(l*Io),5.185+.024*pn(l*24)],a=o/32,s=(o+1)/32,c=r(a),f=r(s),p=l=>[l[0],l[1]-.86,l[2]+.078];e.face(p(c),p(f),f,c,"#ffffff","tokoBanner",null,[[a,0],[s,0],[s,1],[a,1]])}for(const o of[-1,1])e.rod([2.02*o,3.16,5.185],[2.12*o,3.35,5.12],.011,.011,"#574e40",4),e.rod([2.58*o,.23,4.74],[2.58*o,3.31,4.74],.045,.048,"#473f36",12),e.rod([2.58*o,2.01,4.74],[2.58*o,3.22,5.12],.019,.022,"#3d3631"),Dc(e,o*2.21,.232,3.77,.395,o+1);const n=e.at(2.31,4.37);n.box(0,4.19,0,1.436,.929,.033,"#326579");for(const o of[3.79,4.59])n.box(0,o,.026,1.32,.03,.012,"#e8e4cd");for(let o=0;o<4;o++)for(let r=0;r<9;r++)ws(e,-1.99+r*.206,.641+.49*o,2.346,.181,.218+.06*(.5+.5*pn(r+o)),(o*3+r)%8);for(let o=0;o<6;o++)for(let r=0;r<7;r++)ws(e,-1.89+o*.154,2.61-r*.145+.011*pn(o*2),3.91+.04*pn(r*.48+o),.147,.141,(o+1)%8);for(let o=0;o<11;o++)Cs(e,.31+o*.135,1.385,3.17,.051,.28+.06*Nr(o),["#6a913f","#824b21","#6fadb4"][o%3],["#933723","#247867","#b87922"][o%3]),e.box(.27+o*.15,.806,3.51,.136,.9,.038,o%2?"#92633d":"#724b32");for(let o=0;o<3;o++)Cs(e,-1.61+o*.349,.245,3.38,.152,.53,"#47819a","#2f526c");ht(e,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let o=0;o<Bn.steps;o++){const r=e.at(.14,4.06+(o+.5)*Bn.tread);r.level=Bn.floor-(o+1)*Bn.rise-.136,r.box(0,.068,0,3.26,.136,.295,[1.29,1.23,1.11],"cement",1.52),r.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const t=e.at(0,0);for(const o of[-1,1])t.box(o*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);e.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),e.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),Yr.push([...e.xz(.35,4.48),e.level+2.08-.45]);const i=e.at(.23,5.81);i.level=void 0,i.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function s1(){const e=new et(Bn.x,Bn.z,Bn.yaw);e.level=Bn.floor-.24,e.block(0,-.55,5.56,6.94,4.4),e.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),e.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const n of[-1,1]){const t=e.at(n*2.76,-.5,n*Math.PI/2);for(let i=0;i<4;i++){t.box(-3+i*2,2.08,.025,.115,3.89,.078,"#adada7");for(let o=0;o<4;o++)t.box(-2.64+i*2+o*.22,3.39,.032,.12,.145,.08,"#565651")}ht(t,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),t.box(0,.43,.034,7,.54,.08,"#8d8779"),t.box(0,3.81,.034,7,.105,.08,"#a19b90")}e.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const n of[-1,1]){e.box(n*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),e.block(n*2.6,4.75,.12,.12,3.22),e.box(n*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let t=0;t<8;t++)e.box(n*(2.41-.054*t),1.75,3.94,.036,3,.06,"#54504d")}for(let n=0;n<4;n++){e.box(-1.17,.61+.49*n,2.22,1.94,.05,.46,"#84624a");for(let t=0;t<9;t++)e.box(-1.99+t*.206,.763+.49*n,2.25,.154,.235+.07*Math.sin(t+n),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(t+3*n)%5])}e.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),e.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),e.box(0,4,0,5.85,.18,8.31,"#7e8081"),e.box(0,3.88,4.02,5.74,1.19,.24,"#8e9092"),ht(e,0,3.32,4.15,5.71,1.12,!1,[.96,1.08,1.22]),e.box(0,4.51,4.02,5.92,.105,.35,"#575c60"),e.box(0,3.35,4.175,5.87,.096,.15,"#383939");for(const n of[-2.66,2.66])e.box(n,2.31,4.16,.144,4.36,.17,"#626569");e.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let n=0;n<26;n++)e.box(-2.84+n*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");e.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),a1(e),e.rod([2.51,4.4,4.05],[3.42,4.84,4.52],.032,.032,"#454644"),e.bulb(3.47,4.78,4.53,.19,.11,.13,"#4b5051"),e.ao(0,3.65,5.48,.72,.244)}function mo(e,n,t,i){const o=Math.ceil((n-e)/2.1);for(let r=0;r<o;r++){const a=e+(n-e)*r/o,s=e+(n-e)*(r+1)/o,c=(a+s)/2,f=Ne(s)-Ne(a),p=new et(Ne(c)+t*3.03,c,Math.PI/2+Math.atan2(f,s-a)),l=Math.hypot(f,s-a)+.012,d=.65;p.box(0,d/2,0,l,d,.27,"#77786e","cement",1.8),ht(p,0,0,-t*.141,l,d,!0,[.82,.85,.84]),p.box(0,d+.035,0,l,.07,.33,"#c0b8a6"),p.block(0,0,l,.27,d)}}function c1(){const e=new et(70,-464.6,-.096),n="#d5ddbe",t="#47765a",i="#767362";for(let o=-17;o<6;o++)e.ground(0,o*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const o of[-1,1]){const r=o*2.79;e.block(r,0,.88,.84,4.51),e.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){e.box(r,a,0,.89,1.4,.88,i,"cement",1.6);for(let s=0;s<8;s++)e.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}e.box(r,2.22,.405,.16,1.08,.05,t),e.box(5.84*o,.31,0,5.36,.62,.32,t),e.box(5.84*o,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)e.box(o*(3.33+a*.45),.82,0,.26,.51,.21,n);e.block(5.84*o,0,5.36,.34,1.18);for(let a=0;a<7;a++)e.box(o*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])e.box(o*1.92,a,0,.82,.049,.07,"#302f2e");e.block(o*1.92,0,.83,.08,1.7)}e.box(0,4.51,0,6.73,.24,1.02,t),e.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let o=0;o<40;o++)e.box(-3.47+o*.178,4.92,0,.14,.18,1.5,"#434640");e.box(5.4,1.82,0,3.29,1.1,.16,t),e.box(5.4,2.42,0,3.46,.13,.32,"#426047"),e.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),e.block(-5.46,-8.74,14.36,2.84,4);for(let o=0;o<6;o++){const r=-11.7+o*2.39;e.box(r,1.99,-5.91,.19,3.98,.21,t),Vn(e,r+.78,1.02,-7.29,1.36,1.83,1)}e.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),e.box(-5.5,3.96,-5.56,15,.2,.2,t)}function l1(){s1(),f1()}function f1(){o1(),mo(-210,-195,-1),mo(-208,-194,1),mo(-330,-309,-1),mo(98,117,1),c1()}function Ic(e){if(!e.outline)return!1;const n=e.points.map(([l,d])=>[l-e.x,d-e.z]);If(n)<0&&n.reverse();const t=new et(e.x,e.z),i=3.32+.147*(e.id%4),o=.32;t.level=Math.max(...e.points.map(([l,d])=>bt(l,d)))-.126;const r=be(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][e.id%5],1.281),a=n.map(([l,d],m)=>{const[g,v]=n[(m+1)%n.length],h=Math.hypot(g-l,v-d),u=t.at((l+g)*.5,(d+v)*.5,Math.atan2(v-d,l-g)),M=h<2.1?1e5:Pt(...u.xz(0,1.64))-.105*Math.min(h,13);return{q:u,L:h,score:M}}),s=a.reduce((l,d)=>d.score<l.score?d:l);for(const l of a){const{q:d,L:m}=l;ht(d,0,0,0,m,o,!0,[.89,.88,.79]),ht(d,0,o,0,m,i-o,!1,r),d.box(0,i-.08,.064,m+.12,.172,.246,"#674937");const g=Math.floor(m/2.64)||1;if(!(m<1.63))for(let v=0;v<g;v++){const h=m*((v+.5)/g-.5),u=l===s&&v===Math.floor(g/2);if(!u&&l!==s&&v%2===1)continue;const M=Math.min(1.488,m/g-.416),_=u?2.309:1.438,x=u?o:o+.728;d.box(h,x+_/2,.022,M+.115,_+.13,.074,"#714e3b"),Vn(d,h,x,.064,M,_,u?0:1),u&&(d.face([h-1.017,2.789,.71],[h+1.017,2.789,.71],[h+1.017,3.142,0],[h-1.017,3.142,0],"#bd9480","roof",[.71,.33]),d.box(h,2.75,.683,2.047,.076,.108,"#735340"))}}const c=Nf.triangulateShape(n.map(([l,d])=>new Lt(l,d)),[]),f=Math.max(5,Math.min(13,Math.ceil(Math.max(e.w,e.d)/1.9))),p=["#c3a790","#bd9183","#ddc0aa","#cda190"][e.id%4];for(const[l,d,m]of c){let M=function(_,x,A){t.face(_,x,A,null,p,"roof",null,[_,x,A].map(([w,,T])=>[w/3.63,T/3.63]))};const g=n[l],v=n[d],h=n[m],u=[];for(let _=0;_<=f;_++){const x=[];for(let A=0;A<=f-_;A++){const w=(g[0]*(f-_-A)+v[0]*_+h[0]*A)/f,T=(g[1]*(f-_-A)+v[1]*_+h[1]*A)/f,P=Math.min(3.65,Math.abs(Of(n,w,T))*.534);x.push([w,i+P,T])}u.push(x)}for(let _=0;_<f;_++)for(let x=0;x<f-_;x++){const A=u[_],w=u[_+1];M(A[x],A[x+1],w[x]),x<f-_-1&&M(w[x],A[x+1],w[x+1])}}return!0}const di="#65412c",u1="#989588",d1="#f0e8d2";function yi(e,n,t,i,o,r){e.box(0,i/2,0,n+.09,i,t+.09,"#868071","cement",1.6),e.box(0,(o+i)/2,0,n,o-i,t,r);for(const[a,s,c]of[[0,t/2,n],[ye,t/2,n],[ye/2,n/2,t],[-ye/2,n/2,t]]){const f=e.at(0,0,a);ht(f,0,i,s+.012,c,o-i,!1,be(r,1.48)),ht(f,0,0,s+.058,c+.08,i,!0,[.93,.88,.81])}}function hn(e,n,t,i,o,r,a=1,s=di,c=!1){e.box(n,i+r/2,t+.038,o+.13,r+.13,.088,s);const f=o/a;for(let p=0;p<a;p++){const l=n+f*(p+.5-a/2);e.box(l,i+r/2,t+.085,f-.052,r,.031,"#252425"),c?Vn(e,l,i+.018,t+.104,f-.06,r-.29,0,[.91,.73,.62]):(e.box(l,i+.435*r,t+.105,f-.098,.81*r,.024,"#34413e"),e.box(l,i+.445*r,t+.121,f-.062,.036,.029,s),e.box(l,i+.81*r,t+.126,f-.09,.027,.02,"#887a61")),e.box(l,i+r-.236,t+.122,f,.056,.056,s),e.box(l,i+r-.118,t+.124,.03,.214,.023,s)}e.box(n,i-.042,t+.109,o+.21,.074,.18,s)}function No(e,n,t,i,o,r,a="#bda392",s=0,c=0){const f=-n/2,p=n/2,l=i+o,d=t/2+.52;for(const m of[-1,1]){const g=m<0?f:p,v=i-(m>0?c:0),h=g+.46*m,u=v-(l-v)*.46/Math.abs(g-s),M=d*m;e.face([h,u,M],[h,u,-M],[s,l,-M],[s,l,M],be(a,1.29),"roof",[2*d/3.6,Math.hypot(s-h,l-u)/3.6]),e.box(h,u-.075,0,.095,.17,d*2+.05,"#50372b");for(const x of[-d,d])e.rod([h,u-.04,x],[s,l-.04,x],.102,.102,di,6),e.rod([h,u+.04,x],[s,l+.04,x],.05,.064,"#986047",7);const _=e.at(0,m*t/2,m<0?ye:0);_.face([m*f,i-c,0],[m*p,i-c,0],[s*m,l,0],null,r),c&&_.face([m*f,i-c,0],[s*m,l,0],[m*f,i,0],null,r),e.box(0,i-c-.015,m*t/2,n,.115,.11,di)}e.rod([s,l,-d-.11],[s,l,d+.11],.112,.112,"#995338",8)}function Oo(e,n,t,i,o,r,a,s=!0){const c=e.at(n,t),f=o/2,p=r+a;c.face([-f,r,i],[f,r,i],[f,p,0],[-f,p,0],s?u1:"#d4ad99",s?"solid":"roof",[o/3.1,i/3.1]),c.box(0,r-.064,i,o+.06,.123,.097,s?"#898578":"#764533");const l=Math.ceil(o/(s?.135:.44));for(let d=0;d<=l;d++){const m=o*(d/l-.5),g=s?.006:-.094;c.rod([m,p+g,0],[m,r+g,i],s?.017:.05,s?.017:.05,s?"#b5b3a9":di,4)}c.box(0,r-.128,i-.49,o-.15,.145,.102,"#514436")}function Fo(e,n,t,i,o,r=.19,a=d1){e.box(n,(o+i)/2,t,r,o-i,r,a);for(const[s,c,f]of[[i+.17,.34,.095],[i+.368,.056,.123],[o-.169,.162,.062],[o-.058,.057,.138]])e.box(n,s,t,r+f,c,r+f,a)}function p1(e,n,t,i){const a=t/2,s=2.14,c=a-s,f=e.at(0,-s/2);yi(f,n,t-s,.36,3.58,"#e2c597"),i(f,3.58,n,t-s,1.95,"#b29582");const p=e.at(-n/2,-s/2,-ye/2),l=t-s;p.box(0,.36+.2,.034,l,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const g=(m+.5)/77-.5;p.box(l*g,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])hn(p,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])hn(e,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,di,m===-1.05);e.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),e.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),e.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),e.block(-n/2+.91,a+.207,1.871,.404,.144),e.block(-.97,a+.22,1.83,.423,.18);const d=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,g]of d.entries()){if(Fo(e,g,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const v=(g+d[m-1])/2,h=g-d[m-1];e.box(v,.36+.378,a-.12,h,.756,.18,"#e6dfcc"),e.box(v,.36+.78,a-.12,h,.088,.218,"#9b8064")}e.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),e.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),Oo(e,0,c-.035,2.79,n+1.06,3.05,.51)}function h1(e,n,t){const i=t/2,o=.29,r=-.89,a=i-1.43,s=n-1.72,c=e.at(.86,(a+r)/2);yi(c,s,a-r,o,3.03,"#c14d36");const f=e.at(.86,a);No(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),f.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let d=0;d<8;d++)f.box(-.98,3.76+d*.145,.047,5.1-.45*d,.052,.058,"#785636");for(const[d,m,g,v]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])f.rod([d,m,.102],[g,v,.102],.055,.055,"#c19665",4);f.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),hn(f,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),hn(f,.42,.018,o+.033,1.02,2.31,1,"#824526",!0),hn(f,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const d of[-3.69,1.491,3.691])f.box(d,1.681,.031,.075,2.719,.089,"#8e3c29");f.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),f.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),f.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const d of[-3.556,1.37])Fo(f,d,1.283,o,2.777,.181,"#f6ebd8");Oo(f,-1.062,-.083,1.97,6.011,2.883,.543,!1);const p=e.at(-.156,(r-i)/2);yi(p,n-.312,i+r,.203,3.058,"#e3ab86"),No(p,n-.312,i+r,3.058,1.69,"#b66f53");const l=p.at(0,(i+r)/2);hn(l,-3.81,.015,.91,1.31,1.52,2,"#964333"),hn(l,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),Oo(l,-2.78,0,1.41,4.23,2.694,.358),Fo(l,-4.18,1.04,.205,2.65,.125),l.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),l.block(-3.55,.566,1.89,1.196,.214);for(const d of[2.89,4.53])f.rod([d,0,4.15],[d+.065,2.25,4.15],.041,.029,di),f.block(d,4.15,.08,.08,2.25);f.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function m1(e,n,t){const o=n-2.38,r=t/2,a=3.52,s=e.at(2.38/2,0);yi(s,o,t,.44,a,"#b7694a"),No(s.at(0,0,ye/2),t,o,a,2.49,"#ac5e40","#b6937e");const c=s.at(o/2,0,ye/2);for(let p=0;p<55;p++){const l=.47+p*.099,d=Math.min(t,Math.max(0,(6-l)/2.49*t));c.box(0,l,.025,d,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const g=m*.891+p%2*.448;Math.abs(g)<d/2&&c.box(g,l+.045,.027,.012,.089,.009,"#a57e61")}}for(const p of[-5.738,-2.69,.34,3.326,5.738])c.box(p,1.82,.06,.145,3.64,.162,"#a29683");for(const p of[.98,3.96])hn(c,p,.061,1.491,.78,1.196,1,"#6d513b");ht(s,0,.44,r+.032,o,a-.44,!1,[1.48,1.21,.85]);for(let p=-3.43;p<3.8;p+=.66)s.box(p,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const p of[-2.03,-.27])s.box(p,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),hn(s,2.05,r+.041,1.131,1.609,1.532,2);const f=e.at(-o/2,-.4);yi(f,2.38,t-.8,.313,3.071,"#d5b995"),No(f.at(0,0,ye/2),t-.8,2.38,3.071,1.823,"#b88963"),hn(f,0,r-.4,.985,1.31,1.47,2)}function g1(e,n,t,i,o=!1){const r=o?1.707:2.321,a=t/2,s=a-r,c=o?3.89:3.348,f=.29,p=e.at(0,-r/2);yi(p,n,t-r,f,c,o?"#faf6e8":"#b2d7bd"),i(p,c,n,t-r,o?2.311:2.14,o?"#cba893":"#a28a78"),e.box(0,f/2,a-r/2,n,f,r,"#898277");for(let l=-2;l<=2;l++){const d=l*n/5;l===0?e.box(0,f+1.154,s+.039,1.049,2.31,.106,"#352e29"):(hn(e,d,s,.914,1.223,1.59,2,di),e.box(d,.642,a-.144,n/5,.701,.153,o?"#ccc9b6":"#88877d"),e.box(d,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let l=0;l<6;l++)Fo(e,(l/5-.5)*(n-.223),a-.147,f,2.843,.132);Oo(e,0,s-.03,r+.573,n+.904,2.943,.485,!o)}function _1(e,n){if(![12,14,15,16,28].includes(e.id))return!1;const t=new et(e.x,e.z,e.yaw);return t.levelHouse(e.w,e.d,.29),t.ao(0,0,e.w*1.32,e.d*1.24),e.id===28?p1(t,e.w,e.d,n):e.id===14?h1(t,e.w,e.d):e.id===15?m1(t,e.w,e.d):g1(t,e.w,e.d,n,e.id===12),!0}const ys="#c7bca8",v1="#78412b",Nc=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function Or(e,n,t,i,o,r,a=!1){const s=t/2+.55,c=i/2+.56,f=[-s,n,c],p=[s,n,c],l=[s,n,-c],d=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),g=[-m,n+o,0],v=[m,n+o,0],h=2*s/3.7,u=2*c/3.7,M=(s-m)/3.7,_=Math.hypot(c,o)/3.7,x=Math.hypot(s-m,o)/3.7,A=be(r,1.35);if(e.face(f,p,v,g,A,"roof",null,[[0,0],[h,0],[h-M,_],[M,_]]),e.face(l,d,g,v,A,"roof",null,[[0,0],[h,0],[h-M,_],[M,_]]),e.face(p,l,v,null,A,"roof",null,[[0,0],[u,0],[u/2,x]]),e.face(d,f,g,null,A,"roof",null,[[0,0],[u,0],[u/2,x]]),a){e.box(0,n-.095,0,s*2,.2,c*2,ys);return}for(const[w,T]of[[f,g],[p,v],[l,v],[d,g],[g,v]])e.rod(w,T,.099,.098,"#854e3e");e.box(0,n-.102,0,s*2,.205,c*2,"#714630"),e.box(0,n-.09,0,s*2+.04,.085,c*2+.04,ys)}function Ps(e,n,t,i,o,r,a){e.box(n,t,i+.027,o+.13,r+.14,.13,"#574233"),Vn(e,n,t-r/2,i+.103,o,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])e.box(n+s*(o/2+.017),t,i+.1,.065,r+.08,.083,a);e.box(n,t-r/2-.064,i+.112,o+.28,.098,.23,"#b3a698"),e.box(n,t+r/2+.056,i+.083,o+.18,.08,.157,a)}function x1(e){if(e.osm==851182190)return i1(e);if(_1(e,Or)||Ic(e))return;const{x:n,z:t,yaw:i,w:o,d:r,id:a}=e,s=new et(n,t,i),c=Ff.includes(a),f=r/2,p=Tt(n,t)<51,l=z(.19,.47),d=l+(c?3.48:z(2.83,3.47)),m=Math.min(r*.25,z(1.24,2.13)),g=f-m;s.levelHouse(o,r,l);const v=c?"#edcc92":Wt(Nc),h=c?"#447260":Wt([v1,"#5b473c","#876348","#607772","#4c564a"]),u=be(v,1.17);s.box(0,(d+l)/2-.059,-m/2,o,d-l-.08,r-m,"#bdb4a1"),s.box(0,l/2,0,o+.27,l,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,l-.045,0,o+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,o*1.6,r*1.5);const M=d-.18;ht(s,0,l,g+.014,o,M-l,!1,be(u,.68)),l>.3&&ht(s,0,0,f+.104,o+.245,l-.098,!0);const _=s.at(0,-f,ye);ht(_,0,l,.014,o,M-l,!1,u);for(const T of[-1,1]){const P=s.at(T*o/2,-m/2,T*ye/2);if(ht(P,0,l,.014,r-m,M-l,!1,u),p&&ht(P,T*-m/2,0,.14,r+.185,l-.088,!0),p||r>13)for(const E of[-1,1])Ps(P,E*(r-m)*.226,l+1.585,.021,1.47,1.53,h);a%2===0&&P.box(0,l+.19,.027,r-m,.38,.056,"#807465")}if(Or(s,d,o,r,Math.min(3.28,Math.min(o,r)*z(.21,.32)),Wt(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),Tt(n,t)>112)return;const x=Math.max(2,Math.round(o/3.5)),A=c?"#538471":Wt(["#dad1bc","#a6987c","#d7c8b0","#786459"]),w=c?"#4e8065":"#877461";for(let T=0;T<=x;T++){const P=(o-.45)*(T/x-.5);if(a%3!==2)for(const[S,R,L,D]of[[l+.66,l+.81,.146,.106],[l+.81,d-.45,.106,.092],[d-.45,d-.37,.092,.133],[d-.37,d-.29,.134,.14]])s.rod([P,S,f-.16],[P,R,f-.16],L,D,A,14);else s.box(P,(l+d)/2-.08,f-.16,.2,d-l-.09,.22,A);if(s.box(P,l+.34,f-.16,.28,.68,.3,w),s.box(P,l+.697,f-.16,.32,.095,.36,"#d7c9b4"),s.box(P,d-.36,f-.16,.28,.24,.34,h),p&&T!==0&&(T+a)%2===0&&Dc(s,P-.49,l+.02,f-.47,.365,a%4),T===x)continue;const E=(o-.45)*((T+.5)/x-.5);if(p){const S=d-.52;if(S-.165>l+2.45){s.box(E,S,g+.03,1.28,.235,.063,"#3a322a");for(let R=-1;R<=1;R++)s.box(E,S+.082*R,g+.074,1.32,.039,.08,h)}}if(T===Math.floor(x/2)||c&&T%2===1){s.box(E,l+1.225,g+.044,1.67,2.45,.151,"#514339"),Vn(s,E,l+.01,g+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const R of[-1,1])s.box(E+R*.124,l+1.14,g+.154,.032,.188,.056,"#af9155");if(p){const R=f-.7;s.rod([E,d-.16,R],[E,d-.47,R],.014,.014,"#39382e",5),s.rod([E,d-.55,R],[E,d-.43,R],.179,.046,"#475142",10),s.bulb(E,d-.574,R,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(E,g+.48,1.03,.55,"#8e643d","solid",l+.023);for(const L of[-1,1])s.ground(E+.39*L,g+.48,.041,.54,"#443927","solid",l+.027)}const S=Math.max(1,Math.ceil(l/.18)-1);for(let R=1;R<=S;R++){const L=l*(1-R/(S+1));s.box(E,L/2,f+.12+R*.274,2.06,L,.287,[1.08,1.06,1.02],"cement",1.55),s.box(E,L-.016,f+.134+R*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(E,f+.23+S*.138,2.09,.29*S+.16,l)}else if(Ps(s,E,l+1.54,g+.02,Math.min(o/x-.6,2.04),1.66,h),p&&T%2===0){const S=l+.021,R=f-.52;for(const L of[-1,1]){const D=E+L*.59,N=R,I=s.at(D,N,.14*T),O=L===-1?"#9a5540":"#77543a";I.rod([0,S,0],[0,S+.247,0],.109,.163,O,9),I.rod([0,S+.212,0],[0,S+.26,0],.177,.177,"#b56f4d",9),I.bulb(0,S+.24,0,.16,.039,.16,"#332e20","solid",0);const V=.59+.126*Math.sin(T+a+L);for(let F=0;F<3;F++)I.at(0,0,F*ye/3).face([-V*.66,S+.15,0],[V*.66,S+.15,0],[V*.66,S+.15+V,.035],[-V*.66,S+.15+V,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(p){s.box(0,d-.29,f-.13,o+.14,.22,.25,w);for(let P=-o/2;P<o/2;P+=.53)s.box(P,d-.235,f-m/2,.082,.124,m+.81,"#5d4b3a");const T=s.at(0,f+.4);T.rod([-o/2-.54,d-.133,0],[o/2+.56,d-.133,0],.054,.054,"#746d62"),T.rod([o/2-.15,0,-.51],[o/2-.15,d-.13,0],.051,.051,"#7a756e")}c||s.ground(0,f+1.37,o+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function Ls(e,n,t,i,o,r=!1){const a=new et(e,n,t);a.box(0,o/2-.03,0,i,o+.06,.32,"#6e695d");for(const s of[0,ye])ht(a.at(0,0,s),0,0,.166,i,o,!0,[.916,.978,.93]);for(const s of[-1,1])ht(a.at(s*(i/2+.003),0,s*ye/2),0,0,0,.324,o,!0,[.82,.865,.87]);r&&a.box(0,o,0,i+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,i,.326,o+.04)}function M1(){const e=-Math.atan2(19.354,111.79);Ls(-3.156,it(-3.156)+2.087,e,17.605,.473);for(let o=0;o<127;o++){const r=z(-11.34,5.44),a=z(.043,.111);Be.bulb(r,z(.043,.427),it(r)+1.94,a*1.27,a,.087,Wt(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}Ls(-21.98,it(-21.98)-2.93,e,11.53,.52,!0);const n=ye/2-.132;for(const o of[-101])for(const r of o===-101?[1,-1]:[1]){const a=new et(Ne(o)-2.547*r,o,n),s=o===-101?2.18:1.71;a.level=Va(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[o,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-o)/1.34);for(let s=0;s<a;s++){const c=o+(s+.5)/a*(r-o),f=Ne(c)-3.18,p=ye/2-Math.atan((Ne(c-.56)-Ne(c+.56))/1.12),l=new et(f,c,p),d=(c<0?.917:.55)+z(-.018,.021),m=(r-o)*1.015/a;l.level=Va(f,c),l.box(0,d/2,0,m,d,.372,"#79694e"),ht(l,0,0,.194,m,d,!0,[.99,.931,.779]);for(let g=0;g<9;g++)l.bulb(z(-.57,.57),z(.085,d-.061),.17,z(.093,.173),z(.071,.121),.081,Wt(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);l.block(0,0,m,.401,d)}}for(let o=0;o<102;o++){const r=-14.6+.197*o;if(r>0)continue;const a=new et(r,it(r)-2.369,e);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),o%3===0&&a.bulb(0,.038,z(-.29,.27),.089,.057,.071,"#6e654c")}const t=new et(-.594,-26.62,-.116);for(let o=0;o<40;o++){const r=(o-19.5)*.465;t.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let o=0;o<36;o++){const r=26.004+.38*o,a=Ne(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+z(-.24,.24)),s=r<32?21.93:14.23,c=new et((s+a)/2,r),f=(s-a)/2;c.face([-f,.016,-.19],[f,.016,-.19],[f,.016,.19],[-f,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[o,r]of[[9.38,10.26],[21.28,9.85]])new et(13.73,o,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const i=new et(-13.69,it(-13.69)+2.43,e);for(const o of[-1.41,1.41])i.box(o,1.06,0,.38,2.12,.38,"#965338"),i.box(o,2.075,0,.54,.139,.52,"#815034"),i.box(o,2.207,0,.47,.135,.47,"#c99771"),i.block(o,0,.41,.41,2.3)}function S1(){const e=new et(-36,it(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let t=0;t<12;t++){if(t===5)continue;const i=(t-5.5)*3.18;e.box(i,.31,0,3.18,.62,.19,"#777c70"),e.box(i,.807,0,3.18,.38,.169,n[t%5]),e.box(i,1.03,0,3.22,.07,.213,"#72795a"),e.box(i-1.54,.556,0,.175,1.11,.257,"#977155"),e.block(i,0,3.18,.18,1.08)}}function E1(e=T1){lc.slice(fc).forEach(e)}function T1(e){{if(Ic(e))return;const{x:n,z:t,w:i,d:o,yaw:r,id:a}=e,s=new et(n,t,r),c=z(.16,.5),f=c+z(2.95,3.62),p=o/2,l=Math.min(o*.23,1.38),d=p-l;s.levelHouse(i,o,c);const m=be(Wt(Nc),1.04);s.box(0,c/2,0,i+.19,c,o+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,i*1.52,o*1.5),ht(s,0,c,d,i,f-c,!1,be(m,.74)),ht(s.at(0,0,ye),0,c,p,i,f-c,!1,m),Vn(s,0,c,d+.023,Math.min(1.55,i*.45),2.36,0);for(const g of[-1,1]){const v=s.at(g*i/2,-l/2,g*ye/2);ht(v,0,c,0,o-l,f-c,!1,m),o>4.5&&Vn(v,0,c+.71,.026,1.48,1.49,1),i>5.5&&Vn(s,g*i*.304,c+.71,d+.027,Math.min(1.85,i*.236),1.49,1),s.box(g*(i/2-.21),f/2,p-.14,.19,f,.19,a%3===0?"#8e7250":"#e8ddc2")}Or(s,f,i,o,Math.min(3.18,Math.min(i,o)*z(.21,.35)),Wt(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function b1(e=x1){lc.slice(0,fc).forEach(e),S1(),M1(),l1()}function A1(){const e=[[-145,-111,-81,-44.1,-18,18,42,66,96,120,143].map(n=>[Ne(n)-(n===-44.1?3.48:2.87),n]),[-117,-93,-63,-39].map(n=>[n,it(n)+2.37])];for(const n of e)n.forEach(([t,i],o)=>{const r=new et(t,i);if(r.post(0,0,i===-44.1?.09:.13,7.42,i===-44.1?"#373937":"#756f63",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),r.box(0,5.41,0,.38,.42,.33,"#5a5851"),Math.abs(i)>100)for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===e[1];if(i===-44.1){r.box(.095,2.72,.089,.31,.473,.135,"#cbcabe"),r.box(.095,2.962,.1,.34,.036,.16,"#a4a393");for(const c of[2.54,2.88,3.36])r.rod([0,c,0],[0,c+.036,0],.105,.105,"#949684",9);for(const c of[2.57,2.71,2.85])r.box(.098,c,.159,.036,.036,.016,"#303b35");const s=[[.14,2.95,.108],[.2,3.12,.102],[.18,3.25,.09],[.1,3.43,.03],[.086,5.51,.02]];for(let c=1;c<s.length;c++)r.rod(s[c-1],s[c],.013,.013,"#373832",5)}if(o%2===1&&i!==-44.1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),Kr(s,1.852,0,c+.401)}if(o)for(let s=0;s<4;s++){const c=(s-1.5)*.264,f=s<3?7.03:5.43;r.box(c,f,0,.085,.196,.093,"#362f2e");const[p,l]=n[o-1];let d;for(let m=0;m<=7;m++){const g=m/7,v=[p+(t-p)*g+c,f-(s===3?3.8:2.17)*g*(1-g),l+(i-l)*g];d&&Be.rod(d,v,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),d=v}}})}function R1(e,n,t){const i=t===1,o=n*.5,r=uc(t),a=e.slice(1).map(([p,l],d)=>{const[m,g]=e[d],v=Math.hypot(p-m,l-g);return{x:(g-l)/v,z:(p-m)/v,len:v}});function s(p){const l=a[Math.max(0,p-1)],d=a[Math.min(a.length-1,p)],m=Math.max(.75,1+l.x*d.x+l.z*d.z);return{x:(l.x+d.x)/m,z:(l.z+d.z)/m}}let c=0;const f=[];for(let p=0;p<a.length;p++){const l=a[p],d=s(p),m=s(p+1),[g,v]=e[p],h=i&&p===a.length-1?(za-g)/l.z:l.len,u=Math.min(Math.abs(v),Math.abs(e[p+1][1]))<125,M=Math.ceil(h/(i?.285:u?.46:1.07));for(let _=p?1:0;_<=M;_++){const x=_*h/M,A=x/l.len,w=c+x,T=g+l.z*x,P=v-l.x*x,E=d.x+(m.x-d.x)*A,S=d.z+(m.z-d.z)*A,R=dc(t,o,T),L=i&&_===M&&p===a.length-1,D=i?Math.max(0,Math.min(1,(T-5.38)/(za-5.38))):0,N=(I,O=0)=>{const V=P+I*S,F=L?_i(V,-1)+.004:T+I*E,X=Math.abs(I)-R;let te=Lo(t,X,R);return i&&(te+=(Lo(0,0,pc)-te)*D+.0018*D),[F,te+O,V]};f.push({X:T,Z:P,nx:E,nz:S,point:N,w:R,sw:r,l:w,seg:p})}c+=h}return f}const{sin:Ot,cos:xn,PI:fr,abs:ur,hypot:Us}=Math,Pn=e=>Math.min(1,Math.max(0,e)),dr=(e,n,t)=>e.map((i,o)=>i+(n[o]-i)*t);function Ds({path:e,width:n},t){const i=t===1,o=R1(e,n,t);let r,a=19;const s=i?[1.6,1.39,1.115]:[1.53,1.407,1.164];for(const c of o){const{X:f,Z:p,w:l,sw:d,point:m,l:g}=c,v=Us(f,p)<114,h=.44+.16*Ot(g*1.86)+.079*xn(7.45*g),M=[-l-d,-l-.105,-l,-l+.065,-l+.23,-l*.68,-l*.48,-l*.26,0,l*.26,l*.48,l*.68,l-.23,l-.065,l,l+.105,l+d].map((_,x)=>{const A=ur(_)-l,w=A>0,T=m(_),P=Math.sign(_),E=g*P,S=Pn(h+.13*Ot(E*2.41)+.21*xn(E*.38+.48)),R=.034*Ot(g*.88+_*.15)+.023*xn(g*.5-_*3.2)+.018*Ot(g*3.73+x*8.56),L=.066*Math.exp(-(((ur(_)/l-.5)/.176)**2)),D=Pn(1+A/(.13+.24*S)),N=be(dr(s,[1.42,1.21,.93],D),1.03-L+R+D*(.11*S-.05)),I=be(dr([1.15,1.09,.985],[.62,.54,.38],S),1.05+R-.19*Pn(A/d));return{u:_,l:g,p:T,color:N,concrete:I,edge:A,outer:w}});if(r){for(let _=0;_<M.length-1;_++){const x=[r[_],r[_+1],M[_+1],M[_]],A=M[_].outer||M[_+1].outer,w=i&&f>2.7&&!A,T=A?i?"gravel":"cement":w?"gravel":"asphalt",P=A?1.54:i?2.88:3.91;Be.face(...x.map(E=>E.p),x.map(E=>A?E.concrete:w?dr([.87,.81,.69],[1.93,1.72,1.43],Pn((E.p[0]-2.72)*.95+.09*Ot(E.p[2]*3.5)+.066*xn(E.p[0]*2.55))):E.color),T,null,x.map(E=>[E.u/P+.14,E.l/P+.31]))}if(v&&(!i||f<4.83))for(const _ of[-1,1]){const x=i?_:-_;if(!i&&x<0&&ur(p-it(f-2.25))<2.45)continue;const A=_<0?2:14,w=r[A],T=M[A],P=.031+.024*(.5+.5*Ot(g*2.17+_))+.032*(.5+.5*xn(g*7+_)),E=(R,L,D)=>{const N=w.p[0]+R*(T.p[0]-w.p[0])+_*c.nx*L,I=w.p[2]+R*(T.p[2]-w.p[2])+_*c.nz*L;return[N,Lo(t,L,l)+D,I]},S=be([1.31,1.14,.884],.79+.15*xn(g*3.42));if(Be.face(E(0,-P*.45,.002),E(1,-P,.002),E(1,.037+P,.003),E(0,.09,.003),S,"gravel",[.23,.086]),!i&&Math.floor(g/2.93)!==Math.floor(w.l/2.93)){const R=(Math.floor(g/2.93)*2.93-w.l)/(g-w.l);Be.face(E(R,.032,.004),E(R+.026,.032,.004),E(R+.11,d,.004),E(R+.084,d,.004),["#827a6c","#807668","#625545","#645540"])}for(let R=0;R<3;R++){const L=Ot(g*81.29+R*27+_),D=(R+.45+.3*L)/3,N=.105+.101*Ot(R*16+g*34+_),I=.007+.01*(L+1),O=E(D,N,.003),V=be([.31,.26,.192],1+.33*L);Be.face([O[0]-I,O[1],O[2]],[O[0]+.2*I,O[1]+.42*I,O[2]+I],[O[0]+I,O[1],O[2]-I],null,V,"leaf")}}}if(!i&&g>a&&(a=g+36,!v&&Us(f,p)>137)){const[_,,x]=m(l+1.42);if(Pt(_,x)>.28&&!wt(_,x,.4)){const A=new et(_,x,Math.atan2(-c.nx,-c.nz));A.post(0,0,.102,6.2,"#928473",6),A.block(0,0,.19,.19,6.2),A.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),A.box(0,5.99,1.8,.43,.12,.62,"#494b49"),Kr(A,0,1.8,5.9)}}r=M}}function w1(e){Ds(e[0],0),Ds(e[1],1)}function C1(){const e=a=>it(a)-dc(1,Bf,a)*1.015,n=(a,s)=>{let c=-12.15+7.4*s,f=.42+(_i(c,-1)-.43)*a;for(let l=0;l<3;l++)c=-12.15+(e(f)+12.17)*s,f=.42+.38*Ot(fr*s)*(1-a)+(_i(c,-1)-.43)*a;const p=.032*Pn((_i(c,-1)-f)/.46)*Pn((f-.1)/1.05)*Pn((c+12.4)/.7);return[f,Math.max(p,.021*Pn((f-3.6)/.55))+.002,c]};function t(a,s,c,f,p,l){for(let d=0;d<s;d++)for(let m=0;m<a;m++){const g=[c(m/a,d/s),c(m/a,(d+1)/s),c((m+1)/a,(d+1)/s),c((m+1)/a,d/s)],v=g.map(([h,,u])=>be(f,.9+.055*xn(4*h+u)+.076*Ot(3*u+h)+.028*xn(h*17+u*24)));Be.face(...g,v,p,null,g.map(([h,,u])=>[h/l,-u/l]))}for(const d of[0,1])for(const m of[0,1]){const g=m?s:a,v=u=>m?c(d,u/g):c(u/g,d),h=([u,M,_])=>[u,Math.min(-.07,M-.124),_];for(let u=0;u<g;u++){const M=v(u),_=v(u+1);Be.face(M,_,h(_),h(M),[be(f,.74),be(f,.74),be(f,.32),be(f,.32)],p,[.15,.11])}}}t(23,25,n,[1.98,1.78,1.5],"gravel",2.58);for(const a of[-1,1])t(19,10,(c,f)=>{const p=a>0?86.8+f*2.73+.054*c:88.52+c*.71+f*(2.87-.83*c)+.095*Ot(c*14+f*3),l=_i(p,a,.06+c*(a>0?4.86:5.39)),d=Pn(8*Math.min(f,1-f,1-c));return[l,.006+.013*(1-c)**9+d*(.015+.008*Ot(c*fr)+.003*Ot(f*fr))-Math.min(0,Hn(l,p)),p]},a>0?[1.92,1.73,1.49]:[1.15,.99,.794],"gravel",2.46);const i=new et(Ne(86.79)+3.06,86.79,-.148);for(const a of[-1,1])i.box(.41*a,-.053,0,.136,.324,.19,"#958e78","cement",.6),i.box(.41*a,.099,0,.172,.046,.214,"#c7bea7","cement",.5);i.box(0,.03,.056,1.04,.086,.23,"#b0a88c","cement",.65),i.box(0,-.097,.09,.69,.168,.03,"#393728");const o=new et(Ne(-14.68)+2.91,-14.68,-.2);o.post(0,0,.033,1.4,"#81796b",7),o.box(0,1.16,.046,.257,.371,.036,"#d6d5c4");for(const a of[1.05,1.27])o.box(0,a,.066,.018,.018,.01,"#655f50");const r=new et(Ne(-6.8)+2.79,-6.8,-.13);r.box(.55,.127,0,1.12,.48,.28,"#8e836b","cement",.8),r.box(.085,.122,0,.163,.489,.307,"#796e5a","cement",.45);for(let a=0;a<3;a++){const s=.18*a;r.box(.055,-.059+s,.157,.077,.046,.011,"#736954","cement",.16)}r.box(.55,.347,0,1.17,.063,.314,"#ada286","cement",.5),r.block(.55,0,1.12,.28,.39);for(const a of[-1,1])for(let s=0;s<838;s++){const c=-104.75+s*.25;if(Rr(a,c)||Rr(a,c+.25))continue;const f=(p,l)=>{const d=c+p,m=.5+.25*Ot(d*2.09+a)+.18*Ot(d*.84)+.07*xn(d*8.9),g=l===0?.185+.111*m:l===1?.343:.405+.117*m;return[_i(d,a,g),Lo(0,g,pc)+.003,d]};for(let p=0;p<2;p++){const l=[f(0,p),f(.25,p),f(.25,p+1),f(0,p+1)],d=be([1.01,.89,.69],.81+.117*Ot(c*3.1)+.094*xn(c*4.2+a)+.063*Ot(c*.8));Be.face(...l,[d,d,be(d,.8),be(d,.8)],"gravel",null,l.map(([m,,g])=>[m/1.14,g/1.14]))}}}function Oc(e,n,t,i){const[o,r]=kf(e,n,t);return[o,i-Hn(o,r),r]}function Is(e,n=!1){const t=Math.ceil((e.end-e.start)/(n?.45:1.19)),i=(o,r,a)=>Oc(e,o,r,a);for(let o=0;o<t;o++){let m=function(h,u,M,_,x,A,w,T="solid",P=[1,1]){const[E,S]=d(h,u,M),[R,L]=d(_,x,A);Be.face(E,S,L,R,w,T,P)};const r=e.start+(e.end-e.start)*o/t,a=e.start+(e.end-e.start)*(o+1)/t,s=Wa(e,r),c=Wa(e,a),f=n?.091:.184,p=-e.depth*.55*s+.012,l=-e.depth*.55*c+.012,d=(h,u,M)=>[i(r,h,u),i(a,h,M)],g=be(n?"#302e21":"#233733",z(.81,1.07)),v=be(n?"#4f513c":"#5b7872",z(.82,1.15));if(m(-f,p,l,0,p+.004,l+.004,[g,g,v,v],"stream"),m(0,p+.004,l+.004,f,p,l,[v,v,g,g],"stream"),s*c>.5&&z()>.18){const h=r+z(.1,.7)*(a-r),u=p+(l-p)*(h-r)/(a-r)+.008;Be.face(i(h,-f*.62,u),i(h+.013,-.01,u),i(h+.04,f*.47,u),null,"#8ba195")}if(n){for(const h of[-1,1]){const u=x=>.28+.044*Math.sin(2.14*x+h)+.022*Math.sin(7.34*x),M=i(r,h*u(r),-.043),_=i(a,h*u(a),-.043);Be.face(i(r,h*.084,p-.018),i(a,h*.084,l-.018),_,M,[[.17,.14,.092],[.19,.15,.09],[.86,.78,.48],[.77,.67,.46]],"gravel",[.51,.28]),Be.face(M,_,i(a,h*.439,.004),i(r,h*.439,.004),[[.47,.56,.32],[.42,.53,.29],[1.18,1.43,.84],[1.12,1.29,.8]],"grass",[.19,.1])}continue}for(const h of[-1,1]){const u=.045+.006*Math.sin(r*.74+h),M=.045+.006*Math.sin(a*.74+h),_=z(.8,1.07),x=be([1.2,1.15,1.07],_),A=be([.48,.54,.38],_);m(h*.116,p-.07,l-.07,h*.302,u,M,[[.095,.12,.1],[.092,.11,.1],A,A],"cement",[.64,.29]),m(h*.302,u,M,h*.443,u-.007,M-.007,[A,A,x,x],"cement",[.69,.115]),m(h*.443,u-.007,M-.007,h*.48,-.042,-.042,[x,x,A,A],"cement",[.72,.09]),o%2===0&&Be.face(i(r,h*.302,u+.002),i(r+.016,h*.302,u+.002),i(r+.018,h*.443,u-.004),i(r,h*.443,u-.004),"#524f41")}}}function y1(){const e=At("stream");e.onBeforeCompile=n=>{n.uniforms.rainClock=dn.rainClock,n.uniforms.haze=dn.haze,n.vertexShader=`varying vec3 riverPos;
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
        #include <opaque_fragment>`)},Gf.forEach(n=>Is(n,!n.lane)),Is({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t,half:i,grate:o}of Hf){const r=t-i,a=t+i,s=(f,p,l)=>Oc(n,f,p,l),c=(f,p,l,d,m,g,v="solid")=>Be.face(s(f,l,m),s(p,l,m),s(p,d,m),s(f,d,m),g,v,[(p-f)/1.8,(d-l)/1.8]);if(o){for(const f of[-1,1])c(r,a,.237*f,.387*f,.065,"#302f29");for(let f=r;f<a;f+=.088)c(f,f+.038,-.354,.354,.072,"#706c5b"),Be.face(s(f,-.354,.072),s(f,.354,.072),s(f,.354,.033),s(f,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(t-.012,t+.012,-.492,.492,.074,"#45453e");for(const f of[r,a])Be.face(s(f,-.505,.072),s(f,.505,.072),s(f,.505,-.04),s(f,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function ft(e,n,t,i,o,r,a,s,c,f=0,p="foliage"){const l=new et(e,t,r),d=s%2*.5,m=s<2?.5:0,g=be(c,s===0?.76:.48),v=be(c,1.19),h=f?2:1;for(let u=0;u<h;u++){const M=u/h,_=(u+1)/h,x=(T,P)=>[(T-.5)*i,n+P*o,f*(1-Math.abs(2*T-1))+P*a],A=d+.006+.488*M,w=d+.006+.488*_;l.face(x(M,0),x(_,0),x(_,1),x(M,1),[g,g,v,v],p,null,[[A,m+.006],[w,m+.006],[w,m+.494],[A,m+.494]])}}function ut(e,n,t,i=!1,o=0){Hh(e,n,t,i,o);const r=z(0,ye),a=t*z(1.09,1.49);hc(e,n,.334*a,o+t),o<.08&&t>.65&&Be.ao(e,n,a*1.22,a*.95,.025);const s=i?[1.17,1.11,1.23]:Wt([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const f=r+c*ye/2;ft(e,o-.056,n,a*.83,t*.81,f,z(-.26,.26)*t,i?2:3,be(s,.8),t>.95?.15*t:0)}}function ri(e,n,t){Rc(e,n,t,"banana",0),ko(e,n,t*.85,.75),hc(e,n,t*.524,t);const i=z(0,ye);for(let o=0;o<2;o++){const r=i+o*ye/2,a=t*z(.81,1.13),s=t*z(.91,1.06),c=z(-.094,.094)*t;Tt(e,n)>18&&ft(e,0,n,a*.67,s*.8,r,c,1,[.87,.85,.78],.05*t)}Be.rod([e,0,n],[e+.07,1.19,n],.125,.076,"#a59856",6,"palm"),Be.ao(e,n,t*.77,t*.82),Be.block(e,n,.21,.21,1.6)}function Qn(e,n,t,i=!0){const o=e+z(-.56,.56),r=n+z(-.6,.62),a=t*z(.34,.458),s=t*z(.017,.027)*(Tt(e,n)<26?.648:1);ko(o,r,t*.55,1.4);const c=Wt([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(Be.rod([e,-.05,n],[o,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),Be.block(e,n,s*1.87,s*1.87,a),i&&(Be.ao(e,n,4.5,4.5),Tt(e,n)<32))for(let d=0;d<5;d++)Be.rod([e+Xe(d*2.4)*s*2.84,.014,n+Ye(d*2.4)*s*2.84],[e,s*3.8,n],.026,.121,"#574b35",5);const f=i?5:3,p=z()>.41,l=p?[.587,.61,.6]:[.861,.828,.786];for(let d=0;d<f;d++){const m=d*2.4,g=t*(d?z(.13,.269):.02),v=t*(d?z(.53,.74):.84),h=o+g*Xe(m),u=r+g*Ye(m),M=t*z(.365,.514),_=.52+.2*Xe(d*7.91+e),x=a*_,A=x+(v-x)*.69,w=[e+(o-e)*_,x,n+(r-n)*_],T=[o+(h-o)*.68+.422*Xe(e+d*4.811),A,r+(u-r)*.59+.3*Ye(n+d)],P=[.746,.648,.568];if(i&&Tt(e,n)<55){if(Be.rod(w,T,s*.706,s*.39,P,6,"palm",1.56),Be.rod(T,[h,v,u],s*.39,s*.085,P,5,"palm"),d%2===1){const S=[T[0]+.86*Ye(m),A+1.07,T[2]-.62*Xe(m)];Be.rod(T,S,s*.25,.023,P,4,"palm"),ft(S[0],S[1]-.77,S[2],M*.6,M*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else Be.rod([o,a-.12,r],[h,v,u],s*.61,s*.115,P,4,"palm");const E=2;for(let S=0;S<E;S++){const R=m+S*ye/E,L=M*z(-.18,.2),D=p||d===0;ft(h+L*Xe(R),v-.31*M,u+L*Ye(R),M*(i?1.04:1.5),M*z(.83,1.22),R,z(-.38,.38)*M,D?d%2?1:3:0,D?be(l,z(.71,1.11)):be(c,.774),0,D?"fronds":"foliage")}}}function go(e,n,t){const i=z(-.13,.13)*t,o=z(-.11,.11)*t,r=e+i,a=n+o;Be.block(e,n,.33,.33,t);const s=[e+i*.62,t*.56,n+o*.62];Be.rod([e,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",t*.28),Be.rod(s,[r,t,a],.16,.121,"#c1b7ae",8,"palm",t*.23);const c=Math.min(8.75,t*.79);Rc(r,a,t+bt(e,n)-bt(r,a),"palm",c),ko(r,a,c*.68,.88);for(let f=0;f<3;f++){const p=ye*f/3;ft(r,t-c*.32,a,c*.62,c*.61,p,0,0,[.62,.69,.56],0,"fronds")}for(let f=0;f<4;f++)Be.bulb(r+Xe(f*2)*.17,t-.26,a+Ye(f*2)*.15,.14,.185,.14,"#677142")}function P1(e,n,t){const i=t*.44;for(let o=0;o<4;o++){const r=e+z(-.31,.28),a=n+z(-.32,.31);Be.rod([r,0,a],[r+z(-.13,.19),i+.28,a+.065],.025,.019,"#887557",4)}ut(e,n,t-i,!1,i-.117),ft(e,i-.191,n,t*.64,t*.61,ye*.44,.083,0,[.74,.87,.58],.117)}const Fr=(e,n)=>n>=-103&&n<=103&&Math.abs(e-Ne(n))<11.5,an=(e,n)=>Fr(e,n)||e>3.8&&e<8.4&&Math.abs(n-it(e))<1.93||Hn(e,n)<-.05||e>0&&e<8.4&&n<-5.1&&n>-21||e>65&&e<75&&n<-459&&n>-476||n>26&&n<39.5&&e>Ne(n)+2.3&&e<22;function pr(e,n,t){Be.rod([e,0,n],[e+.067,t*.82,n+.25],.059,.013,"#7d7355",5);for(let i=0;i<7;i++){const o=i*2.4,r=t*(.59+.059*i),a=e+.73*Xe(o),s=n+.71*Ye(o);Be.rod([e+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),ft(a,r-.27,s,1.46,.89,o,.1,0,[.77,.86,.54],.125)}Be.block(e,n,.084,.094,t*.9)}function L1(){const e=(n,t,i,o,r,a=!1)=>{const s=Ne(t)+n*i,c=new et(s,t,0);c.level=bt(s,t);for(let f=0;f<17;f++){const p=f*2.4+t*1.65,l=o*(.69+.27*Ye(f*4.177)+.065*Xe(f*3+t)),d=r*(.32+.67*f/16),m=v=>{const h=(a?.058:.022)*(.06+.94*Xe(ye*v)**.66),u=.02+l*(1.3*v-.46*v*v)-v*v*v*.76*d;return[-1,1].map(M=>[d*v*v*Ye(p)+M*h*Xe(p),u,d*v*v*Xe(p)-M*h*Ye(p)])},g=a?["#913441","#b74949","#9e4056"][f%3]:["#67803b","#638a49","#95a54b","#62753c"][f%4];for(let v=0;v<4;v++){const[h,u]=m(v/4),[M,_]=m((v+1)/4),x=be(g,.34+v*.24);c.face(h,u,_,M,[x,be(x,.91),be(x,1.2),be(x,1.36)],"leaf")}}};for(let n=0;n<10;n++)ut(Ne(86.27)+3.98+.49*n,86.27-.071*n,.91+.07*Ye(n),!1,.59);for(let n=0;n<10;n++)ut(Ne(87.2)-4.3-.43*n,87.2-.061*n,.79+.09*Xe(n),!1,.06);for(const[n,t,i,o,r,a]of[[-1,91.82,3.11,.38,.28],[-1,92.18,3.68,.56,.36],[-1,92.49,4.07,.61,.3],[-1,83.6,3.9,1.63,.83],[-1,84.3,4.38,1.58,.8],[-1,83.2,4.75,1.53,.74],[1,90.27,4.28,.71,.58],[1,90.78,4.45,.51,.71],[1,91.4,3.89,.55,.45],[-1,-.46,4.73,1.39,.54,!0],[-1,-.02,4.6,1.05,.47,!0],[1,2.17,3.45,.92,.54],[1,1.8,3.63,1.04,.53],[1,-.1,3.41,.65,.46],[1,-5.68,3.49,.78,.53],[1,-6.21,3.58,.81,.57],[1,-11.27,3.37,1.29,.47],[1,-42.02,4.08,1.35,.54,!0],[1,-42.89,4.1,1.11,.54,!0],[1,-43.35,3.62,.87,.53],[-1,-45.15,4.23,1.13,.54],[-1,-39.94,3.42,1.18,.53]])e(n,t,i,o,r,a);for(const[n,t,i,o]of[[1,89.6,99,.43],[1,72,85.62,.52],[-1,72.5,87.8,.67],[1,-5.93,4.36,.73],[1,-13.18,-7.58,1.04],[1,-23.7,-15.44,.98],[1,-37.9,-26.3,.56],[1,-63,-42.98,.97],[-1,-43,-37.2,.81],[-1,-61,-45.34,.29],[1,-94,-69,.61],[-1,14,24,.51],[1,44,68,.71],[-1,91.73,96.6,.42]])for(let r=t;r<i;r+=.51){const a=Ne(r)+n*(3.46+.085*Xe(r*4.02));if(wt(a,r,.09))continue;const s=n>0&&r>-15.9&&r<-4.55?.48:1,c=o*s*(.89+.18*Ye(r*1.92)+.19*Xe(3.88*r));ut(a,r,c,!1,.012),c>.48&&ft(a-n*.34,.09,r,1.12,c*.78,.76*Xe(r*4),-.14,3,[1.16,1.21,.96],.14)}for(const[n,t,i]of[[-1,91.55,97.3],[-1,86.54,88.29],[1,89.87,96.4]])for(let o=t;o<i;o+=.183)for(let r=0;r<5;r++){const a=(n>0?3.49:2.77)+r*.333+.066*Ye(o*15),s=Ne(o)+n*a,c=.22+.091*Ye(o*4+r*5)+.043*Xe(o*17);ft(s,-.017,o,.65,c,.9*Xe(o*8.61+r),.027,1,[.78,.94,.66],.079,"verge")}for(let n=0;n<19;n++){const t=-44.64-n*1.015;ut(Ne(t)-5.1,t,2.72+.49*Ye(n*2.21),!1,.23)}}function U1(){const e=(i,o,r=1)=>!an(i,o)&&Pt(i,o)>r&&!wt(i,o,Math.min(.97,r)),n=(i,o,r,a)=>{(!Fr(i,o)&&e(i,o,.39)||Fr(i,o)&&o<46&&o>-39&&Pt(i,o)>.69&&!wt(i,o,.33))&&a(i,o,r)};for(const[i,o,r]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(i,o,r,Qn);for(const[i,o,r]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(i,o,r,go);for(const[i,o,r]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(i,o,r,ri);pr(-3.61,it(-3.61)-3.8,4.561),pr(-1.52,it(-1.52)-3.774,4.396);for(let i=0;i<26;i++){const o=-9.77+.39*i,r=it(o)-3.09;ut(o,r,z(.26,.595))}for(let i=0;i<195;i++){const o=-11.84+i%65*.2,r=it(o)-(2.91+.58*Math.floor(i/65)),a=z(.225,.61),s=z(0,ye);if(o+.84*a>.27)continue;const c=.81+.19*Xe(1.86*o-.96*r);ft(o,-.035,r,a*1.68,a*c,s,.15*Ye(i*2.4),2,[.51*c,.72*c,.62*c],.084,"meadow"),i%3===0&&ft(o,-.035,r,a*1.32,a*.83,s+ye/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let i=0;i<26;i++){const o=z(-8.8,5.28);ut(o,it(o)+z(2.08,2.45),z(.57,1.126),!1,z(.186,.332))}for(const i of[-.33,1.23,1.91,2.84])ut(i,it(i)+2.16,z(.89,1.319),!0,.341);for(let i=-24;i<-21.4;i+=.776)ut(Ne(i)-4.64,i,z(1.46,2.227),!1,.345),ut(Ne(i)-3.59,i,z(.312,.688));for(let i=38;i<45;i+=.87)ut(10.8,i,z(1.13,2.224));for(let i=0;i<11;i++)ut(28+.64*i,31.235,z(1.05,2.244));pr(11.49,26.256,4.47);for(let i=0;i<7;i++)ut(4.44+.57*Ye(i),-1.117+.85*Xe(i),1.157,!1,.129);for(let i=26.7;i<39.2;i+=.615)i>28.6&&i<36.7||ut(Ne(i)+4.293,i,.47);for(let i=-11.79;i<4.39;i+=.88)ut(i,it(i)+z(2.51,2.89),z(.91,1.53),!1,.358),i>-5&&P1(i,it(i)+z(3.53,3.97),z(1.99,2.93));for(const i of[3.75,-3.79,-8.76])ut(i,it(i)+2.25,z(.71,1.255),!0,.326);for(let i=-18;i<5;i+=.773){const o=i>0?-.37-.14*Ye(i*3):i;(i<-6.19||i>2.15)&&ut(o,it(o)-z(3.81,4.07)-Math.max(0,i)*.79,z(.412,1.186)),i<3.3&&ut(o,it(o)-z(2.741,3.28)-Math.max(0,i)*.72,z(.23,.517))}for(const[i,o,r]of[[2,4.5,4.2],[-39.4,5,3.5],[86.5,7,4.4]])ri(Ne(i)+o,i,r);for(const[i,o,r]of[[85,-6,2.25],[83.7,-6.3,1.8],[84,-4.8,1.63],[-1.2,-4.3,1.45],[-.5,-4,1.44],[.3,-4.35,1.17],[1,-4,1.05],[-39.5,-4.1,1.81],[-40.2,4,1.84],[-43.8,4.5,1.34]])ut(Ne(i)+o,i,r,i===-.5);for(let i=92.9;i<97.2;i+=.51)ut(Ne(i)-5.65,i,.97,!1,.045);for(let i=77.4;i<86.4;i+=.56)ut(Ne(i)+4.44,i,1.14,!1,.34);const t=(i,o,r,a)=>{const s=Ne(o)+r;wt(s,o,.23)||i(s,o,a)};for(const[i,o,r]of[[3.9,6.9,10.6],[-12,7.8,10],[-45,7.4,8.6],[-53,-5.6,9.9],[87.9,8,11],[82,6,8.3],[75,-6,8],[72,6,10],[61,5,8],[52,-6,9.6],[47,7,12],[-5.3,5.4,9],[-14,5.9,9.3],[-26,5.5,11],[-35,6.4,9.7],[-44.5,5,11.2],[-50.6,5.3,9.6],[-56,6,9.4],[-68,5,12],[-76,-7,11],[-86,4.9,9],[-95,-6,9]])t(Qn,i,o,r);for(const[i,o]of[[79.2,7.2],[71,-8],[54,6],[-47,-6],[-69,7],[-78,8],[-97,-6]])t(go,i,o,12.8);for(const[i,o,r]of[[1.1,4.7,4.3],[-48.8,5,4.7],[84,7,4.2],[72,4.9,4],[57,-4,4.5],[-2.8,4.3,4.7],[-11,4.5,4],[-23,4.8,4.9],[-28,-4.5,4.1],[-45.2,-5,5.3],[-46.3,6.7,3.6],[-53,-5,4.8],[-59,-6,4.1],[-71,5.6,4.3],[-98,6,4.9]])t(ri,i,o,r);for(const[i,o,r,a]of[[84,88,-6.1,.75],[68,80,-4.6,1.12],[51,76,4.2,1.42],[47,61,-4.5,1.3],[-24,3,4.38,2.42],[-42,-24,4.73,1.41],[-90,-53,4.3,1.94],[-53,-42,4.6,1.33],[-97,-68,-4.1,1.6],[-43,-36,-4,1.55],[-65,-45,-5.17,2.35],[-35,-25,-5.2,1.42],[2,14,-3.9,1.5],[23,35,-3.9,1.5]])for(let s=i;s<=o;s+=.72){const c=Ne(s)+r;wt(c,s,.11)||ut(c,s,a*(.99+.17*Ye(s*1.8)+.13*Xe(s*.84)),!1,0)}for(let i=-99;i<=99;i+=.38)for(const o of[-1,1]){if(Rr(o,i))continue;const r=Ne(i)+o*(2.76+.067*Ye(2*i));Pt(r,i)>.22&&!wt(r,i,.12)&&ft(r,-.021,i,.64,.155+.065*Ye(i*3),1.14+1.7*Xe(i*6.8),.08,2,[.6,.76,.54],.06,"meadow")}for(let i=0;i<176;i++){const o=z(-124,61),r=z(-123,124);!e(o,r,3.4)||o>-25&&o<26&&r>-42&&r<45||(i%4===0?go(o,r,z(8,15)):Qn(o,r,z(7,14),Tt(o,r)<78))}for(let i=0;i<82;i++){const o=i*2.4,r=z(113,144);e(Xe(o)*r,Ye(o)*r,1.4)&&Qn(Xe(o)*r,Ye(o)*r,z(10,19),!1)}for(const i of[!1,!0])for(let o=-107;o<(i?109:-16);o+=1.56)for(const r of[-1,1]){if(i&&o>-41&&o<47)continue;const a=i?Ne(o)+r*z(3.44,6.37):o,s=i?o:it(o)+r*z(2.43,5.41);if(!e(a,s,.74))continue;const c=z();c<.113?Qn(a,s,z(6.5,11.81)):c<.158?go(a,s,z(7,14)):c<.266?ri(a,s,z(2.9,4.76)):c<.88&&ut(a,s,z(.77,1.87),c<.321)}for(let i=-76;i<-38;i+=4.6)for(const o of[-1,1]){const r=it(i)+o*3.05;e(i,r,.51)&&Qn(i,r,8.32+1.72*Ye(i),!1),ut(i,it(i)+o*2.71,1.93)}for(let i=0;i<83;i++){const o=5-i*.365;for(const r of[-1,1]){const a=it(o)+r*(1.702+.185*Xe(i*4.251+r));an(o,a)||ft(o,-.016,a,.384+.13*Ye(i*5),.168+.08*Xe(i*2),ye*(.4+.354*Ye(i*7.6+r)),.015,2,[.48,.53,.45],0,"meadow")}}for(let i=0;i<1710;i++){const o=z()<.61,r=i<668?z(-21,5):o?z(-108,108):z(-110,4),a=Wt([-1,1])*(z(.13,1.73)+(o?2.25:1.24)),s=o?Ne(r)+a:r,c=o?r:it(r)+a;if(an(s,c)||Pt(s,c)<.13)continue;const f=z(.103,.387),p=z(0,ye);ft(s,-.026,c,.47,f,p,.023,2,[.55,.7,.53],0,"meadow"),i<360&&ft(s,-.015,c,.51,f,p+ye/2,0,2,[.51,.58,.47],0,"meadow")}for(const i of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const o of[-1,1]){const r=it(i)+o*3.12;ft(i,0,r,6.81,6.62,ye/2+.22*o,.4,0,[.7,.82,.73],0),ft(i,0,r,4.75,3.81,ye/2-.27*o,.15,3,[.78,.8,.73],0)}L1()}function D1(){function e(i,o,r){const a=.017*r,s=z(0,ye),c=z()>.78,f=r*(c?.54:.34),p=r*(c?.68:.85);Be.rod([i,0,o],[i,f+.18*r,o],a,a*.62,[.79,.73,.65],5,"palm",r/4),Be.block(i,o,a*1.9,a*1.9,f+.12*r),Be.ao(i,o,3.1,3.1,.024);const l=c?0:Wt([1,3]),d=be([.61,.64,.57],z(.88,1.27));for(let m=0;m<3;m++)ft(i,f-r*.08,o,p,r-f,s+m*ye/3,z(-.46,.46),l,d,0,"fronds");c||ft(i,f-r*.16,o,p*.77,r*.53,s+ye*.57,.47,0,[.74,.81,.74])}function n(i,o){return o<-457&&o>-475&&Math.abs(i-70)<8?!1:Tt(i,o)>114&&Tt(i,o)<563&&!wt(i,o,1.45)&&Pt(i,o)>1.5}for(let i=0;i<1300;i++){const o=z(-555,555),r=z(-555,555);n(o,r)&&(e(o,r,z(5.8,14.7)),i%4===0&&n(o+4,r+3)&&e(o+4,r+3,z(6,12)))}for(const{x:i,z:o,len:r,dx:a,dz:s,half:c}of wr)for(let f=.32;f<r;f+=z(.65,1.63)){const p=i+a*f/r,l=o+s*f/r;if(!(Tt(p,l)<106||Tt(p,l)>536))for(const d of[-1,1]){const m=x=>[p-s*x*d/r,l+a*x*d/r],[g,v]=m(c+z(.23,1.57));if(an(g,v)||Pt(g,v)<.15||wt(g,v,.13))continue;const h=z(0,ye);ft(g,-.01,v,z(.58,1.56),z(.15,.65),h,.18,2,[.6,.68,.54],0,"meadow");const[u,M]=m(c+z(2.2,5.67));if(!n(u,M))continue;const _=z();if(_<.066)e(u,M,z(6.7,13.5));else if(_<.087)ri(u,M,z(3.5,4.8));else if(_<.36){const x=z(.77,1.84);for(let A=0;A<2;A++)ft(u,0,M,x*1.68,x,h+ye*.5*A,.05,3,[.85,1,.87])}}}const t=new Set;for(const{x:i,z:o,dx:r,dz:a,len:s,half:c,idx:f}of wr)for(const p of[-1,1])for(let l=0;l<(f<2?5:4);l++){const d=[4.3,5.4,6.3,7.8,9.1][l];for(let m=z(.1,d);m<s;m+=d*z(.76,1.15)){const g=m/s,v=p*(c+[4.4,9.9,16.8,25.6,37][l]+z(-1.7,1.7))/s,h=i+r*g-a*v,u=o+a*g+r*v;if(Tt(h,u)>539||an(h,u)||Pt(h,u)<2.42||wt(h,u,1.48)||h>-25&&h<23&&u>-32&&u<39&&l===0)continue;const M=Math.floor(h/3.88)*4096+Math.floor(u/3.88);if(t.has(M))continue;t.add(M);const _=z(6.9,12.4)+l*1.16;l<2&&z()<.26?ri(h,u,z(3.2,5.6)):(e(h,u,_),Tt(h,u)<137&&ko(h,u,_*.45,.57));const x=l===0?3:2;for(let A=0;A<x;A++){const w=h+z(-2.41,2.41),T=u+z(-2.41,2.41);if(an(w,T)||wt(w,T,.59)||Pt(w,T)<1.48)continue;const P=z(0,ye),E=z(1.5,3.2)+.5*l,S=be([.73,.86,.73],z(.67,1.06)),R=Wt([0,1,3,3]);for(const L of[P,P+ye/2])ft(w,-.067,T,E*1.45,E,L,.16,R,S,l===0?.16:0)}}}}function I1(){for(let e=-536;e<536;e+=9)for(let n=-536;n<536;n+=9){const t=e+z(-3.5,3.5),i=n+z(-3.5,3.5);if(Tt(t,i)>540||an(t,i)||Pt(t,i)<26||wt(t,i,1.7))continue;const o=z(0,ye),r=z(4.7,9.1),a=be([.63,.75,.68],z(.83,1.14)),s=z()<.31?1:0;for(const p of[o,o+ye/2])ft(t,-.09,i,r*1.28,r,p,.27,s,a);const c=t+3.6,f=i+z(-4,4);if(!wt(c,f,.64)&&!an(c,f))for(const p of[o,o+ye/2])ft(c,-.075,f,5.3,r*.45,p,.19,3,[.71,.79,.69])}}function N1(){for(const[e,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let t=e;t<n;t+=.88)for(const i of[-1,1]){const o=Ne(t)+i*z(3.57,4.42);an(o,t)||wt(o,t,.48)||Pt(o,t)<1.08||(z()<.06?Qn(o,t,z(7.1,11.9),!1):z()<.09?ri(o,t,z(2.69,4.7)):ut(o,t,z(.72,1.85)))}}function O1(){N1();for(const{x:e,z:n,len:t,dx:i,dz:o,half:r}of wr){const a=Math.atan2(-o,i);for(let s=0;s<t;s+=z(1.27,2.37)){const c=e+i*s/t,f=n+o*s/t;if(Tt(c,f)>528)continue;const p=Tt(c,f)<132;for(const l of[-1,1]){const d=new et(c,f,a),m=r+z(.23,.56),[g,v]=d.xz(0,m*l);if(an(g,v)||Pt(g,v)<.14||wt(g,v,.18))continue;const h=z(.14,.54),u=z();if(u>.56&&Hn(...d.xz(0,l*(m+.48)))>-.025){const M=z(.68,1.56),_=m*l;d.face([-M*.55,.022,_+l*.54],[M*.5,.019,_+l*.47],[M*.36,.021,_-l*.21],[-M*.23,.019,_-l*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[M*.42,.41])}for(let M=0;M<(p?5:3);M++){const _=m+.53*M/3,[x,A]=d.xz(z(-.61,.61),l*_);if(an(x,A)||Pt(x,A)<.12||wt(x,A,.17))continue;const[w,T]=d.xz(0,l*(_+.3)),[P,E]=d.xz(0,l*(_-.3));if(Hn(w,T)<-.025||Hn(P,E)<-.025)continue;const S=h*z(.67,1.28)*(M===0?.68:1),R=M>0&&u<.27;ft(x,-S*(R?.15:.061),A,S*(R?1.21:1.06),S*.71,a+z(-1.34,1.34),S*z(-.13,.12),R?2:1,be([.74,.79,.84],z(.53,.99)),0,"verge")}if(u>.83){const[M,_]=d.xz(0,l*z(r+1.26,r+2.27));if(an(M,_)||Pt(M,_)<.95||wt(M,_,.79))continue;const x=z(.94,2.12);Be.ao(M,_,x*.87,x*.83,.022);for(let A=0;A<2;A++)ft(M,-.099*x,_,x,x,a+A*ye*.5,.08,3,[.52,.64,.67],.06,"verge")}if(p&&u>.4)for(let M=0;M<5;M++){const _=z(-.9,.91),x=l*(r+z(-.29,.26)),A=d.at(_,x,z(0,ye)),w=z(.03,.097),T=Wt(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);A.face([-w,.047,0],[0,.048,.48*w],[w,.054,0],[.15*w,.053,-.31*w],[T,T,be(T,.63),be(T,.48)],"leaf")}}}}}function F1(e){const n=new ct(new Gt(490,64,42),new Ht({map:Ft("kloofendal_48d_partly_cloudy_puresky"),side:Zt,fog:!1,depthWrite:!1,color:new we(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,e.add(n),e.background=new we(10935802),e.fog=new mc(13161421,31,103),At("far",{fog:!1},!0),Vf.ridges.forEach((t,i)=>{const o=326-i*53;let r;for(let a=0;a<=t.length;a++){const s=on*a/t.length,c=Xe(s)*o,f=-Ye(s)*o,p=t[a%t.length]*o/1e4-bt(c,f),l=[[c,-95-bt(c,f),f],[c,p,f]];if(r){const d=["#a7bac8","#849eac","#678b86"][i],m=t[(a+1)%t.length]-t[(a+t.length-1)%t.length],g=be(d,1+Math.max(-.11,Math.min(.11,m*.0016)));Be.face(r[0],l[0],l[1],r[1],["#f2f0dc","#f2f0dc",g,g],"far")}r=l}}),n}function B1({path:e,width:n},t){const i=n/2;let o=0,r;const a=e.slice(1).map(([m,g],v)=>{const[h,u]=e[v],M=Tt(m-h,g-u);return{x:(u-g)/M,z:(m-h)/M,len:M}}),s=uc(t),c=[-i-s,-i,-i+.135,-i*.69,-i*.52,-i*.32,0,i*.34,i*.52,i*.69,i-.135,i,i+s],f=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],p=Yf(t),l=[1.57,1.34,1.08];let d=19;for(let m=0;m<a.length;m++){const[g,v]=e[m],h=a[m],u=Math.ceil(h.len/1.89);for(let M=m?1:0;M<=u;M++){const _=M/u,x=o+h.len*_;let A=h.x,w=h.z;if(M===u&&a[m+1]){const L=a[m+1],D=Math.max(.8,1+h.x*L.x+h.z*L.z);A=(A+L.x)/D,w=(w+L.z)/D}const T=g+h.z*h.len*_,P=v-h.x*h.len*_,E=i,S=(L,D=0,N=p)=>[T+A*L+h.z*D,(N-Kf(t,L,E))*Math.min(1,Math.max(0,(i+s-Math.abs(L))/s)),P+w*L-h.x*D],R=c.map((L,D)=>{const N=D<=2||D>=10,I=D===0||D===12,O=z(-1,1)*(I?.064:N?.024:.031)+.023*Xe(x*.91+D*.065)+(I?Math.sign(L)*.056*Ye(x*.57+D):0),V=(.98+.055*Xe(.86*x+L)+.041*Ye(x*.36-L*3.9)+z(-.034,.034))*f[D],F=D===1||D===11||I?L:L+O;return{u:F,l:x,point:S(F),color:be(l,V)}});if(r)for(let L=0;L<R.length-1;L++){const D=L===0||L===R.length-2,N=[r[L],r[L+1],R[L+1],R[L]],I=N.map(V=>V.point),O=D?2.2:5.6;Be.face(...I,N.map(V=>D?be([1.32,1.13,.97],z(.94,1.05)):V.color),D?"gravel":"asphalt",null,N.map(V=>[V.u/O,V.l/O]))}if(r&&Tt(T,P)<121)for(const L of[-1,1]){const D=L*E;for(let N=0;N<7;N++){const I=-N*h.len/(u*7),O=z(.02,.105),V=D+L*(.032*Xe(x*5.73+N)+z(-.034,.03)),F=V-L*O,X=V+L*z(.02,.15);Be.face(S(F,I,p+.002),S(X,I+.08,p+.002),S(X,I-.179,p+.002),S(V,I-.084,p+.002),be([.82,.76,.64],z(.8,1.38)),"gravel",[.13,.162])}}if(z()<.105&&M>0){let L=z(-.72,.72)*i,D=-.65;const N=z(-.4,.4);for(let I=0;I<10;I++){const O=Math.min(i-.07,Math.max(-i+.07,L+z(-.126,.13)+N*.23)),V=D+z(.055,.214),F=z(.003,.014);Be.face(S(L-F,D,p+.002),S(L+F,D,p+.002),S(O+F,V,p+.002),S(O-F,V,p+.002),"#383839","cracks"),L=O,D=V}}if(M%2===0)for(let L=0;L<2;L++){const D=(z()>.5?-1:1)*(i+z(-.22,.58)),[N,I,O]=S(D,z(-.54,.54),p+.008),V=z(.008,.046);Pt(N,O)<-.28||Be.face([N-V,I,O],[N,I+.005,O+V*.6],[N+V,I,O-V*.55],null,Wt(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(x>d&&(d=x+36,Tt(T,P)>137)){const[L,,D]=S(E+1.42);if(Pt(L,D)>.28&&!wt(L,D,.4)){const N=new et(L,D,Math.atan2(-h.x,-h.z));N.post(0,0,.102,6.2,"#928473",6),N.block(0,0,.19,.19,6.2),N.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),N.box(0,5.99,1.8,.43,.12,.62,"#494b49"),Kr(N,0,1.8,5.9)}}r=R}o+=h.len}}function G1(e){const t=56/Qo;for(let i=-io;i<io;i+=56)for(let o=-io;o<io;o+=56){if(Tt(i+56/2,o+56/2)>697)continue;const r=[],a=[],s=[],c=[],f=[];for(let d=0;d<=t;d++)for(let m=0;m<=t;m++){const g=i+m*Qo,v=o+d*Qo,h=Po(g,v),u=1/Math.hypot(h.x,1,h.z),M=.86+.14*Ye(.123*g+.059*v)+.06*Xe(.33*v)*Xe(.22*g);r.push(g,bt(g,v),v),a.push(1.18*M,1.33*M,.97*M),s.push(g/6.08,-v/6.08),f.push(-h.x*u,u,-h.z*u);const _=m+d*(t+1);m<t&&d<t&&!Xf(g,v)&&c.push(_,_+t+1,_+1,_+t+1,_+t+2,_+1)}const p=new sn;for(const[d,m,g]of[["position",r,3],["normal",f,3],["color",a,3],["uv",s,2]])p.setAttribute(d,new Dn(m,g));p.setIndex(c),p.computeBoundingSphere();const l=new ct(p,gt.grass);l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.name="grass",e.add(l),ii.push([l,"grass"])}}function H1(e){At("cracks"),G1(e);const n=new Map;for(const{x:i,z:o,n:r,step:a}of Wf){const s=Math.floor(i/16)*2048+Math.floor(o/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:f,uv:p,index:l}=n.get(s),d=c.length/3;for(let m=0;m<=r;m++)for(let g=0;g<=r;g++){const v=i+g*a,h=o+m*a,u=Hn(v,h),M=Math.min(1,-Math.min(0,u)*4),_=Math.min(1,Math.max(0,u)*2);c.push(v,bt(v,h),h),p.push(v/6.08,-h/6.08);const x=.86+.14*Ye(.123*v+.059*h)+.06*Xe(.33*h)*Xe(.22*v);f.push(x*(1.18-M*.94+_*.14),x*(1.33-M*.94-_*.26),x*(.97-M*.56-_*.06));const A=d+m*(r+1)+g;g<r&&m<r&&l.push(A,A+r+1,A+1,A+r+1,A+r+2,A+1)}}for(const{v:i,color:o,uv:r,index:a}of n.values()){const s=new sn;for(const[f,p,l]of[["position",i,3],["color",o,3],["uv",r,2]])s.setAttribute(f,new Dn(p,l));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new ct(s,gt.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",e.add(c),ii.push([c,"grass"])}w1(Xa),Xa.forEach((i,o)=>{o>1&&B1(i,o)});const t=Math.ceil(Zo*on/2.32);for(let i=0;i<t;i++){const o=i*on/t;new et((Zo-.18)*Xe(o),(Zo-.18)*Ye(o),o).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function k1(e,n,t){const i=new zf(15199999,15850176,1.26),o=new zr(16773082,3.15);e.add(i,o,o.target),o.castShadow=!0;const r=19;Object.assign(o.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),o.shadow.mapSize.setScalar(1024),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-25e-5,o.shadow.normalBias=.025,o.shadow.radius=2,n.shadowMap.type=kr,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,f,p,l=!1)=>{i.color.copy(p.ambient),i.groundColor.copy(p.ground),i.intensity=p.hemi,o.color.copy(p.sun),o.intensity=p.power,!(!l&&Tt(c-a,f-s)<5)&&(a=c,s=f,o.position.set(c,bt(c,f),f).addScaledVector(p.dir,57),o.target.position.set(c,bt(c,f),f),n.shadowMap.needsUpdate=!0)}}function V1(e,n=jt.maps,t=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":e?t?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function Ns(e){return e===401||e===403||e===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":e===429?"Kuota Google Maps habis.":e===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function z1(e,n,t,i,o){const r=()=>new Promise(C=>requestAnimationFrame(()=>C())),a=async C=>{i(C),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),f=c?.getExtension("WEBGL_debug_renderer_info"),p=f&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const l=p&&jt.maps.source!=="google"?null:e.getContext("webgl2",s),d=l?new Ih({canvas:e,context:l,...s}):null,m=d??(await Ka(async()=>{const{software:C}=await import("./cpu-dUDmzDub.js");return{software:C}},__vite__mapDeps([0,1,2]),import.meta.url)).software(e),g=new qf,v=new ai(55,1,.045,650);await a("Membentuk jalan dan permukaan tanah…"),jf();const h=F1(g),u=k1(g,m);H1(g),gi(10876),y1(),C1(),qn(g),await a("Menempatkan bangunan dan penghalang…"),gi(126483),b1(),A1(),jm(),qn(g),gi(84679),await a("Menata pohon pisang, kelapa dan semak…"),U1(),qn(g),await a("Menyiapkan jalan dan rumah hingga 500 m…"),gi(81481),E1(),qn(g),await a("Menyiapkan kebun dan lampu jalan…"),gi(42361),D1(),qn(g),await a("Merapikan bahu jalan dan rumput…"),O1(),qn(g),gi(19771),I1(),qn(g),om(ii);const M=t1(g,h,u,d),_=zh(g,d),x=$f(d),A=$m(d,g,h),w=ii.filter(([,C])=>C==="far").map(([C])=>C);await a("Memuat karakter dan animasi…");const T=await Km(),P=em(g,T.pedestrian);g.add(T.root);const E=g.children.find(C=>C instanceof zr);let S=1,R=60,L=1/0,D=1/0,N=-1,I=!1,O=0,V=0;const F=matchMedia("(prefers-reduced-motion: reduce)");let X,te=4/3;function ue(C,b=4/3){const G=!!X!=!!C||b!==te;X=C,te=b,G&&(L=1/0,xe())}function me(){const C=v.aspect<=1,b=X?te<1?75:te>1.55?52:X.fov:!I&&n.portrait?C?47:33:I?C?77:Math.min(76,360/Math.PI*Math.atan(1.072/v.aspect)):n.firstPerson?(C?81:69)+(n.zoom-jt.camera.distance)*5:C?64:55;v.fov!==b&&(v.fov=b,v.updateProjectionMatrix())}let ke=jt.reference.junction,$=jt.reference.heading,ee=jt.reference.tilt;function le(C,b){I&&($-=C*.13,ee=Math.max(-62,Math.min(64,ee+b*.117)))}function ie(C,b=jt.reference){ke=b.junction,$=b.heading,ee=b.tilt,I=C,L=1/0,xe()}function xe(){if(X){const q=document.getElementById("stage").getBoundingClientRect(),se=Math.min(q.width,q.height*te);for(const re of[e,document.getElementById("weatherFX")])Object.assign(re.style,{inset:"auto",left:q.left+(q.width-se)/2+"px",top:q.top+(q.height-se/te)/2+"px",width:se+"px",height:se/te+"px"})}else for(const q of[e,document.getElementById("weatherFX")])for(const se of["inset","left","top","width","height"])q.style.removeProperty(se);const C=e.clientWidth||innerWidth,b=e.clientHeight||innerHeight;v.aspect=C/b,me(),v.updateProjectionMatrix();const G=jt.quality[t];"setMotionBudget"in m&&m.setMotionBudget(t==="Tinggi"?282e3:t==="Sedang"?76e3:73500);const j=d&&br.natural?Math.min(devicePixelRatio,Math.max(G.ratio,1.13)):S,Y=d&&t==="Tinggi"&&C>=1920?8294400:G.pixels;m.setPixelRatio(Math.min(j,Math.sqrt(Y/(C*b)))),m.setSize(C,b,!1)}function Q(C){L=1/0,t=C;const b=jt.quality[C];if(S=Math.min(devicePixelRatio,b.ratio),R=d?b.detail:Math.min(b.detail,36),d){for(const[j,Y]of Object.entries({roof:.023,cement:.009,palm:.016,teras:.006,gravel:.014})){const q=Reflect.get(gt,j);q.bumpMap=C==="Rendah"?null:q.map,q.bumpScale=Y}const G=E.shadow;G.map?.dispose(),G.map=null,G.mapSize.setScalar(b.shadow||512),d.shadowMap.enabled=!0,d.shadowMap.type=C==="Rendah"?Gr:kr,d.shadowMap.needsUpdate=!0,g.traverse(j=>{j instanceof ct&&(j.material.needsUpdate=!0)})}g.fog instanceof mc&&(g.fog.far=C==="Rendah"?98:C==="Sedang"?122:139),xe()}Q(t),addEventListener("resize",xe);const ae=ii.filter(([,C])=>C!=="far");function Ve(C){if(!(Math.hypot(L-C.x,D-C.z)<2)){L=C.x,D=C.z;for(const[b,G]of ae){const j=b.geometry.boundingSphere,Y=G==="verge"||G==="litter"?Math.min(R,d?t==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(G)?R:d?t==="Rendah"?98:t==="Sedang"?122:146:91;b.visible=Math.hypot(j.center.x-C.x,j.center.z-C.z)<Y+j.radius}}}let Re;const Ae=V1(!!d,jt.maps,navigator.onLine);function U(C){g.add(T.root),Re?.dispose(),Re=void 0,o(C+" Menggunakan rekonstruksi.")}if(Ae)U(Ae);else if(jt.maps.source==="google"&&d){await a("Menghubungkan Google Maps…");try{Re=(await Ka(async()=>{const{createStream:C}=await import("./tiles-BLNxlVmj.js");return{createStream:C}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(d,v,i),Re.scene.add(T.root)}catch{U(Ns())}}const Ze=()=>{Re&&U("Koneksi terputus.")};addEventListener("offline",Ze);let Pe=0,De=0;function Me(C,b){me();const G=X??(I?ke:n);if(T.root.visible=!I&&!X,X){const Y=(X.heading+(te<1?X.portraitOffset:0))*Math.PI/180;v.position.set(X.x,X.y,X.z),v.lookAt(X.x+Math.sin(Y),X.y+Math.tan(X.tilt*Math.PI/180),X.z-Math.cos(Y))}else if(I){const Y=$*Math.PI/180;v.position.set(G.x,zt(G.x,G.z)+2.26,G.z),v.lookAt(G.x+Math.sin(Y),v.position.y+Math.tan(ee*Math.PI/180),G.z-Math.cos(Y))}else if(n.portrait){T.update(n,C,!1);const Y=n.facing+n.orbit,q=n.y+(n.riding?1.628:1.596),se=n.portraitZoom;v.position.set(n.x+Math.sin(Y)*se,q+n.portraitTilt*se,n.z-Math.cos(Y)*se),v.lookAt(n.x,q,n.z)}else if(n.firstPerson){O=n.stride*Math.PI*2,V+=(Math.min(1,n.speed/1.55)-V)*(1-Math.exp(-16*C));const Y=n.eyePose(O,F.matches||V<.01?0:V);v.position.set(Y.x,Y.y,Y.z),v.lookAt(Y.tx,Y.ty,Y.tz),T.update(n,C,!0)}else{const Y=n.camera(C,v.aspect);if(v.position.set(Y.x,Y.y,Y.z),!F.matches&&!Y.hide){const q=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),se=n.stride*Math.PI*2,re=.024*Math.sin(se)*q+(n.cinema?.008*Math.sin(b*2.83):0);v.position.x+=Math.cos(n.lookYaw)*re,v.position.z+=Math.sin(n.lookYaw)*re,v.position.y+=.019*q*Math.sin(2*se)+(n.cinema?.008*Math.sin(b*2.1):0)}v.lookAt(Y.tx,Y.target,Y.tz),T.update(n,C,Y.hide)}if(Re){try{if(Re.update())return m.render(Re.scene,v),!0}catch(Y){U(Y instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(Y.message)?Y.message:Ns())}if(Re)return!1}Ve(G);for(const Y of w)Y.position.copy(v.position),Y.updateMatrix();v.updateMatrixWorld();const j=M(G,v,b,t,I);return _(G,b,j,t),P(n,v,C,j,I||!!X),T.shadows(j.dir,j.shadow,j.day),d&&t!=="Rendah"&&b-N>(t==="Tinggi"?.1:.24)&&(d.shadowMap.needsUpdate=!0,N=b),h.position.copy(v.position),A.update(v,j,b,t,S),x&&br.natural?x.draw(g,v,j,t,S,F.matches?0:n.turning):m.render(g,v),!X&&!I&&n.speed>.15&&(Pe+=C,De++,Pe>2.4&&(d&&De/Pe>46&&S<Math.min(jt.quality[t].ratio,devicePixelRatio)?(S=Math.min(jt.quality[t].ratio,devicePixelRatio,S+.08),xe()):d&&De/Pe<27&&S>.64&&(S=Math.max(.64,S*.84),xe()),Pe=0,De=0)),!0}await a("Memeriksa material dan jalur awal…");let je;const Te=await Promise.race([Promise.all(Uo).then(()=>!0),new Promise(C=>je=window.setTimeout(()=>C(!1),9500))]);for(clearTimeout(je),(!Te||Sc.length)&&o("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!Me(.016,0);)await r();return n.ready(),{draw:Me,studyView:ie,filmView:ue,panStudy:le,change:Q,get mode(){return Re?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return Re?.credits()},backend:d?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:C}=Zf();return{blocked:C,obstacles:Qf.length,ground:zt(n.x,n.z)}},dispose(){removeEventListener("resize",xe),removeEventListener("offline",Ze),T.dispose(),g.add(T.root),Re?.dispose(),g.traverse(C=>{(C instanceof ct||C instanceof Wr)&&(C.geometry.dispose(),C.material.map?.dispose(),C.material.normalMap?.dispose(),C.material.roughnessMap?.dispose(),C.material.dispose())}),ii.length=0,x?.dispose(),A.dispose(),E.shadow.dispose(),d?.dispose(),g.clear()}}}const K1=Object.freeze(Object.defineProperty({__proto__:null,createWorld:z1},Symbol.toStringTag,{value:"Module"}));export{um as G,Ih as W,X1 as e,Ns as m,K1 as w};
