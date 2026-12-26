const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-Cv3gtNuS.js","./index-ktO26EfQ.js","./index-Cs7S1OPy.css","./tiles-DgcSIse5.js"])))=>i.map(i=>d[i]);
import{c as el,N as Vn,S as Fn,C as ye,R as tl,V as jt,w as Eo,M as xn,F as Ys,W as pi,a as wt,L as oi,H as Ko,U as hi,D as Lt,B as Jt,b as Li,t as nl,d as il,e as _e,f as en,p as ol,g as rl,E as al,h as Dt,P as li,A as sl,i as Qo,j as In,k as Io,l as Kr,m as eo,n as to,o as qs,q as cl,r as ni,s as No,u as ll,v as fl,x as Hi,O as ul,y as dl,z as pl,G as hl,I as ml,J as gl,K as _l,Q as vl,T as xl,X as Ml,Y as Sl,Z as El,_ as Tl,$ as bl,a0 as Al,a1 as js,a2 as $s,a3 as no,a4 as To,a5 as Nn,a6 as Ki,a7 as Zs,a8 as fi,a9 as Rl,aa as wl,ab as Cl,ac as yl,ad as Qs,ae as Pl,af as Ll,ag as Ul,ah as Js,ai as it,aj as ec,ak as tc,al as Dl,am as Kn,an as un,ao as ln,ap as lt,aq as Yr,ar as ui,as as Pn,at as Oo,au as nc,av as ic,aw as io,ax as Mn,ay as Il,az as Nl,aA as Ol,aB as oc,aC as ri,aD as Fl,aE as Bl,aF as Gl,aG as rc,aH as Hl,aI as ac,aJ as sc,aK as Jo,aL as er,aM as tr,aN as nr,aO as mt,aP as pa,aQ as ha,aR as ma,aS as ga,aT as _a,aU as va,aV as xa,aW as Ma,aX as Sa,aY as Ea,aZ as Ta,a_ as ba,a$ as Aa,b0 as Ra,b1 as wa,b2 as Ca,b3 as ya,b4 as Pa,b5 as La,b6 as Ua,b7 as Da,b8 as ir,b9 as Ia,ba as Na,bb as kl,bc as Oa,bd as Fa,be as Ba,bf as Tr,bg as br,bh as Ar,bi as Rr,bj as wr,bk as Cr,bl as yr,bm as Vl,bn as Ga,bo as zl,bp as bo,bq as Wl,br as Ha,bs as ka,bt as Fo,bu as Pr,bv as Lr,bw as Xl,bx as cc,by as Kl,bz as Yo,bA as Yl,bB as ql,bC as lc,bD as Fi,bE as Va,bF as qr,bG as za,bH as fc,bI as oo,bJ as Ui,bK as uc,bL as Vt,bM as jl,bN as $l,bO as Zl,bP as Wa,bQ as Yt,bR as Ql,bS as jr,bT as Jl,bU as ef,bV as tf,bW as nf,bX as of,bY as rf,bZ as af,b_ as sf,b$ as cf,c0 as lf,c1 as ff,c2 as uf,c3 as df,c4 as pf,c5 as hf,c6 as On,c7 as dc,c8 as $r,c9 as ft,ca as mf,cb as pc,cc as gf,cd as gi,ce as An,cf as vt,cg as Ut,ch as we,ci as _f,cj as zn,ck as Ct,cl as vf,cm as xf,cn as ut,co as Mf,cp as Ur,cq as hc,cr as ro,cs as Di,ct as mc,cu as kt,cv as Qe,cw as Ao,cx as Xa,cy as Rn,cz as cn,cA as Wn,cB as Sf,cC as Ef,cD as $i,cE as gc,cF as wn,cG as Tf,cH as Dr,cI as Zr,cJ as bf,cK as Af,cL as _c,cM as Rf,cN as wf,cO as Cf,cP as or,cQ as yf,cR as Pf,cS as Lf,cT as Qr,cU as Uf,cV as Df,cW as If,cX as Nf,cY as vc,cZ as Of,c_ as Ff,c$ as xc,d0 as Bf,d1 as Ka,d2 as Ya,d3 as qa,d4 as Gf,d5 as Hf,d6 as kf,d7 as Bo,d8 as Vf,d9 as zf,da as ja,db as lo,dc as Wf,dd as Xf,de as Kf,df as Yf,dg as qf,dh as Mc,di as Sc,dj as Et,dk as $a,dl as jf,dm as Hn,dn as Za,dp as Ec,dq as Tc,dr as Go,ds as bc,dt as Ir,du as $f,dv as Zf,dw as Qf,dx as Qa,dy as Jf,dz as Nr,dA as Ac,dB as Rc,dC as eu,dD as tu,dE as nu,dF as Ja,dG as rr,dH as fo,dI as iu,dJ as ar,dK as ou,dL as ru,dM as qt,dN as es,dO as au,dP as su,dQ as cu,dR as lu,dS as fu,dT as uu,dU as sr}from"./index-ktO26EfQ.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wc(){let e=null,n=!1,t=null,i=null;function o(r,a){t(r,a),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function du(e){const n=new WeakMap;function t(s,c){const l=s.array,d=s.usage,f=l.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,l,d),s.onUploadCallback();let m;if(l instanceof Float32Array)m=e.FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=e.SHORT;else if(l instanceof Uint32Array)m=e.UNSIGNED_INT;else if(l instanceof Int32Array)m=e.INT;else if(l instanceof Int8Array)m=e.BYTE;else if(l instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,c,l){const d=c.array,f=c.updateRanges;if(e.bindBuffer(l,s),f.length===0)e.bufferSubData(l,0,d);else{f.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<f.length;m++){const _=f[p],v=f[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,f[p]=v)}f.length=p+1;for(let m=0,_=f.length;m<_;m++){const v=f[m];e.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=n.get(s);(!d||d.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=n.get(s);if(l===void 0)n.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:o,remove:r,update:a}}var pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xu=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ru=`#ifdef USE_IRIDESCENCE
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
#endif`,wu=`#ifdef USE_BUMPMAP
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ou=`#define PI 3.141592653589793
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
} // validated`,Fu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,od=`uniform bool receiveShadow;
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
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fd=`PhysicalMaterial material;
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
#endif`,ud=`struct PhysicalMaterial {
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
}`,dd=`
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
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
#endif`,hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,w0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,G0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:pu,alphahash_pars_fragment:hu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:_u,alphatest_pars_fragment:vu,aomap_fragment:xu,aomap_pars_fragment:Mu,batching_pars_vertex:Su,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:bu,bsdfs:Au,iridescence_fragment:Ru,bumpmap_pars_fragment:wu,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:yu,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Lu,color_fragment:Uu,color_pars_fragment:Du,color_pars_vertex:Iu,color_vertex:Nu,common:Ou,cube_uv_reflection_fragment:Fu,defaultnormal_vertex:Bu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Hu,emissivemap_fragment:ku,emissivemap_pars_fragment:Vu,colorspace_fragment:zu,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:Ku,envmap_pars_fragment:Yu,envmap_pars_vertex:qu,envmap_physical_pars_fragment:rd,envmap_vertex:ju,fog_vertex:$u,fog_pars_vertex:Zu,fog_fragment:Qu,fog_pars_fragment:Ju,gradientmap_pars_fragment:ed,lightmap_pars_fragment:td,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:od,lights_toon_fragment:ad,lights_toon_pars_fragment:sd,lights_phong_fragment:cd,lights_phong_pars_fragment:ld,lights_physical_fragment:fd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:pd,lights_fragment_end:hd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:vd,map_fragment:xd,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:bd,morphinstance_vertex:Ad,morphcolor_vertex:Rd,morphnormal_vertex:wd,morphtarget_pars_vertex:Cd,morphtarget_vertex:yd,normal_fragment_begin:Pd,normal_fragment_maps:Ld,normal_pars_fragment:Ud,normal_pars_vertex:Dd,normal_vertex:Id,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:kd,premultiplied_alpha_fragment:Vd,project_vertex:zd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:qd,shadowmap_pars_vertex:jd,shadowmap_vertex:$d,shadowmask_pars_fragment:Zd,skinbase_vertex:Qd,skinning_pars_vertex:Jd,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:o0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:s0,uv_pars_fragment:c0,uv_pars_vertex:l0,uv_vertex:f0,worldpos_vertex:u0,background_vert:d0,background_frag:p0,backgroundCube_vert:h0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:_0,depth_vert:v0,depth_frag:x0,distanceRGBA_vert:M0,distanceRGBA_frag:S0,equirect_vert:E0,equirect_frag:T0,linedashed_vert:b0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:w0,meshlambert_vert:C0,meshlambert_frag:y0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:U0,meshnormal_frag:D0,meshphong_vert:I0,meshphong_frag:N0,meshphysical_vert:O0,meshphysical_frag:F0,meshtoon_vert:B0,meshtoon_frag:G0,points_vert:H0,points_frag:k0,shadow_vert:V0,shadow_frag:z0,sprite_vert:W0,sprite_frag:X0},ue={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},En={basic:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Yt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Yt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Yt([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Yt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Yt([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Yt([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Yt([ue.common,ue.displacementmap,{referencePosition:{value:new _e},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Yt([ue.lights,ue.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};En.physical={uniforms:Yt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const uo={r:0,b:0,g:0},jn=new qr,K0=new xn;function Y0(e,n,t,i,o,r,a){const s=new ye(0);let c=r===!0?0:1,l,d,f=null,p=0,m=null;function _(g){let x=g.isScene===!0?g.background:null;return x&&x.isTexture&&(x=(g.backgroundBlurriness>0?t:n).get(x)),x}function v(g){let x=!1;const b=_(g);b===null?u(s,c):b&&b.isColor&&(u(b,1),x=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(g,x){const b=_(x);b&&(b.isCubeTexture||b.mapping===Yo)?(d===void 0&&(d=new lt(new Fi(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Va(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),jn.copy(x.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(jn)),d.material.toneMapped=wt.getTransfer(b.colorSpace)!==mt,(f!==b||p!==b.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=b,p=b.version,m=e.toneMapping),d.layers.enableAll(),g.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new lt(new Mn(2,2),new Kn({name:"BackgroundMaterial",uniforms:Va(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=wt.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,m=e.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function u(g,x){g.getRGB(uo,lc(e)),i.buffers.color.setClear(uo.r,uo.g,uo.b,x,a)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(g,x=1){s.set(g),c=x,u(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,u(s,c)},render:v,addToRenderList:h,dispose:M}}function q0(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=p(null);let r=o,a=!1;function s(S,w,P,U,N){let I=!1;const O=f(U,P,w);r!==O&&(r=O,l(r.object)),I=m(S,U,P,N),I&&_(S,U,P,N),N!==null&&n.update(N,e.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(S,w,P,U),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(N).buffer))}function c(){return e.createVertexArray()}function l(S){return e.bindVertexArray(S)}function d(S){return e.deleteVertexArray(S)}function f(S,w,P){const U=P.wireframe===!0;let N=i[S.id];N===void 0&&(N={},i[S.id]=N);let I=N[w.id];I===void 0&&(I={},N[w.id]=I);let O=I[U];return O===void 0&&(O=p(c()),I[U]=O),O}function p(S){const w=[],P=[],U=[];for(let N=0;N<t;N++)w[N]=0,P[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:U,object:S,attributes:{},index:null}}function m(S,w,P,U){const N=r.attributes,I=w.attributes;let O=0;const H=P.getAttributes();for(const B in H)if(H[B].location>=0){const ie=N[B];let ce=I[B];if(ce===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ie===void 0||ie.attribute!==ce||ce&&ie.data!==ce.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function _(S,w,P,U){const N={},I=w.attributes;let O=0;const H=P.getAttributes();for(const B in H)if(H[B].location>=0){let ie=I[B];ie===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));const ce={};ce.attribute=ie,ie&&ie.data&&(ce.data=ie.data),N[B]=ce,O++}r.attributes=N,r.attributesNum=O,r.index=U}function v(){const S=r.newAttributes;for(let w=0,P=S.length;w<P;w++)S[w]=0}function h(S){u(S,0)}function u(S,w){const P=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;P[S]=1,U[S]===0&&(e.enableVertexAttribArray(S),U[S]=1),N[S]!==w&&(e.vertexAttribDivisor(S,w),N[S]=w)}function M(){const S=r.newAttributes,w=r.enabledAttributes;for(let P=0,U=w.length;P<U;P++)w[P]!==S[P]&&(e.disableVertexAttribArray(P),w[P]=0)}function g(S,w,P,U,N,I,O){O===!0?e.vertexAttribIPointer(S,w,P,N,I):e.vertexAttribPointer(S,w,P,U,N,I)}function x(S,w,P,U){v();const N=U.attributes,I=P.getAttributes(),O=w.defaultAttributeValues;for(const H in I){const B=I[H];if(B.location>=0){let X=N[H];if(X===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),X!==void 0){const ie=X.normalized,ce=X.itemSize,ae=n.get(X);if(ae===void 0)continue;const Be=ae.buffer,q=ae.type,te=ae.bytesPerElement,fe=q===e.INT||q===e.UNSIGNED_INT||X.gpuType===oc;if(X.isInterleavedBufferAttribute){const oe=X.data,ve=oe.stride,J=X.offset;if(oe.isInstancedInterleavedBuffer){for(let le=0;le<B.locationSize;le++)u(B.location+le,oe.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let le=0;le<B.locationSize;le++)h(B.location+le);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let le=0;le<B.locationSize;le++)g(B.location+le,ce/B.locationSize,q,ie,ve*te,(J+ce/B.locationSize*le)*te,fe)}else{if(X.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)u(B.location+oe,X.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let oe=0;oe<B.locationSize;oe++)h(B.location+oe);e.bindBuffer(e.ARRAY_BUFFER,Be);for(let oe=0;oe<B.locationSize;oe++)g(B.location+oe,ce/B.locationSize,q,ie,ce*te,ce/B.locationSize*oe*te,fe)}}else if(O!==void 0){const ie=O[H];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(B.location,ie);break;case 3:e.vertexAttrib3fv(B.location,ie);break;case 4:e.vertexAttrib4fv(B.location,ie);break;default:e.vertexAttrib1fv(B.location,ie)}}}}M()}function b(){y();for(const S in i){const w=i[S];for(const P in w){const U=w[P];for(const N in U)d(U[N].object),delete U[N];delete w[P]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const w=i[S.id];for(const P in w){const U=w[P];for(const N in U)d(U[N].object),delete U[N];delete w[P]}delete i[S.id]}function T(S){for(const w in i){const P=i[w];if(P[S.id]===void 0)continue;const U=P[S.id];for(const N in U)d(U[N].object),delete U[N];delete P[S.id]}}function y(){E(),a=!0,r!==o&&(r=o,l(r.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:y,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:h,disableUnusedAttributes:M}}function j0(e,n,t){let i;function o(l){i=l}function r(l,d){e.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,f){f!==0&&(e.drawArraysInstanced(i,l,d,f),t.update(d,i,f))}function s(l,d,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_];t.update(m,i,1)}function c(l,d,f,p){if(f===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],d[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,d,0,p,0,f);let _=0;for(let v=0;v<f;v++)_+=d[v]*p[v];t.update(_,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function $0(e,n,t,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const T=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(T){return!(T!==In&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(T){const y=T===Ko&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(T!==hi&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!y)}function c(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:M,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:b,maxSamples:A}}function Z0(e){const n=this;let t=null,i=0,o=!1,r=!1;const a=new Js,s=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||i!==0||o;return o=p,i=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,m){const _=f.clippingPlanes,v=f.clipIntersection,h=f.clipShadows,u=e.get(f);if(!o||_===null||_.length===0||r&&!h)r?d(null):l();else{const M=r?0:i,g=M*4;let x=u.clippingState||null;c.value=x,x=d(_,p,g,m);for(let b=0;b!==g;++b)x[b]=t[b];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function d(f,p,m,_){const v=f!==null?f.length:0;let h=null;if(v!==0){if(h=c.value,_!==!0||h===null){const u=m+v*4,M=p.matrixWorldInverse;s.getNormalMatrix(M),(h===null||h.length<u)&&(h=new Float32Array(u));for(let g=0,x=m;g!==v;++g,x+=4)a.copy(f[g]).applyMatrix4(M,s),a.normal.toArray(h,x),h[x+3]=a.constant}c.value=h,c.needsUpdate=!0}return n.numPlanes=v,n.numIntersection=0,h}}function Q0(e){let n=new WeakMap;function t(a,s){return s===Pr?a.mapping=oo:s===Lr&&(a.mapping=Ui),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Pr||s===Lr)if(n.has(a)){const c=n.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Xl(c.height);return l.fromEquirectangularTexture(e,a),n.set(a,l),a.addEventListener("dispose",o),t(l.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const Ti=4,ts=[.125,.215,.35,.446,.526,.582],ii=20,cr=new uc,ns=new ye;let lr=null,fr=0,ur=0,dr=!1;const ei=(1+Math.sqrt(5))/2,vi=1/ei,is=[new _e(-ei,vi,0),new _e(ei,vi,0),new _e(-vi,0,ei),new _e(vi,0,ei),new _e(0,ei,-vi),new _e(0,ei,vi),new _e(-1,1,-1),new _e(1,1,-1),new _e(-1,1,1),new _e(1,1,1)],J0=new _e;class os{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100,r={}){const{size:a=256,position:s=J0}=r;lr=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,o,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ss(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=as(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(lr,fr,ur),this._renderer.xr.enabled=dr,n.scissorTest=!1,po(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===oo||n.mapping===Ui?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),lr=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Ko,format:In,colorSpace:en,depthBuffer:!1},o=rs(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rs(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ep(r)),this._blurMaterial=tp(r,n,t)}return o}_compileMaterial(n){const t=new lt(this._lodPlanes[0],n);this._renderer.compile(t,cr)}_sceneToCubeUV(n,t,i,o,r){const c=new li(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(ns),f.toneMapping=Vn,f.autoClear=!1;const _=new Vt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),v=new lt(new Fi,_);let h=!1;const u=n.background;u?u.isColor&&(_.color.copy(u),n.background=null,h=!0):(_.color.copy(ns),h=!0);for(let M=0;M<6;M++){const g=M%3;g===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[M],r.y,r.z)):g===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[M]));const x=this._cubeSize;po(o,g*x,M>2?x:0,x,x),f.setRenderTarget(o),h&&f.render(v,c),f.render(n,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=m,f.autoClear=p,n.background=u}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===oo||n.mapping===Ui;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ss()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=as());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;po(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,cr)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=is[(o-r-1)%is.length];this._blur(n,r-1,r,a,s)}t.autoClear=i}_blur(n,t,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,i,o,"latitudinal",r),this._halfBlur(a,n,i,i,o,"longitudinal",r)}_halfBlur(n,t,i,o,r,a,s){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new lt(this._lodPlanes[o],l),p=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ii-1),v=r/_,h=isFinite(r)?1+Math.floor(d*v):ii;h>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${ii}`);const u=[];let M=0;for(let T=0;T<ii;++T){const y=T/v,E=Math.exp(-y*y/2);u.push(E),T===0?M+=E:T<h&&(M+=2*E)}for(let T=0;T<u.length;T++)u[T]=u[T]/M;p.envMap.value=n.texture,p.samples.value=h,p.weights.value=u,p.latitudinal.value=a==="latitudinal",s&&(p.poleAxis.value=s);const{_lodMax:g}=this;p.dTheta.value=_,p.mipInt.value=g-i;const x=this._sizeLods[o],b=3*x*(o>g-Ti?o-g+Ti:0),A=4*(this._cubeSize-x);po(t,b,A,3*x,2*x),c.setRenderTarget(t),c.render(f,cr)}}function ep(e){const n=[],t=[],i=[];let o=e;const r=e-Ti+1+ts.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);t.push(s);let c=1/s;a>e-Ti?c=ts[a-e+Ti-1]:a===0&&(c=0),i.push(c);const l=1/(s-2),d=-l,f=1+l,p=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,_=6,v=3,h=2,u=1,M=new Float32Array(v*_*m),g=new Float32Array(h*_*m),x=new Float32Array(u*_*m);for(let A=0;A<m;A++){const T=A%3*2/3-1,y=A>2?0:-1,E=[T,y,0,T+2/3,y,0,T+2/3,y+1,0,T,y,0,T+2/3,y+1,0,T,y+1,0];M.set(E,v*_*A),g.set(p,h*_*A);const S=[A,A,A,A,A,A];x.set(S,u*_*A)}const b=new un;b.setAttribute("position",new ln(M,v)),b.setAttribute("uv",new ln(g,h)),b.setAttribute("faceIndex",new ln(x,u)),n.push(b),o>Ti&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function rs(e,n,t){const i=new pi(e,n,t);return i.texture.mapping=Yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function tp(e,n,t){const i=new Float32Array(ii),o=new _e(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Jr(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function as(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jr(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function ss(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Jr(){return`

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
	`}function np(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const c=s.mapping,l=c===Pr||c===Lr,d=c===oo||c===Ui;if(l||d){let f=n.get(s);const p=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return t===null&&(t=new os(e)),f=l?t.fromEquirectangular(s,f):t.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,n.set(s,f),f.texture;if(f!==void 0)return f.texture;{const m=s.image;return l&&m&&m.height>0||d&&m&&o(m)?(t===null&&(t=new os(e)),f=l?t.fromEquirectangular(s):t.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,n.set(s,f),s.addEventListener("dispose",r),f.texture):null}}}return s}function o(s){let c=0;const l=6;for(let d=0;d<l;d++)s[d]!==void 0&&c++;return c===l}function r(s){const c=s.target;c.removeEventListener("dispose",r);const l=n.get(c);l!==void 0&&(n.delete(c),l.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function ip(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Eo("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function op(e,n,t,i){const o={},r=new WeakMap;function a(f){const p=f.target;p.index!==null&&n.remove(p.index);for(const _ in p.attributes)n.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete o[p.id];const m=r.get(p);m&&(n.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function s(f,p){return o[p.id]===!0||(p.addEventListener("dispose",a),o[p.id]=!0,t.memory.geometries++),p}function c(f){const p=f.attributes;for(const m in p)n.update(p[m],e.ARRAY_BUFFER)}function l(f){const p=[],m=f.index,_=f.attributes.position;let v=0;if(m!==null){const M=m.array;v=m.version;for(let g=0,x=M.length;g<x;g+=3){const b=M[g+0],A=M[g+1],T=M[g+2];p.push(b,A,A,T,T,b)}}else if(_!==void 0){const M=_.array;v=_.version;for(let g=0,x=M.length/3-1;g<x;g+=3){const b=g+0,A=g+1,T=g+2;p.push(b,A,A,T,T,b)}}else return;const h=new(Zl(p)?jl:$l)(p,1);h.version=v;const u=r.get(f);u&&n.remove(u),r.set(f,h)}function d(f){const p=r.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:s,update:c,getWireframeAttribute:d}}function rp(e,n,t){let i;function o(p){i=p}let r,a;function s(p){r=p.type,a=p.bytesPerElement}function c(p,m){e.drawElements(i,m,r,p*a),t.update(m,i,1)}function l(p,m,_){_!==0&&(e.drawElementsInstanced(i,m,r,p*a,_),t.update(m,i,_))}function d(p,m,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,_);let h=0;for(let u=0;u<_;u++)h+=m[u];t.update(h,i,1)}function f(p,m,_,v){if(_===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<p.length;u++)l(p[u]/a,m[u],v[u]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,v,0,_);let u=0;for(let M=0;M<_;M++)u+=m[M]*v[M];t.update(u,i,1)}}this.setMode=o,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function ap(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function sp(e,n,t){const i=new WeakMap,o=new jt;function r(a,s,c){const l=a.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=d!==void 0?d.length:0;let p=i.get(s);if(p===void 0||p.count!==f){let E=function(){T.dispose(),i.delete(s),s.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();const m=s.morphAttributes.position!==void 0,_=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let g=0;m===!0&&(g=1),_===!0&&(g=2),v===!0&&(g=3);let x=s.attributes.position.count*g,b=1;x>n.maxTextureSize&&(b=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const A=new Float32Array(x*b*4*f),T=new cc(A,x,b,f);T.type=ri,T.needsUpdate=!0;const y=g*4;for(let S=0;S<f;S++){const w=h[S],P=u[S],U=M[S],N=x*b*4*S;for(let I=0;I<w.count;I++){const O=I*y;m===!0&&(o.fromBufferAttribute(w,I),A[N+O+0]=o.x,A[N+O+1]=o.y,A[N+O+2]=o.z,A[N+O+3]=0),_===!0&&(o.fromBufferAttribute(P,I),A[N+O+4]=o.x,A[N+O+5]=o.y,A[N+O+6]=o.z,A[N+O+7]=0),v===!0&&(o.fromBufferAttribute(U,I),A[N+O+8]=o.x,A[N+O+9]=o.y,A[N+O+10]=o.z,A[N+O+11]=U.itemSize===4?o.w:1)}}p={count:f,texture:T,size:new Dt(x,b)},i.set(s,p),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];const _=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",_),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function cp(e,n,t,i){let o=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,f=n.get(c,d);if(o.get(f)!==l&&(n.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),o.get(c)!==l&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;o.get(p)!==l&&(p.update(),o.set(p,l))}return f}function a(){o=new WeakMap}function s(c){const l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Cc=new io,cs=new qs(1,1),yc=new cc,Pc=new cf,Lc=new sf,ls=[],fs=[],us=new Float32Array(16),ds=new Float32Array(9),ps=new Float32Array(4);function Bi(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let r=ls[o];if(r===void 0&&(r=new Float32Array(o),ls[o]=r),n!==0){i.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(r,s)}return r}function It(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Nt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function qo(e,n){let t=fs[n];t===void 0&&(t=new Int32Array(n),fs[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function lp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function fp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(It(t,n))return;e.uniform2fv(this.addr,n),Nt(t,n)}}function up(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(It(t,n))return;e.uniform3fv(this.addr,n),Nt(t,n)}}function dp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(It(t,n))return;e.uniform4fv(this.addr,n),Nt(t,n)}}function pp(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(It(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Nt(t,n)}else{if(It(t,i))return;ps.set(i),e.uniformMatrix2fv(this.addr,!1,ps),Nt(t,i)}}function hp(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(It(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Nt(t,n)}else{if(It(t,i))return;ds.set(i),e.uniformMatrix3fv(this.addr,!1,ds),Nt(t,i)}}function mp(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(It(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Nt(t,n)}else{if(It(t,i))return;us.set(i),e.uniformMatrix4fv(this.addr,!1,us),Nt(t,i)}}function gp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function _p(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(It(t,n))return;e.uniform2iv(this.addr,n),Nt(t,n)}}function vp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(It(t,n))return;e.uniform3iv(this.addr,n),Nt(t,n)}}function xp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(It(t,n))return;e.uniform4iv(this.addr,n),Nt(t,n)}}function Mp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Sp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(It(t,n))return;e.uniform2uiv(this.addr,n),Nt(t,n)}}function Ep(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(It(t,n))return;e.uniform3uiv(this.addr,n),Nt(t,n)}}function Tp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(It(t,n))return;e.uniform4uiv(this.addr,n),Nt(t,n)}}function bp(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(cs.compareFunction=Qs,r=cs):r=Cc,t.setTexture2D(n||r,o)}function Ap(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||Pc,o)}function Rp(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||Lc,o)}function wp(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||yc,o)}function Cp(e){switch(e){case 5126:return lp;case 35664:return fp;case 35665:return up;case 35666:return dp;case 35674:return pp;case 35675:return hp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return _p;case 35668:case 35672:return vp;case 35669:case 35673:return xp;case 5125:return Mp;case 36294:return Sp;case 36295:return Ep;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return wp}}function yp(e,n){e.uniform1fv(this.addr,n)}function Pp(e,n){const t=Bi(n,this.size,2);e.uniform2fv(this.addr,t)}function Lp(e,n){const t=Bi(n,this.size,3);e.uniform3fv(this.addr,t)}function Up(e,n){const t=Bi(n,this.size,4);e.uniform4fv(this.addr,t)}function Dp(e,n){const t=Bi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Ip(e,n){const t=Bi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Np(e,n){const t=Bi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Op(e,n){e.uniform1iv(this.addr,n)}function Fp(e,n){e.uniform2iv(this.addr,n)}function Bp(e,n){e.uniform3iv(this.addr,n)}function Gp(e,n){e.uniform4iv(this.addr,n)}function Hp(e,n){e.uniform1uiv(this.addr,n)}function kp(e,n){e.uniform2uiv(this.addr,n)}function Vp(e,n){e.uniform3uiv(this.addr,n)}function zp(e,n){e.uniform4uiv(this.addr,n)}function Wp(e,n,t){const i=this.cache,o=n.length,r=qo(t,o);It(i,r)||(e.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==o;++a)t.setTexture2D(n[a]||Cc,r[a])}function Xp(e,n,t){const i=this.cache,o=n.length,r=qo(t,o);It(i,r)||(e.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==o;++a)t.setTexture3D(n[a]||Pc,r[a])}function Kp(e,n,t){const i=this.cache,o=n.length,r=qo(t,o);It(i,r)||(e.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==o;++a)t.setTextureCube(n[a]||Lc,r[a])}function Yp(e,n,t){const i=this.cache,o=n.length,r=qo(t,o);It(i,r)||(e.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==o;++a)t.setTexture2DArray(n[a]||yc,r[a])}function qp(e){switch(e){case 5126:return yp;case 35664:return Pp;case 35665:return Lp;case 35666:return Up;case 35674:return Dp;case 35675:return Ip;case 35676:return Np;case 5124:case 35670:return Op;case 35667:case 35671:return Fp;case 35668:case 35672:return Bp;case 35669:case 35673:return Gp;case 5125:return Hp;case 36294:return kp;case 36295:return Vp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Yp}}class jp{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cp(t.type)}}class $p{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qp(t.type)}}class Zp{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(n,t[s.id],i)}}}const pr=/(\w+)(\])?(\[|\.)?/g;function hs(e,n){e.seq.push(n),e.map[n.id]=n}function Qp(e,n,t){const i=e.name,o=i.length;for(pr.lastIndex=0;;){const r=pr.exec(i),a=pr.lastIndex;let s=r[1];const c=r[2]==="]",l=r[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===o){hs(t,l===void 0?new jp(s,e,n):new $p(s,e,n));break}else{let f=t.map[s];f===void 0&&(f=new Zp(s),hs(t,f)),t=f}}}class Ro{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=n.getActiveUniform(t,o),a=n.getUniformLocation(t,r.name);Qp(r,a,this)}}setValue(n,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let r=0,a=t.length;r!==a;++r){const s=t[r],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,r=n.length;o!==r;++o){const a=n[o];a.id in t&&i.push(a)}return i}}function ms(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Jp=37297;let eh=0;function th(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const gs=new it;function nh(e){wt._getMatrix(gs,wt.workingColorSpace,e);const n=`mat3( ${gs.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(e)){case fc:return[n,"LinearTransferOETF"];case mt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function _s(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=e.getShaderInfoLog(n).trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+th(e.getShaderSource(n),a)}else return o}function ih(e,n){const t=nh(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function oh(e,n){let t;switch(n){case af:t="Linear";break;case rf:t="Reinhard";break;case of:t="Cineon";break;case nf:t="ACESFilmic";break;case tf:t="AgX";break;case ef:t="Neutral";break;case Jl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ho=new _e;function rh(){wt.getLuminanceCoefficients(ho);const e=ho.x.toFixed(4),n=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ah(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yi).join(`
`)}function sh(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function ch(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=e.getActiveAttrib(n,o),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[a]={type:r.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Yi(e){return e!==""}function vs(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function xs(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const lh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Or(e){return e.replace(lh,uh)}const fh=new Map;function uh(e,n){let t=Ye[n];if(t===void 0){const i=fh.get(n);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Or(t)}const dh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ms(e){return e.replace(dh,ph)}function ph(e,n,t,i){let o="";for(let r=parseInt(n);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Ss(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function hh(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Yr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===jr?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Pn&&(n="SHADOWMAP_TYPE_VSM"),n}function mh(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case oo:case Ui:n="ENVMAP_TYPE_CUBE";break;case Yo:n="ENVMAP_TYPE_CUBE_UV";break}return n}function gh(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ui:n="ENVMAP_MODE_REFRACTION";break}return n}function _h(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case df:n="ENVMAP_BLENDING_MULTIPLY";break;case uf:n="ENVMAP_BLENDING_MIX";break;case ff:n="ENVMAP_BLENDING_ADD";break}return n}function vh(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xh(e,n,t,i){const o=e.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=hh(t),l=mh(t),d=gh(t),f=_h(t),p=vh(t),m=ah(t),_=sh(r),v=o.createProgram();let h,u,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yi).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yi).join(`
`),u.length>0&&(u+=`
`)):(h=[Ss(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),u=[Ss(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Vn?oh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,ih("linearToOutputTexel",t.outputColorSpace),rh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yi).join(`
`)),a=Or(a),a=vs(a,t),a=xs(a,t),s=Or(s),s=vs(s,t),s=xs(s,t),a=Ms(a),s=Ms(s),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",t.glslVersion===Wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const g=M+h+a,x=M+u+s,b=ms(o,o.VERTEX_SHADER,g),A=ms(o,o.FRAGMENT_SHADER,x);o.attachShader(v,b),o.attachShader(v,A),t.index0AttributeName!==void 0?o.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function T(w){if(e.debug.checkShaderErrors){const P=o.getProgramInfoLog(v).trim(),U=o.getShaderInfoLog(b).trim(),N=o.getShaderInfoLog(A).trim();let I=!0,O=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,v,b,A);else{const H=_s(o,b,"vertex"),B=_s(o,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+H+`
`+B)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||N==="")&&(O=!1);O&&(w.diagnostics={runnable:I,programLog:P,vertexShader:{log:U,prefix:h},fragmentShader:{log:N,prefix:u}})}o.deleteShader(b),o.deleteShader(A),y=new Ro(o,v),E=ch(o,v)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=o.getProgramParameter(v,Jp)),S},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eh++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}let Mh=0;class Sh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Eh(n),t.set(n,i)),i}}class Eh{constructor(n){this.id=Mh++,this.code=n,this.usedTimes=0}}function Th(e,n,t,i,o,r,a){const s=new Ql,c=new Sh,l=new Set,d=[],f=o.logarithmicDepthBuffer,p=o.vertexTextures;let m=o.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function h(E,S,w,P,U){const N=P.fog,I=U.geometry,O=E.isMeshStandardMaterial?P.environment:null,H=(E.isMeshStandardMaterial?t:n).get(E.envMap||O),B=H&&H.mapping===Yo?H.image.height:null,X=_[E.type];E.precision!==null&&(m=o.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ce=ie!==void 0?ie.length:0;let ae=0;I.morphAttributes.position!==void 0&&(ae=1),I.morphAttributes.normal!==void 0&&(ae=2),I.morphAttributes.color!==void 0&&(ae=3);let Be,q,te,fe;if(X){const at=En[X];Be=at.vertexShader,q=at.fragmentShader}else Be=E.vertexShader,q=E.fragmentShader,c.update(E),te=c.getVertexShaderID(E),fe=c.getFragmentShaderID(E);const oe=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),J=U.isInstancedMesh===!0,le=U.isBatchedMesh===!0,Ie=!!E.map,Ge=!!E.matcap,Ce=!!H,D=!!E.aoMap,Xe=!!E.lightMap,Oe=!!E.bumpMap,Ne=!!E.normalMap,Te=!!E.displacementMap,je=!!E.emissiveMap,be=!!E.metalnessMap,L=!!E.roughnessMap,R=E.anisotropy>0,W=E.clearcoat>0,F=E.dispersion>0,$=E.iridescence>0,K=E.sheen>0,se=E.transmission>0,Q=R&&!!E.anisotropyMap,de=W&&!!E.clearcoatMap,xe=W&&!!E.clearcoatNormalMap,ne=W&&!!E.clearcoatRoughnessMap,Me=$&&!!E.iridescenceMap,Fe=$&&!!E.iridescenceThicknessMap,ke=K&&!!E.sheenColorMap,Ae=K&&!!E.sheenRoughnessMap,Je=!!E.specularMap,qe=!!E.specularColorMap,dt=!!E.specularIntensityMap,G=se&&!!E.transmissionMap,he=se&&!!E.thicknessMap,Z=!!E.gradientMap,ee=!!E.alphaMap,ge=E.alphaTest>0,me=!!E.alphaHash,Ke=!!E.extensions;let Tt=Vn;E.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Tt=e.toneMapping);const Ht={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:Be,fragmentShader:q,defines:E.defines,customVertexShaderID:te,customFragmentShaderID:fe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:le,batchingColor:le&&U._colorsTexture!==null,instancing:J,instancingColor:J&&U.instanceColor!==null,instancingMorph:J&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:oe===null?e.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:en,alphaToCoverage:!!E.alphaToCoverage,map:Ie,matcap:Ge,envMap:Ce,envMapMode:Ce&&H.mapping,envMapCubeUVHeight:B,aoMap:D,lightMap:Xe,bumpMap:Oe,normalMap:Ne,displacementMap:p&&Te,emissiveMap:je,normalMapObjectSpace:Ne&&E.normalMapType===ql,normalMapTangentSpace:Ne&&E.normalMapType===Yl,metalnessMap:be,roughnessMap:L,anisotropy:R,anisotropyMap:Q,clearcoat:W,clearcoatMap:de,clearcoatNormalMap:xe,clearcoatRoughnessMap:ne,dispersion:F,iridescence:$,iridescenceMap:Me,iridescenceThicknessMap:Fe,sheen:K,sheenColorMap:ke,sheenRoughnessMap:Ae,specularMap:Je,specularColorMap:qe,specularIntensityMap:dt,transmission:se,transmissionMap:G,thicknessMap:he,gradientMap:Z,opaque:E.transparent===!1&&E.blending===bo&&E.alphaToCoverage===!1,alphaMap:ee,alphaTest:ge,alphaHash:me,combine:E.combine,mapUv:Ie&&v(E.map.channel),aoMapUv:D&&v(E.aoMap.channel),lightMapUv:Xe&&v(E.lightMap.channel),bumpMapUv:Oe&&v(E.bumpMap.channel),normalMapUv:Ne&&v(E.normalMap.channel),displacementMapUv:Te&&v(E.displacementMap.channel),emissiveMapUv:je&&v(E.emissiveMap.channel),metalnessMapUv:be&&v(E.metalnessMap.channel),roughnessMapUv:L&&v(E.roughnessMap.channel),anisotropyMapUv:Q&&v(E.anisotropyMap.channel),clearcoatMapUv:de&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(E.sheenRoughnessMap.channel),specularMapUv:Je&&v(E.specularMap.channel),specularColorMapUv:qe&&v(E.specularColorMap.channel),specularIntensityMapUv:dt&&v(E.specularIntensityMap.channel),transmissionMapUv:G&&v(E.transmissionMap.channel),thicknessMapUv:he&&v(E.thicknessMap.channel),alphaMapUv:ee&&v(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ne||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Ie||ee),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Ie&&E.map.isVideoTexture===!0&&wt.getTransfer(E.map.colorSpace)===mt,decodeVideoTextureEmissive:je&&E.emissiveMap.isVideoTexture===!0&&wt.getTransfer(E.emissiveMap.colorSpace)===mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Lt,flipSided:E.side===Jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ke&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&E.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function u(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)S.push(w),S.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(M(S,E),g(S,E),S.push(e.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function g(E,S){s.disableAll(),S.supportsVertexTextures&&s.enable(0),S.instancing&&s.enable(1),S.instancingColor&&s.enable(2),S.instancingMorph&&s.enable(3),S.matcap&&s.enable(4),S.envMap&&s.enable(5),S.normalMapObjectSpace&&s.enable(6),S.normalMapTangentSpace&&s.enable(7),S.clearcoat&&s.enable(8),S.iridescence&&s.enable(9),S.alphaTest&&s.enable(10),S.vertexColors&&s.enable(11),S.vertexAlphas&&s.enable(12),S.vertexUv1s&&s.enable(13),S.vertexUv2s&&s.enable(14),S.vertexUv3s&&s.enable(15),S.vertexTangents&&s.enable(16),S.anisotropy&&s.enable(17),S.alphaHash&&s.enable(18),S.batching&&s.enable(19),S.dispersion&&s.enable(20),S.batchingColor&&s.enable(21),E.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reverseDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),E.push(s.mask)}function x(E){const S=_[E.type];let w;if(S){const P=En[S];w=Kl.clone(P.uniforms)}else w=E.uniforms;return w}function b(E,S){let w;for(let P=0,U=d.length;P<U;P++){const N=d[P];if(N.cacheKey===S){w=N,++w.usedTimes;break}}return w===void 0&&(w=new xh(e,S,E,r),d.push(w)),w}function A(E){if(--E.usedTimes===0){const S=d.indexOf(E);d[S]=d[d.length-1],d.pop(),E.destroy()}}function T(E){c.remove(E)}function y(){c.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:x,acquireProgram:b,releaseProgram:A,releaseShaderCache:T,programs:d,dispose:y}}function bh(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function o(a,s,c){e.get(a)[s]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:r}}function Ah(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Es(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ts(){const e=[];let n=0;const t=[],i=[],o=[];function r(){n=0,t.length=0,i.length=0,o.length=0}function a(f,p,m,_,v,h){let u=e[n];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:_,renderOrder:f.renderOrder,z:v,group:h},e[n]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=v,u.group=h),n++,u}function s(f,p,m,_,v,h){const u=a(f,p,m,_,v,h);m.transmission>0?i.push(u):m.transparent===!0?o.push(u):t.push(u)}function c(f,p,m,_,v,h){const u=a(f,p,m,_,v,h);m.transmission>0?i.unshift(u):m.transparent===!0?o.unshift(u):t.unshift(u)}function l(f,p){t.length>1&&t.sort(f||Ah),i.length>1&&i.sort(p||Es),o.length>1&&o.sort(p||Es)}function d(){for(let f=n,p=e.length;f<p;f++){const m=e[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:s,unshift:c,finish:d,sort:l}}function Rh(){let e=new WeakMap;function n(i,o){const r=e.get(i);let a;return r===void 0?(a=new Ts,e.set(i,[a])):o>=r.length?(a=new Ts,r.push(a)):a=r[o],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function wh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new _e,color:new ye};break;case"SpotLight":t={position:new _e,direction:new _e,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _e,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _e,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new _e,halfWidth:new _e,halfHeight:new _e};break}return e[n.id]=t,t}}}function Ch(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let yh=0;function Ph(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Lh(e){const n=new wh,t=Ch(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new _e);const o=new _e,r=new xn,a=new xn;function s(l){let d=0,f=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,_=0,v=0,h=0,u=0,M=0,g=0,x=0,b=0,A=0,T=0;l.sort(Ph);for(let E=0,S=l.length;E<S;E++){const w=l[E],P=w.color,U=w.intensity,N=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=P.r*U,f+=P.g*U,p+=P.b*U;else if(w.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(w.sh.coefficients[O],U);T++}else if(w.isDirectionalLight){const O=n.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const H=w.shadow,B=t.get(w);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=w.shadow.matrix,M++}i.directional[m]=O,m++}else if(w.isSpotLight){const O=n.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(P).multiplyScalar(U),O.distance=N,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,i.spot[v]=O;const H=w.shadow;if(w.map&&(i.spotLightMap[b]=w.map,b++,H.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[v]=H.matrix,w.castShadow){const B=t.get(w);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=I,x++}v++}else if(w.isRectAreaLight){const O=n.get(w);O.color.copy(P).multiplyScalar(U),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),i.rectArea[h]=O,h++}else if(w.isPointLight){const O=n.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){const H=w.shadow,B=t.get(w);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,B.shadowCameraNear=H.camera.near,B.shadowCameraFar=H.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=I,i.pointShadowMatrix[_]=w.shadow.matrix,g++}i.point[_]=O,_++}else if(w.isHemisphereLight){const O=n.get(w);O.skyColor.copy(w.color).multiplyScalar(U),O.groundColor.copy(w.groundColor).multiplyScalar(U),i.hemi[u]=O,u++}}h>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=p;const y=i.hash;(y.directionalLength!==m||y.pointLength!==_||y.spotLength!==v||y.rectAreaLength!==h||y.hemiLength!==u||y.numDirectionalShadows!==M||y.numPointShadows!==g||y.numSpotShadows!==x||y.numSpotMaps!==b||y.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=h,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,y.directionalLength=m,y.pointLength=_,y.spotLength=v,y.rectAreaLength=h,y.hemiLength=u,y.numDirectionalShadows=M,y.numPointShadows=g,y.numSpotShadows=x,y.numSpotMaps=b,y.numLightProbes=T,i.version=yh++)}function c(l,d){let f=0,p=0,m=0,_=0,v=0;const h=d.matrixWorldInverse;for(let u=0,M=l.length;u<M;u++){const g=l[u];if(g.isDirectionalLight){const x=i.directional[f];x.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),f++}else if(g.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(h),m++}else if(g.isRectAreaLight){const x=i.rectArea[_];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(h),a.identity(),r.copy(g.matrixWorld),r.premultiply(h),a.extractRotation(r),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(h),p++}else if(g.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(h),v++}}}return{setup:s,setupView:c,state:i}}function bs(e){const n=new Lh(e),t=[],i=[];function o(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function s(){n.setup(t)}function c(d){n.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function Uh(e){let n=new WeakMap;function t(o,r=0){const a=n.get(o);let s;return a===void 0?(s=new bs(e),n.set(o,[s])):r>=a.length?(s=new bs(e),a.push(s)):s=a[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Dh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ih=`uniform sampler2D shadow_pass;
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
}`;function Nh(e,n,t){let i=new Ys;const o=new Dt,r=new Dt,a=new jt,s=new ec({depthPacking:tc}),c=new Dl,l={},d=t.maxTextureSize,f={[Li]:Jt,[Jt]:Li,[Lt]:Lt},p=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Dh,fragmentShader:Ih}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new un;_.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new lt(_,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let u=this.type;this.render=function(A,T,y){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||A.length===0)return;const E=e.getRenderTarget(),S=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),P=e.state;P.setBlending(ui),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=u!==Pn&&this.type===Pn,N=u===Pn&&this.type!==Pn;for(let I=0,O=A.length;I<O;I++){const H=A[I],B=H.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const X=B.getFrameExtents();if(o.multiply(X),r.copy(B.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(r.x=Math.floor(d/X.x),o.x=r.x*X.x,B.mapSize.x=r.x),o.y>d&&(r.y=Math.floor(d/X.y),o.y=r.y*X.y,B.mapSize.y=r.y)),B.map===null||U===!0||N===!0){const ce=this.type!==Pn?{minFilter:fi,magFilter:fi}:{};B.map!==null&&B.map.dispose(),B.map=new pi(o.x,o.y,ce),B.map.texture.name=H.name+".shadowMap",B.camera.updateProjectionMatrix()}e.setRenderTarget(B.map),e.clear();const ie=B.getViewportCount();for(let ce=0;ce<ie;ce++){const ae=B.getViewport(ce);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),P.viewport(a),B.updateMatrices(H,ce),i=B.getFrustum(),x(T,y,B.camera,H,this.type)}B.isPointLightShadow!==!0&&this.type===Pn&&M(B,y),B.needsUpdate=!1}u=this.type,h.needsUpdate=!1,e.setRenderTarget(E,S,w)};function M(A,T){const y=n.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pi(o.x,o.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(T,null,y,p,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(T,null,y,m,v,null)}function g(A,T,y,E){let S=null;const w=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)S=w;else if(S=y.isPointLight===!0?c:s,e.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=S.uuid,U=T.uuid;let N=l[P];N===void 0&&(N={},l[P]=N);let I=N[U];I===void 0&&(I=S.clone(),N[U]=I,T.addEventListener("dispose",b)),S=I}if(S.visible=T.visible,S.wireframe=T.wireframe,E===Pn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=e.properties.get(S);P.light=y}return S}function x(A,T,y,E,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Pn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);const U=n.update(A),N=A.material;if(Array.isArray(N)){const I=U.groups;for(let O=0,H=I.length;O<H;O++){const B=I[O],X=N[B.materialIndex];if(X&&X.visible){const ie=g(A,X,E,S);A.onBeforeShadow(e,A,T,y,U,ie,B),e.renderBufferDirect(y,null,U,ie,A,B),A.onAfterShadow(e,A,T,y,U,ie,B)}}}else if(N.visible){const I=g(A,N,E,S);A.onBeforeShadow(e,A,T,y,U,I,null),e.renderBufferDirect(y,null,U,I,A,null),A.onAfterShadow(e,A,T,y,U,I,null)}}const P=A.children;for(let U=0,N=P.length;U<N;U++)x(P[U],T,y,E,S)}function b(A){A.target.removeEventListener("dispose",b);for(const y in l){const E=l[y],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Oh={[yr]:Cr,[wr]:br,[Rr]:Tr,[No]:Ar,[Cr]:yr,[br]:wr,[Tr]:Rr,[Ar]:No};function Fh(e,n){function t(){let G=!1;const he=new jt;let Z=null;const ee=new jt(0,0,0,0);return{setMask:function(ge){Z!==ge&&!G&&(e.colorMask(ge,ge,ge,ge),Z=ge)},setLocked:function(ge){G=ge},setClear:function(ge,me,Ke,Tt,Ht){Ht===!0&&(ge*=Tt,me*=Tt,Ke*=Tt),he.set(ge,me,Ke,Tt),ee.equals(he)===!1&&(e.clearColor(ge,me,Ke,Tt),ee.copy(he))},reset:function(){G=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let G=!1,he=!1,Z=null,ee=null,ge=null;return{setReversed:function(me){if(he!==me){const Ke=n.get("EXT_clip_control");me?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),he=me;const Tt=ge;ge=null,this.setClear(Tt)}},getReversed:function(){return he},setTest:function(me){me?oe(e.DEPTH_TEST):ve(e.DEPTH_TEST)},setMask:function(me){Z!==me&&!G&&(e.depthMask(me),Z=me)},setFunc:function(me){if(he&&(me=Oh[me]),ee!==me){switch(me){case yr:e.depthFunc(e.NEVER);break;case Cr:e.depthFunc(e.ALWAYS);break;case wr:e.depthFunc(e.LESS);break;case No:e.depthFunc(e.LEQUAL);break;case Rr:e.depthFunc(e.EQUAL);break;case Ar:e.depthFunc(e.GEQUAL);break;case br:e.depthFunc(e.GREATER);break;case Tr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=me}},setLocked:function(me){G=me},setClear:function(me){ge!==me&&(he&&(me=1-me),e.clearDepth(me),ge=me)},reset:function(){G=!1,Z=null,ee=null,ge=null,he=!1}}}function o(){let G=!1,he=null,Z=null,ee=null,ge=null,me=null,Ke=null,Tt=null,Ht=null;return{setTest:function(at){G||(at?oe(e.STENCIL_TEST):ve(e.STENCIL_TEST))},setMask:function(at){he!==at&&!G&&(e.stencilMask(at),he=at)},setFunc:function(at,dn,Cn){(Z!==at||ee!==dn||ge!==Cn)&&(e.stencilFunc(at,dn,Cn),Z=at,ee=dn,ge=Cn)},setOp:function(at,dn,Cn){(me!==at||Ke!==dn||Tt!==Cn)&&(e.stencilOp(at,dn,Cn),me=at,Ke=dn,Tt=Cn)},setLocked:function(at){G=at},setClear:function(at){Ht!==at&&(e.clearStencil(at),Ht=at)},reset:function(){G=!1,he=null,Z=null,ee=null,ge=null,me=null,Ke=null,Tt=null,Ht=null}}}const r=new t,a=new i,s=new o,c=new WeakMap,l=new WeakMap;let d={},f={},p=new WeakMap,m=[],_=null,v=!1,h=null,u=null,M=null,g=null,x=null,b=null,A=null,T=new ye(0,0,0),y=0,E=!1,S=null,w=null,P=null,U=null,N=null;const I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const B=e.getParameter(e.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=H>=2);let X=null,ie={};const ce=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),Be=new jt().fromArray(ce),q=new jt().fromArray(ae);function te(G,he,Z,ee){const ge=new Uint8Array(4),me=e.createTexture();e.bindTexture(G,me),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ke=0;Ke<Z;Ke++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(he,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,ge):e.texImage2D(he+Ke,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ge);return me}const fe={};fe[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),a.setFunc(No),Oe(!1),Ne(Ga),oe(e.CULL_FACE),D(ui);function oe(G){d[G]!==!0&&(e.enable(G),d[G]=!0)}function ve(G){d[G]!==!1&&(e.disable(G),d[G]=!1)}function J(G,he){return f[G]!==he?(e.bindFramebuffer(G,he),f[G]=he,G===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=he),G===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=he),!0):!1}function le(G,he){let Z=m,ee=!1;if(G){Z=p.get(he),Z===void 0&&(Z=[],p.set(he,Z));const ge=G.textures;if(Z.length!==ge.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let me=0,Ke=ge.length;me<Ke;me++)Z[me]=e.COLOR_ATTACHMENT0+me;Z.length=ge.length,ee=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Z)}function Ie(G){return _!==G?(e.useProgram(G),_=G,!0):!1}const Ge={[Hi]:e.FUNC_ADD,[fl]:e.FUNC_SUBTRACT,[ll]:e.FUNC_REVERSE_SUBTRACT};Ge[pf]=e.MIN,Ge[hf]=e.MAX;const Ce={[Al]:e.ZERO,[bl]:e.ONE,[Tl]:e.SRC_COLOR,[El]:e.SRC_ALPHA,[Sl]:e.SRC_ALPHA_SATURATE,[Ml]:e.DST_COLOR,[xl]:e.DST_ALPHA,[vl]:e.ONE_MINUS_SRC_COLOR,[_l]:e.ONE_MINUS_SRC_ALPHA,[gl]:e.ONE_MINUS_DST_COLOR,[ml]:e.ONE_MINUS_DST_ALPHA,[hl]:e.CONSTANT_COLOR,[pl]:e.ONE_MINUS_CONSTANT_COLOR,[dl]:e.CONSTANT_ALPHA,[ul]:e.ONE_MINUS_CONSTANT_ALPHA};function D(G,he,Z,ee,ge,me,Ke,Tt,Ht,at){if(G===ui){v===!0&&(ve(e.BLEND),v=!1);return}if(v===!1&&(oe(e.BLEND),v=!0),G!==Wl){if(G!==h||at!==E){if((u!==Hi||x!==Hi)&&(e.blendEquation(e.FUNC_ADD),u=Hi,x=Hi),at)switch(G){case bo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Fo:e.blendFunc(e.ONE,e.ONE);break;case ka:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ha:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case bo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Fo:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case ka:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ha:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,g=null,b=null,A=null,T.set(0,0,0),y=0,h=G,E=at}return}ge=ge||he,me=me||Z,Ke=Ke||ee,(he!==u||ge!==x)&&(e.blendEquationSeparate(Ge[he],Ge[ge]),u=he,x=ge),(Z!==M||ee!==g||me!==b||Ke!==A)&&(e.blendFuncSeparate(Ce[Z],Ce[ee],Ce[me],Ce[Ke]),M=Z,g=ee,b=me,A=Ke),(Tt.equals(T)===!1||Ht!==y)&&(e.blendColor(Tt.r,Tt.g,Tt.b,Ht),T.copy(Tt),y=Ht),h=G,E=!1}function Xe(G,he){G.side===Lt?ve(e.CULL_FACE):oe(e.CULL_FACE);let Z=G.side===Jt;he&&(Z=!Z),Oe(Z),G.blending===bo&&G.transparent===!1?D(ui):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const ee=G.stencilWrite;s.setTest(ee),ee&&(s.setMask(G.stencilWriteMask),s.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),s.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),je(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(G){S!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),S=G)}function Ne(G){G!==Vl?(oe(e.CULL_FACE),G!==w&&(G===Ga?e.cullFace(e.BACK):G===zl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ve(e.CULL_FACE),w=G}function Te(G){G!==P&&(O&&e.lineWidth(G),P=G)}function je(G,he,Z){G?(oe(e.POLYGON_OFFSET_FILL),(U!==he||N!==Z)&&(e.polygonOffset(he,Z),U=he,N=Z)):ve(e.POLYGON_OFFSET_FILL)}function be(G){G?oe(e.SCISSOR_TEST):ve(e.SCISSOR_TEST)}function L(G){G===void 0&&(G=e.TEXTURE0+I-1),X!==G&&(e.activeTexture(G),X=G)}function R(G,he,Z){Z===void 0&&(X===null?Z=e.TEXTURE0+I-1:Z=X);let ee=ie[Z];ee===void 0&&(ee={type:void 0,texture:void 0},ie[Z]=ee),(ee.type!==G||ee.texture!==he)&&(X!==Z&&(e.activeTexture(Z),X=Z),e.bindTexture(G,he||fe[G]),ee.type=G,ee.texture=he)}function W(){const G=ie[X];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function F(){try{e.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{e.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{e.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{e.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{e.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{e.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{e.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{e.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{e.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{e.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(G){Be.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),Be.copy(G))}function Ae(G){q.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),q.copy(G))}function Je(G,he){let Z=l.get(he);Z===void 0&&(Z=new WeakMap,l.set(he,Z));let ee=Z.get(G);ee===void 0&&(ee=e.getUniformBlockIndex(he,G.name),Z.set(G,ee))}function qe(G,he){const ee=l.get(he).get(G);c.get(he)!==ee&&(e.uniformBlockBinding(he,ee,G.__bindingPointIndex),c.set(he,ee))}function dt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},X=null,ie={},f={},p=new WeakMap,m=[],_=null,v=!1,h=null,u=null,M=null,g=null,x=null,b=null,A=null,T=new ye(0,0,0),y=0,E=!1,S=null,w=null,P=null,U=null,N=null,Be.set(0,0,e.canvas.width,e.canvas.height),q.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:oe,disable:ve,bindFramebuffer:J,drawBuffers:le,useProgram:Ie,setBlending:D,setMaterial:Xe,setFlipSided:Oe,setCullFace:Ne,setLineWidth:Te,setPolygonOffset:je,setScissorTest:be,activeTexture:L,bindTexture:R,unbindTexture:W,compressedTexImage2D:F,compressedTexImage3D:$,texImage2D:Me,texImage3D:Fe,updateUBOMapping:Je,uniformBlockBinding:qe,texStorage2D:xe,texStorage3D:ne,texSubImage2D:K,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:de,scissor:ke,viewport:Ae,reset:dt}}function Bh(e,n,t,i,o,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,d=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,R){return m?new OffscreenCanvas(L,R):lf("canvas")}function v(L,R,W){let F=1;const $=be(L);if(($.width>W||$.height>W)&&(F=W/Math.max($.width,$.height)),F<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(F*$.width),se=Math.floor(F*$.height);f===void 0&&(f=_(K,se));const Q=R?_(K,se):f;return Q.width=K,Q.height=se,Q.getContext("2d").drawImage(L,0,0,K,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+se+")."),Q}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function h(L){return L.generateMipmaps}function u(L){e.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function g(L,R,W,F,$=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=R;if(R===e.RED&&(W===e.FLOAT&&(K=e.R32F),W===e.HALF_FLOAT&&(K=e.R16F),W===e.UNSIGNED_BYTE&&(K=e.R8)),R===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.R8UI),W===e.UNSIGNED_SHORT&&(K=e.R16UI),W===e.UNSIGNED_INT&&(K=e.R32UI),W===e.BYTE&&(K=e.R8I),W===e.SHORT&&(K=e.R16I),W===e.INT&&(K=e.R32I)),R===e.RG&&(W===e.FLOAT&&(K=e.RG32F),W===e.HALF_FLOAT&&(K=e.RG16F),W===e.UNSIGNED_BYTE&&(K=e.RG8)),R===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.RG8UI),W===e.UNSIGNED_SHORT&&(K=e.RG16UI),W===e.UNSIGNED_INT&&(K=e.RG32UI),W===e.BYTE&&(K=e.RG8I),W===e.SHORT&&(K=e.RG16I),W===e.INT&&(K=e.RG32I)),R===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.RGB8UI),W===e.UNSIGNED_SHORT&&(K=e.RGB16UI),W===e.UNSIGNED_INT&&(K=e.RGB32UI),W===e.BYTE&&(K=e.RGB8I),W===e.SHORT&&(K=e.RGB16I),W===e.INT&&(K=e.RGB32I)),R===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),W===e.UNSIGNED_INT&&(K=e.RGBA32UI),W===e.BYTE&&(K=e.RGBA8I),W===e.SHORT&&(K=e.RGBA16I),W===e.INT&&(K=e.RGBA32I)),R===e.RGB&&W===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),R===e.RGBA){const se=$?fc:wt.getTransfer(F);W===e.FLOAT&&(K=e.RGBA32F),W===e.HALF_FLOAT&&(K=e.RGBA16F),W===e.UNSIGNED_BYTE&&(K=se===mt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&n.get("EXT_color_buffer_float"),K}function x(L,R){let W;return L?R===null||R===to||R===eo?W=e.DEPTH24_STENCIL8:R===ri?W=e.DEPTH32F_STENCIL8:R===Oo&&(W=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===to||R===eo?W=e.DEPTH_COMPONENT24:R===ri?W=e.DEPTH_COMPONENT32F:R===Oo&&(W=e.DEPTH_COMPONENT16),W}function b(L,R){return h(L)===!0||L.isFramebufferTexture&&L.minFilter!==fi&&L.minFilter!==Nn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function A(L){const R=L.target;R.removeEventListener("dispose",A),y(R),R.isVideoTexture&&d.delete(R)}function T(L){const R=L.target;R.removeEventListener("dispose",T),S(R)}function y(L){const R=i.get(L);if(R.__webglInit===void 0)return;const W=L.source,F=p.get(W);if(F){const $=F[R.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(L),Object.keys(F).length===0&&p.delete(W)}i.remove(L)}function E(L){const R=i.get(L);e.deleteTexture(R.__webglTexture);const W=L.source,F=p.get(W);delete F[R.__cacheKey],a.memory.textures--}function S(L){const R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(R.__webglFramebuffer[F]))for(let $=0;$<R.__webglFramebuffer[F].length;$++)e.deleteFramebuffer(R.__webglFramebuffer[F][$]);else e.deleteFramebuffer(R.__webglFramebuffer[F]);R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer[F])}else{if(Array.isArray(R.__webglFramebuffer))for(let F=0;F<R.__webglFramebuffer.length;F++)e.deleteFramebuffer(R.__webglFramebuffer[F]);else e.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&e.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let F=0;F<R.__webglColorRenderbuffer.length;F++)R.__webglColorRenderbuffer[F]&&e.deleteRenderbuffer(R.__webglColorRenderbuffer[F]);R.__webglDepthRenderbuffer&&e.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const W=L.textures;for(let F=0,$=W.length;F<$;F++){const K=i.get(W[F]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(W[F])}i.remove(L)}let w=0;function P(){w=0}function U(){const L=w;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),w+=1,L}function N(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function I(L,R){const W=i.get(L);if(L.isVideoTexture&&Te(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const F=L.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,L,R);return}}t.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+R)}function O(L,R){const W=i.get(L);if(L.version>0&&W.__version!==L.version){q(W,L,R);return}t.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+R)}function H(L,R){const W=i.get(L);if(L.version>0&&W.__version!==L.version){q(W,L,R);return}t.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+R)}function B(L,R){const W=i.get(L);if(L.version>0&&W.__version!==L.version){te(W,L,R);return}t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+R)}const X={[no]:e.REPEAT,[$s]:e.CLAMP_TO_EDGE,[js]:e.MIRRORED_REPEAT},ie={[fi]:e.NEAREST,[Zs]:e.NEAREST_MIPMAP_NEAREST,[Ki]:e.NEAREST_MIPMAP_LINEAR,[Nn]:e.LINEAR,[To]:e.LINEAR_MIPMAP_NEAREST,[oi]:e.LINEAR_MIPMAP_LINEAR},ce={[Ul]:e.NEVER,[Ll]:e.ALWAYS,[Pl]:e.LESS,[Qs]:e.LEQUAL,[yl]:e.EQUAL,[Cl]:e.GEQUAL,[wl]:e.GREATER,[Rl]:e.NOTEQUAL};function ae(L,R){if(R.type===ri&&n.has("OES_texture_float_linear")===!1&&(R.magFilter===Nn||R.magFilter===To||R.magFilter===Ki||R.magFilter===oi||R.minFilter===Nn||R.minFilter===To||R.minFilter===Ki||R.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,X[R.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,X[R.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,X[R.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,ie[R.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,ie[R.minFilter]),R.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,ce[R.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===fi||R.minFilter!==Ki&&R.minFilter!==oi||R.type===ri&&n.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const W=n.get("EXT_texture_filter_anisotropic");e.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Be(L,R){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",A));const F=R.source;let $=p.get(F);$===void 0&&($={},p.set(F,$));const K=N(R);if(K!==L.__cacheKey){$[K]===void 0&&($[K]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0),$[K].usedTimes++;const se=$[L.__cacheKey];se!==void 0&&($[L.__cacheKey].usedTimes--,se.usedTimes===0&&E(R)),L.__cacheKey=K,L.__webglTexture=$[K].texture}return W}function q(L,R,W){let F=e.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(F=e.TEXTURE_2D_ARRAY),R.isData3DTexture&&(F=e.TEXTURE_3D);const $=Be(L,R),K=R.source;t.bindTexture(F,L.__webglTexture,e.TEXTURE0+W);const se=i.get(K);if(K.version!==se.__version||$===!0){t.activeTexture(e.TEXTURE0+W);const Q=wt.getPrimaries(wt.workingColorSpace),de=R.colorSpace===ni?null:wt.getPrimaries(R.colorSpace),xe=R.colorSpace===ni||Q===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ne=v(R.image,!1,o.maxTextureSize);ne=je(R,ne);const Me=r.convert(R.format,R.colorSpace),Fe=r.convert(R.type);let ke=g(R.internalFormat,Me,Fe,R.colorSpace,R.isVideoTexture);ae(F,R);let Ae;const Je=R.mipmaps,qe=R.isVideoTexture!==!0,dt=se.__version===void 0||$===!0,G=K.dataReady,he=b(R,ne);if(R.isDepthTexture)ke=x(R.format===Io,R.type),dt&&(qe?t.texStorage2D(e.TEXTURE_2D,1,ke,ne.width,ne.height):t.texImage2D(e.TEXTURE_2D,0,ke,ne.width,ne.height,0,Me,Fe,null));else if(R.isDataTexture)if(Je.length>0){qe&&dt&&t.texStorage2D(e.TEXTURE_2D,he,ke,Je[0].width,Je[0].height);for(let Z=0,ee=Je.length;Z<ee;Z++)Ae=Je[Z],qe?G&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Me,Fe,Ae.data):t.texImage2D(e.TEXTURE_2D,Z,ke,Ae.width,Ae.height,0,Me,Fe,Ae.data);R.generateMipmaps=!1}else qe?(dt&&t.texStorage2D(e.TEXTURE_2D,he,ke,ne.width,ne.height),G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ne.width,ne.height,Me,Fe,ne.data)):t.texImage2D(e.TEXTURE_2D,0,ke,ne.width,ne.height,0,Me,Fe,ne.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){qe&&dt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,ke,Je[0].width,Je[0].height,ne.depth);for(let Z=0,ee=Je.length;Z<ee;Z++)if(Ae=Je[Z],R.format!==In)if(Me!==null)if(qe){if(G)if(R.layerUpdates.size>0){const ge=za(Ae.width,Ae.height,R.format,R.type);for(const me of R.layerUpdates){const Ke=Ae.data.subarray(me*ge/Ae.data.BYTES_PER_ELEMENT,(me+1)*ge/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,me,Ae.width,Ae.height,1,Me,Ke)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,ne.depth,Me,Ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,ke,Ae.width,Ae.height,ne.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?G&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,ne.depth,Me,Fe,Ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,ke,Ae.width,Ae.height,ne.depth,0,Me,Fe,Ae.data)}else{qe&&dt&&t.texStorage2D(e.TEXTURE_2D,he,ke,Je[0].width,Je[0].height);for(let Z=0,ee=Je.length;Z<ee;Z++)Ae=Je[Z],R.format!==In?Me!==null?qe?G&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Me,Ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,ke,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?G&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Me,Fe,Ae.data):t.texImage2D(e.TEXTURE_2D,Z,ke,Ae.width,Ae.height,0,Me,Fe,Ae.data)}else if(R.isDataArrayTexture)if(qe){if(dt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,ke,ne.width,ne.height,ne.depth),G)if(R.layerUpdates.size>0){const Z=za(ne.width,ne.height,R.format,R.type);for(const ee of R.layerUpdates){const ge=ne.data.subarray(ee*Z/ne.data.BYTES_PER_ELEMENT,(ee+1)*Z/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,Me,Fe,ge)}R.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Me,Fe,ne.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ke,ne.width,ne.height,ne.depth,0,Me,Fe,ne.data);else if(R.isData3DTexture)qe?(dt&&t.texStorage3D(e.TEXTURE_3D,he,ke,ne.width,ne.height,ne.depth),G&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Me,Fe,ne.data)):t.texImage3D(e.TEXTURE_3D,0,ke,ne.width,ne.height,ne.depth,0,Me,Fe,ne.data);else if(R.isFramebufferTexture){if(dt)if(qe)t.texStorage2D(e.TEXTURE_2D,he,ke,ne.width,ne.height);else{let Z=ne.width,ee=ne.height;for(let ge=0;ge<he;ge++)t.texImage2D(e.TEXTURE_2D,ge,ke,Z,ee,0,Me,Fe,null),Z>>=1,ee>>=1}}else if(Je.length>0){if(qe&&dt){const Z=be(Je[0]);t.texStorage2D(e.TEXTURE_2D,he,ke,Z.width,Z.height)}for(let Z=0,ee=Je.length;Z<ee;Z++)Ae=Je[Z],qe?G&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Me,Fe,Ae):t.texImage2D(e.TEXTURE_2D,Z,ke,Me,Fe,Ae);R.generateMipmaps=!1}else if(qe){if(dt){const Z=be(ne);t.texStorage2D(e.TEXTURE_2D,he,ke,Z.width,Z.height)}G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Me,Fe,ne)}else t.texImage2D(e.TEXTURE_2D,0,ke,Me,Fe,ne);h(R)&&u(F),se.__version=K.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function te(L,R,W){if(R.image.length!==6)return;const F=Be(L,R),$=R.source;t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+W);const K=i.get($);if($.version!==K.__version||F===!0){t.activeTexture(e.TEXTURE0+W);const se=wt.getPrimaries(wt.workingColorSpace),Q=R.colorSpace===ni?null:wt.getPrimaries(R.colorSpace),de=R.colorSpace===ni||se===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const xe=R.isCompressedTexture||R.image[0].isCompressedTexture,ne=R.image[0]&&R.image[0].isDataTexture,Me=[];for(let ee=0;ee<6;ee++)!xe&&!ne?Me[ee]=v(R.image[ee],!0,o.maxCubemapSize):Me[ee]=ne?R.image[ee].image:R.image[ee],Me[ee]=je(R,Me[ee]);const Fe=Me[0],ke=r.convert(R.format,R.colorSpace),Ae=r.convert(R.type),Je=g(R.internalFormat,ke,Ae,R.colorSpace),qe=R.isVideoTexture!==!0,dt=K.__version===void 0||F===!0,G=$.dataReady;let he=b(R,Fe);ae(e.TEXTURE_CUBE_MAP,R);let Z;if(xe){qe&&dt&&t.texStorage2D(e.TEXTURE_CUBE_MAP,he,Je,Fe.width,Fe.height);for(let ee=0;ee<6;ee++){Z=Me[ee].mipmaps;for(let ge=0;ge<Z.length;ge++){const me=Z[ge];R.format!==In?ke!==null?qe?G&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,me.width,me.height,ke,me.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,Je,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,me.width,me.height,ke,Ae,me.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,Je,me.width,me.height,0,ke,Ae,me.data)}}}else{if(Z=R.mipmaps,qe&&dt){Z.length>0&&he++;const ee=be(Me[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,he,Je,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){qe?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Me[ee].width,Me[ee].height,ke,Ae,Me[ee].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Me[ee].width,Me[ee].height,0,ke,Ae,Me[ee].data);for(let ge=0;ge<Z.length;ge++){const Ke=Z[ge].image[ee].image;qe?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Ke.width,Ke.height,ke,Ae,Ke.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,Je,Ke.width,Ke.height,0,ke,Ae,Ke.data)}}else{qe?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,Ae,Me[ee]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,ke,Ae,Me[ee]);for(let ge=0;ge<Z.length;ge++){const me=Z[ge];qe?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,ke,Ae,me.image[ee]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,Je,ke,Ae,me.image[ee])}}}h(R)&&u(e.TEXTURE_CUBE_MAP),K.__version=$.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function fe(L,R,W,F,$,K){const se=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),de=g(W.internalFormat,se,Q,W.colorSpace),xe=i.get(R),ne=i.get(W);if(ne.__renderTarget=R,!xe.__hasExternalTextures){const Me=Math.max(1,R.width>>K),Fe=Math.max(1,R.height>>K);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,K,de,Me,Fe,R.depth,0,se,Q,null):t.texImage2D($,K,de,Me,Fe,0,se,Q,null)}t.bindFramebuffer(e.FRAMEBUFFER,L),Ne(R)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,F,$,ne.__webglTexture,0,Oe(R)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,F,$,ne.__webglTexture,K),t.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(L,R,W){if(e.bindRenderbuffer(e.RENDERBUFFER,L),R.depthBuffer){const F=R.depthTexture,$=F&&F.isDepthTexture?F.type:null,K=x(R.stencilBuffer,$),se=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=Oe(R);Ne(R)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Q,K,R.width,R.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,K,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,K,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,L)}else{const F=R.textures;for(let $=0;$<F.length;$++){const K=F[$],se=r.convert(K.format,K.colorSpace),Q=r.convert(K.type),de=g(K.internalFormat,se,Q,K.colorSpace),xe=Oe(R);W&&Ne(R)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,de,R.width,R.height):Ne(R)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe,de,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,de,R.width,R.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const F=i.get(R.depthTexture);F.__renderTarget=R,(!F.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),I(R.depthTexture,0);const $=F.__webglTexture,K=Oe(R);if(R.depthTexture.format===Kr)Ne(R)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(R.depthTexture.format===Io)Ne(R)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function J(L){const R=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const F=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),F){const $=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,F.removeEventListener("dispose",$)};F.addEventListener("dispose",$),R.__depthDisposeCallback=$}R.__boundDepthTexture=F}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const F=L.texture.mipmaps;F&&F.length>0?ve(R.__webglFramebuffer[0],L):ve(R.__webglFramebuffer,L)}else if(W){R.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[F]),R.__webglDepthbuffer[F]===void 0)R.__webglDepthbuffer[F]=e.createRenderbuffer(),oe(R.__webglDepthbuffer[F],L,!1);else{const $=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=R.__webglDepthbuffer[F];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,K)}}else{const F=L.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=e.createRenderbuffer(),oe(R.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=R.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,K)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function le(L,R,W){const F=i.get(L);R!==void 0&&fe(F.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&J(L)}function Ie(L){const R=L.texture,W=i.get(L),F=i.get(R);L.addEventListener("dispose",T);const $=L.textures,K=L.isWebGLCubeRenderTarget===!0,se=$.length>1;if(se||(F.__webglTexture===void 0&&(F.__webglTexture=e.createTexture()),F.__version=R.version,a.memory.textures++),K){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let de=0;de<R.mipmaps.length;de++)W.__webglFramebuffer[Q][de]=e.createFramebuffer()}else W.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<R.mipmaps.length;Q++)W.__webglFramebuffer[Q]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(se)for(let Q=0,de=$.length;Q<de;Q++){const xe=i.get($[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=e.createTexture(),a.memory.textures++)}if(L.samples>0&&Ne(L)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){const de=$[Q];W.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);const xe=r.convert(de.format,de.colorSpace),ne=r.convert(de.type),Me=g(de.internalFormat,xe,ne,de.colorSpace,L.isXRRenderTarget===!0),Fe=Oe(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,Me,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){t.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture),ae(e.TEXTURE_CUBE_MAP,R);for(let Q=0;Q<6;Q++)if(R.mipmaps&&R.mipmaps.length>0)for(let de=0;de<R.mipmaps.length;de++)fe(W.__webglFramebuffer[Q][de],L,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de);else fe(W.__webglFramebuffer[Q],L,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);h(R)&&u(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let Q=0,de=$.length;Q<de;Q++){const xe=$[Q],ne=i.get(xe);t.bindTexture(e.TEXTURE_2D,ne.__webglTexture),ae(e.TEXTURE_2D,xe),fe(W.__webglFramebuffer,L,xe,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,0),h(xe)&&u(e.TEXTURE_2D)}t.unbindTexture()}else{let Q=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Q,F.__webglTexture),ae(Q,R),R.mipmaps&&R.mipmaps.length>0)for(let de=0;de<R.mipmaps.length;de++)fe(W.__webglFramebuffer[de],L,R,e.COLOR_ATTACHMENT0,Q,de);else fe(W.__webglFramebuffer,L,R,e.COLOR_ATTACHMENT0,Q,0);h(R)&&u(Q),t.unbindTexture()}L.depthBuffer&&J(L)}function Ge(L){const R=L.textures;for(let W=0,F=R.length;W<F;W++){const $=R[W];if(h($)){const K=M(L),se=i.get($).__webglTexture;t.bindTexture(K,se),u(K),t.unbindTexture()}}}const Ce=[],D=[];function Xe(L){if(L.samples>0){if(Ne(L)===!1){const R=L.textures,W=L.width,F=L.height;let $=e.COLOR_BUFFER_BIT;const K=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(L),Q=R.length>1;if(Q)for(let xe=0;xe<R.length;xe++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);const de=L.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let xe=0;xe<R.length;xe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);const ne=i.get(R[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,W,F,0,0,W,F,$,e.NEAREST),c===!0&&(Ce.length=0,D.length=0,Ce.push(e.COLOR_ATTACHMENT0+xe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ce.push(K),D.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,D)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<R.length;xe++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);const ne=i.get(R[xe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,ne,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const R=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[R])}}}function Oe(L){return Math.min(o.maxSamples,L.samples)}function Ne(L){const R=i.get(L);return L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Te(L){const R=a.render.frame;d.get(L)!==R&&(d.set(L,R),L.update())}function je(L,R){const W=L.colorSpace,F=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==en&&W!==ni&&(wt.getTransfer(W)===mt?(F!==In||$!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=le,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ne}function Gh(e,n){function t(i,o=ni){let r;const a=wt.getTransfer(o);if(i===hi)return e.UNSIGNED_BYTE;if(i===nc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ic)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Il)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Nl)return e.BYTE;if(i===Ol)return e.SHORT;if(i===Oo)return e.UNSIGNED_SHORT;if(i===oc)return e.INT;if(i===to)return e.UNSIGNED_INT;if(i===ri)return e.FLOAT;if(i===Ko)return e.HALF_FLOAT;if(i===Fl)return e.ALPHA;if(i===Bl)return e.RGB;if(i===In)return e.RGBA;if(i===Kr)return e.DEPTH_COMPONENT;if(i===Io)return e.DEPTH_STENCIL;if(i===Gl)return e.RED;if(i===rc)return e.RED_INTEGER;if(i===Hl)return e.RG;if(i===ac)return e.RG_INTEGER;if(i===sc)return e.RGBA_INTEGER;if(i===Jo||i===er||i===tr||i===nr)if(a===mt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pa||i===ha||i===ma||i===ga)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_a||i===va||i===xa)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_a||i===va)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ma||i===Sa||i===Ea||i===Ta||i===ba||i===Aa||i===Ra||i===wa||i===Ca||i===ya||i===Pa||i===La||i===Ua||i===Da)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ma)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ea)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ta)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ba)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Aa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ra)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ca)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ya)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===La)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Da)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ir||i===Ia||i===Na)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===ir)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kl||i===Oa||i===Fa||i===Ba)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===ir)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===eo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Hh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kh=`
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

}`;class Vh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const o=new io,r=n.properties.get(o);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Kn({vertexShader:Hh,fragmentShader:kh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zh extends al{constructor(n,t){super();const i=this;let o=null,r=1,a=null,s="local-floor",c=1,l=null,d=null,f=null,p=null,m=null,_=null;const v=new Vh,h=t.getContextAttributes();let u=null,M=null;const g=[],x=[],b=new Dt;let A=null;const T=new li;T.viewport=new jt;const y=new li;y.viewport=new jt;const E=[T,y],S=new sl;let w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=g[q];return te===void 0&&(te=new Qo,g[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=g[q];return te===void 0&&(te=new Qo,g[q]=te),te.getGripSpace()},this.getHand=function(q){let te=g[q];return te===void 0&&(te=new Qo,g[q]=te),te.getHandSpace()};function U(q){const te=x.indexOf(q.inputSource);if(te===-1)return;const fe=g[te];fe!==void 0&&(fe.update(q.inputSource,q.frame,l||a),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",I);for(let q=0;q<g.length;q++){const te=x[q];te!==null&&(x[q]=null,g[q].disconnect(te))}w=null,P=null,v.reset(),n.setRenderTarget(u),m=null,p=null,f=null,o=null,M=null,Be.stop(),i.isPresenting=!1,n.setPixelRatio(A),n.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(u=n.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",N),o.addEventListener("inputsourceschange",I),h.xrCompatible!==!0&&await t.makeXRCompatible(),A=n.getPixelRatio(),n.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,oe=null,ve=null;h.depth&&(ve=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=h.stencil?Io:Kr,oe=h.stencil?eo:to);const J={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=new XRWebGLBinding(o,t),p=f.createProjectionLayer(J),o.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),M=new pi(p.textureWidth,p.textureHeight,{format:In,type:hi,depthTexture:new qs(p.textureWidth,p.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:h.stencil,colorSpace:n.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const fe={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new pi(m.framebufferWidth,m.framebufferHeight,{format:In,type:hi,colorSpace:n.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await o.requestReferenceSpace(s),Be.setContext(o),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(q){for(let te=0;te<q.removed.length;te++){const fe=q.removed[te],oe=x.indexOf(fe);oe>=0&&(x[oe]=null,g[oe].disconnect(fe))}for(let te=0;te<q.added.length;te++){const fe=q.added[te];let oe=x.indexOf(fe);if(oe===-1){for(let J=0;J<g.length;J++)if(J>=x.length){x.push(fe),oe=J;break}else if(x[J]===null){x[J]=fe,oe=J;break}if(oe===-1)break}const ve=g[oe];ve&&ve.connect(fe)}}const O=new _e,H=new _e;function B(q,te,fe){O.setFromMatrixPosition(te.matrixWorld),H.setFromMatrixPosition(fe.matrixWorld);const oe=O.distanceTo(H),ve=te.projectionMatrix.elements,J=fe.projectionMatrix.elements,le=ve[14]/(ve[10]-1),Ie=ve[14]/(ve[10]+1),Ge=(ve[9]+1)/ve[5],Ce=(ve[9]-1)/ve[5],D=(ve[8]-1)/ve[0],Xe=(J[8]+1)/J[0],Oe=le*D,Ne=le*Xe,Te=oe/(-D+Xe),je=Te*-D;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(je),q.translateZ(Te),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ve[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const be=le+Te,L=Ie+Te,R=Oe-je,W=Ne+(oe-je),F=Ge*Ie/L*be,$=Ce*Ie/L*be;q.projectionMatrix.makePerspective(R,W,F,$,be,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function X(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let te=q.near,fe=q.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),S.near=y.near=T.near=te,S.far=y.far=T.far=fe,(w!==S.near||P!==S.far)&&(o.updateRenderState({depthNear:S.near,depthFar:S.far}),w=S.near,P=S.far),T.layers.mask=q.layers.mask|2,y.layers.mask=q.layers.mask|4,S.layers.mask=T.layers.mask|y.layers.mask;const oe=q.parent,ve=S.cameras;X(S,oe);for(let J=0;J<ve.length;J++)X(ve[J],oe);ve.length===2?B(S,T,y):S.projectionMatrix.copy(T.projectionMatrix),ie(q,S,oe)};function ie(q,te,fe){fe===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=cl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let ce=null;function ae(q,te){if(d=te.getViewerPose(l||a),_=te,d!==null){const fe=d.views;m!==null&&(n.setRenderTargetFramebuffer(M,m.framebuffer),n.setRenderTarget(M));let oe=!1;fe.length!==S.cameras.length&&(S.cameras.length=0,oe=!0);for(let le=0;le<fe.length;le++){const Ie=fe[le];let Ge=null;if(m!==null)Ge=m.getViewport(Ie);else{const D=f.getViewSubImage(p,Ie);Ge=D.viewport,le===0&&(n.setRenderTargetTextures(M,D.colorTexture,D.depthStencilTexture),n.setRenderTarget(M))}let Ce=E[le];Ce===void 0&&(Ce=new li,Ce.layers.enable(le),Ce.viewport=new jt,E[le]=Ce),Ce.matrix.fromArray(Ie.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ie.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),le===0&&(S.matrix.copy(Ce.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),oe===!0&&S.cameras.push(Ce)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&f){const le=f.getDepthInformation(fe[0]);le&&le.isValid&&le.texture&&v.init(n,le,o.renderState)}}for(let fe=0;fe<g.length;fe++){const oe=x[fe],ve=g[fe];oe!==null&&ve!==void 0&&ve.update(oe,te,l||a)}ce&&ce(q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),_=null}const Be=new wc;Be.setAnimationLoop(ae),this.setAnimationLoop=function(q){ce=q},this.dispose=function(){}}}const $n=new qr,Wh=new xn;function Xh(e,n){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,lc(e)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function o(h,u,M,g,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(h,u):u.isMeshToonMaterial?(r(h,u),f(h,u)):u.isMeshPhongMaterial?(r(h,u),d(h,u)):u.isMeshStandardMaterial?(r(h,u),p(h,u),u.isMeshPhysicalMaterial&&m(h,u,x)):u.isMeshMatcapMaterial?(r(h,u),_(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),v(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(a(h,u),u.isLineDashedMaterial&&s(h,u)):u.isPointsMaterial?c(h,u,M,g):u.isSpriteMaterial?l(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===Jt&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===Jt&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const M=n.get(u),g=M.envMap,x=M.envMapRotation;g&&(h.envMap.value=g,$n.copy(x),$n.x*=-1,$n.y*=-1,$n.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),h.envMapRotation.value.setFromMatrix4(Wh.makeRotationFromEuler($n)),h.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function a(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function s(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function c(h,u,M,g){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*M,h.scale.value=g*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function l(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function d(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function f(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function p(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function m(h,u,M){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jt&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,u){u.matcap&&(h.matcap.value=u.matcap)}function v(h,u){const M=n.get(u).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Kh(e,n,t,i){let o={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,g){const x=g.program;i.uniformBlockBinding(M,x)}function l(M,g){let x=o[M.id];x===void 0&&(_(M),x=d(M),o[M.id]=x,M.addEventListener("dispose",h));const b=g.program;i.updateUBOMapping(M,b);const A=n.render.frame;r[M.id]!==A&&(p(M),r[M.id]=A)}function d(M){const g=f();M.__bindingPointIndex=g;const x=e.createBuffer(),b=M.__size,A=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,b,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,g,x),x}function f(){for(let M=0;M<s;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const g=o[M.id],x=M.uniforms,b=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,g);for(let A=0,T=x.length;A<T;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,S=y.length;E<S;E++){const w=y[E];if(m(w,A,E,b)===!0){const P=w.__offset,U=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let I=0;I<U.length;I++){const O=U[I],H=v(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,P+N,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,P,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(M,g,x,b){const A=M.value,T=g+"_"+x;if(b[T]===void 0)return typeof A=="number"||typeof A=="boolean"?b[T]=A:b[T]=A.clone(),!0;{const y=b[T];if(typeof A=="number"||typeof A=="boolean"){if(y!==A)return b[T]=A,!0}else if(y.equals(A)===!1)return y.copy(A),!0}return!1}function _(M){const g=M.uniforms;let x=0;const b=16;for(let T=0,y=g.length;T<y;T++){const E=Array.isArray(g[T])?g[T]:[g[T]];for(let S=0,w=E.length;S<w;S++){const P=E[S],U=Array.isArray(P.value)?P.value:[P.value];for(let N=0,I=U.length;N<I;N++){const O=U[N],H=v(O),B=x%b,X=B%H.boundary,ie=B+X;x+=X,ie!==0&&b-ie<H.storage&&(x+=b-ie),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=H.storage}}}const A=x%b;return A>0&&(x+=b-A),M.__size=x,M.__cache={},this}function v(M){const g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=48,g.storage=48):M.isMatrix4?(g.boundary=64,g.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),g}function h(M){const g=M.target;g.removeEventListener("dispose",h);const x=a.indexOf(g.__bindingPointIndex);a.splice(x,1),e.deleteBuffer(o[g.id]),delete o[g.id],delete r[g.id]}function u(){for(const M in o)e.deleteBuffer(o[M]);a=[],o={},r={}}return{bind:c,update:l,dispose:u}}class Yh{constructor(n={}){const{canvas:t=el(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=n;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),v=new Int32Array(4);let h=null,u=null;const M=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=Fn;let A=0,T=0,y=null,E=-1,S=null;const w=new jt,P=new jt;let U=null;const N=new ye(0);let I=0,O=t.width,H=t.height,B=1,X=null,ie=null;const ce=new jt(0,0,O,H),ae=new jt(0,0,O,H);let Be=!1;const q=new Ys;let te=!1,fe=!1;const oe=new xn,ve=new xn,J=new _e,le=new jt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function Ce(){return y===null?B:1}let D=i;function Xe(C,k){return t.getContext(C,k)}try{const C={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),D===null){const k="webgl2";if(D=Xe(k,C),D===null)throw Xe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Oe,Ne,Te,je,be,L,R,W,F,$,K,se,Q,de,xe,ne,Me,Fe,ke,Ae,Je,qe,dt,G;function he(){Oe=new ip(D),Oe.init(),qe=new Gh(D,Oe),Ne=new $0(D,Oe,n,qe),Te=new Fh(D,Oe),Ne.reverseDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),je=new ap(D),be=new bh,L=new Bh(D,Oe,Te,be,Ne,qe,je),R=new Q0(x),W=new np(x),F=new du(D),dt=new q0(D,F),$=new op(D,F,je,dt),K=new cp(D,$,F,je),ke=new sp(D,Ne,L),ne=new Z0(be),se=new Th(x,R,W,Oe,Ne,dt,ne),Q=new Xh(x,be),de=new Rh,xe=new Uh(Oe),Fe=new Y0(x,R,W,Te,K,m,c),Me=new Nh(x,K,Ne),G=new Kh(D,je,Ne,Te),Ae=new j0(D,Oe,je),Je=new rp(D,Oe,je),je.programs=se.programs,x.capabilities=Ne,x.extensions=Oe,x.properties=be,x.renderLists=de,x.shadowMap=Me,x.state=Te,x.info=je}he();const Z=new zh(x,D);this.xr=Z,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(O,H,!1))},this.getSize=function(C){return C.set(O,H)},this.setSize=function(C,k,Y=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,H=k,t.width=Math.floor(C*B),t.height=Math.floor(k*B),Y===!0&&(t.style.width=C+"px",t.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(O*B,H*B).floor()},this.setDrawingBufferSize=function(C,k,Y){O=C,H=k,B=Y,t.width=Math.floor(C*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,k,Y,j){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,k,Y,j),Te.viewport(w.copy(ce).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,k,Y,j){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,k,Y,j),Te.scissor(P.copy(ae).multiplyScalar(B).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(C){Te.setScissorTest(Be=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,Y=!0){let j=0;if(C){let V=!1;if(y!==null){const re=y.texture.format;V=re===sc||re===ac||re===rc}if(V){const re=y.texture.type,pe=re===hi||re===to||re===Oo||re===eo||re===nc||re===ic,Se=Fe.getClearColor(),Re=Fe.getClearAlpha(),Ve=Se.r,He=Se.g,Pe=Se.b;pe?(_[0]=Ve,_[1]=He,_[2]=Pe,_[3]=Re,D.clearBufferuiv(D.COLOR,0,_)):(v[0]=Ve,v[1]=He,v[2]=Pe,v[3]=Re,D.clearBufferiv(D.COLOR,0,v))}else j|=D.COLOR_BUFFER_BIT}k&&(j|=D.DEPTH_BUFFER_BIT),Y&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe.dispose(),de.dispose(),xe.dispose(),be.dispose(),R.dispose(),W.dispose(),K.dispose(),dt.dispose(),G.dispose(),se.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",aa),Z.removeEventListener("sessionend",sa),Yn.stop()};function ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=je.autoReset,k=Me.enabled,Y=Me.autoUpdate,j=Me.needsUpdate,V=Me.type;he(),je.autoReset=C,Me.enabled=k,Me.autoUpdate=Y,Me.needsUpdate=j,Me.type=V}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ke(C){const k=C.target;k.removeEventListener("dispose",Ke),Tt(k)}function Tt(C){Ht(C),be.remove(C)}function Ht(C){const k=be.get(C).programs;k!==void 0&&(k.forEach(function(Y){se.releaseProgram(Y)}),C.isShaderMaterial&&se.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,Y,j,V,re){k===null&&(k=Ie);const pe=V.isMesh&&V.matrixWorld.determinant()<0,Se=qc(C,k,Y,j,V);Te.setMaterial(j,pe);let Re=Y.index,Ve=1;if(j.wireframe===!0){if(Re=$.getWireframeAttribute(Y),Re===void 0)return;Ve=2}const He=Y.drawRange,Pe=Y.attributes.position;let et=He.start*Ve,ot=(He.start+He.count)*Ve;re!==null&&(et=Math.max(et,re.start*Ve),ot=Math.min(ot,(re.start+re.count)*Ve)),Re!==null?(et=Math.max(et,0),ot=Math.min(ot,Re.count)):Pe!=null&&(et=Math.max(et,0),ot=Math.min(ot,Pe.count));const Pt=ot-et;if(Pt<0||Pt===1/0)return;dt.setup(V,j,Se,Y,Re);let bt,nt=Ae;if(Re!==null&&(bt=F.get(Re),nt=Je,nt.setIndex(bt)),V.isMesh)j.wireframe===!0?(Te.setLineWidth(j.wireframeLinewidth*Ce()),nt.setMode(D.LINES)):nt.setMode(D.TRIANGLES);else if(V.isLine){let Ue=j.linewidth;Ue===void 0&&(Ue=1),Te.setLineWidth(Ue*Ce()),V.isLineSegments?nt.setMode(D.LINES):V.isLineLoop?nt.setMode(D.LINE_LOOP):nt.setMode(D.LINE_STRIP)}else V.isPoints?nt.setMode(D.POINTS):V.isSprite&&nt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Eo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))nt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ue=V._multiDrawStarts,Ft=V._multiDrawCounts,rt=V._multiDrawCount,pn=Re?F.get(Re).bytesPerElement:1,_i=be.get(j).currentProgram.getUniforms();for(let $t=0;$t<rt;$t++)_i.setValue(D,"_gl_DrawID",$t),nt.render(Ue[$t]/pn,Ft[$t])}else if(V.isInstancedMesh)nt.renderInstances(et,Pt,V.count);else if(Y.isInstancedBufferGeometry){const Ue=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ft=Math.min(Y.instanceCount,Ue);nt.renderInstances(et,Pt,Ft)}else nt.render(et,Pt)};function at(C,k,Y){C.transparent===!0&&C.side===Lt&&C.forceSinglePass===!1?(C.side=Jt,C.needsUpdate=!0,co(C,k,Y),C.side=Li,C.needsUpdate=!0,co(C,k,Y),C.side=Lt):co(C,k,Y)}this.compile=function(C,k,Y=null){Y===null&&(Y=C),u=xe.get(Y),u.init(k),g.push(u),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),C!==Y&&C.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const j=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const re=V.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){const Se=re[pe];at(Se,Y,V),j.add(Se)}else at(re,Y,V),j.add(re)}),u=g.pop(),j},this.compileAsync=function(C,k,Y=null){const j=this.compile(C,k,Y);return new Promise(V=>{function re(){if(j.forEach(function(pe){be.get(pe).currentProgram.isReady()&&j.delete(pe)}),j.size===0){V(C);return}setTimeout(re,10)}Oe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let dn=null;function Cn(C){dn&&dn(C)}function aa(){Yn.stop()}function sa(){Yn.start()}const Yn=new wc;Yn.setAnimationLoop(Cn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(C){dn=C,Z.setAnimationLoop(C),C===null?Yn.stop():Yn.start()},Z.addEventListener("sessionstart",aa),Z.addEventListener("sessionend",sa),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,k,y),u=xe.get(C,g.length),u.init(k),g.push(u),ve.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(ve),fe=this.localClippingEnabled,te=ne.init(this.clippingPlanes,fe),h=de.get(C,M.length),h.init(),M.push(h),Z.enabled===!0&&Z.isPresenting===!0){const re=x.xr.getDepthSensingMesh();re!==null&&$o(re,k,-1/0,x.sortObjects)}$o(C,k,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(X,ie),Ge=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ge&&Fe.addToRenderList(h,C),this.info.render.frame++,te===!0&&ne.beginShadows();const Y=u.state.shadowsArray;Me.render(Y,C,k),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=h.opaque,V=h.transmissive;if(u.setupLights(),k.isArrayCamera){const re=k.cameras;if(V.length>0)for(let pe=0,Se=re.length;pe<Se;pe++){const Re=re[pe];la(j,V,C,Re)}Ge&&Fe.render(C);for(let pe=0,Se=re.length;pe<Se;pe++){const Re=re[pe];ca(h,C,Re,Re.viewport)}}else V.length>0&&la(j,V,C,k),Ge&&Fe.render(C),ca(h,C,k);y!==null&&T===0&&(L.updateMultisampleRenderTarget(y),L.updateRenderTargetMipmap(y)),C.isScene===!0&&C.onAfterRender(x,C,k),dt.resetDefaultState(),E=-1,S=null,g.pop(),g.length>0?(u=g[g.length-1],te===!0&&ne.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function $o(C,k,Y,j){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){j&&le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ve);const pe=K.update(C),Se=C.material;Se.visible&&h.push(C,pe,Se,Y,le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){const pe=K.update(C),Se=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),le.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),le.copy(pe.boundingSphere.center)),le.applyMatrix4(C.matrixWorld).applyMatrix4(ve)),Array.isArray(Se)){const Re=pe.groups;for(let Ve=0,He=Re.length;Ve<He;Ve++){const Pe=Re[Ve],et=Se[Pe.materialIndex];et&&et.visible&&h.push(C,pe,et,Y,le.z,Pe)}}else Se.visible&&h.push(C,pe,Se,Y,le.z,null)}}const re=C.children;for(let pe=0,Se=re.length;pe<Se;pe++)$o(re[pe],k,Y,j)}function ca(C,k,Y,j){const V=C.opaque,re=C.transmissive,pe=C.transparent;u.setupLightsView(Y),te===!0&&ne.setGlobalState(x.clippingPlanes,Y),j&&Te.viewport(w.copy(j)),V.length>0&&so(V,k,Y),re.length>0&&so(re,k,Y),pe.length>0&&so(pe,k,Y),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function la(C,k,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new pi(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Ko:hi,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const re=u.state.transmissionRenderTarget[j.id],pe=j.viewport||w;re.setSize(pe.z*x.transmissionResolutionScale,pe.w*x.transmissionResolutionScale);const Se=x.getRenderTarget();x.setRenderTarget(re),x.getClearColor(N),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Ge&&Fe.render(Y);const Re=x.toneMapping;x.toneMapping=Vn;const Ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),te===!0&&ne.setGlobalState(x.clippingPlanes,j),so(C,Y,j),L.updateMultisampleRenderTarget(re),L.updateRenderTargetMipmap(re),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Pe=0,et=k.length;Pe<et;Pe++){const ot=k[Pe],Pt=ot.object,bt=ot.geometry,nt=ot.material,Ue=ot.group;if(nt.side===Lt&&Pt.layers.test(j.layers)){const Ft=nt.side;nt.side=Jt,nt.needsUpdate=!0,fa(Pt,Y,j,bt,nt,Ue),nt.side=Ft,nt.needsUpdate=!0,He=!0}}He===!0&&(L.updateMultisampleRenderTarget(re),L.updateRenderTargetMipmap(re))}x.setRenderTarget(Se),x.setClearColor(N,I),Ve!==void 0&&(j.viewport=Ve),x.toneMapping=Re}function so(C,k,Y){const j=k.isScene===!0?k.overrideMaterial:null;for(let V=0,re=C.length;V<re;V++){const pe=C[V],Se=pe.object,Re=pe.geometry,Ve=pe.group;let He=pe.material;He.allowOverride===!0&&j!==null&&(He=j),Se.layers.test(Y.layers)&&fa(Se,k,Y,Re,He,Ve)}}function fa(C,k,Y,j,V,re){C.onBeforeRender(x,k,Y,j,V,re),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,k,Y,j,C,re),V.transparent===!0&&V.side===Lt&&V.forceSinglePass===!1?(V.side=Jt,V.needsUpdate=!0,x.renderBufferDirect(Y,k,j,V,C,re),V.side=Li,V.needsUpdate=!0,x.renderBufferDirect(Y,k,j,V,C,re),V.side=Lt):x.renderBufferDirect(Y,k,j,V,C,re),C.onAfterRender(x,k,Y,j,V,re)}function co(C,k,Y){k.isScene!==!0&&(k=Ie);const j=be.get(C),V=u.state.lights,re=u.state.shadowsArray,pe=V.state.version,Se=se.getParameters(C,V.state,re,k,Y),Re=se.getProgramCacheKey(Se);let Ve=j.programs;j.environment=C.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(C.isMeshStandardMaterial?W:R).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",Ke),Ve=new Map,j.programs=Ve);let He=Ve.get(Re);if(He!==void 0){if(j.currentProgram===He&&j.lightsStateVersion===pe)return da(C,Se),He}else Se.uniforms=se.getUniforms(C),C.onBeforeCompile(Se,x),He=se.acquireProgram(Se,Re),Ve.set(Re,He),j.uniforms=Se.uniforms;const Pe=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pe.clippingPlanes=ne.uniform),da(C,Se),j.needsLights=$c(C),j.lightsStateVersion=pe,j.needsLights&&(Pe.ambientLightColor.value=V.state.ambient,Pe.lightProbe.value=V.state.probe,Pe.directionalLights.value=V.state.directional,Pe.directionalLightShadows.value=V.state.directionalShadow,Pe.spotLights.value=V.state.spot,Pe.spotLightShadows.value=V.state.spotShadow,Pe.rectAreaLights.value=V.state.rectArea,Pe.ltc_1.value=V.state.rectAreaLTC1,Pe.ltc_2.value=V.state.rectAreaLTC2,Pe.pointLights.value=V.state.point,Pe.pointLightShadows.value=V.state.pointShadow,Pe.hemisphereLights.value=V.state.hemi,Pe.directionalShadowMap.value=V.state.directionalShadowMap,Pe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pe.spotShadowMap.value=V.state.spotShadowMap,Pe.spotLightMatrix.value=V.state.spotLightMatrix,Pe.spotLightMap.value=V.state.spotLightMap,Pe.pointShadowMap.value=V.state.pointShadowMap,Pe.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=He,j.uniformsList=null,He}function ua(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Ro.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function da(C,k){const Y=be.get(C);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function qc(C,k,Y,j,V){k.isScene!==!0&&(k=Ie),L.resetTextureUnits();const re=k.fog,pe=j.isMeshStandardMaterial?k.environment:null,Se=y===null?x.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:en,Re=(j.isMeshStandardMaterial?W:R).get(j.envMap||pe),Ve=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,He=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Pe=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,ot=!!Y.morphAttributes.color;let Pt=Vn;j.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Pt=x.toneMapping);const bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nt=bt!==void 0?bt.length:0,Ue=be.get(j),Ft=u.state.lights;if(te===!0&&(fe===!0||C!==S)){const zt=C===S&&j.id===E;ne.setState(j,C,zt)}let rt=!1;j.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Ft.state.version||Ue.outputColorSpace!==Se||V.isBatchedMesh&&Ue.batching===!1||!V.isBatchedMesh&&Ue.batching===!0||V.isBatchedMesh&&Ue.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ue.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ue.instancing===!1||!V.isInstancedMesh&&Ue.instancing===!0||V.isSkinnedMesh&&Ue.skinning===!1||!V.isSkinnedMesh&&Ue.skinning===!0||V.isInstancedMesh&&Ue.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ue.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ue.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ue.instancingMorph===!1&&V.morphTexture!==null||Ue.envMap!==Re||j.fog===!0&&Ue.fog!==re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==Ve||Ue.vertexTangents!==He||Ue.morphTargets!==Pe||Ue.morphNormals!==et||Ue.morphColors!==ot||Ue.toneMapping!==Pt||Ue.morphTargetsCount!==nt)&&(rt=!0):(rt=!0,Ue.__version=j.version);let pn=Ue.currentProgram;rt===!0&&(pn=co(j,k,V));let _i=!1,$t=!1,Gi=!1;const _t=pn.getUniforms(),tn=Ue.uniforms;if(Te.useProgram(pn.program)&&(_i=!0,$t=!0,Gi=!0),j.id!==E&&(E=j.id,$t=!0),_i||S!==C){Te.buffers.depth.getReversed()?(oe.copy(C.projectionMatrix),nl(oe),il(oe),_t.setValue(D,"projectionMatrix",oe)):_t.setValue(D,"projectionMatrix",C.projectionMatrix),_t.setValue(D,"viewMatrix",C.matrixWorldInverse);const Kt=_t.map.cameraPosition;Kt!==void 0&&Kt.setValue(D,J.setFromMatrixPosition(C.matrixWorld)),Ne.logarithmicDepthBuffer&&_t.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,$t=!0,Gi=!0)}if(V.isSkinnedMesh){_t.setOptional(D,V,"bindMatrix"),_t.setOptional(D,V,"bindMatrixInverse");const zt=V.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),_t.setValue(D,"boneTexture",zt.boneTexture,L))}V.isBatchedMesh&&(_t.setOptional(D,V,"batchingTexture"),_t.setValue(D,"batchingTexture",V._matricesTexture,L),_t.setOptional(D,V,"batchingIdTexture"),_t.setValue(D,"batchingIdTexture",V._indirectTexture,L),_t.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&_t.setValue(D,"batchingColorTexture",V._colorsTexture,L));const nn=Y.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&ke.update(V,Y,pn),($t||Ue.receiveShadow!==V.receiveShadow)&&(Ue.receiveShadow=V.receiveShadow,_t.setValue(D,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(tn.envMap.value=Re,tn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(tn.envMapIntensity.value=k.environmentIntensity),$t&&(_t.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&jc(tn,Gi),re&&j.fog===!0&&Q.refreshFogUniforms(tn,re),Q.refreshMaterialUniforms(tn,j,B,H,u.state.transmissionRenderTarget[C.id]),Ro.upload(D,ua(Ue),tn,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ro.upload(D,ua(Ue),tn,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(D,"center",V.center),_t.setValue(D,"modelViewMatrix",V.modelViewMatrix),_t.setValue(D,"normalMatrix",V.normalMatrix),_t.setValue(D,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const zt=j.uniformsGroups;for(let Kt=0,Zo=zt.length;Kt<Zo;Kt++){const qn=zt[Kt];G.update(qn,pn),G.bind(qn,pn)}}return pn}function jc(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function $c(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(C,k,Y){const j=be.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),be.get(C.texture).__webglTexture=k,be.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){const Y=be.get(C);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const Zc=D.createFramebuffer();this.setRenderTarget=function(C,k=0,Y=0){y=C,A=k,T=Y;let j=!0,V=null,re=!1,pe=!1;if(C){const Re=be.get(C);if(Re.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Re.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Re.__hasExternalTextures)L.rebindTextures(C,be.get(C.texture).__webglTexture,be.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Pe=C.depthTexture;if(Re.__boundDepthTexture!==Pe){if(Pe!==null&&be.has(Pe)&&(C.width!==Pe.image.width||C.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(pe=!0);const He=be.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[k])?V=He[k][Y]:V=He[k],re=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?V=be.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[Y]:V=He,w.copy(C.viewport),P.copy(C.scissor),U=C.scissorTest}else w.copy(ce).multiplyScalar(B).floor(),P.copy(ae).multiplyScalar(B).floor(),U=Be;if(Y!==0&&(V=Zc),Te.bindFramebuffer(D.FRAMEBUFFER,V)&&j&&Te.drawBuffers(C,V),Te.viewport(w),Te.scissor(P),Te.setScissorTest(U),re){const Re=be.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,Y)}else if(pe){const Re=be.get(C.texture),Ve=k;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.__webglTexture,Y,Ve)}else if(C!==null&&Y!==0){const Re=be.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,Y)}E=-1},this.readRenderTargetPixels=function(C,k,Y,j,V,re,pe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){Te.bindFramebuffer(D.FRAMEBUFFER,Se);try{const Re=C.texture,Ve=Re.format,He=Re.type;if(!Ne.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-j&&Y>=0&&Y<=C.height-V&&D.readPixels(k,Y,j,V,qe.convert(Ve),qe.convert(He),re)}finally{const Re=y!==null?be.get(y).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(C,k,Y,j,V,re,pe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se)if(k>=0&&k<=C.width-j&&Y>=0&&Y<=C.height-V){Te.bindFramebuffer(D.FRAMEBUFFER,Se);const Re=C.texture,Ve=Re.format,He=Re.type;if(!Ne.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pe),D.bufferData(D.PIXEL_PACK_BUFFER,re.byteLength,D.STREAM_READ),D.readPixels(k,Y,j,V,qe.convert(Ve),qe.convert(He),0);const et=y!==null?be.get(y).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,et);const ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ol(D,ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,re),D.deleteBuffer(Pe),D.deleteSync(ot),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,Y=0){const j=Math.pow(2,-Y),V=Math.floor(C.image.width*j),re=Math.floor(C.image.height*j),pe=k!==null?k.x:0,Se=k!==null?k.y:0;L.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,pe,Se,V,re),Te.unbindTexture()};const Qc=D.createFramebuffer(),Jc=D.createFramebuffer();this.copyTextureToTexture=function(C,k,Y=null,j=null,V=0,re=null){re===null&&(V!==0?(Eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=V,V=0):re=0);let pe,Se,Re,Ve,He,Pe,et,ot,Pt;const bt=C.isCompressedTexture?C.mipmaps[re]:C.image;if(Y!==null)pe=Y.max.x-Y.min.x,Se=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,He=Y.min.y,Pe=Y.isBox3?Y.min.z:0;else{const nn=Math.pow(2,-V);pe=Math.floor(bt.width*nn),Se=Math.floor(bt.height*nn),C.isDataArrayTexture?Re=bt.depth:C.isData3DTexture?Re=Math.floor(bt.depth*nn):Re=1,Ve=0,He=0,Pe=0}j!==null?(et=j.x,ot=j.y,Pt=j.z):(et=0,ot=0,Pt=0);const nt=qe.convert(k.format),Ue=qe.convert(k.type);let Ft;k.isData3DTexture?(L.setTexture3D(k,0),Ft=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Ft=D.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),pn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_i=D.getParameter(D.UNPACK_SKIP_PIXELS),$t=D.getParameter(D.UNPACK_SKIP_ROWS),Gi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pe);const _t=C.isDataArrayTexture||C.isData3DTexture,tn=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){const nn=be.get(C),zt=be.get(k),Kt=be.get(nn.__renderTarget),Zo=be.get(zt.__renderTarget);Te.bindFramebuffer(D.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zo.__webglFramebuffer);for(let qn=0;qn<Re;qn++)_t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(C).__webglTexture,V,Pe+qn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(k).__webglTexture,re,Pt+qn)),D.blitFramebuffer(Ve,He,pe,Se,et,ot,pe,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||be.has(C)){const nn=be.get(C),zt=be.get(k);Te.bindFramebuffer(D.READ_FRAMEBUFFER,Qc),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jc);for(let Kt=0;Kt<Re;Kt++)_t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,V,Pe+Kt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,V),tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zt.__webglTexture,re,Pt+Kt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,zt.__webglTexture,re),V!==0?D.blitFramebuffer(Ve,He,pe,Se,et,ot,pe,Se,D.COLOR_BUFFER_BIT,D.NEAREST):tn?D.copyTexSubImage3D(Ft,re,et,ot,Pt+Kt,Ve,He,pe,Se):D.copyTexSubImage2D(Ft,re,et,ot,Ve,He,pe,Se);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else tn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ft,re,et,ot,Pt,pe,Se,Re,nt,Ue,bt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,re,et,ot,Pt,pe,Se,Re,nt,bt.data):D.texSubImage3D(Ft,re,et,ot,Pt,pe,Se,Re,nt,Ue,bt):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,et,ot,pe,Se,nt,Ue,bt.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,et,ot,bt.width,bt.height,nt,bt.data):D.texSubImage2D(D.TEXTURE_2D,re,et,ot,pe,Se,nt,Ue,bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_i),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gi),re===0&&k.generateMipmaps&&D.generateMipmap(Ft),Te.unbindTexture()},this.copyTextureToTexture3D=function(C,k,Y=null,j=null,V=0){return Eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,Y,j,V)},this.initRenderTarget=function(C){be.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){A=0,T=0,y=null,Te.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(n),t.unpackColorSpace=wt._getUnpackColorSpace()}}let wo=71979;function xi(e){wo=e}function z(e=0,n=1){return wo=Math.imul(wo,1664525)+1013904223>>>0,e+(n-e)*wo/4294967296}const Xt=e=>e[Math.floor(z(0,e.length))],Le=Math.PI,an=Le*2,We=Math.sin,ze=Math.cos;function Sn(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const o=i.getContext("2d");t(o,e,n);const r=new gf(i);return r.colorSpace=Fn,r.anisotropy=4,r}const qh=new dc,Ho=[],Uc=[];function Gt(e){let n;Ho.push(new Promise(i=>n=i));const t=qh.load("./../assets/"+e+".webp",n,void 0,()=>{Uc.push(e);const i=document.createElement("canvas");i.width=i.height=1;const o=i.getContext("2d");o.fillStyle="#ccc",o.fillRect(0,0,1,1),t.image=i,t.needsUpdate=!0,n()});return t.colorSpace=Fn,t.anisotropy=4,t.wrapS=t.wrapT=no,t}const pt={};function yt(e,n={},t=!1){const i=t?Vt:$r;return pt[e]=new i({side:Lt,vertexColors:!0,...n})}yt("solid");yt("cement",{map:Gt("beton")});yt("litter",{map:Gt("serasah")});const Dc=Gt("pematang");Dc.anisotropy=1;yt("verge",{map:Dc,alphaTest:.46},!0);yt("teras",{map:Gt("teras")});for(const[e,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const t=e==="meadow"?pt.fronds.map:Gt(n);t.anisotropy=1,yt(e,{map:t,alphaTest:e==="meadow"?.72:.52},e==="meadow")}function Xn(e,n,t,i,o,r,a,s="#fff"){const c=a%2*.5,l=a<2?.5:0,d=c+.006,f=c+.494,p=l+.006,m=l+.494;e.face([n-o/2,t,i],[n+o/2,t,i],[n+o/2,t+r,i],[n-o/2,t+r,i],s,a===1?"windows":"teras",null,[[d,p],[f,p],[f,m],[d,m]])}function xt(e,n,t,i,o,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(o/(a?1.44:3.3))),l=a?0:.5;for(let d=0;d<c;d++){const f=n+o*(d/c-.5),p=f+o/c,m=l+(d%2?.494:.006),_=l+(d%2?.006:.494),v=.006+Math.min(.488,r*(a?.32:.135)),h=Ee(s,.61);e.face([f,t,i],[p,t,i],[p,t+r,i],[f,t+r,i],[h,h,s,s],"teras",null,[[m,.006],[_,.006],[_,v],[m,v]])}}yt("leaf");yt("vehicle");yt("grass",{map:Gt("grass_ground")});yt("windows",{map:pt.teras.map,emissiveMap:pt.teras.map});yt("bulbs",{},!0);yt("pools",{map:Sn(96,96,(e,n,t)=>{const i=e.createRadialGradient(48,48,1,48,48,48);i.addColorStop(0,"rgba(255,191,110,.73)"),i.addColorStop(.44,"rgba(255,159,76,.36)"),i.addColorStop(1,"rgba(254,171,78,0)"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1,blending:Fo,opacity:0},!0);const Ic=Gt("worn_asphalt_nor_gl"),Nc=Gt("worn_asphalt_rough");Ic.colorSpace=Nc.colorSpace=ni;const gn={sheet:{value:null},mirrorProjection:{value:new xn},reflection:{value:0},water:{value:0},rainClock:{value:new Dt},haze:{value:new ye},aggregate:{value:Gt("worn_asphalt")}},Oc=pt.asphalt=new gi({map:Gt("aerial_asphalt_01"),normalMap:Ic,normalScale:new Dt(.52,.52),roughnessMap:Nc,roughness:1,vertexColors:!0,side:Lt});Oc.map.anisotropy=8;Oc.onBeforeCompile=e=>{Object.assign(e.uniforms,gn),e.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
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
 `)};function ea(e,n,t,i=5.86){e.bulb(n,i,t,.264,.076,.145,"#fff7d6","bulbs",0),e.face([n-4.9,.061,t+5.4],[n+4.9,.061,t+5.4],[n+4.9,.061,t-5.4],[n-4.9,.061,t-5.4],"#fff","pools"),ta.push([...e.xz(n,t),i])}const ta=[];yt("gravel",{map:Gt("brown_mud_dry")});yt("roof",{map:Gt("roof_tiles")});yt("palm",{map:Gt("palm_tree_bark")});yt("shadow",{map:Sn(128,128,(e,n,t)=>{const i=e.createRadialGradient(64,64,3,64,64,64);i.addColorStop(0,"#1b1720b0"),i.addColorStop(.55,"#1b17204a"),i.addColorStop(1,"#1b172000"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1},!0);const hr=new Map;function Ee(e,n=1){if(typeof e!="string")return n===1?e:e.map(i=>i*n);hr.has(e)||hr.set(e,new ye(e).toArray());const t=hr.get(e);return n===1?t:[t[0]*n,t[1]*n,t[2]*n]}const Zi=new Fi,jh=new pc(1,0),$h=new pc(1,1),Zh=(()=>{const e=Zi.attributes.position,n=Zi.attributes.normal,t=Array.from(Zi.index.array),i=[],o=[];for(let a=0;a<24;a++){const s=new _e().fromBufferAttribute(e,a),c=new _e().fromBufferAttribute(n,a),l=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(o[l]??=[]).push(a),i.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const l=i[a],d=i[s].clone().sub(l),f=i[c].clone().sub(l);d.cross(f).dot(l)<0?t.push(a,c,s):t.push(a,s,c)}for(let a=0;a<8;a++){r(...o[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>o[m].filter(_=>!n.getComponent(_,s)),[l,d]=c(a),[f,p]=c(a|1<<s);r(l,d,p),r(l,p,f)}}return t})(),ai=[],Qi=new Map;function Zn(e){for(const[n,t]of Qi){const i=new un;i.setAttribute("position",new On(t.v,3)),i.setAttribute("color",new On(t.col,3)),i.setAttribute("uv",new On(t.uv,2)),i.setIndex(t.i),i.computeVertexNormals(),i.computeBoundingSphere();const o=new lt(i,pt[t.name]);o.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(t.name),o.receiveShadow=!0,o.name=t.name,o.matrixAutoUpdate=!1,e.add(o),ai.push([o,t.name]),Qi.delete(n)}}function ki(e,n,t){const i=e==="verge"||e==="litter"?23:e==="far"?999:Math.abs(n)>125||Math.abs(t)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(e)?21:73,o=e+Math.floor(n/i+.5)+"_"+Math.floor(t/i+.5);return Qi.has(o)||Qi.set(o,{name:e,v:[],col:[],uv:[],i:[]}),Qi.get(o)}class Ze{constructor(n=0,t=0,i=0){this.x=n,this.z=t,this.yaw=i,this.c=ze(i),this.s=We(i)}xz(n,t){return[this.x+n*this.c+t*this.s,this.z+t*this.c-n*this.s]}at(n,t,i=0){const o=new Ze(...this.xz(n,t),this.yaw+i);return o.level=this.level,o}levelHouse(n,t,i){this.level=ft(this.x,this.z);for(const o of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,ft(...this.xz(o*n/2,r*t/2))-i+.16)}block(n,t,i,o,r=4){mf(...this.xz(n,t),i,o,this.yaw,r)}vertex(n,t,i,o,r,a,s){const c=this.x+t*this.c+o*this.s,l=this.z+o*this.c-t*this.s,d=this.level!==void 0&&!["shadow","gravel"].includes(n.name),f=d&&i>.009?this.level:ft(c,l)-(d?.07:0);n.v.push(c,i+f,l),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,t,i,o,r,a="solid",s=[1,1],c){const l=ki(a,...this.xz(n[0],n[2])),d=l.v.length/3,[f,p]=s||[1,1],m=c||[[0,0],[f,0],[f,p],[0,p]],_=Array.isArray(r)&&typeof r[0]!="number",v=o?[n,t,i,o]:[n,t,i];for(let h=0;h<v.length;h++){const u=v[h];this.vertex(l,u[0],u[1],u[2],Ee(_?r[h]:r),m[h][0],m[h][1])}l.i.push(d,d+1,d+2),o&&l.i.push(d,d+2,d+3)}plane(n,t,i,o,r,a,s="solid",c){this.face([n-o/2,t-r/2,i],[n+o/2,t-r/2,i],[n+o/2,t+r/2,i],[n-o/2,t+r/2,i],a,s,c)}ground(n,t,i,o,r,a="solid",s=.012,c=1){this.face([n-i/2,s,t+o/2],[n+i/2,s,t+o/2],[n+i/2,s,t-o/2],[n-i/2,s,t-o/2],r,a,[i/c,o/c])}ao(n,t,i,o,r=.038){this.ground(n,t,i,o,"#ffffff","shadow",r,1),ki("shadow",...this.xz(n-i/2,t+o/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,t,i,o,r,a,s,c="solid",l=1){const d=ki(c,...this.xz(n,i)),f=d.v.length/3,p=Zi.attributes,m=Math.min(o,r,a),_=Math.abs(this.x)<132&&Math.abs(this.z)<142,v=m>.018&&(_||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,h=Ee(s),u=Ee(h,t<=r*.52?.64:.91);for(let M=0;M<24;M++){const g=p.position.getX(M),x=p.position.getY(M),b=p.position.getZ(M);this.vertex(d,n+g*(o-(M<8?0:2*v)),t+x*(r-(M>=8&&M<16?0:2*v)),i+b*(a-(M>=16?0:2*v)),x<0?u:h,p.uv.getX(M)*(M<8?a:o)/l,p.uv.getY(M)*(M>=8&&M<16?a:r)/l)}for(const M of v?Zh:Zi.index.array)d.i.push(f+M)}bulb(n,t,i,o,r,a,s,c="leaf",l=.08){const d=ki(c,...this.xz(n,i)),f=(Math.max(o,r,a)>.067&&Math.hypot(this.x+n,this.z+i)<102?$h:jh).attributes.position,p=d.v.length/3,m=Ee(s),_=z(-1,1);for(let v=0;v<f.count;v++){const h=f.getX(v),u=f.getY(v),M=f.getZ(v),g=1+l*We(21*h-56*u+93*M+5*_);this.vertex(d,n+h*o*g,t+u*r*g,i+M*a*g,Ee(m,.87+.28*u+.06*g),h,u),d.i.push(p+v)}}rod(n,t,i,o,r,a=6,s="solid",c=1){a>=5&&Math.max(i,o)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(i,o)>.085?14:10));const l=new _e(t[0]-n[0],t[1]-n[1],t[2]-n[2]).normalize(),d=new _e(Math.abs(l.x)<.8?1:0,Math.abs(l.x)<.8?0:1,0).cross(l).normalize(),f=new _e().crossVectors(l,d),p=ki(s,...this.xz(n[0],n[2])),m=p.v.length/3,_=Ee(r),v=Ee(_,.86);for(let h=0;h<=a;h++){const u=ze(an*h/a),M=We(an*h/a),g=u*d.x+M*f.x,x=u*d.y+M*f.y,b=u*d.z+M*f.z;this.vertex(p,n[0]+g*i,n[1]+x*i,n[2]+b*i,v,h/a,0),this.vertex(p,t[0]+g*o,t[1]+x*o,t[2]+b*o,_,h/a,c);let A=m+h*2;h<a&&p.i.push(A,A+2,A+1,A+2,A+3,A+1)}}post(n,t,i,o,r,a=7,s="solid"){this.rod([n,0,t],[n,o,t],i,i*.88,r,a,s,Math.max(o/3,1))}}const De=new Ze;function Qh(e,n,t,i,o=3,r=null){const a=Sn(1024,Math.round(1024/o),(s,c,l)=>{s.fillStyle=t,s.fillRect(0,0,c,l),s.strokeStyle=i,s.lineWidth=5,s.strokeRect(12,12,c-24,l-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=i;for(const[d,f,p,m]of n)s.fillStyle=m||i,s.font="bold "+Math.round(l*p)+"px sans-serif",s.fillText(d,c/2,l*f,c*.91);r&&r(s,c,l)});return yt(e,{map:a}),e}const{sin:Mt,cos:Si,PI:mo,hypot:As}=Math,Co=new Map,Fr=[],Ii=4,na=(e,n)=>e*4096+n;function Jh(e,n,t,i,o){const r=na(Math.floor(e/Ii),Math.floor(n/Ii));Co.has(r)||Co.set(r,[]),Co.get(r).push({x:e,z:n,h:t,red:i,base:o})}function Fc(e,n,t,i,o){Fr.push({x:e,z:n,h:t,kind:i,span:o})}function Bc(e){let n=e|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const em=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(e=>new ye(e));class Gc{constructor(n){this.rand=Bc(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,t,i,o,r,a,s,c){const l=em[o];this.xyz.push(n,t,i),this.uv.push(a,s),this.rgb.push(l.r*r,l.g*r,l.b*r),this.flex.push(c)}blade(n,t,i,o,r,a,s,c,l,d,f,p=0,m=1){const _=Mt(o),v=Si(o),h=(this.rand()-.5)*r*.22,u=f?3:2,M=(this.rand()-.5)*.79;for(let g=0;g<=d;g++){const x=g/d,b=r*x,A=h*x*x,T=a*(f?.05+.95*Mt(mo*(.015+.975*x))**.64:.055+.945*(1-x*x)),y=t+s*x-c*x*x,E=m*(.43+.62*x+.19*Mt(x*mo)),S=p+.32*x*(Math.abs(s)+r)*(.37+.63*x),w=this.flex.length;for(let P=0;P<u;P++){const U=2*P/(u-1)-1,N=A+T*U;if(this.vertex(n+_*b+v*N,y+T*(U*M-.24*Math.abs(U)*f),i+v*b-_*N,l,E*(U===0?1.28:U>0?.89:1.03),P/(u-1),x,S),g&&P){const I=w+P;this.ix.push(I-u-1,I-1,I,I-u-1,I,I-u)}}}}grass(n,t,i,o,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),l=.65+.46*a();for(let d=0;d<r;d++){const f=s+d*2.399+a()*.32,p=o*(.51+.65*a()),m=.05+.22*a(),_=a()<.055?12:(c+d)%8;this.blade(n+Mt(f)*m*o,t-.012,i+Si(f)*m*o,f,p*(.13+.64*a()),.004+.011*a(),p*(.98+.31*a()),p*(.13+.57*a()),_,3,!1,0,l)}}bush(n,t,i,o,r){const a=this.rand,s=5+(o>.9?2:0);for(let c=0;c<s;c++){const l=c*2.4+Mt(n+i)*3,d=o*(.17+.31*a()),f=o*(.57+.45*a()),p=o*(.14+.12*a());this.blade(n,t,i,l,d,.009*o,f,0,12,2,!1);for(let m=0;m<6;m++){const _=.28+m*.142,v=n+Mt(l)*d*_,h=t+f*_,u=i+Si(l)*d*_,M=l+(m%2?-1:1)*(.29+a()*1.26),g=p*(.58+a()*.63);this.blade(v,h,u,M,g,g*(.135+a()*.17),g*(.45+.76*a()),g*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*_*(d+f),.7+.39*_)}}}banana(n){const t=this.rand,i=n*.57;for(let o=0;o<8;o++){const r=o*2.399+t()*.5,a=o/7,s=n*(.215+.235*a)*(.87+.23*t()),c=n*(.427+.214*t()),l=n*(.074+.647*a),d=o===7?12:o<3?9:[10,6,7,17][Math.floor(4*t())],f=n*(.05+.029*t()),p=i-.14*a,m=Mt(r),_=Si(r);for(const v of[-1,1]){let h=-1;const u=18;for(let M=0;M<=u;M++){const g=M/u,x=.68+.46*g,b=f*(.04+.96*Mt(g*mo)**.57)*(.94+.09*t()),A=s*g*m,T=s*g*_,y=p+c*g-l*g*g,E=g*g*s*.49,S=this.flex.length;this.vertex(A,y,T,d,x*1.37,.5,g,E);const w=M>4&&M<u-1&&t()<.16,P=v*b*(w?.22:1);this.vertex(A+_*P+.03*m,y-.22*b+v*b*.31*Mt(g*4+o)+.014*Mt(7*M),T-m*P+.03*_,d,x*(v>0?.78:.99),v>0?1:0,g,E),h>=0&&this.ix.push(h,S,S+1,S+1,h+1,h),h=S}}this.blade(0,p+.004,0,r,s,.013,c,l,11,16,!1,0,1.06)}for(let o=0;o<6;o++)this.blade(0,-.074,0,o*1.047,.06,.084,i+.12,0,o%2?12:7,3,!1,0,.72)}palm(n,t){const i=this.rand;for(let o=0;o<12;o++){const r=o*2.399+.45*i(),a=o/11,s=t*(.3+i()*.18),c=s*(.63+.7*a),l=s*(1.31-.77*a),d=o===11?12:Math.floor(7*i());this.blade(0,n,0,r,s,.057,l,c,5,12,!1);for(let f=1;f<=18;f++){const p=f/19,m=Mt(r)*s*p,_=Si(r)*s*p,v=n+l*p-c*p*p,h=s*(.087+.155*Mt(mo*p))*(.82+.26*i());for(const u of[-1,1])this.blade(m,v,_,r+u*(1.19-.72*p),h,.036+.022*i(),.058,h*(.66+.33*i()),d,3,!1,p*s*.78,.62+.39*i())}}}geometry(){const n=new un;for(const[t,i,o]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(t,new On(i,o));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function tm(e,n,t){const i=e*Ii,o=n*Ii,r=new Gc(Math.imul(e,10939)^Math.imul(n,19081)^29317),a=r.rand,s=Ut(i+2,o+2);if(s>7||s<-3)return;const c=ft(i,o);for(const l of Co.get(na(e,n))||[])r.bush(l.x-i,ft(l.x,l.z)-c+Math.max(-.045,l.base-.13),l.z-o,l.h,l.red);for(let l=0;l<109;l++){const d=Math.abs(o)<104&&Math.abs(i-we(o))<12,f=d?(l%11+.5)*4/11:a()*4,p=d?(Math.floor(l/11)+.5)*.4:a()*4,m=i+f,_=o+p;if(_f(m,_))continue;const v=Ut(m,_);if(v<.335||v>3.4||zn(m,_)<-.026||Ct(m,_,.08)||v<1.5&&vf(m,_)||Number.isFinite(xf(m,_)))continue;const h=.52+.21*Mt(2.75*m+1.2*_)+.18*Si(_*4.3-m)+.19*Mt(_*7-m*3);if(h<.23||v>1.8&&a()>.33)continue;const u=(.07+h*.29)*ut(v/.62,.47,1),M=vt(m,_)-c;if(r.grass(f,M,p,u,t?8:5),h>.64&&a()>.74)for(let g=0;g<5;g++)r.blade(f,M,p,g*2.4,u*.98,.025+.024*a(),u*1.11,u*(.45+.52*a()),g%2?8:10,4,!0)}if(r.ix.length)return{x:i,y:c,z:o,flora:r}}function nm(e,n){const t=new An;e.add(t);const i=Sn(256,512,(v,h,u)=>{const M=Bc(82),g=v.createImageData(h,u);for(let x=0;x<u;x++)for(let b=0;b<h;b++){const A=(b-128)/128,T=Math.abs(A),y=x/512,E=Mt(451*y+71*T+1.7*Mt(57*y)+2*Mt(5*T)),S=(y*23+T*1.74+.12*Mt(39*y)+.2*T*T)%1,w=Math.max(0,1-T*49),P=218+7*E+10*Mt(58*y+28*T)+M()*13+(S<.093?19:0)-23*T**3-9*Mt(T*13+y*51),U=(x*h+b)*4;g.data[U]=P+w*56,g.data[U+1]=P+6+w*38,g.data[U+2]=P-5+w*19,g.data[U+3]=255}v.putImageData(g,0,0)}),o=new gi({side:Lt,map:i,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new _e},c=`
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
    `)};const d=new ec({depthPacking:tc});d.onBeforeCompile=l;const f=new Map;function p(v,h,u=!1){if(!v){f.set(h,null);return}const{x:M,y:g,z:x,flora:b}=v,A=b.geometry(),T=new lt(A,o);T.name="botany",T.receiveShadow=!0,T.castShadow=u,u&&T.layers.enable(1),T.customDepthMaterial=d,T.position.set(M,g,x),t.add(T),T.userData.rest=n?null:A.attributes.position.array.slice(),T.userData.crown=u,f.set(h,T)}let m="",_=-1;return(v,h,u,M)=>{const g=Math.floor(v.x/Ii),x=Math.floor(v.z/Ii),b=g+"/"+x+"/"+M;if(b!==m){m=b;const A=new Set,T=n?M==="Rendah"?3:M==="Sedang"?4:5:2;for(let y=g-T;y<=g+T;y++)for(let E=x-T;E<=x+T;E++){if((y-g)**2+(E-x)**2>(T+.55)**2)continue;const S=na(y,E)+"/"+M;A.add(S),f.has(S)||p(tm(y,E,!!n&&M!=="Rendah"),S)}for(let y=0;y<Fr.length;y++){const{x:E,z:S,h:w,kind:P,span:U}=Fr[y];if(As(E-v.x,S-v.z)>(n?52:28))continue;const N="c"+y;if(A.add(N),!f.has(N)){const I=new Gc(4201+y*17);P==="palm"?I.palm(w,U):I.banana(w),p({x:E,z:S,y:ft(E,S),flora:I},N,!0)}}for(const[y,E]of f)A.has(y)||(E&&(t.remove(E),E.geometry.dispose()),f.delete(y))}if(r.value=.12+.52*u.wind,a.value=h,s.value.set(v.x,v.y??vt(v.x,v.z),v.z),o.roughness=.82-.34*u.water,!(n||h-_<1/24)){_=h;for(const A of t.children){const T=A.geometry,y=T.attributes.position.array,E=A.userData.rest,S=T.attributes.flex.array,w=A.position.x,P=A.position.z,U=As(w+2-v.x,P+2-v.z);if(A.visible=U<(A.userData.crown?21:8.4),!A.visible||U>14)continue;const N=h*(1.24+r.value)+w*.78+P*.36,I=r.value*(.72+.24*Mt(w*.24+P*.13-h*.82))*(.67*Mt(N)+.19*Mt(N*2.13));for(let O=0,H=0;H<y.length;H+=3,O++){const B=S[O]*I,X=w+E[H]-v.x,ie=P+E[H+2]-v.z,ce=A.userData.crown?0:Math.max(0,1-3.4*(X*X+ie*ie))*Math.min(1,S[O]*4);y[H]=E[H]+B*.66+X*ce,y[H+1]=E[H+1]-.11*ce-.14*Math.abs(B),y[H+2]=E[H+2]+B*.25+ie*ce}}}}}const Vi=new _e;function on(e,n,t,i,o,r){const a=2*Math.PI*o/4,s=Math.max(r-2*o,0),c=Math.PI/4;Vi.copy(n),Vi[i]=0,Vi.normalize();const l=.5*a/(a+s),d=1-Vi.angleTo(e)/c;return Math.sign(Vi[t])===1?d*l:s/(a+s)+l+l*(1-d)}class im extends Fi{constructor(n=1,t=1,i=1,o=2,r=.1){if(o=o*2+1,r=Math.min(n/2,t/2,i/2,r),super(1,1,1,o,o,o),o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new _e,c=new _e,l=new _e(n,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,_=new _e,v=.5/o;for(let h=0,u=0;h<d.length;h+=3,u+=2)switch(s.fromArray(d,h),c.copy(s),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),d[h+0]=l.x*Math.sign(s.x)+c.x*r,d[h+1]=l.y*Math.sign(s.y)+c.y*r,d[h+2]=l.z*Math.sign(s.z)+c.z*r,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/m)){case 0:_.set(1,0,0),p[u+0]=on(_,c,"z","y",r,i),p[u+1]=1-on(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[u+0]=1-on(_,c,"z","y",r,i),p[u+1]=1-on(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[u+0]=1-on(_,c,"x","z",r,n),p[u+1]=on(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[u+0]=1-on(_,c,"x","z",r,n),p[u+1]=1-on(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[u+0]=1-on(_,c,"x","y",r,n),p[u+1]=1-on(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[u+0]=on(_,c,"x","y",r,n),p[u+1]=1-on(_,c,"y","x",r,t);break}}}function ia(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),r={},a={},s=e[0].morphTargetsRelative,c=new un;let l=0;for(let d=0;d<e.length;++d){const f=e[d];let p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m])}if(n){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,d),l+=m}}if(t){let d=0;const f=[];for(let p=0;p<e.length;++p){const m=e[p].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+d);d+=e[p].attributes.position.count}c.setIndex(f)}for(const d in r){const f=Rs(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(const d in a){const f=a[d][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<f;++p){const m=[];for(let v=0;v<a[d].length;++v)m.push(a[d][v][p]);const _=Rs(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(_)}}return c}function Rs(e){let n,t,i,o=-1,r=0;for(let l=0;l<e.length;++l){const d=e[l];if(n===void 0&&(n=d.array.constructor),n!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=d.gpuType),o!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new n(r),s=new ln(a,t,i);let c=0;for(let l=0;l<e.length;++l){const d=e[l];if(d.isInterleavedBufferAttribute){const f=c/t;for(let p=0,m=d.count;p<m;p++)for(let _=0;_<t;_++){const v=d.getComponent(p,_);s.setComponent(p+f,_,v)}}else a.set(d.array,c);c+=d.count*t}return o!==void 0&&(s.gpuType=o),s}function lg(e){let n=0;for(const i in e.attributes){const o=e.getAttribute(i);n+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}const t=e.getIndex();return n+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,n}function ws(e,n){if(n===Mf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Ur||n===hc){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,o=[];if(n===Ur)for(let a=1;a<=i;a++)o.push(t.getX(0)),o.push(t.getX(a)),o.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(o.push(t.getX(a)),o.push(t.getX(a+1)),o.push(t.getX(a+2))):(o.push(t.getX(a+2)),o.push(t.getX(a+1)),o.push(t.getX(a)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(o),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const{PI:Zt,sin:St,cos:bi,hypot:Br}=Math,Ai=(e,n=0,t=0,i=0)=>{const o=new An;return e.add(o),o.position.set(n,t,i),o},Qt=(e,n=.7,t=0)=>new gi({color:e,roughness:n,metalness:t}),ko=e=>new Vt({color:e}),gt=(e,n,t,i=0,o=0,r=0)=>{const a=new lt(n,t);return e.add(a),a.position.set(i,o,r),a.receiveShadow=!t.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function Ot(e,n,t,i,o,r,a,s,c=.025){return gt(e,new im(r,a,s,1,c),n,t,i,o)}function oa(e,n,t){const i=gt(e,new Mn(n,t),pt.shadow,0,.017,0);return i.rotation.x=-Zt/2,i}function om(e){const n=Ai(e),t=Ai(n),i=[],o=Qt(6589324,.28,.31),r=Qt(2308420,.18,.28),a=Qt(1383456),s=Qt(1118998,.94),c=Qt(13949143,.31,.59),l=ko(16772027),d=ko(14953234);function f(h,u){const M=[],g=[];h.forEach(([A,T,y,E],S)=>{for(let w=0;w<24;w++){const P=w*Zt*2/24,U=Math.sign(St(P))*Math.abs(St(P))**.42;M.push(T*(1-.12*Math.max(U,0))*Math.sign(bi(P))*Math.abs(bi(P))**.36,(y+E+(E-y)*U)/2,A);const N=24*S+w,I=S*24+(w+1)%24;S&&g.push(N-24,I-24,N,N,I-24,I),S===0&&w>=2&&g.push(0,w,w-1),S===h.length-1&&w>=2&&g.push(S*24,N-1,N)}});const b=new un;b.setAttribute("position",new On(M,3)),b.setIndex(g),b.computeVertexNormals(),u.side=Lt,gt(t,b,u)}f([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],o),f([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),f([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],o),Ot(t,a,0,.497,2.008,1.22,.252,.103,.046),Ot(t,c,0,.6,2.064,1.13,.019,.012),Ot(t,a,0,.34,-1.99,1.46,.096,.11);for(const h of[-2.063,2.074])Ot(t,c,0,.476,h,.424,.13,.012);for(const h of[-1,1]){Ot(t,l,h*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*h,Ot(t,d,h*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*h,Ot(t,r,h*.849,.965,.759,.229,.11,.164,.052),Ot(t,a,h*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*h,Ot(t,o,h*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,Ot(t,o,h*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const u of[-.94,-.232])Ot(t,c,h*.818,.81,u,.043,.038,.16);for(const u of[-1.285,1.27]){const M=Ai(n,.792*h,.323,u),g=Ai(M),x=gt(g,new ro(.253,.072,8,26),s);x.rotation.y=Zt/2,gt(g,new Di(.209,.209,.152,22),a).rotation.z=Zt/2;const b=gt(g,new ro(.183,.013,6,22),c,.091*h,0,0);b.rotation.y=Zt/2;const A=Array.from({length:6},(T,y)=>new Fi(.024,.181,.032).translate(.094*h,.091,0).rotateX(y*Zt/3));gt(g,ia(A),c),A.forEach(T=>T.dispose()),i.push({axle:M,disk:g,z:u,s:h})}}const p=oa(n,2.72,5.1);let m=0,_=0,v=0;return(h,u,M,g,x)=>{const{x:b,z:A,dir:T}=h,y=b-u.x,E=A-u.z,S=Br(y,E),w=(y*M.matrixWorld.elements[0]+E*M.matrixWorld.elements[2])/Math.max(.5,S);if(mc(S<28?.93/(1+.06*S*S):0,w),n.visible=S<66&&Br(M.position.x-b,M.position.z-A)>1.21,!n.visible)return;const P=Math.atan2((we(A+.75)-we(A-.75))*T,1.5*T),U=vt(b,A);n.position.set(b,U,A),n.rotation.y=P;let N=0,I=0,O=0;for(const X of i){const ie=b+X.s*.765*bi(P)+X.z*St(P),ce=A+X.z*bi(P)-X.s*.765*St(P),ae=vt(ie,ce)-U+.0045*St(h.distance*3.31+X.z);X.axle.position.y=.325+ae,N+=ae*.25,I+=Math.sign(X.z)*ae/5.1,O+=X.s*ae/3.06,X.disk.rotation.x=h.distance/.325}const H=v>h.speed+.008||h.speed<.1;v=h.speed;const B=N+.012*St(h.distance*1.68)*Math.min(1,h.speed/3);for(let X=g;X>0;X-=.01){const ie=Math.min(.01,X);_+=((B-m)*136-_*15)*ie,m+=_*ie}t.position.y=m,t.rotation.x+=(-I+(H?.029:0)-t.rotation.x)*(1-Math.exp(-g*9)),t.rotation.z+=(O-t.rotation.z)*(1-Math.exp(-g*7)),p.rotation.x=-Zt/2-I,d.color.setRGB(H?3.4:1.2,.034,.015),l.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+x.gold+x.glow)}}function rm(e){const n=Ai(e,1.695,vt(1.695,-9.46)+.011,-9.46);n.rotation.y=.29;const t=Qt(8409910),i=Qt(10002846,.4,.39),o=Qt(8205863),r=ko(16760427);for(const d of[-.57,.57])for(const f of[-.27,.27])Ot(n,t,d,1.02,f,.047,2.05,.047);Ot(n,o,0,.51,0,1.19,.773,.63),Ot(n,t,0,.91,0,1.34,.074,.71),Ot(n,o,0,2,0,1.55,.073,1.13).rotation.x=.09;const a=Sn(512,116,(d,f,p)=>{d.fillStyle="#331f18",d.fillRect(0,0,f,p),d.strokeStyle="#ff895a",d.lineWidth=6,d.strokeRect(7,7,f-14,p-14),d.font="bold 73px sans-serif",d.textAlign="center",d.fillStyle="#ffda83",d.shadowColor="#fa6824",d.shadowBlur=11,d.fillText("BAKSO",256,84)}),s=new Vt({map:a,side:Lt});gt(n,new Mn(1.33,.301),s,0,1.818,.544),Ot(n,r,0,1.833,.189,1.11,.035,.058),gt(n,new Di(.202,.186,.295,20),i,.306,1.09,0),gt(n,new ro(.2,.012,6,22),i,.306,1.242,0).rotation.x=Zt/2;for(let d=0;d<4;d++)gt(n,new Di(.107,.062,.069,16),i,-.316,1+d*.046,0);const c=Sn(64,64,d=>{const f=d.createRadialGradient(32,32,0,32,32,32);f.addColorStop(0,"#fffaf2dd"),f.addColorStop(1,"#fffaf200"),d.fillStyle=f,d.fillRect(0,0,64,64)}),l=Array.from({length:8},()=>gt(n,new Mn(1,1),new Vt({side:Lt,transparent:!0,depthWrite:!1,map:c,opacity:.15})));return oa(n,2.1,1.16),(d,f,p)=>{const _=.68+ut(f.gold+f.glow*2,0,1)*(.8+.05*St(d*2.17));r.color.setRGB(1,.59,.32).multiplyScalar(_),s.color.setRGB(1,.96,.87).multiplyScalar(_),l.forEach((v,h)=>{const u=(h/8+d*.59)%1;v.position.set(.31+.14*u*St(7*u+d)+f.wind*u*.31,1.25+.55*u,.066*St(d*3+u*6)),v.scale.setScalar(.126+.32*u),v.material.opacity=.28*St(u*Zt),v.lookAt(p.position)})}}function am(e,n,t){const i=n.clone(!0),o=t===1,r=[1.73,2.63,3.38][t],a=[-10.15,-8.71,-7.31][t];e.add(i),i.scale.setScalar([.97,1.025,.935][t]),i.position.set(r,vt(r,a)+.016,a),i.rotation.y=[-3.05,1.02,.91][t];const s=g=>i.getObjectByName(g);i.traverse(g=>{g.isMesh&&(g.layers.enable(1),g.receiveShadow=!0,g.castShadow=!0,(g.parent.name==="Chest"||g.parent.name.startsWith("UpperArm")&&g.geometry.attributes.color.getZ(0)>g.geometry.attributes.color.getX(0))&&(g.material=g.material.clone(),g.material.color.set([10245442,4745845,13412184][t])))});const c=s("Head"),l=s("Chest"),d=s("Pelvis"),f=Qt([9919806,11959894,13079664][t]),p=Qt(2235160);c.clear(),gt(c,new Di(.061,.066,.16,10),f,0,.042,0),gt(c,new kt(1,16,12),f,0,.151,-.009).scale.set(.093,.124,.101),gt(c,new kt(1,14,10),p,0,.208,.015).scale.set(.104,.094,.112),gt(c,new kt(1,10,7),f,0,.143,-.104).scale.set(.017,.025,.019);for(const g of[-1,1])gt(c,new kt(1,8,5),p,.038*g,.164,-.101).scale.set(.013,.004,.004);const m=Qt(9193273);gt(c,new kt(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const g of[-1,1])gt(c,new kt(1,9,7),f,.089*g,.15,.007).scale.set(.019,.032,.021),gt(c,new kt(1,9,7),p,.037*g,.183,-.1).scale.set(.022,.005,.006);if(gt(c,new kt(1,12,9),p,0,.169,.066).scale.set(.09,.101,.065),t===1){const g=Qt(2108982);gt(c,new kt(1,14,9),g,0,.236,-.003).scale.set(.114,.083,.128),gt(c,new kt(1,13,7),g,0,.216,-.113).scale.set(.102,.009,.084)}t===2&&gt(c,new kt(1,12,8),p,0,.218,.132).scale.set(.058,.068,.064);const _=s("UpperArmR"),v=s("ForearmR"),h=s("UpperArmL");o&&(Ot(v,p,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,Ot(v,ko(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),oa(i,1,.8);const u=["L","R"].map(g=>[s("Thigh"+g),s("Calf"+g),s("Shoe"+g)]),M=d.position.y;return(g,x)=>{if(t===2){const T=g%17,y=ut(T/3,0,1),E=ut((T-9)/3,0,1),S=y-E,w=ut(6*Math.min(S,1-S),0,1),P=3.87-2.07*S,U=-6.48-1.594*S;i.position.set(P,vt(P,U)+.014,U),i.rotation.y=.915+Zt*ut((T-7.96)/1.03,0,1)+Zt*ut((T-15.8)/1.15,0,1)-.73*ut((T-3)/.8,0,1)*(1-ut((T-7.42)/.54,0,1));const N=S*4*Zt;d.position.y=M+.032*w*Math.abs(St(N)),u.forEach(([I,O,H],B)=>{const X=N+Zt*B;I.rotation.x=w*.46*St(X),O.rotation.x=-w*.51*Math.max(0,bi(X)*(T>9?-1:1)),H.rotation.x=-I.rotation.x-O.rotation.x})}const b=Math.hypot(i.position.x-x.position.x,i.position.z-x.position.z);if(i.visible=b<20&&b>.49,!i.visible)return;const A=g+t*1.4;d.position.x=.019*St(A),l.rotation.y=St(.77*A)*.086,c.rotation.x=o?-.31+.13*St(A):-.065+.06*St(A*2.6),c.rotation.y=.19*bi(A*.88),_.rotation.x=o?.28:.12+.125*St(A*1.82),v.rotation.x=o?1.95:.99+.55*St(A*1.67),h.rotation.x=-.17+.1*St(A)}}function sm(e,n){const t=om(e),i=Ai(e),o=rm(i),r=[0,1,2].map(c=>am(i,n,c)),a=Qt(12165756),s=Array.from({length:11},()=>gt(i,new Mn(.102,.061,2,1),a));return a.side=Lt,(c,l,d,f,p,m)=>{if(t(m,c,l,f,p),i.visible=Br(c.x-5,c.z+9)<31,!i.visible)return;const _=p.minute>355&&p.minute<1245&&p.rain<.8;i.visible=_,_&&(o(d,p,l),r.forEach(v=>v(d,l)),s.forEach((v,h)=>{const u=-12+h*1.54+.8*St(h+d*.44),M=we(u)+(h%2?1:-1)*(1.96+p.wind*St(1.38*d+h)*1.28),g=Math.max(0,St(d*2.44+h*1.263));v.position.set(M,vt(M,u)+.017+p.wind*g*.12,u),v.rotation.set(-1.56+g*.33,h,.48*St(h+d*1.9))}))}}const Ri=4.38,Ji=-6.98,yo=5.96,Cs=we(Ji)-1.07;function Po(e){if(e<0)return{x:Ri+e,z:Qe(Ri+e)-.475};if(e>yo){const r=Ji-(e-yo);return{x:we(r)-1.07,z:r}}const n=e/yo,t=1-n,i=t*t*t*Ri+3*t*t*n*6.78+3*t*n*n*(Cs-.235)+n*n*n*Cs,o=t*t*t*(Qe(Ri)-.475)+3*t*t*n*(Qe(6.78)-.475)+3*t*n*n*(Ji+1.8)+n*n*n*Ji;return{x:i,z:o}}function ys(e){const n=Po(e),t=Po(e-.48),i=Po(e+.48),o=Math.hypot(i.z-t.z,i.x-t.x),r=Math.atan2(i.x-t.x,i.z-t.z),a=-Math.atan2(vt(i.x,i.z)-vt(t.x,t.z),o);return{...n,yaw:r,pitch:a,y:vt(n.x,n.z)}}const cm=()=>({m:-13,speed:2.45,travel:0});function lm(e,n,t,i,o){const{x:r,z:a,yaw:s}=ys(e.m),c=(e.m<-6?3.45:e.m<yo?2.64:6.3)*(1-.34*o),l=(v,h)=>(v-r)*Math.sin(s)+(h-a)*Math.cos(s),d=(v,h)=>Math.abs((v-r)*Math.cos(s)-(h-a)*Math.sin(s));let f=1/0;e.m<0&&i.some(v=>v.dir<0&&v.z>=Ji-4&&v.z<19)&&(f=Math.max(0,-e.m-.34)),d(t.x,t.z)<.89&&l(t.x,t.z)>-.33&&(f=Math.min(f,l(t.x,t.z)-1.72));for(const v of i){const h=l(v.x,v.z);h>0&&d(v.x,v.z)<1.27&&(f=Math.min(f,h-(v.auto?3.8:2.66)))}for(const v of[1.16,2.1,3.6]){const h=Po(e.m+v);Ct(h.x,h.z,.29)&&(f=Math.min(f,v-1.16))}const p=Math.max(0,f),m=Math.min(c,Math.sqrt(5.2*p));e.speed+=ut(m-e.speed,-n*5.1,n*1.7);const _=Math.min(p,e.speed*n);return e.m+=_,e.travel+=_,_===0&&(e.speed=0),e.m>118&&Math.hypot(r-t.x,a-t.z)>75&&Math.hypot(Ri-79-t.x,Qe(Ri-79)-t.z)>73&&(e.m=-79,e.speed=2.68),ys(e.m)}function Ps(){const e=[];for(const n of[1,-1])for(let t=0;t<6;t++){const i=(n===1?-42:33)+(t-3)*155,o=n*1.07,r=5.25+(t*11+(n+1)*7)%17*.145;e.push({auto:n===1&&t===3,z:i,x:we(i)+o,speed:r,dir:n,desired:r,offset:o,distance:0})}return e}function fm(e,n,t,i,o,r){for(const a of e){const{dir:s}=a,c=(i-a.z)*s,l=t-we(i),d=Math.abs(l-a.offset),f=c>-.7&&c<15,p=s*(f&&!a.auto&&Math.abs(l)<.75?1.46:1.07);a.offset+=ut(p-a.offset,-n*.82,n*.82);let m=f&&d<(a.auto?1.17:.91)?c-(a.auto?2.56:1.94):1/0;r&&s===-1&&a.z>r.z&&Math.abs(r.x-we(r.z)-a.offset)<1.29&&(m=Math.min(m,a.z-r.z-3.23));for(const h of e){if(h===a||h.dir!==s)continue;const u=(h.z-a.z)*s;u>0&&(m=Math.min(m,u-(a.auto||h.auto?5.14:3.2)))}const _=Math.min(a.desired*(1-o*.29),Math.sqrt(Math.max(0,6.5*m)));a.speed+=ut(_-a.speed,-n*6.45,n*2.18);const v=Math.min(n*a.speed,Math.max(0,m));a.distance+=v,a.z+=v*s,a.z>529&&(a.z-=1018),a.z<-489&&(a.z+=1018),a.x=we(a.z)+a.offset}}const{PI:Ci,sin:At,cos:mn,atan2:go,hypot:Mi}=Math,qi=(...e)=>new _e(...e),um=qi(0,1,0);function bn(e,n=0,t=0,i=0){const o=new An;return e.add(o),o.position.set(n,t,i),o}function di(e){const n=[],t=(a,s,c,l,d)=>{const f=new Float32Array(a.attributes.position.count*3),p=new ye(s);for(let m=0;m<f.length;m+=3)p.toArray(f,m);a.setAttribute("color",new ln(f,3)),a.clearGroups(),n.push(a.translate(c,l,d))};return{oval:(a,s,c,l,d,f,p,m=0,_=10)=>t(new kt(1,_,Math.max(5,_/2|0)).scale(d,f,p).rotateX(m),a,s,c,l),rod:(a,s,c,l,d=l,f=7)=>{const p=qi(...c).sub(qi(...s)),m=new Di(d,l,p.length(),f);m.applyQuaternion(new Rn().setFromUnitVectors(um,p.normalize())),t(m,a,...qi(...s).lerp(qi(...c),.5).toArray())},add:t,done:()=>{const a=new lt(ia(n),new $r({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,e.add(a),n.forEach(s=>s.dispose()),a}}}function Hc(e,n,t){const i=new lt(new Mn(n,t),pt.shadow);i.rotation.x=-Ci/2,i.position.y=.016,e.add(i)}function Ls(e,n){const t=bn(e),i=bn(t),o="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],l=["#8b6744","#335657","#5a6578","#6d4741"][n%4],d=[];for(const h of[-.61,.608]){const u=bn(i,0,.295,h),M=di(u);for(const[g,x,b]of[[.242,.053,o],[.188,.021,a],[.112,.012,s]])M.add(new ro(g,x,7,28).rotateY(Ci/2),b,0,0,0);for(let g=0;g<7;g++){const x=g*Ci*2/7;M.rod(s,[0,0,0],[0,.185*At(x),.185*mn(x)],.019,.008,5)}M.rod(s,[-.095,0,0],[.095,0,0],.054),M.done(),d.push(u)}const{rod:f,oval:p,done:m}=di(i);p(c,0,.62,-.403,.202,.171,.534,-.19,16),p(o,0,.765,-.359,.194,.077,.449,-.11,14),p(r,0,.335,-.255,.149,.153,.28,.04),p(r,0,.321,.164,.21,.059,.31),p(c,0,.644,.421,.225,.365,.113,.31,14),p(c,0,.601,.617,.102,.053,.242,.085),p(c,0,1.002,.51,.215,.116,.157,.13,14),p("#fdf4d7",0,1.006,.633,.14,.073,.05),p("#e74927",0,.723,-.886,.122,.055,.042),f(s,[0,.74,.47],[0,1,.439],.044),f(s,[-.39,.974,.329],[.39,.974,.329],.022),f(s,[.144,.21,-.787],[.145,.25,-.166],.063),p("#313436",0,.861,-.18,.19,.134,.18),p(l,0,1.142,-.12,.237,.33,.167,.17,14),p("#383c40",0,1.348,-.076,.188,.079,.138),p(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),p("#203038",0,1.544,.055,.15,.099,.101),p("#414348",0,1.434,.05,.125,.056,.093);for(const h of[-1,1]){f(s,[.083*h,.295,.608],[h*.061,.843,.414],.023),f(s,[.094*h,.295,-.61],[.09*h,.345,-.17],.022),f(a,[.265*h,.96,.367],[.345*h,1.206,.343],.008),p(r,.346*h,1.202,.34,.083,.042,.019);const u=[.121*h,.843,-.168],M=[.181*h,.713,.206],g=[.161*h,.444,.097];f("#344052",u,M,.104,.081),p("#344052",...M,.082,.084,.08),f("#324055",M,g,.078,.057),p("#29262b",h*.162,.402,.157,.069,.044,.127);const x=[h*.191,1.306,-.079],b=[h*.28,1.036,.046],A=[h*.313,.99,.322];p(l,...x,.08,.08,.08),f(l,x,b,.079,.061),p(l,...b,.06,.062,.068),f(l,b,A,.062,.042),p(r,...A,.049,.045,.061)}m();const _=new lt(new kt(1,10,6),new Vt({color:"#fff4be"}));_.scale.set(.114,.059,.036),_.position.set(0,1.01,.662),i.add(_),Hc(t,1.05,2.82);const v=new lt(new Mn(3.18,6.9),pt.pools.clone());return v.name="pools",v.material.color.setRGB(1,.99,.82),v.rotation.x=-Ci/2,v.position.set(0,.023,3.18),t.add(v),{root:t,body:i,wheels:d,lamp:_,beam:v}}function dm(e,n){const t=bn(e),i=bn(t,0,.201,0),o=bn(i,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=di(i),s=di(o);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const l of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",l*.078,0,-.027,.043,.083,.141,.17);for(let d=0;d<3;d++)a.oval(d%2?"#293a36":"#392820",(.026+d*.009)*l,.078+d*.019,-.159,.023,.029,.118,.53+.27*d);s.oval("#2f241f",l*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(l=>{const d=bn(t,l*.043,.144,0),f=di(d);f.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const p of[-1,1])f.rod("#b98241",[0,-.129,.004],[.021*p,-.133,.054],.006,.002);return f.done(),d});return Hc(t,.42,.58),{root:t,bird:i,face:o,feet:c}}function pm(e){const n=bn(e),t=di(n);t.oval("#2b3332",0,0,0,.032,.031,.136),t.done();const i=[-1,1].map(o=>{const r=bn(n),a=di(r);return a.rod("#29312e",[0,0,.031],[o*.12,.03,0],.031,.021,4),a.rod("#29312e",[o*.12,.03,0],[o*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:i}}function hm(e,n){const t=bn(e),i=Ps(),o=Array.from({length:4},(_,v)=>Ls(t,v)),r=Ls(t,5),a=cm(),s=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[.32,-1],[-.48,-1],[-42,-1],[-63,1]].map(([_,v],h)=>{const u=dm(t,h);return h%3===1&&u.root.scale.setScalar(.73),{...u,x:_,z:h===4||h===5?-8.31:Qe(_)+v*1.02,phase:3*h}}),c=Array.from({length:6},()=>pm(t)),l=new Vt({color:16773016}),d=Array.from({length:29},(_,v)=>{const h=new lt(new kt(.013,5,4),l);t.add(h);const u=-27+35*Math.abs(At(v*8.1)),M=Qe(u)+(v%2?1:-1)*(2.8+1.3*At(v));return{m:h,x:u,z:M,y:vt(u,M)+1.41+At(v*.78)*.75}}),f=sm(t,n);let p=0,m=!1;return(_,v,h,u,M,g=!1)=>{const x=(g||_.cinema||Ao.life)&&!M;if(t.visible=x,!x){Xa(0,0,0),mc(0,0);return}p+=h;const b=p;_.cinema&&!m&&(p=0,i.splice(0,i.length,...Ps()),i[3].z=-34,i[3].speed=i[3].desired=5.88),m=_.cinema;const A=lm(a,h,_,i,u.rain),T=Mi(A.x-_.x,A.z-_.z);r.root.visible=T<68&&Mi(A.x-v.position.x,A.z-v.position.z)>1,r.root.visible&&(r.root.position.set(A.x,A.y+.01,A.z),r.root.rotation.set(A.pitch,A.yaw,0,"YXZ"),r.body.rotation.z=a.m>0&&a.m<5.96?.084*At(a.m/5.96*Ci)*Math.min(1,a.speed*.45):0,r.wheels.forEach(P=>P.rotation.x=a.travel/.295),r.lamp.material.color.setRGB(1,.88,.61).multiplyScalar(.86+u.glow*2.3),r.beam.visible=u.glow>.04,r.beam.material.opacity=u.glow*.61),fm(i,h,_.x,_.z,u.rain,a.m>2?A:void 0),_.autoX=i[3].x,_.autoZ=i[3].z,f(_,v,b,h,u,i[3]);let y=0,E=45,S=0,w=0;for(const P of i){if(P===i[3])continue;const{x:U,z:N,dir:I}=P,O=U-_.x,H=N-_.z,B=Mi(O,H);if(B>88||y>=o.length)continue;const{root:X,body:ie,wheels:ce,lamp:ae,beam:Be}=o[y++],q=go((we(N+.7)-we(N-.7))*I,1.4*I),te=vt(U+.6*At(q),N+.6*mn(q))-vt(U-.6*At(q),N-.6*mn(q));X.visible=Mi(v.position.x-U,v.position.z-N)>.92,X.position.set(U,vt(U,N)+.009,N),X.rotation.set(-go(te,1.2),q,0,"YXZ"),ie.rotation.z=.014*At(2.2*b+I),ae.material.color.setRGB(1,.88,.61).multiplyScalar(.85+u.glow*2.5),Be.visible=u.glow>.04,Be.material.opacity=u.glow*.65,ce.forEach(fe=>fe.rotation.x=P.distance/.295),B<E&&(E=B,S=(O*v.matrixWorld.elements[0]+H*v.matrixWorld.elements[2])/Math.max(1,B),w=P.speed)}for(;y<o.length;y++)o[y].root.visible=!1;T<E&&(E=T,w=a.speed,S=((A.x-_.x)*v.matrixWorld.elements[0]+(A.z-_.z)*v.matrixWorld.elements[2])/Math.max(1,T)),Xa(E>=45?0:1/(1+.105*E*E),S,w),s.forEach(({root:P,bird:U,face:N,feet:I,x:O,z:H,phase:B},X)=>{const ie=b*.68+B,ce=mn(ie),ae=b*11+B,Be=O-_.x,q=H-_.z,te=Mi(Be,q);if(P.visible=te<31&&u.day>.18&&u.rain<.58,!P.visible)return;const fe=ut(2.32-te,0,1);let oe=O+.72*At(ie)+fe*Be/(te+.25),ve=H+.19*At(2*ie)+fe*q/(te+.25);Ct(oe,ve,.095)&&(oe=O,ve=H),P.position.set(oe,vt(oe,ve),ve);const J=go(.72*ce,.38*mn(ie*2));P.rotation.y+=go(At(J-P.rotation.y),mn(J-P.rotation.y))*(1-Math.exp(-h*7));const le=Math.max(0,1-Math.abs(ce)*2.8)*(.5+.5*mn(13*b));U.rotation.x=le*1.03+.04*At(ae),U.position.y=.201+.009*Math.abs(At(ae)*ce),N.rotation.x=.82*le+.1*At(ae),I.forEach((Ie,Ge)=>Ie.rotation.x=(Ge?1:-1)*.5*At(ae)*Math.abs(ce))}),c.forEach(({obj:P,wings:U},N)=>{const I=.34*b+N*.19,O=9+22*At(I)+N*1.3,H=-7+23*mn(I)-N*1.9;P.visible=u.day>.32&&u.rain<.45&&Mi(O-_.x,H-_.z)<75;const B=ut((p-1.38-N*.102)/6,0,1),X=B*B*(3-2*B),ie=6.78-.244*N,ce=-5.3-.32*N,ae=vt(ie,ce)+.141;P.position.set(ie+(O-ie)*X,ae+(12.3+.58*N+1.3*At(I*3.1)-ae)*B,ce+(H-ce)*X),P.rotation.set(-.13*mn(3.1*I),I+Ci/2,.21*At(I*2),"YXZ"),U.forEach((Be,q)=>Be.rotation.z=(q?1:-1)*(.13+.82*mn(b*39+N)*Math.max(0,At(b*2.9+N))))}),d.forEach(({m:P,x:U,y:N,z:I},O)=>{const H=At(b*2.61+O*3.64);P.visible=u.night>.28&&u.rain<.27&&H>.02,P.visible&&(P.position.set(U+At(b*.66+O),N+.3*At(b*.93+O),I+.6*mn(b*.45+O)),P.scale.setScalar(H))})}}const yi=512,wi=new Float32Array(yi*yi);function jo(e,n,t,i){const o=256+2*e,r=256+2*n,a=t*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let l=Math.max(0,Math.ceil(o-a));l<=Math.min(511,o+a);l++){const d=Math.max(0,1-((l-o)**2+(c-r)**2)*s);wi[c*yi+l]+=i*d*d}}function mm(e,n){const t=256+2*e,i=256+2*n,o=Math.floor(t),r=Math.floor(i),a=t-o,s=i-r,c=r*yi+o,l=(1-s)*(wi[c]*(1-a)+wi[c+1]*a)+s*(wi[c+yi]*(1-a)+wi[c+yi+1]*a);return Math.min(1,(127-Math.max(Math.abs(e),Math.abs(n)))/16)*l/(1+l)}const gm=new Set(["far","shadow","bulbs","pools","meadow"]),_m=new Set(["cement","teras","solid","palm"]);function vm(e){const n=Math.cos(cn.yaw),t=Math.sin(cn.yaw);for(const[i,o]of e){if(gm.has(o))continue;const r=i.geometry,a=r.boundingSphere;if(Math.max(Math.abs(a.center.x),Math.abs(a.center.z))>127+a.radius)continue;const s=r.attributes.position.array,c=r.attributes.color.array,l=_m.has(o);for(let d=0;d<s.length;d+=3){const f=s[d],p=s[d+2];if(Math.abs(f)>=127||Math.abs(p)>=127)continue;const m=Math.max(0,s[d+1]-ft(f,p)),_=mm(f,p)*Math.max(0,1-m/7);if(l&&m>.02&&m<2.55){const h=(1-m/2.55)*(.8-.36*_);c[d]*=1+.139*h,c[d+1]*=1+.084*h,c[d+2]*=1+.026*h}if(f>0&&f<7&&p>-15.7&&p<-10.1&&m<4.4){const h=f-cn.x,u=p-cn.z,M=h*n-u*t,g=h*t+u*n;if(Math.abs(M)<2.6&&g>1.76&&g<4.56){const x=1-.74*Math.min(1,(4.56-g)/1.91);c[d]*=x,c[d+1]*=x,c[d+2]*=x}}const v=l?1-.27*Math.max(0,1-m/.85):1;c[d]*=v*(1-.52*_),c[d+1]*=v*(1-.44*_),c[d+2]*=v*(1-.32*_)}}wi.fill(0)}const{sin:mr,cos:_o,PI:vo}=Math,st=Wn.lerp;function xm(e){const n=x=>e.getObjectByName(x),t=n("Pelvis"),i=n("Chest"),o=n("Head"),r=["L","R"].map((x,b)=>({s:b?1:-1,upper:n("Thigh"+x),lower:n("Calf"+x),shoe:n("Shoe"+x),arm:n("UpperArm"+x),elbow:n("Forearm"+x)})),a=new _e(0,-1,0),s=new _e,c=new _e,l=new _e,d=new Rn,f=new Rn,p=new Rn,m=new qr;let _=0,v=0,h=0,u=0,M=1;function g(x,b,A,T){const y=-x.lower.position.y,E=-x.shoe.position.y,S=ut(s.length(),.045,y+E-1e-4);s.normalize();const w=(y*y-E*E+S*S)/(2*S);c.addScaledVector(s,-c.dot(s)).normalize(),l.copy(s).multiplyScalar(w).addScaledVector(c,Math.sqrt(Math.max(0,y*y-w*w))),s.multiplyScalar(S).sub(l),d.setFromUnitVectors(a,l.normalize()),f.setFromUnitVectors(a,s.normalize()),p.setFromEuler(m.set(b,A,0)),x.upper.quaternion.slerp(d,T),x.lower.quaternion.slerp(d.invert().multiply(f),T),x.shoe.quaternion.slerp(f.invert().multiply(p),T)}return function(b,A){if(b.riding||b.portrait){_=v=h=u=0;return}const T=1-Math.exp(-A*19),y=Math.hypot(b.localRight,b.localForward);y>.09&&(v=st(v,b.localRight/y,T),_=st(_,b.localForward/y,T));const E=ut(Math.abs(b.turning)*.32,0,1);h=st(h,ut(y/.84,0,1),T),b.airborne&&u<.03&&(M=_o(b.stride*vo*2)>0?1:-1),u=st(u,b.airborne?1:0,1-Math.exp(-A*(b.airborne?17:23)));const{duck:S,prone:w,landing:P}=b,U=E*(1-h)*(1-w),N=1-u,I=Math.max(h,U,S,w,u,P),O=b.stride*2*vo,H=_o(O),B=mr(O),X=ut((b.speed-1.8)/1.9,0,1)*(1-S),ie=v*v,ce=ie*h,ae=N*h,Be=Math.max(0,-_),q=ae*(1-w),te=ut(b.peekX,-1.12,1.12)*(1-.64*w),fe=-H*_*q*(.15+.08*X);if(o.rotation.y-=te*.68,o.rotation.x-=ut(b.lookPitch-.105,-.44,.7)*.36,I<.001){i.rotation.y-=te*.19;return}const oe=S*(1-w),ve=mr(O+X*.45)**2,J=.811+.048*ve-.062*X-.035*ce,le=st(st(.862,J,h),.556+.035*ve*ae,S);t.position.y=st(t.position.y,st(le,.157+.015*ae*_o(2*O),w)-.119*P-.072*u,Math.min(1,I*1.6)),t.position.x=st(t.position.x,.024*B*ae+.031*ae*w*H,I),t.position.z=.065*oe+.055*P,t.rotation.y=st(t.rotation.y,-.25*fe+.082*w*H*h,I);const Ie=-.031-(.05+.17*X)*_*h-.36*oe-.17*u-.26*P,Ge=st(Ie,-1.31,w);i.rotation.x=st(i.rotation.x,Ge,I),i.rotation.z=st(i.rotation.z,-v*ae*(.065+.1*X)+.026*q*B,I),i.rotation.y=st(i.rotation.y,fe-.135*v*q-.115*w*H*h,I)-te*.19,o.rotation.x=st(o.rotation.x,-Ge*.85-.32*ut(b.lookPitch-.105,-.45,.58),I),o.rotation.y=st(o.rotation.y,-fe*.67+.09*v*q-te*.68,I);for(const Ce of r){const{s:D,arm:Xe,elbow:Oe}=Ce,Ne=(b.stride+(D>0?0:.5))%1,Te=.5-.172*X,je=Math.max(0,(Ne-Te)/(1-Te)),be=mr(vo*je)**2,L=je?-.5*_o(vo*je):.5-Ne/Te,R=(.7+.14*X-.208*oe)*(1-.41*ie),W=ae*R*L;let F=D*(.032+.052*oe+.029*ce)+v*W-.62*t.position.x;F=D*Math.max(-.035,D*F);let $=-_*W+.057*v*ae*D-.043*D*(1-h)+U*.085*H*D*Math.sign(b.turning),K=.112+.008-t.position.y+be*((.106+.17*X)*ae+.064*U);const se=M===D;F=st(F,D*.05,u),$=st($,se?-.25:.23,u),K=st(K,se?-.34-.12*ut(-b.vy/4,0,1):-.495,u);const Q=D*H*ae;s.set(st(F,D*(.089+.053*Q),w),st(K,-.024+.052*be*ae,w),st($,.684-.072*Q,w)),c.set(D*(.11+.22*oe+.9*w)+.34*v*q,-.07*w,-1+.91*w);const de=st(-(.22+.31*X)*be*ae*(1-1.4*Be)-.29*u,-1.12,w);g(Ce,de,-D*(.086+.13*oe+.23*w)-v*q*.23,I);const ne=-D*H*q*(.32+.36*X)*(_+.22*v)-.13-.26*X+.17*oe+.09*P+u*(se?-.5:.45),Me=.35+X*.89+.48*oe+.32*ce+.52*u;Xe.rotation.x=st(Xe.rotation.x,st(ne,1.61-.28*Q,w),I),Xe.rotation.z=st(Xe.rotation.z,D*(.146+.19*ce+.32*u+.17*P+.21*w)-.16*H*v*ae,I),Oe.rotation.x=st(Oe.rotation.x,st(Me,1.22+.29*Q,w),I),Oe.rotation.z=st(Oe.rotation.z,-D*(.065+.16*oe+.27*w),I)}}}const si=(...e)=>new _e(...e),{sin:Lo,cos:Uo,PI:ra}=Math,kn="#b2b8b6",Do="#191d22",Mm="#e9642f",Ln="#243038",kc="#ffa329",Sm=si(0,1,0);function ji(e){const n=new An,t=[];e.add(n);function i(c,l,d){c.clearGroups();const f=new Float32Array(c.attributes.position.count*3),p=new ye(l);for(let m=0;m<f.length;m+=3)p.toArray(f,m);c.setAttribute("color",new ln(f,3)),c.translate(...d),t.push(c)}function o(c,l,d,f=Mm,p=8){const m=si(...l).sub(si(...c)),_=si(...c).lerp(si(...l),.5),v=new Di(d,d,m.length(),p);v.applyQuaternion(new Rn().setFromUnitVectors(Sm,m.normalize())),i(v,f,_.toArray())}function r(c,l,d,f=[0,0,0],p=36){i(new ro(c,l,7,p).rotateY(ra/2),d,f)}function a(c,l,d){i(new Fi(...l),d,c)}function s(){const c=new lt(ia(t),new gi({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const l of t)l.dispose();return n}return{group:n,tube:o,torus:r,box:a,put:i,finish:s}}function Us(e,n){const t=ji(e);t.torus(.317,.028,Do),t.torus(.289,.014,kn),t.torus(.283,.007,Ln),t.tube([-.079,0,0],[.079,0,0],.024,kn),t.torus(.071,.006,kn,[-.041,0,0],18);for(let o=0;o<22;o++){const r=2*ra*o/22;t.tube([o%2?.036:-.036,0,0],[0,.286*Uo(r),.286*Lo(r)],.00165,"#929da4",4)}for(const o of[-1,1])t.box([0,o*.224,0],[.024,.046,.087],kc);const i=t.finish();return i.position.set(0,.345,n),i}function Em(e){const n=new An;e.add(n);const t=ji(n),i=[0,.304,.052],o=[0,.745,.168],r=[0,.789,-.397];t.tube(i,[0,.693,-.437],.038),t.tube(o,r,.026),t.tube(i,o,.03),t.tube(o,[0,.85,.19],.019,kn),t.tube([0,.666,-.438],[0,.85,-.38],.034),t.tube([-.07,.304,.052],[.07,.304,.052],.041,Ln),t.torus(.096,.009,Ln,[.063,.304,.052],26),t.torus(.048,.008,kn,[.063,.345,.55],20);for(const g of[-1,1]){const x=[g*.062,.345,.55];t.tube([g*.037,.304,.052],x,.016),t.tube(o,x,.014),t.tube([.066,.304+g*.095,.052],[.066,.345+g*.048,.55],.005,Ln,5)}t.put(new kt(1,14,7).scale(.084,.032,.123),Do,[0,.851,.19]),t.box([0,.845,.1],[.074,.038,.133],Do),t.box([0,.795,.223],[.063,.035,.024],"#ea2316"),t.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),t.finish();const a=ji(n);a.group.position.z=-.535;for(const g of[-1,1])a.tube([.059*g,.345,0],[.047*g,.676,.095],.018,Ln),a.tube([.047*g,.676,.095],[0,.691,.1],.019,Ln),a.tube([0,.98,.065],[.203*g,1.011,.083],.014,kn),a.tube([.194*g,1.01,.083],[.315*g,1.01,.101],.021,Do),a.tube([.184*g,1.011,.072],[.274*g,.99,.024],.008,Ln);a.tube([0,.808,.145],[0,.951,.167],.018,kn),a.tube([0,.951,.167],[0,.98,.065],.021,Ln),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=Us(a.group,0),c=Us(n,.55),l=[-1,1].map(g=>{const x=ji(n);x.box([0,0,0],[.112,.024,.088],Ln),x.box([0,0,.046],[.079,.012,.005],kc);const b=ji(n);return b.tube([0,0,0],[0,.164,0],.012,kn),b.group.position.set(g*.081,.304,.052),{s:g,foot:x.finish(),lever:b.finish()}}),d=g=>e.getObjectByName(g),f=d("Pelvis"),p=d("Chest"),m=d("Head"),_=l.map(({s:g})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(x=>d(x+(g<0?"L":"R")))),v=new _e;function h(g,x,b,A,T,y,E){const S=E*Math.acos(Wn.clamp((T*T+y*y-b*b-A*A)/(2*b*A),-1,1)),w=Math.atan2(y,T)-Math.atan2(A*Lo(S),b+A*Uo(S));return g.rotation.set(w,0,0),x.rotation.set(S,0,0),w+S}let u=1;function M(g,x){if(n.visible=g.riding,!g.riding){u=1;return}u+=((g.speed<.22?1:0)-u)*(1-Math.exp(-x*13));const b=g.pedalPhase,A=Math.min(1,g.speed/2.4),T=.012*A*Lo(b);s.rotation.x=c.rotation.x=-g.odometer/.345,a.group.rotation.y=-g.steering*.41,f.position.set(T-.024*u,.955+.006*A*Uo(b*2)-.079*u,.177-.069*u),f.rotation.set(0,0,T*1.2);const y=-.5-.11*A;p.rotation.set(y,T*1.8,-T*1.8),m.rotation.set(-y*.92,-g.steering*.28,T);for(let E=0;E<2;E++){const{s:S,foot:w,lever:P}=l[E],[U,N,I,O,H]=_[E],B=b+(S===1?0:ra);P.rotation.x=-B,w.position.set(.114*S,.304+.164*Uo(B),.052-.164*Lo(B));const X=E===0?u:0,ie=f.position.y-.008-Wn.lerp(w.position.y+.126,.113,X),ce=Wn.lerp(f.position.z-w.position.z-.081,.061,X),ae=h(U,N,.39,.377,ie,ce,-1);U.rotation.z=(.034+.147*X)*S,I.rotation.set(-ae,0,-U.rotation.z),v.set(.254*S,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(f.position).applyAxisAngle(si(0,0,1),-f.rotation.z).sub(p.position).applyAxisAngle(si(1,0,0),-y).sub(O.position),h(O,H,.288,.308,-v.y,-v.z,1),O.rotation.z=S*.088}}return{animate:M,vehicle:n}}const xo=[[.012,.018,-.068,-.022,612,35,1060],[.018,.031,-.088,-.009,606,55,1056],[.028,.043,-.096,.003,588,82,1032],[.042,.055,-.098,.017,561,101,990],[.052,.062,-.096,.033,541,111,949],[.06,.066,-.099,.045,526,119,918],[.068,.069,-.097,.059,510,126,889],[.081,.073,-.094,.072,484,135,847],[.088,.076,-.094,.081,470,141,818],[.096,.079,-.095,.088,454,145,788],[.105,.081,-.095,.095,436,148,754],[.118,.083,-.095,.099,409,151,706],[.132,.083,-.093,.103,380,151,657],[.141,.082,-.093,.105,361,152,627],[.152,.082,-.097,.106,338,153,593],[.163,.083,-.1,.104,316,154,546],[.187,.085,-.098,.101,267,163,462],[.214,.083,-.092,.092,207,168,373],[.236,.078,-.074,.079,161,165,291],[.254,.065,-.051,.055,123,130,214],[.269,.042,-.032,.042,87,88,151],[.277,.001,.002,.003,69,2,117]],{sin:tt,cos:Wt,PI:Bn,exp:Tm}=Math,hn=(e,n)=>Tm(-(e*e)/(n*n));function bm(e){e.clear();const n=Gt("wajah"),t=Gt("profil"),i=[],o=new An;e.add(o);function r(u,M,g,x,b,A,T=.84){const y=[],E=[],S=[],w=[];for(let I=0;I<=x;I++)for(let O=0;O<=g;O++){const[H,B,X,ie,ce,ae=1]=b(O/g,I/x,I);y.push(H,B,X),E.push(ie,1-ce),w.push(ae,ae,ae);const Be=I*(g+1)+O;O<g&&I<x&&S.push(Be,Be+g+1,Be+1,Be+1,Be+g+1,Be+g+2)}const P=new un;for(const[I,O,H]of[["position",y,3],["uv",E,2],["color",w,3]])P.setAttribute(I,new On(O,H));P.setIndex(S),P.computeVertexNormals();const U=new $r({map:M,side:Lt,vertexColors:!0});U.emissiveMap=M;const N=new lt(P,U);N.name=A,N.receiveShadow=!0,i.push([U,T,N]),u.add(N)}function a(u,M,g){const[x,b,A,T,y,E,S]=M,w=Wt(u),P=tt(u)*b,U=Math.abs(P),N=(T+A)*.5-(T-A)*.5*(w>0?w**.76:w),I=hn(P,.013)*(.024*hn(x-.098,.016)+.012*hn(x-.119,.028))+.009*hn(U-.013,.009)*hn(x-.093,.009),O=.007*hn(U-.034,.018)*hn(x-.137,.012),H=.006*hn(U-.045,.023)*hn(x-.114,.02),B=N+(O-I-H)*Math.max(0,w);if(g){const X=Wn.clamp(694+B*3660,440,928);return[P,x,B,X/1152,S/2048,w<0?.52:.94]}return[P,x,B,(321-E*tt(u)*(1-.19*hn(x-.048,.052)))/639,(y+tt(u)*16-12*hn(x-.037,.036))/1137,1.16]}r(e.parent,n,30,7,(u,M)=>{const g=2*Bn*(u-.5),x=.057+.027*(1-M)**3+.003*M*M;return[tt(g)*x,.495+.117*M,-.015+.005*M-Wt(g)*x*.96,(319-60*tt(g))/639,(675-58*M)/1137,.95-.24*M]},"Leher",.75);const s=new io;s.colorSpace=Fn;const c=Promise.all(Ho.slice(-2)).then(()=>{const u=document.createElement("canvas"),M=u.width=1024,g=u.height=560,x=u.getContext("2d"),b=x.createImageData(M,g);function A({image:S}){const w=document.createElement("canvas");w.width=S.width,w.height=S.height;const P=w.getContext("2d");P.drawImage(S,0,0);const U=P.getImageData(0,0,w.width,w.height).data;return(N,I,O)=>U[((N*w.width|0)+(I*w.height|0)*w.width)*4+O]}const T=A(n),y=A(t),E=xo.length-1;for(let S=0;S<M;S++){const w=((S+.5)/M-.5)*Bn*2,P=Wn.smoothstep(Math.abs(w),.88,1.53),U=xo.map(N=>{const I=a(w,N,!1),O=a(w,N,!0);return[I[3],I[4],O[3],O[4]]});for(let N=0;N<g;N++){const I=(1-(N+.5)/g)*E,O=I|0,H=U[O],B=U[O+1],X=I-O,ie=H[0]+X*(B[0]-H[0]),ce=H[1]+X*(B[1]-H[1]),ae=H[2]+X*(B[2]-H[2]),Be=H[3]+X*(B[3]-H[3]),q=4*(N*M+S);for(let te=0;te<3;te++)b.data[q+te]=(1-P)*T(ie,ce,te)+P*y(ae,Be,te);b.data[q+3]=255}}x.putImageData(b,0,0),s.image=u,s.needsUpdate=!0});Ho.push(c),r(e,s,88,xo.length-1,(u,M,g)=>{const x=(u-.5)*Bn*2,[b,A,T]=a(x,xo[g],!1);return[b,A,T,u,1-M,.56+.56*Wn.smoothstep(Wt(x),-.42,.48)]},"Wajah");for(const u of[-1,1])r(e,t,12,10,(M,g)=>{const x=(M-.5)*Bn,b=Math.sin(Bn*g)**.58,A=.004+.022*tt(x)*b+.006*(g-.5);return[u*(.076+.02*Wt(x)*b),.07+.065*g,A,(736+79*tt(x)*b)/1152,(854-205*g)/2048,.9]},"Telinga");r(e,t,40,12,(u,M)=>{const g=u*Bn*2,x=Wt(g),b=(1-M)*(1.72-1.08*x),A=tt(b)*(1+.032*tt(g*9+M*6)+.017*tt(g*17-M*4)),T=.011-.12*A*x;return[tt(g)*A*.106,.16+.13*Wt(b),T,(710+T*1470)/1152,(108+330*(1-M))/2048,.71]},"Rambut");const l=[],d=[],f=[],p=[];function m(u,M,g,x=.53){const b=new Sf(u.map(S=>new _e(...S))),A=14,T=7,y=l.length/3,E=b.computeFrenetFrames(A,!1);for(let S=0;S<=A;S++){const w=S/A,P=b.getPointAt(w),U=M*(.03+Math.sin(Math.PI*(.21+.79*w))**.86)*(1-.38*w);for(let N=0;N<T;N++){const I=N*2*Bn/T,O=P.clone().addScaledVector(E.normals[S],U*Wt(I)).addScaledVector(E.binormals[S],x*U*tt(I));l.push(...O.toArray()),f.push(...new ye(g).multiplyScalar((.62+.32*tt(w*Bn))*(N===1?1.4:1)).toArray()),p.push(N/T,w);const H=y+S*T+N,B=y+S*T+(N+1)%T;S<A&&d.push(H,B,H+T,H+T,B,B+T)}}}const _=["#252328","#191a20","#2c2c31","#121317","#35333a"];for(const u of[-1,1]){for(let M=0;M<14;M++){const g=M/13,x=u*(.012+.028*g),b=.013+.006*tt(2.4*M);m([[x,.269,-.046+.09*g],[u*(.042+.013*tt(M)),.275+.015*tt(4*M+.9*u),-.051+.11*g],[u*(.083+.016*Wt(3.4*M+u)),.241+.015*tt(M),-.041+.12*g],[u*(.096+.012*tt(M)),.194+.008*Wt(M+2*u),-.017+.103*g],[u*(.093+.012*Wt(1.8*M)),.124+.035*tt(5*M),.029+.068*g]],b,_[M%5])}for(let M=0;M<9;M++){const g=M/9,x=M<3;m([[u*(.006+.005*M),.25,-.085+.006*M],[u*(.021+g*.043+.006*tt(M+u)),.224+.03*g,-.103+.036*g],[u*(.041+.044*g+.007*tt(M+2*u)),.18+.021*g+.004*u,-.095+.034*g],[u*(.071+.019*g+.011*tt(M)),.147+.031*g+.006*tt(M*6+u),-.068+.038*g],[u*(.101+.005*tt(M)),.135+.032*g,-.014+.021*g]],x?.0017:.0085,x?["#bebcc0","#686973","#96949c"][M]:_[M%5],.44)}for(let M=0;M<6;M++){const g=u*(.075+.005*M);m([[g,.158,.038],[g,.091,.058],[g*.97,.03,.045],[g*1.11,-.025,.035],[g*1.21,-.037-.011*Wt(M),.041]],.011,M===2?"#77767b":_[M%5])}}for(const u of[-1,1])for(let M=0;M<13;M++){const g=M/13;m([[u*.009,.257,-.056+.07*g],[u*(.03+.021*g),.279+.016*tt(M*5+u),-.05+.096*g],[u*(.09+.014*tt(M*3+u)),.245+.017*tt(M*8),-.031+.081*g],[u*(.105+.01*tt(M*4+u)),.182+.028*Wt(M),.008+.083*g],[u*(.094+.019*tt(M)),.132+.033*Wt(M),.039+.07*g]],M%3===0?.0014:.0027,M===2?"#6e6762":_[M%5],.6)}for(let u=0;u<26;u++){const M=2*u/25-1,g=.095*M,x=.104-.044*M*M;m([[g*.81,.208,x*.92],[g,.117,x+.018],[g*.89,.019,x+.014],[g*1.16,-.08+.022*Wt(u*3),x+.045],[g*1.05+.009*tt(u),-.147+.047*Math.abs(M)+.027*tt(7*u),x+.061]],.012+.006*tt(u*4)**2,u===5||u===21?"#62636e":_[u%5])}const v=new un;for(const[u,M,g]of[["position",l,3],["color",f,3],["uv",p,2]])v.setAttribute(u,new On(M,g));v.setIndex(d),v.computeVertexNormals();const h=new lt(v,new gi({vertexColors:!0,side:Lt,roughness:.55}));return o.add(h),(u,M,g,x)=>{o.rotation.x=.026*M*tt(u*2-.7),o.rotation.z=.021*M*Wt(u-.3);for(const[b,A,T]of i){const y=T.name!=="Rambut";T.receiveShadow=!(y&&x),b.emissive.setRGB(1,.925,.85).multiplyScalar((.022+(y&&x?.49:.33)*g)*A)}}}class Am extends Ef{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pm(t)}),this.register(function(t){return new Lm(t)}),this.register(function(t){return new Hm(t)}),this.register(function(t){return new km(t)}),this.register(function(t){return new Vm(t)}),this.register(function(t){return new Dm(t)}),this.register(function(t){return new Im(t)}),this.register(function(t){return new Nm(t)}),this.register(function(t){return new Om(t)}),this.register(function(t){return new ym(t)}),this.register(function(t){return new Fm(t)}),this.register(function(t){return new Um(t)}),this.register(function(t){return new Gm(t)}),this.register(function(t){return new Bm(t)}),this.register(function(t){return new wm(t)}),this.register(function(t){return new zm(t)}),this.register(function(t){return new Wm(t)})}load(n,t,i,o){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=$i.extractUrlBase(n);a=$i.resolveURL(l,this.path)}else a=$i.extractUrlBase(n);this.manager.itemStart(n);const s=function(l){o?o(l):console.error(l),r.manager.itemError(n),r.manager.itemEnd(n)},c=new gc(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(l){try{r.parse(l,a,function(d){t(d),r.manager.itemEnd(n)},s)}catch(d){s(d)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,o){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===Vc){try{a[$e.KHR_BINARY_GLTF]=new Xm(n)}catch(f){o&&o(f);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new o1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const f=this.pluginCallbacks[d](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const f=r.extensionsUsed[d],p=r.extensionsRequired||[];switch(f){case $e.KHR_MATERIALS_UNLIT:a[f]=new Cm;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[f]=new Km(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[f]=new Ym;break;case $e.KHR_MESH_QUANTIZATION:a[f]=new qm;break;default:p.indexOf(f)>=0&&s[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(s),l.parse(i,o)}parseAsync(n,t){const i=this;return new Promise(function(o,r){i.parse(n,t,o,r)})}}function Rm(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class wm{constructor(n){this.parser=n,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,o=t.length;i<o;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let o=t.cache.get(i);if(o)return o;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let l;const d=new ye(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],en);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zr(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Dr(d),l.distance=f;break;case"spot":l=new Tf(d),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Un(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+n),o=Promise.resolve(l),t.cache.add(i,o),o}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(t.cache,s,c)})}}class Cm{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(n,t,i){const o=[];n.color=new ye(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],en),n.opacity=a[3]}r.baseColorTexture!==void 0&&o.push(i.assignTexture(n,"map",r.baseColorTexture,Fn))}return Promise.all(o)}}class ym{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Pm{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Dt(s,s)}return Promise.all(r)}}class Lm{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Um{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Dm{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=o.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],en)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Fn)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Im{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Nm{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(s[0],s[1],s[2],en),Promise.all(r)}}class Om{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const o=this.parser.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Fm{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(s[0],s[1],s[2],en),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Fn)),Promise.all(r)}}class Bm{constructor(n){this.parser=n,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Gm{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:wn}extendMaterialParams(n,t){const i=this.parser,o=i.json.materials[n];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Hm{constructor(n){this.parser=n,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,o=i.textures[n];if(!o.extensions||!o.extensions[this.name])return null;const r=o.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,a)}}class km{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}}class Vm{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,o=i.json,r=o.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=o.images[a.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}}class zm{constructor(n){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const o=i.extensions[this.name],r=this.parser.getDependency("buffer",o.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=o.byteOffset||0,l=o.byteLength||0,d=o.count,f=o.byteStride,p=new Uint8Array(s,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,f,p,o.mode,o.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(d*f);return a.decodeGltfBuffer(new Uint8Array(m),d,f,p,o.mode,o.filter),m})})}else return null}}class Wm{constructor(n){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const o=t.meshes[i.mesh];for(const l of o.primitives)if(l.mode!==rn.TRIANGLES&&l.mode!==rn.TRIANGLE_STRIP&&l.mode!==rn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],c={};for(const l in a)s.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(l=>{const d=l.pop(),f=d.isGroup?d.children:[d],p=l[0].count,m=[];for(const _ of f){const v=new xn,h=new _e,u=new Rn,M=new _e(1,1,1),g=new bf(_.geometry,_.material,p);for(let x=0;x<p;x++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&u.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),g.setMatrixAt(x,v.compose(h,u,M));for(const x in c)if(x==="_COLOR_0"){const b=c[x];g.instanceColor=new Af(b.array,b.itemSize,b.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&_.geometry.setAttribute(x,c[x]);_c.prototype.copy.call(g,_),this.parser.assignFinalMaterial(g),m.push(g)}return d.isGroup?(d.clear(),d.add(...m),d):m[0]}))}}const Vc="glTF",zi=12,Ds={JSON:1313821514,BIN:5130562};class Xm{constructor(n){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,zi),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-zi,r=new DataView(n,zi);let a=0;for(;a<o;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Ds.JSON){const l=new Uint8Array(n,zi+a,s);this.content=i.decode(l)}else if(c===Ds.BIN){const l=zi+a;this.body=n.slice(l,l+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Km{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,o=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},l={};for(const d in a){const f=Gr[d]||d.toLowerCase();s[f]=a[d]}for(const d in n.attributes){const f=Gr[d]||d.toLowerCase();if(a[d]!==void 0){const p=i.accessors[n.attributes[d]],m=Pi[p.componentType];l[f]=m.name,c[f]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(f,p){o.decodeDracoFile(d,function(m){for(const _ in m.attributes){const v=m.attributes[_],h=c[_];h!==void 0&&(v.normalized=h)}f(m)},s,l,en,p)})})}}class Ym{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class qm{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class zc extends Gf{constructor(n,t,i,o){super(n,t,i,o)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,o=this.valueSize,r=n*o*3+o;for(let a=0;a!==o;a++)t[a]=i[r+a];return t}interpolate_(n,t,i,o){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,l=s*3,d=o-t,f=(i-t)/d,p=f*f,m=p*f,_=n*l,v=_-l,h=-2*m+3*p,u=m-p,M=1-h,g=u-p+f;for(let x=0;x!==s;x++){const b=a[v+x+s],A=a[v+x+c]*d,T=a[_+x+s],y=a[_+x]*d;r[x]=M*b+g*A+h*T+u*y}return r}}const jm=new Rn;class $m extends zc{interpolate_(n,t,i,o){const r=super.interpolate_(n,t,i,o);return jm.fromArray(r).normalize().toArray(r),r}}const rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Pi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Is={9728:fi,9729:Nn,9984:Zs,9985:To,9986:Ki,9987:oi},Ns={33071:$s,33648:js,10497:no},gr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zm={CUBICSPLINE:void 0,LINEAR:xc,STEP:Ff},_r={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Qm(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new gi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),e.DefaultMaterial}function Qn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Un(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Jm(e,n,t){let i=!1,o=!1,r=!1;for(let l=0,d=n.length;l<d;l++){const f=n[l];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(o=!0),f.COLOR_0!==void 0&&(r=!0),i&&o&&r)break}if(!i&&!o&&!r)return Promise.resolve(e);const a=[],s=[],c=[];for(let l=0,d=n.length;l<d;l++){const f=n[l];if(i){const p=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):e.attributes.position;a.push(p)}if(o){const p=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):e.attributes.normal;s.push(p)}if(r){const p=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):e.attributes.color;c.push(p)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(l){const d=l[0],f=l[1],p=l[2];return i&&(e.morphAttributes.position=d),o&&(e.morphAttributes.normal=f),r&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function e1(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,o=t.length;i<o;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function t1(e){let n;const t=e.extensions&&e.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+vr(t.attributes):n=e.indices+":"+vr(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,o=e.targets.length;i<o;i++)n+=":"+vr(e.targets[i]);return n}function vr(e){let n="";const t=Object.keys(e).sort();for(let i=0,o=t.length;i<o;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Hr(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function n1(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const i1=new xn;class o1{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Rm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,o=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);o=i&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&o<17||r&&a<98?this.textureLoader=new dc(this.options.manager):this.textureLoader=new Rf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,o=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][o.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:o.asset,parser:i,userData:{}};return Qn(r,s,o),Un(s,o),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let o=0,r=t.length;o<r;o++){const a=t[o].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let o=0,r=n.length;o<r;o++){const a=n[o];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const o=i.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[l,d]of a.children.entries())r(d,s.children[l])};return r(i,o),o.name+="_instance_"+n.uses[t]++,o}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const o=n(t[i]);if(o)return o}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let o=0;o<t.length;o++){const r=n(t[o]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let o=this.cache.get(i);if(!o){switch(n){case"scene":o=this.loadScene(t);break;case"node":o=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":o=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":o=this.loadAccessor(t);break;case"bufferView":o=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":o=this.loadBuffer(t);break;case"material":o=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":o=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":o=this.loadSkin(t);break;case"animation":o=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":o=this.loadCamera(t);break;default:if(o=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!o)throw new Error("Unknown type: "+n);break}this.cache.add(i,o)}return o}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,o=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(o.map(function(r,a){return i.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(r,a){i.load($i.resolveURL(t.uri,o.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const o=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+o)})}loadAccessor(n){const t=this,i=this.json,o=this.json.accessors[n];if(o.bufferView===void 0&&o.sparse===void 0){const a=gr[o.type],s=Pi[o.componentType],c=o.normalized===!0,l=new s(o.count*a);return Promise.resolve(new ln(l,a,c))}const r=[];return o.bufferView!==void 0?r.push(this.getDependency("bufferView",o.bufferView)):r.push(null),o.sparse!==void 0&&(r.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=gr[o.type],l=Pi[o.componentType],d=l.BYTES_PER_ELEMENT,f=d*c,p=o.byteOffset||0,m=o.bufferView!==void 0?i.bufferViews[o.bufferView].byteStride:void 0,_=o.normalized===!0;let v,h;if(m&&m!==f){const u=Math.floor(p/m),M="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+u+":"+o.count;let g=t.cache.get(M);g||(v=new l(s,u*m,o.count*m/d),g=new wf(v,m/d),t.cache.add(M,g)),h=new Bf(g,c,p%m/d,_)}else s===null?v=new l(o.count*c):v=new l(s,p,o.count*c),h=new ln(v,c,_);if(o.sparse!==void 0){const u=gr.SCALAR,M=Pi[o.sparse.indices.componentType],g=o.sparse.indices.byteOffset||0,x=o.sparse.values.byteOffset||0,b=new M(a[1],g,o.sparse.count*u),A=new l(a[2],x,o.sparse.count*c);s!==null&&(h=new ln(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let T=0,y=b.length;T<y;T++){const E=b[T];if(h.setX(E,A[T*c]),c>=2&&h.setY(E,A[T*c+1]),c>=3&&h.setZ(E,A[T*c+2]),c>=4&&h.setW(E,A[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=_}return h})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,a=t.images[r];let s=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,i){const o=this,r=this.json,a=r.textures[n],s=r.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=a.name||s.name||"",d.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(d.name=s.uri);const p=(r.samplers||{})[a.sampler]||{};return d.magFilter=Is[p.magFilter]||Nn,d.minFilter=Is[p.minFilter]||oi,d.wrapS=Ns[p.wrapS]||no,d.wrapT=Ns[p.wrapT]||no,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==fi&&d.minFilter!==Nn,o.associations.set(d,{textures:n}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(n,t){const i=this,o=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(f=>f.clone());const a=o.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const p=new Blob([f],{type:a.mimeType});return c=s.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(f){return new Promise(function(p,m){let _=p;t.isImageBitmapLoader===!0&&(_=function(v){const h=new io(v);h.needsUpdate=!0,p(h)}),t.load($i.resolveURL(f,r.path),_,void 0,m)})}).then(function(f){return l===!0&&s.revokeObjectURL(c),Un(f,a),f.userData.mimeType=a.mimeType||n1(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[n]=d,d}assignTexture(n,t,i,o){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return o!==void 0&&(a.colorSpace=o),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const o=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new Cf,or.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new yf,or.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(o||r||a){let s="ClonedMaterial:"+i.uuid+":";o&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),o&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return gi}loadMaterial(n){const t=this,i=this.json,o=this.extensions,r=i.materials[n];let a;const s={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){const f=o[$e.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(s,r,t))}else{const f=r.pbrMetallicRoughness||{};if(s.color=new ye(1,1,1),s.opacity=1,Array.isArray(f.baseColorFactor)){const p=f.baseColorFactor;s.color.setRGB(p[0],p[1],p[2],en),s.opacity=p[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(s,"map",f.baseColorTexture,Fn)),s.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,s.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(s,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=Lt);const d=r.alphaMode||_r.OPAQUE;if(d===_r.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,d===_r.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Vt&&(l.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new Dt(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;s.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Vt&&(l.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Vt){const f=r.emissiveFactor;s.emissive=new ye().setRGB(f[0],f[1],f[2],en)}return r.emissiveTexture!==void 0&&a!==Vt&&l.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,Fn)),Promise.all(l).then(function(){const f=new a(s);return r.name&&(f.name=r.name),Un(f,r),t.associations.set(f,{materials:n}),r.extensions&&Qn(o,f,r),f})}createUniqueName(n){const t=Pf.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,o=this.primitiveCache;function r(s){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return Os(c,s,t)})}const a=[];for(let s=0,c=n.length;s<c;s++){const l=n[s],d=t1(l),f=o[d];if(f)a.push(f.promise);else{let p;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?p=r(l):p=Os(new un,l,t),o[d]={primitive:l,promise:p},a.push(p)}}return Promise.all(a)}loadMesh(n){const t=this,i=this.json,o=this.extensions,r=i.meshes[n],a=r.primitives,s=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?Qm(this.cache):this.getDependency("material",a[c].material);s.push(d)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],f=[];for(let m=0,_=d.length;m<_;m++){const v=d[m],h=a[m];let u;const M=l[m];if(h.mode===rn.TRIANGLES||h.mode===rn.TRIANGLE_STRIP||h.mode===rn.TRIANGLE_FAN||h.mode===void 0)u=r.isSkinnedMesh===!0?new Lf(v,M):new lt(v,M),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),h.mode===rn.TRIANGLE_STRIP?u.geometry=ws(u.geometry,hc):h.mode===rn.TRIANGLE_FAN&&(u.geometry=ws(u.geometry,Ur));else if(h.mode===rn.LINES)u=new Qr(v,M);else if(h.mode===rn.LINE_STRIP)u=new Uf(v,M);else if(h.mode===rn.LINE_LOOP)u=new Df(v,M);else if(h.mode===rn.POINTS)u=new If(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(u.geometry.morphAttributes).length>0&&e1(u,r),u.name=t.createUniqueName(r.name||"mesh_"+n),Un(u,r),h.extensions&&Qn(o,u,h),t.assignFinalMaterial(u),f.push(u)}for(let m=0,_=f.length;m<_;m++)t.associations.set(f[m],{meshes:n,primitives:m});if(f.length===1)return r.extensions&&Qn(o,f[0],r),f[0];const p=new An;r.extensions&&Qn(o,p,r),t.associations.set(p,{meshes:n});for(let m=0,_=f.length;m<_;m++)p.add(f[m]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],o=i[i.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new li(Wn.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):i.type==="orthographic"&&(t=new uc(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Un(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let o=0,r=t.joints.length;o<r;o++)i.push(this._loadNodeShallow(t.joints[o]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(o){const r=o.pop(),a=o,s=[],c=[];for(let l=0,d=a.length;l<d;l++){const f=a[l];if(f){s.push(f);const p=new xn;r!==null&&p.fromArray(r.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Nf(s,c)})}loadAnimation(n){const t=this.json,i=this,o=t.animations[n],r=o.name?o.name:"animation_"+n,a=[],s=[],c=[],l=[],d=[];for(let f=0,p=o.channels.length;f<p;f++){const m=o.channels[f],_=o.samplers[m.sampler],v=m.target,h=v.node,u=o.parameters!==void 0?o.parameters[_.input]:_.input,M=o.parameters!==void 0?o.parameters[_.output]:_.output;v.node!==void 0&&(a.push(this.getDependency("node",h)),s.push(this.getDependency("accessor",u)),c.push(this.getDependency("accessor",M)),l.push(_),d.push(v))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(f){const p=f[0],m=f[1],_=f[2],v=f[3],h=f[4],u=[];for(let M=0,g=p.length;M<g;M++){const x=p[M],b=m[M],A=_[M],T=v[M],y=h[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=i._createAnimationTracks(x,b,A,T,y);if(E)for(let S=0;S<E.length;S++)u.push(E[S])}return new vc(r,void 0,u)})}createNodeMesh(n){const t=this.json,i=this,o=t.nodes[n];return o.mesh===void 0?null:i.getDependency("mesh",o.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,o.mesh,r);return o.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,l=o.weights.length;c<l;c++)s.morphTargetInfluences[c]=o.weights[c]}),a})}loadNode(n){const t=this.json,i=this,o=t.nodes[n],r=i._loadNodeShallow(n),a=[],s=o.children||[];for(let l=0,d=s.length;l<d;l++)a.push(i.getDependency("node",s[l]));const c=o.skin===void 0?Promise.resolve(null):i.getDependency("skin",o.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const d=l[0],f=l[1],p=l[2];p!==null&&d.traverse(function(m){m.isSkinnedMesh&&m.bind(p,i1)});for(let m=0,_=f.length;m<_;m++)d.add(f[m]);return d})}_loadNodeShallow(n){const t=this.json,i=this.extensions,o=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],a=r.name?o.createUniqueName(r.name):"",s=[],c=o._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(o.getDependency("camera",r.camera).then(function(l){return o._getNodeRef(o.cameraCache,r.camera,l)})),o._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(n)}).forEach(function(l){s.push(l)}),this.nodeCache[n]=Promise.all(s).then(function(l){let d;if(r.isBone===!0?d=new Of:l.length>1?d=new An:l.length===1?d=l[0]:d=new _c,d!==l[0])for(let f=0,p=l.length;f<p;f++)d.add(l[f]);if(r.name&&(d.userData.name=r.name,d.name=a),Un(d,r),r.extensions&&Qn(i,d,r),r.matrix!==void 0){const f=new xn;f.fromArray(r.matrix),d.applyMatrix4(f)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return o.associations.has(d)||o.associations.set(d,{}),o.associations.get(d).nodes=n,d}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],o=this,r=new An;i.name&&(r.name=o.createUniqueName(i.name)),Un(r,i),i.extensions&&Qn(t,r,i);const a=i.nodes||[],s=[];for(let c=0,l=a.length;c<l;c++)s.push(o.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let d=0,f=c.length;d<f;d++)r.add(c[d]);const l=d=>{const f=new Map;for(const[p,m]of o.associations)(p instanceof or||p instanceof io)&&f.set(p,m);return d.traverse(p=>{const m=o.associations.get(p);m!=null&&f.set(p,m)}),f};return o.associations=l(r),r})}_createAnimationTracks(n,t,i,o,r){const a=[],s=n.name?n.name:n.uuid,c=[];Gn[r.path]===Gn.weights?n.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(s);let l;switch(Gn[r.path]){case Gn.weights:l=Ya;break;case Gn.rotation:l=qa;break;case Gn.translation:case Gn.scale:l=Ka;break;default:switch(i.itemSize){case 1:l=Ya;break;case 2:case 3:default:l=Ka;break}break}const d=o.interpolation!==void 0?Zm[o.interpolation]:xc,f=this._getArrayFromAccessor(i);for(let p=0,m=c.length;p<m;p++){const _=new l(c[p]+"."+Gn[r.path],t.array,f,d);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Hr(t.constructor),o=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)o[r]=t[r]*i;t=o}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const o=this instanceof qa?$m:zc;return new o(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function r1(e,n,t){const i=n.attributes,o=new Hf;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],c=s.min,l=s.max;if(c!==void 0&&l!==void 0){if(o.set(new _e(c[0],c[1],c[2]),new _e(l[0],l[1],l[2])),s.normalized){const d=Hr(Pi[s.componentType]);o.min.multiplyScalar(d),o.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new _e,c=new _e;for(let l=0,d=r.length;l<d;l++){const f=r[l];if(f.POSITION!==void 0){const p=t.json.accessors[f.POSITION],m=p.min,_=p.max;if(m!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(_[2]))),p.normalized){const v=Hr(Pi[p.componentType]);c.multiplyScalar(v)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(s)}e.boundingBox=o;const a=new kf;o.getCenter(a.center),a.radius=o.min.distanceTo(o.max)/2,e.boundingSphere=a}function Os(e,n,t){const i=n.attributes,o=[];function r(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(const a in i){const s=Gr[a]||a.toLowerCase();s in e.attributes||o.push(r(i[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});o.push(a)}return wt.workingColorSpace!==en&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Un(e,n),r1(e,n,t),Promise.all(o).then(function(){return n.targets!==void 0?Jm(e,n.targets,t):e})}async function a1(){const e=new AbortController,n=setTimeout(()=>e.abort(),18e3);try{let t=function(J,le,Ie){ve=.16+.84*Ie,N.material.opacity=.38*le;const Ge=J.x/Math.max(.85,J.y),Ce=J.z/Math.max(.85,J.y);Ge===ie&&Ce===ce||(ie=Ge,ce=Ce,N.position.set(-.88*Ge,.019-.88*(Ge*T.x+Ce*T.z),-.88*Ce),X=-1,i())},i=function(){if(!(te<.02&&X>=0&&X<.02&&!ae)){X=te,P.updateMatrixWorld(!0),I.clearRect(0,0,128,128),I.strokeStyle="#121924",I.lineCap="round",I.lineJoin="round";for(const{nodes:J,size:le}of H)I.beginPath(),I.lineWidth=le,J.forEach((Ie,Ge)=>{B.setFromMatrixPosition(Ie.matrixWorld).sub(P.position);const Ce=Ie.name==="Head"?.155:0,D=64+40*(B.x-ie*(B.y+q+Ce-.88)),Xe=64+40*(B.z-ce*(B.y+q+Ce-.88));Ge?I.lineTo(D,Xe):(I.moveTo(D,Xe),I.lineTo(D+.1,Xe))}),I.stroke();if(p.vehicle.visible){I.lineWidth=1.9;const J=(le,Ie,Ge=!1)=>{B.set(0,le,Ie).applyMatrix4(p.vehicle.matrixWorld).sub(P.position);const Ce=64+40*(B.x-ie*(B.y-.88)),D=64+40*(B.z-ce*(B.y-.88));Ge?I.moveTo(Ce,D):I.lineTo(Ce,D)};I.beginPath();for(const le of[-.535,.55])for(let Ie=0;Ie<=24;Ie++){const Ge=Ie*Math.PI/12;J(.345+.317*Math.sin(Ge),le+.317*Math.cos(Ge),!Ie)}J(.345,.55,!0),J(.306,.05),J(.69,-.43),J(.345,-.535),J(.345,.55,!0),J(.74,.16),J(.78,-.4),J(.96,-.43),I.stroke()}U.needsUpdate=!0}},o=function(J,le,Ie){if((P.position.x!==J.x||P.position.z!==J.z)&&(T=Bo(J.x,J.z),T.x=ut(T.x,-.18,.18),T.z=ut(T.z,-.18,.18),w.quaternion.setFromUnitVectors(x,b.set(-T.x,1,-T.z).normalize()),h.setFromUnitVectors(v,b),N.quaternion.copy(w.quaternion),N.position.set(-.88*ie,.019-.88*(ie*T.x+ce*T.z),-.88*ce)),P.position.set(J.x,J.y+.003,J.z),u.setFromAxisAngle(v,-J.facing),s.quaternion.copy(h).multiply(u),J.riding){const Xe=Math.sin(J.facing),Oe=-Math.cos(J.facing),Ne=vt(J.x+Xe*.535,J.z+Oe*.535),Te=vt(J.x-Xe*.55,J.z-Oe*.55),je=Math.atan2(Ne-Te,1.085);P.position.y=Math.max(P.position.y-.04,(Ne+Te)*.5+.003),s.quaternion.copy(u),s.rotateX(je),s.rotateZ(J.lean)}s.visible=!Ie,q=J.lift;const Ge=J.facing+J.duck+2*J.prone+J.lift+J.landing+J.peekX;ae=Math.abs(Ge-Be)>5e-4,Be=Ge,w.position.y=.013-q,w.material.opacity=1-.88*q,w.scale.y=1+J.prone*.68,w.scale.x=1+J.prone*.44,N.position.y=.019-.88*(ie*T.x+ce*T.z)-q,te+=(J.speed-te)*(1-Math.exp(-le*23));const Ce=ut(te/.48,0,1),D=ut((te-1.8)/1.9,0,1);y.weight=1-Ce,E.weight=Ce*(1-D),S.weight=Ce*D,fe=J.stride,E.timeScale=S.timeScale=0,E.time=fe*E.getClip().duration,S.time=fe*S.getClip().duration;for(const{bone:Xe,q:Oe,pos:Ne}of A)Xe.quaternion.copy(Oe),Xe.position.copy(Ne);c.update(le);for(const{bone:Xe,q:Oe,pos:Ne}of A)Oe.copy(Xe.quaternion),Ne.copy(Xe.position);m(J,le),M.copy(u).invert().multiply(h).multiply(u).invert(),g.quaternion.premultiply(M),oe+=(J.turning-oe)*(1-Math.exp(-le*10)),g.rotateZ(-oe*.022*Ce),g.rotateX(-.04*ut((J.speed-te)*3,-1,1)),l.rotateY(-.085*oe),J.riding!==p.vehicle.visible&&(X=-1),p.animate(J,le),f(J.riding?J.pedalPhase:fe*Math.PI*2,Ce,ve,J.portrait),i()};const r=await fetch(zf("penjelajah.glb"),{signal:e.signal});if(!r.ok)throw Error();const a=await new Am().parseAsync(await r.arrayBuffer(),""),s=a.scene,c=new Vf(s),l=s.getObjectByName("Head"),d=s.clone(!0),f=bm(l),p=Em(s),m=xm(s),_=Gt("kain");s.traverse(J=>{J instanceof lt&&(J.receiveShadow=!0,J.material.name==="Kain"&&(J.material.map=_,J.material.needsUpdate=!0))});const v=new _e(0,1,0),h=new Rn,u=new Rn,M=new Rn,g=s.getObjectByName("Chest"),x=new _e(0,0,1),b=new _e,A=["Pelvis","Chest","Head",...["L","R"].flatMap(J=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(le=>le+J))].map(J=>{const le=s.getObjectByName(J);return{bone:le,q:le.quaternion.clone(),pos:le.position.clone()}});let T=Bo(0,0);const[y,E,S]=["Idle","Walk","Run"].map(J=>c.clipAction(vc.findByName(a.animations,J)).play()),w=new lt(new Mn(1.26,1.07),new Vt({map:Sn(96,96,J=>{const le=J.createRadialGradient(48,48,0,48,48,48);le.addColorStop(0,"#151323cc"),le.addColorStop(.52,"#211d2c66"),le.addColorStop(1,"#16132200"),J.fillStyle=le,J.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));w.quaternion.setFromUnitVectors(new _e(0,0,1),new _e(-T.x,1,-T.z).normalize());const P=new An;P.add(s,w);const U=Sn(128,128,()=>{});U.name="cast";const N=new lt(new Mn(3.2,3.2),new Vt({map:U,transparent:!0,depthWrite:!1,opacity:.38}));N.quaternion.copy(w.quaternion),N.position.set(-.7,.019-.7*T.x-.35*T.z,-.35),P.add(N);const I=U.image.getContext("2d",{willReadFrequently:!0}),O=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const J of["L","R"])O.push([["Thigh"+J,"Calf"+J,"Shoe"+J],6.5],[["UpperArm"+J,"Forearm"+J],6]);const H=O.map(([J,le])=>({nodes:J.map(Ie=>s.getObjectByName(Ie)),size:le})),B=new _e;let X=-1,ie=.84,ce=.4,ae=!0,Be=0,q=0,te=0,fe=0,oe=0,ve=1;return{root:P,pedestrian:d,update:o,shadows:t,dispose(){c.stopAllAction(),c.uncacheRoot(s)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(n)}}const yn="#191a1c",Wi="#a6a9aa",Jn="#525657",s1="#f5efc6",c1="#303033";function Xi(e,n,t,i,o=!1){const r=new Ze(e,n,t),a=(d,f,p,m=Jn,_=6)=>r.rod(d,f,p,p,m,_,"vehicle"),s=(d,f,p,m,_,v,h)=>r.box(d,f,p,m,_,v,h,"vehicle");r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049);function c(d,f,p=12){let m;for(const[_,v,h,u,M=0]of d){const g=Array.from({length:p},(x,b)=>[_,v+h*ze(b*an/p),M+u*We(b*an/p)]);if(m)for(let x=0;x<p;x++){const b=(x+1)%p,A=Ee(f,.79+.32*ze(x*an/p)),T=Ee(f,.79+.32*ze(b*an/p));r.face(m[x],m[b],g[b],g[x],[A,T,T,A],"vehicle")}m=g}}function l(d,f,p,m,_,v=22){for(let h=0;h<v;h++){const u=an*h/v,M=an*(h+1)/v;for(const g of[-1,1]){const x=(b,A,T)=>[d+ze(b)*A,.328+We(b)*A,g*T];r.face(x(u,f-m,p*.82),x(M,f-m,p*.82),x(M,f,p),x(u,f,p),_,"vehicle"),r.face(x(u,f,p),x(M,f,p),x(M,f+m*.31,0),x(u,f+m*.31,0),_,"vehicle")}}}for(const d of[-.624,.624]){r.ao(d,0,.42,.31,.05),l(d,.269,.057,.069,yn),l(d,.21,.039,.019,Wi),a([d,.328,-.084],[d,.328,.084],.056,Jn,10);for(let f=0;f<10;f++){const p=f*an/10;a([d,.328,0],[d+.205*ze(p),.328+.205*We(p),0],.01,Wi,4)}for(const f of[-1,1])s(d,.329,f*.087,.035,.038,.016,Wi),d>0?a([d,.33,f*.078],[.442,.846,f*.079],.027,Wi):(a([d,.33,f*.082],[-.42,.664,f*.113],.031,"#814536"),a([d,.33,f*.086],[-.089,.319,f*.091],.039,Jn))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],i),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],c1),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],i),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],i,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],i,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],s1,10),a([.373,.487,0],[.437,1.009,0],.055,yn),a([.482,1,0],[.342,.983,-.384],.025,yn),a([.482,1,0],[.342,.983,.384],.025,yn),a([-.205,.389,-.144],[-.205,.389,.144],.121,Jn,12),s(-.222,.326,0,.33,.147,.289,yn),a([-.84,.349,.153],[-.123,.254,.153],.061,Jn,12),a([-.802,.352,.185],[-.276,.285,.185],.048,Wi,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,Jn),s(-.844,.557,0,.036,.146,.245,yn),s(.62,.828,0,.043,.097,.275,yn);for(const d of[-1,1]){const f=d*.182;a([.426,1.052,f],[.417,1.261,f*1.83],.009,Jn),c([[.38,1.27,0,0,f*1.85],[.397,1.27,.052,.087,f*1.85],[.441,1.27,.043,.076,f*1.85],[.451,1.27,0,0,f*1.85]],yn,8),a([.52,1.01,f],[.577,1.01,f],.038,"#db932e"),a([-.682,.699,f*.76],[-.23,.615,f*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,f*1.35],.019,yn,5)}o&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function l1(){Xi(5.76,-9.77,.134,"#493b38"),Xi(-8.12,Qe(-8.12)+1.118,-.173,"#394857",!0),Xi(we(-124)+4.8,-124,Le*.48,"#853326"),Xi(we(39)-2.72,39,-Le*.62,"#283333",!0),Xi(-34.6,Qe(-34.6)+1.91,-.58,"#873836")}function f1(e,n,t){const i=new _e(0,1,0),o=new Js().setFromNormalAndCoplanarPoint(i,new _e(0,.038,0)),r=new li,a=new _e,s=new _e,c=new _e,l=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid"]);for(const _ of n.children)(_.isLight||_===t||l.has(_.name))&&_.layers.enable(1);r.layers.set(1);let d,f="",p=-10;function m(_,v,h,u,M){if(!e||u==="Rendah"||M<.76||v.water<.07){gn.reflection.value=0;return}const g=u==="Tinggi"?512:320,x=v.key+":"+g+":"+_.aspect+":"+_.fov;if(_.getWorldDirection(a),d&&f===x&&h-p<.95&&(h-p<(u==="Tinggi"?.088:.142)||s.distanceToSquared(_.position)<.006&&a.distanceToSquared(c)<7e-5))return;f=x,p=h,c.copy(a),s.copy(_.position),d||(d=new pi(g,Math.round(g*.67)),gn.sheet.value=d.texture),d.setSize(g,Math.round(g*.67));const b=s.x+c.x*6,A=s.z+c.z*6,T=Bo(b,A);i.set(-T.x,1,-T.z).normalize(),o.setFromNormalAndCoplanarPoint(i,new _e(b,ft(b,A)+.038,A)),r.position.copy(s).addScaledVector(i,-2*o.distanceToPoint(s)),r.up.set(0,1,0).applyQuaternion(_.quaternion).reflect(i),r.lookAt(a.reflect(i).add(r.position)),r.projectionMatrix.copy(_.projectionMatrix),r.projectionMatrixInverse.copy(_.projectionMatrixInverse),r.updateMatrixWorld(),gn.mirrorProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const y=e.getRenderTarget(),E=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(d),e.render(n,r),gn.reflection.value=.94}finally{e.setRenderTarget(y),e.shadowMap.needsUpdate=E}}return{update:m,dispose(){gn.sheet.value=null,d?.dispose()}}}function u1(e){const t=new un,i=new Float32Array(8500*6),o=new Float32Array(8500*2);for(let f=0;f<8500;f++){const p=Math.random(),m=Math.random(),_=Math.random();i.set([p,m,_,p,m,_],6*f),o[2*f+1]=1}t.setAttribute("position",new ln(i,3)),t.setAttribute("tip",new ln(o,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new ye}},a=new Kn({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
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
    }`}),s=new Qr(t,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",e.add(s);let c=0,l=0,d=0;return(f,p,m,_)=>{const v=Math.min(.25,Math.max(0,p-d));if(d=p,s.visible=f.rain>.001,!s.visible)return;const h=m==="Rendah"?3100:m==="Sedang"?6400:8500;t.setDrawRange(0,2*Math.floor(h*f.rain*(_?.36:1))),c+=v,l+=v*f.wind*(.86+.14*Math.sin(p*.57)),r.tick.value=c,r.wind.value=f.wind,r.drift.value=l,r.strength.value=f.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*f.day)}}const Ei=(e,n,t)=>new ye(e).lerp(new ye(n),t),ao=e=>Math.max(0,Math.min(1,e)),kr=2*Math.PI,Vr={seconds:{value:0},strength:{value:.14}},Fs=["foliage","fronds","meadow","verge"];function d1(e){e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Ye.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),Object.assign(e.uniforms,Vr),e.vertexShader=`uniform float seconds; uniform float strength;
`+e.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.65+.22*sin(dot(position.xz,vec2(.13,.19))-.87*seconds)+.13*sin(dot(position.xz,vec2(.23,-.08))-.42*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function p1(e){const n=e.material.map,t=Sn(1536,768,()=>{}),i=t.image,o=i.getContext("2d"),r=i.width,a=i.height;t.name="liveSky",e.material.color.set(16777215),pt.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:t},c.uniforms.skyYaw={value:e.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const l=c.key+"-"+!!n.image;if(l===s)return;s=l;const{gold:d,day:f,night:p,cloud:m,fog:_,dir:v}=c,h=1-f,u=Ei(1334714,12898010,m).lerp(new ye(330788),h),M=c.mist.clone().lerp(new ye(16751698),d*.76).lerp(new ye(2635863),p*.6),g=o.createLinearGradient(0,0,0,.56*a);if(g.addColorStop(0,u.getStyle()),g.addColorStop(.53,u.clone().lerp(M,.21).getStyle()),g.addColorStop(.89,M.getStyle()),g.addColorStop(1,c.mist.getStyle()),o.fillStyle=g,o.fillRect(0,0,r,a),n.image?.width>4&&(o.globalAlpha=(.82-.32*d-m*.47*(1-c.rain))*(.13+f*.87)*(1-.72*_),o.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12+m*.17-.46*c.rain)+")",o.drawImage(n.image,0,0,r,a),o.filter="none",o.globalAlpha=1),p>.1&&m<.8)for(let T=1;T<720;T++){const y=Math.sin(T*78.298)*5261.133;o.fillStyle="rgba(234,243,255,"+p*(1-m)*(.23+.65*(y-Math.floor(y)))+")",o.fillRect(T*271.147%r,Math.abs(Math.cos(T*31.181))*a*.449,T%7?1:1.74,T%7?1:1.74)}const x=v.clone().applyAxisAngle(new _e(0,1,0),-e.rotation.y),b=(Math.atan2(x.z,-x.x)/kr+1)%1*r,A=a*(.5-Math.asin(x.y)/Math.PI);o.globalAlpha=(1-m*.99)*(1-_)*ao(f+p+.1);for(const T of[b-r,b,b+r]){const y=o.createRadialGradient(T,A,1,T,A,p>.6?64:170);y.addColorStop(0,p>.6?"#f8faff":"#fff8da"),y.addColorStop(.11,p>.6?"#9abced87":"#ffdc867d"),y.addColorStop(1,p>.6?"#73a5fc00":"#ffab4700"),o.fillStyle=y,o.fillRect(T-180,A-180,360,360),o.fillStyle=p>.6?"#e1edff":"#fff7d9",o.beginPath(),o.ellipse(T,A,5.4/Math.max(.23,Math.hypot(v.x,v.z)),5.4,0,0,kr),o.fill()}o.globalAlpha=1,t.needsUpdate=!0,e.material.map=t}}function h1(e){const{altitude:n,cloud:t,day:i,gold:o,night:r,fog:a,rain:s,sun:c,heat:l}=e,d=n<-.09?-1:1,f=new _e(d*Math.cos(e.a),Math.max(.07,n*d),.145+.14*Math.cos(e.a)).normalize(),p=Ei(13623519,12569297,t).lerp(new ye(16758147),o*.75).lerp(new ye(2373199),1-i),m=Ei(15200255,15528442,t).lerp(new ye(16763301),o*.47).lerp(new ye(9547483),1-i),_=Ei(16047300,15391946,t).lerp(new ye(7834802),1-i),v=Ei(16774375,16747335,o).lerp(new ye(10865407),1-i),h=i*c*3.12*l+r*.32*(1-t*.79),u=.625+i*(.73+t*1.19-1.02*s-.2*o),M=Ei(16185847,14936303,t).lerp(new ye(16623477),o*.66).lerp(new ye(8560083),1-i).multiplyScalar(.16+i*(.91-.25*t-.22*s)*l);return{...e,dir:f,mist:p,hemi:u,power:h,tint:M,ambient:m,ground:_,sun:v,glow:Math.max(r,1-i),shadow:ao(h/2.4)}}function m1(e,n,t,i){const o=p1(n);let r="",a,s="";const c=Sn(96,96,(_,v,h)=>{const u=_.createRadialGradient(48,48,1,48,48,48);u.addColorStop(0,"#fffcef"),u.addColorStop(.14,"#ffde9ca1"),u.addColorStop(.38,"#ffae5d3b"),u.addColorStop(1,"#ff993300"),_.fillStyle=u,_.fillRect(0,0,v,h)}),l=Array.from({length:7},()=>{const _=new lt(new Mn(3.85,3.85),new Vt({map:c,transparent:!0,blending:Fo,depthWrite:!1}));return _.visible=!1,e.add(_),_}),d=new Dr(16759402,0,12,1.87),f=new Dr(16760692,0,11,1.78);i&&e.add(f,d);for(const _ of Fs)pt[_].onBeforeCompile=d1;const p=g1(i?u1(e):null);return(_,v,h,u,M)=>{const g=M?"ref":Math.floor(lo.minute)+lo.preset+lo.values.join("/"),x=g!==r||u!==s;if(x){r=g,s=u,a=h1(Wf(M?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:lo)),e.userData.weather=a,Object.assign(e.fog,Xf(a.fog,u)),e.fog.color.copy(a.mist),e.background.copy(a.mist),pt.far.color.copy(a.mist).multiplyScalar(1.23),pt.far.color.r*=1.24,pt.far.color.lerp(a.mist,.5),pt.far.color.multiplyScalar(1.02+.29*a.cloud*a.day);for(const b of Fs){const A=pt[b];A.isMeshBasicMaterial?A.color.copy(a.tint).multiplyScalar(.86):A.color.setRGB(.91,.91,1.13).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}pt.asphalt.roughness=1-.39*a.water,pt.asphalt.normalScale.setScalar(.57-.27*a.water),pt.asphalt.color.setScalar(1-.16*a.water),gn.water.value=a.water,gn.haze.value.copy(a.mist),pt.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.025+.58*a.glow),pt.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),pt.pools.opacity=a.glow*(i?.38:.68),pt.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),Vr.strength.value=a.wind}if(o(a),t(_.x,_.z,a,x),a.glow>.015){const b=[];for(const[A,T,y]of ta){const E=Math.hypot(A-_.x,T-_.z);E<58&&b.push({x:A,z:T,y:ft(A,T)+y,d:E})}b.sort((A,T)=>A.d-T.d);for(let A=0;A<l.length;A++){const T=l[A],y=b[A];if(T.visible=!!y,y&&(T.position.set(y.x,y.y-.066,y.z),T.quaternion.copy(v.quaternion),T.material.opacity=a.glow*.81*ao((58-y.d)/22)),A>1||!i)continue;const E=A===0?f:d;y?(E.position.set(y.x,y.y-.18,y.z),E.intensity=a.glow*(A?50:55)*ao((27-y.d)/7)):E.intensity=0}}else{f.intensity=d.intensity=0;for(const b of l)b.visible=!1}return gn.rainClock.value.set(h,a.rain),Vr.seconds.value=h,p(a,h,u,v),a}}function g1(e){const n=document.getElementById("weatherFX"),t=n.getContext("2d"),i=matchMedia("(prefers-reduced-motion:reduce)").matches,o=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,l,d,f)=>{if(e&&e(c,l,d,i),c.rain<=0){s||t.clearRect(0,0,n.width,n.height),s=!0,r=l+5,ja(c);return}const p=Math.min(d==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*p),_=Math.ceil(innerHeight*p);(n.width!==m||n.height!==_)&&(n.width=m,n.height=_),t.clearRect(0,0,m,_),s=!1;let v=!1;if(c.storm&&l>r&&(r=l+6+Math.random()*9,a=l,v=!0),c.storm&&!i&&l-a<.29&&(t.fillStyle="rgba(204,220,255,"+.19*(1-(l-a)/.29)+")",t.fillRect(0,0,m,_)),ja(c,v),e)return;const h=Math.min(o.length,(d==="Rendah"?344:d==="Sedang"?584:850)*(i?.52:1)*c.rain),u=c.wind*.47*(.85+.15*Math.sin(l*.56));t.lineCap="round";for(let g=0;g<3;g++){t.lineWidth=(.62+.35*g)*p,t.strokeStyle="rgba(209,227,243,"+(.16+g*.084)*(.68+c.day*.32)+")",t.beginPath();for(let x=g;x<h;x+=3){const[b,A,T,y]=o[x],E=.64+g*.63+.48*T,S=l*E+A,w=S%1,P=(b+u*S*_/(m+80)+Math.floor(S)*.431)%1*(m+80)-40,U=w*(_+60)-30,N=(5+5.4*g+7*y)*(c.rain*.57+.62)*p;t.moveTo(P,U),t.lineTo(P+u*N,U+N)}t.stroke()}const M=ao(.53+f.matrixWorld.elements[9]*f.projectionMatrix.elements[5]*.5);t.lineWidth=p,t.strokeStyle="rgba(218,231,242,.24)",t.beginPath();for(let g=0;g<h*.16;g++){const[x,b,A,T]=o[g],y=l*2.8+x,E=y%1;if(E>.57)continue;const S=_*(M+(1-M)*(.21+A*.79)),w=m*((b+Math.floor(y)*.192)%1);Math.abs(w-m*.5)<m*.084&&S<_*.91||(t.moveTo(w+E*12*A,S),t.ellipse(w,S,E*12*A,E*2.7*A,0,0,kr))}t.stroke()}}function _1(e,n){const t=(.87+.064*Math.cos(e*4.7+n*17.1))*(e===0?.51:e===1?.71:1);return[.81*t,.803*t,.764*t]}function v1(e){const{x:n,z:t,w:i,d:o,yaw:r}=e,a=new Ze(n,t,r);a.levelHouse(i,o,.4);const s=o/2,c=i/2,l=3.39,d=s-1.8;a.box(0,.2,0,i,.4,o,"#827769","cement",2),a.box(0,1.81,-.91,i,2.98,o-1.8,"#afa79a","cement",3),xt(a,0,.4,d+.02,i,2.94,!1,[.63,1.68,1.24]);const f=a.at(0,d+.08);f.box(0,1.55,0,1.28,2.32,.12,"#38251f");for(const u of[-1,1]){f.box(u*.517,1.56,.071,.096,2.22,.05,"#684135"),a.box(u*(c-.29),1.73,s-.16,.23,2.91,.23,"#60b08a");const M=a.at(u*c,-.91,u*Le/2);xt(M,0,.43,.012,o-1.82,2.87,!1,[1.67,1.64,1.53]),M.box(0,.54,.045,o-1.8,.24,.07,"#746d62");for(const g of[-1.85,-.42,.86,2.13])M.box(g,2.83,.061,.84,.28,.062,"#3d3b37")}const p=c+.45,m=s+.47,_=5.5;for(const u of[-1,1])a.face([-c,l,u*s],[c,l,u*s],[0,_,u*s],null,"#57bd96"),a.face([0,_,-m],[0,_,m],[u*p,l,m],[u*p,l,-m],"#ad8f7e","roof",[4,2]),a.rod([u*p,l,m],[0,_,m],.095,.09,"#544135",5);a.face([-p,2.91,m+.36],[p,2.91,m+.36],[p,3.47,d],[-p,3.47,d],"#7a6555"),a.box(0,2.89,m+.34,2*p,.13,.137,"#4b3729");const v=a.at(-i*.31,s+.03);v.box(0,1.64,0,i*.34,2.78,.15,"#8a8477");const h=i*.34;for(let u=0;u<12;u++){let M=-h/2,g=0;for(;M<h/2-.001;){const x=Math.min(h/2,M+(u%2&&g===0?.267:.534)),b=_1(u,g);v.face([M+.006,.267+u*.23,.082],[x-.006,.267+u*.23,.082],[x-.006,.484+u*.23,.082],[M+.006,.484+u*.23,.082],b,"solid"),M=x,g++}}v.box(0,.44,.099,h,.17,.085,"#786650","cement",1.6);for(const u of[-.76,.64])v.box(u,2.635,.112,.811,.303,.055,"#948e82"),v.box(u,2.636,.15,.693,.201,.032,"#30312a"),v.box(u,2.516,.167,.794,.041,.076,"#b4a995"),v.box(u,2.636,.17,.032,.21,.027,"#716f66");a.rod([-.3,3.36,s+.09],[-.3,5.31,s+.09],.068,.073,"#5cb88d");for(let u=-11;u<=11;u++)a.box(u*.63,2.864,m+.394,.048,.087,.39,"#655040");v.box(0,2.98,.08,i*.35,.14,.25,"#604c3c"),a.box(0,_,0,.24,.15,2*m,"#754f40")}function x1(){for(let o=0;o<7;o++){const r=-60.3+(o+.5)*16/7,a=(-44.3- -60.3)/7*1.008+.01,s=new Ze(we(r)-3.59,r,Le/2+Math.atan((we(r+1)-we(r-1))/2));s.box(0,.15,0,a,.56,.245,"#716e64","cement",1.5),xt(s,0,.005,.132,a,.43,!0,[.77,.81,.71]),s.box(0,.741,0,a,.67,.154,"#e8e7df"),s.box(0,1.083,0,a,.046,.19,"#d3d0be");for(const c of o===6?[-a/2,a/2]:[-a/2])s.box(c,.701,0,.275,1.37,.284,"#f1f0e9"),s.box(c,.183,.011,.29,.41,.29,"#8d897b","cement",1.6);s.block(0,0,a,.3,1.39);for(let c=0;c<9;c++){const l=-a/2+(c+.5)*a/9,d=.025+.046*(1+Math.cos(o*13+c*1.8));s.face([l-.14,.41,.151],[l+.14,.41,.151],[l+.16,.41+d,.152],[l-.135,.41+d*.7,.153],["#434a2f","#4e5437","#707052","#5d6045"],"leaf")}if(o===6){s.box(a/2,.26,.019,.293,.545,.3,"#938367","cement",1),s.box(a/2,1.395,.005,.294,.048,.302,"#ede9e2");for(const c of[-1,1])s.box(a/2+c*.102,.62,.155,.016,.211,.006,"#b7ad89")}}const t=new Ze(we(81.8)+3.53,81.8,Le/2-.148);for(let o=0;o<6;o++){const r=t.at(-4.1+1.64*o,0,Le);r.box(0,.27,0,1.65,.77,.27,"#676656","cement",1.6),xt(r,0,.005,.14,1.65,.647,!0,[.8,.87,.73]),r.box(0,.66,0,1.65,.046,.32,"#ada494"),r.block(0,0,1.65,.3,.68)}const i=t.at(-4.93,2.72,-Le/2);i.box(0,.26,0,5.8,.76,.32,"#777263","cement",2),xt(i,0,0,.17,5.79,.64,!0,[.89,.89,.83]),i.block(0,0,5.8,.34,.68);for(let o=0;o<4;o++)for(let r=0;r<19;r++){const a=Math.sin(o*7+r*2.14),s=-2.765+r*.299+.084*(o%2),c=.077+o*.159+.018*a;i.bulb(s,c,.156,.135+.014*a,.073+.009*a,.058,["#696655","#89836f","#63604e","#7f785e","#787762"][(r+3*o)%5])}i.box(0,.65,0,5.84,.047,.346,"#b0a68d","cement",.7)}const{sin:sn,cos:zr,PI:Vo}=Math;function Wc(e,n,t,i,o,r=0){const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[l,d]=a[c-1],[f,p]=a[c];e.rod([n,t+l*o,i],[n,t+f*o,i],d*o,p*o,Ee(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}e.rod([n,t+.86*o,i],[n,t+.87*o,i],.43*o,.003,"#392a20",16);for(let c=0;c<17;c++){const l=c*2.399+r,d=o*(.49+.72*c/16),f=o*(2.77-1.03*c/16+.24*sn(c*23)),p=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(_,v)=>{const h=v*o*Math.pow(Math.sin(Vo*_),.63)*.135,u=_*d;return[n+u*zr(l)-h*sn(l),t+.86*o+f*(_-.48*_*_)-.8*d*_**4+.27*Math.abs(h),i+u*sn(l)+h*zr(l)]};for(let _=0;_<5;_++)for(const v of[-1,1]){const h=_/5,u=(_+1)/5;e.face(m(h,0),m(u,0),m(u,v),m(h,v),[Ee(p,.55+h),Ee(p,.55+u),Ee(p,1.12+.48*u),Ee(p,1.02+.38*h)],"leaf")}}}function M1(){const e=Sn(512,512,(n,t,i)=>{const o=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=o[r],n.fillRect(0,0,t,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,t,2),n.fillRect(0,57,t,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=o[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*sn(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});yt("wrap",{map:e,emissiveMap:e})}function Bs(e,n,t,i,o,r,a){const s=[.48,.43,.38],c=(l,d)=>[n+(l-.5)*o,t+d*r,i+.019*sn(l*Vo)+.015*sn(d*Vo)];for(let l=0;l<3;l++){const d=l/3,f=(l+1)/3;e.face(c(d,0),c(f,0),c(f,1),c(d,1),s,"wrap",null,[[d,0],[f,0],[f,1],[d,1]].map(([p,m])=>[.003+.24*p,1-(a+.97-.94*m)/8]))}}function Gs(e,n,t,i,o,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let l=1;l<c.length;l++){const[d,f]=c[l-1],[p,m]=c[l];e.rod([n,t+r*d,i],[n,t+r*p,i],o*f,o*m,l>5?s:a,9)}e.rod([n,t+.21*r,i],[n,t+.59*r,i],o*1.023,o*1.023,"#e1ddbf",9),e.rod([n,t+.28*r,i],[n,t+.44*r,i],o*1.032,o*1.032,s,9),e.rod([n,t+r,i],[n,t+r+.002,i],o*.47,3e-4,s,9)}function S1(e){M1(),Qh("tokoBanner",[],"#952738","#c05e62",4.7,(o,r,a)=>{o.fillStyle="#b64e55",o.fillRect(0,0,r,.095*a),o.fillStyle="#82253a",o.fillRect(0,.79*a,r,.21*a),o.fillStyle="#e3c5a2",o.fillRect(.09*r,.165*a,.214*r,.547*a),o.fillStyle="#f7e8d2",o.beginPath(),o.moveTo(.56*r,.16*a),o.lineTo(.985*r,.16*a),o.lineTo(.985*r,.746*a),o.lineTo(.603*r,.746*a),o.fill(),o.font="bold "+Math.round(a*.32)+"px sans-serif",o.fillStyle="#382938",o.fillText("TOKO GP",r*.786,a*.437,r*.34),o.fillStyle="#fff1c4",o.fillRect(0,.03*a,r,.026*a)});for(let o=0;o<32;o++){const r=f=>[-2.013+4.066*f,3.155-.051*sn(f*Vo),5.185+.024*sn(f*24)],a=o/32,s=(o+1)/32,c=r(a),l=r(s),d=f=>[f[0],f[1]-.818,f[2]+.078];e.face(d(c),d(l),l,c,"#ffffff","tokoBanner",null,[[a,0],[s,0],[s,1],[a,1]])}for(const o of[-1,1])e.rod([2.02*o,3.16,5.185],[2.12*o,3.35,5.12],.011,.011,"#574e40",4),e.rod([2.58*o,.23,4.74],[2.58*o,3.31,4.74],.045,.048,"#473f36",12),e.rod([2.58*o,2.01,4.74],[2.58*o,3.22,5.12],.019,.022,"#3d3631"),Wc(e,o*2.21,.232,3.77,.395,o+1);const n=e.at(2.31,4.37);n.box(0,4.19,0,1.436,.929,.033,"#326579");for(const o of[3.79,4.59])n.box(0,o,.027,1.32,.03,.013,"#e8e4cd");for(const o of[-1,1])n.box(.672*o,4.19,.025,.018,.81,.012,"#cbdacc");for(let o=0;o<4;o++)for(let r=0;r<12;r++){const a=.038+.033*(1+sn(o+r*19.8))*.5;n.box(-.57+r*.103,4.45-.16*o,.03,a,.084-.011*o,.017,o<2?"#c5d5ce":"#92b2b2")}n.box(0,4.18,.029,1.307,.029,.016,"#b3c6c5"),n.box(0,3.852,.029,1.255,.057,.016,"#789da7");for(let o=0;o<4;o++)for(let r=0;r<9;r++)Bs(e,-1.99+r*.206,.641+.49*o,2.346,.181,.218+.06*(.5+.5*sn(r+o)),(o*3+r)%8);for(let o=0;o<6;o++)for(let r=0;r<7;r++)Bs(e,-1.89+o*.154,2.61-r*.145+.011*sn(o*2),3.91+.04*sn(r*.48+o),.147,.141,(o+1)%8);for(let o=0;o<11;o++)Gs(e,.31+o*.135,1.385,3.17,.051,.28+.06*zr(o),["#6a913f","#824b21","#6fadb4"][o%3],["#933723","#247867","#b87922"][o%3]),e.box(.27+o*.15,.806,3.51,.136,.9,.038,o%2?"#92633d":"#724b32");for(let o=0;o<3;o++)Gs(e,-1.61+o*.349,.245,3.38,.152,.53,"#47819a","#2f526c");xt(e,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let o=0;o<cn.steps;o++){const r=e.at(.14,4.06+(o+.5)*cn.tread);r.level=cn.floor-(o+1)*cn.rise-.136,r.box(0,.068,0,3.26,.136,.295,[1.43,1.32,1.19],"cement",1.52),r.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const t=e.at(0,0);for(const o of[-1,1])t.box(o*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);e.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),e.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),ta.push([...e.xz(.35,4.48),e.level+2.08-.45]);const i=e.at(.23,5.81);i.level=void 0,i.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function E1(){const e=new Ze(cn.x,cn.z,cn.yaw);e.level=cn.floor-.24,e.block(0,-.55,5.56,6.94,4.4),e.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),e.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const n of[-1,1]){const t=e.at(n*2.76,-.5,n*Math.PI/2);for(let i=0;i<4;i++){t.box(-3+i*2,2.08,.025,.115,3.89,.078,"#adada7");for(let o=0;o<4;o++)t.box(-2.64+i*2+o*.22,3.39,.032,.12,.145,.08,"#565651")}xt(t,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),t.box(0,.43,.034,7,.54,.08,"#8d8779"),t.box(0,3.81,.034,7,.105,.08,"#a19b90")}e.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const n of[-1,1]){e.box(n*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),e.block(n*2.6,4.75,.12,.12,3.22),e.box(n*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let t=0;t<8;t++)e.box(n*(2.41-.054*t),1.75,3.94,.036,3,.06,"#54504d")}for(let n=0;n<4;n++){e.box(-1.17,.61+.49*n,2.22,1.94,.05,.46,"#84624a");for(let t=0;t<9;t++)e.box(-1.99+t*.206,.763+.49*n,2.25,.154,.235+.07*Math.sin(t+n),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(t+3*n)%5])}e.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),e.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),e.box(0,4,0,5.85,.18,8.31,"#7e8081"),e.box(0,3.88,4.02,5.74,1.19,.24,"#9396a1"),e.box(0,3.913,4.156,5.69,1.072,.032,"#a0a4af"),e.box(-2.71,2.134,4.256,.515,4.32,.186,"#b9b9b5","cement",2);for(let n=0;n<22;n++){const t=-2.71+.257*n;e.box(t,3.343,5.159,.223,.067,.09,n%2?"#716e64":"#78766c")}for(let n=0;n<8;n++)e.box(-2.26+n*.644,3.229,4.616,.039,.043,1.059,"#443e38");e.box(0,3.217,5.151,5.731,.071,.076,"#544e46"),e.face([2.52,3.159,5.092],[2.57,3.13,4.133],[2.561,1.768,4.177],null,"#736d6a","solid"),e.rod([2.52,3.159,5.092],[2.561,1.768,4.177],.021,.021,"#a4776e"),e.box(2.284,3.35,4.361,.958,.445,.045,"#717e54"),e.box(2.284,3.35,4.395,.872,.323,.014,"#bcbf93"),e.box(0,4.51,4.02,5.92,.105,.35,"#575c60"),e.box(0,3.35,4.175,5.87,.096,.15,"#383939");for(const n of[-2.66,2.66])e.box(n,2.31,4.16,.144,4.36,.17,"#626569");e.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let n=0;n<26;n++)e.box(-2.84+n*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");e.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),S1(e),e.rod([2.51,4.4,4.05],[3.43,4.84,4.52],.023,.023,"#454644"),e.rod([3.43,4.84,4.52],[3.47,4.71,4.53],.02,.021,"#454644"),e.rod([3.47,4.755,4.53],[3.47,4.646,4.53],.071,.169,"#434745",12),e.bulb(3.47,4.631,4.53,.098,.057,.097,"#dbd6bd","bulbs"),e.ao(0,3.65,5.48,.72,.244)}function Mo(e,n,t,i){const o=Math.ceil((n-e)/2.1);for(let r=0;r<o;r++){const a=e+(n-e)*r/o,s=e+(n-e)*(r+1)/o,c=(a+s)/2,l=we(s)-we(a),d=new Ze(we(c)+t*3.03,c,Math.PI/2+Math.atan2(l,s-a)),f=Math.hypot(l,s-a)+.012,p=.65;d.box(0,p/2,0,f,p,.27,"#77786e","cement",1.8),xt(d,0,0,-t*.141,f,p,!0,[.82,.85,.84]),d.box(0,p+.035,0,f,.07,.33,"#c0b8a6"),d.block(0,0,f,.27,p)}}function T1(){const e=new Ze(70,-464.6,-.096),n="#d5ddbe",t="#47765a",i="#767362";for(let o=-17;o<6;o++)e.ground(0,o*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const o of[-1,1]){const r=o*2.79;e.block(r,0,.88,.84,4.51),e.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){e.box(r,a,0,.89,1.4,.88,i,"cement",1.6);for(let s=0;s<8;s++)e.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}e.box(r,2.22,.405,.16,1.08,.05,t),e.box(5.84*o,.31,0,5.36,.62,.32,t),e.box(5.84*o,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)e.box(o*(3.33+a*.45),.82,0,.26,.51,.21,n);e.block(5.84*o,0,5.36,.34,1.18);for(let a=0;a<7;a++)e.box(o*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])e.box(o*1.92,a,0,.82,.049,.07,"#302f2e");e.block(o*1.92,0,.83,.08,1.7)}e.box(0,4.51,0,6.73,.24,1.02,t),e.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let o=0;o<40;o++)e.box(-3.47+o*.178,4.92,0,.14,.18,1.5,"#434640");e.box(5.4,1.82,0,3.29,1.1,.16,t),e.box(5.4,2.42,0,3.46,.13,.32,"#426047"),e.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),e.block(-5.46,-8.74,14.36,2.84,4);for(let o=0;o<6;o++){const r=-11.7+o*2.39;e.box(r,1.99,-5.91,.19,3.98,.21,t),Xn(e,r+.78,1.02,-7.29,1.36,1.83,1)}e.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),e.box(-5.5,3.96,-5.56,15,.2,.2,t)}function b1(){E1(),A1()}function A1(){x1(),Mo(-210,-195,-1),Mo(-208,-194,1),Mo(-330,-309,-1),Mo(98,117,1),T1()}function Xc(e){if(!e.outline)return!1;const n=e.points.map(([f,p])=>[f-e.x,p-e.z]);Kf(n)<0&&n.reverse();const t=new Ze(e.x,e.z),i=3.32+.147*(e.id%4),o=.32;t.level=Math.max(...e.points.map(([f,p])=>ft(f,p)))-.126;const r=Ee(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][e.id%5],1.281),a=n.map(([f,p],m)=>{const[_,v]=n[(m+1)%n.length],h=Math.hypot(_-f,v-p),u=t.at((f+_)*.5,(p+v)*.5,Math.atan2(v-p,f-_)),M=h<2.1?1e5:Ut(...u.xz(0,1.64))-.105*Math.min(h,13);return{q:u,L:h,score:M}}),s=a.reduce((f,p)=>p.score<f.score?p:f);for(const f of a){const{q:p,L:m}=f;xt(p,0,0,0,m,o,!0,[.89,.88,.79]),xt(p,0,o,0,m,i-o,!1,r),p.box(0,i-.08,.064,m+.12,.172,.246,"#674937");const _=Math.floor(m/2.64)||1;if(!(m<1.63))for(let v=0;v<_;v++){const h=m*((v+.5)/_-.5),u=f===s&&v===Math.floor(_/2);if(!u&&f!==s&&v%2===1)continue;const M=Math.min(1.488,m/_-.416),g=u?2.309:1.438,x=u?o:o+.728;p.box(h,x+g/2,.022,M+.115,g+.13,.074,"#714e3b"),Xn(p,h,x,.064,M,g,u?0:1),u&&(p.face([h-1.017,2.789,.71],[h+1.017,2.789,.71],[h+1.017,3.142,0],[h-1.017,3.142,0],"#bd9480","roof",[.71,.33]),p.box(h,2.75,.683,2.047,.076,.108,"#735340"))}}const c=Yf.triangulateShape(n.map(([f,p])=>new Dt(f,p)),[]),l=Math.max(5,Math.min(13,Math.ceil(Math.max(e.w,e.d)/1.9))),d=["#c3a790","#bd9183","#ddc0aa","#cda190"][e.id%4];for(const[f,p,m]of c){let M=function(g,x,b){t.face(g,x,b,null,d,"roof",null,[g,x,b].map(([A,,T])=>[A/3.63,T/3.63]))};const _=n[f],v=n[p],h=n[m],u=[];for(let g=0;g<=l;g++){const x=[];for(let b=0;b<=l-g;b++){const A=(_[0]*(l-g-b)+v[0]*g+h[0]*b)/l,T=(_[1]*(l-g-b)+v[1]*g+h[1]*b)/l,y=Math.min(3.65,Math.abs(qf(n,A,T))*.534);x.push([A,i+y,T])}u.push(x)}for(let g=0;g<l;g++)for(let x=0;x<l-g;x++){const b=u[g],A=u[g+1];M(b[x],b[x+1],A[x]),x<l-g-1&&M(A[x],b[x+1],A[x+1])}}return!0}const mi="#65412c",R1="#989588",w1="#f0e8d2";function Ni(e,n,t,i,o,r){e.box(0,i/2,0,n+.09,i,t+.09,"#868071","cement",1.6),e.box(0,(o+i)/2,0,n,o-i,t,r);for(const[a,s,c]of[[0,t/2,n],[Le,t/2,n],[Le/2,n/2,t],[-Le/2,n/2,t]]){const l=e.at(0,0,a);xt(l,0,i,s+.012,c,o-i,!1,Ee(r,1.48)),xt(l,0,0,s+.058,c+.08,i,!0,[.93,.88,.81])}}function _n(e,n,t,i,o,r,a=1,s=mi,c=!1){e.box(n,i+r/2,t+.038,o+.13,r+.13,.088,s);const l=o/a;for(let d=0;d<a;d++){const f=n+l*(d+.5-a/2);e.box(f,i+r/2,t+.085,l-.052,r,.031,"#252425"),c?Xn(e,f,i+.018,t+.104,l-.06,r-.29,0,[.91,.73,.62]):(e.box(f,i+.435*r,t+.105,l-.098,.81*r,.024,"#34413e"),e.box(f,i+.445*r,t+.121,l-.062,.036,.029,s),e.box(f,i+.81*r,t+.126,l-.09,.027,.02,"#887a61")),e.box(f,i+r-.236,t+.122,l,.056,.056,s),e.box(f,i+r-.118,t+.124,.03,.214,.023,s)}e.box(n,i-.042,t+.109,o+.21,.074,.18,s)}function zo(e,n,t,i,o,r,a="#bda392",s=0,c=0){const l=-n/2,d=n/2,f=i+o,p=t/2+.52;for(const m of[-1,1]){const _=m<0?l:d,v=i-(m>0?c:0),h=_+.46*m,u=v-(f-v)*.46/Math.abs(_-s),M=p*m;e.face([h,u,M],[h,u,-M],[s,f,-M],[s,f,M],Ee(a,1.29),"roof",[2*p/3.6,Math.hypot(s-h,f-u)/3.6]),e.box(h,u-.075,0,.095,.17,p*2+.05,"#50372b");for(const x of[-p,p])e.rod([h,u-.04,x],[s,f-.04,x],.102,.102,mi,6),e.rod([h,u+.04,x],[s,f+.04,x],.05,.064,"#986047",7);const g=e.at(0,m*t/2,m<0?Le:0);g.face([m*l,i-c,0],[m*d,i-c,0],[s*m,f,0],null,r),c&&g.face([m*l,i-c,0],[s*m,f,0],[m*l,i,0],null,r),e.box(0,i-c-.015,m*t/2,n,.115,.11,mi)}e.rod([s,f,-p-.11],[s,f,p+.11],.112,.112,"#995338",8)}function Wo(e,n,t,i,o,r,a,s=!0){const c=e.at(n,t),l=o/2,d=r+a;c.face([-l,r,i],[l,r,i],[l,d,0],[-l,d,0],s?R1:"#d4ad99",s?"solid":"roof",[o/3.1,i/3.1]),c.box(0,r-.064,i,o+.06,.123,.097,s?"#898578":"#764533");const f=Math.ceil(o/(s?.135:.44));for(let p=0;p<=f;p++){const m=o*(p/f-.5),_=s?.006:-.094;c.rod([m,d+_,0],[m,r+_,i],s?.017:.05,s?.017:.05,s?"#b5b3a9":mi,4)}c.box(0,r-.128,i-.49,o-.15,.145,.102,"#514436")}function Xo(e,n,t,i,o,r=.19,a=w1){e.box(n,(o+i)/2,t,r,o-i,r,a);for(const[s,c,l]of[[i+.17,.34,.095],[i+.368,.056,.123],[o-.169,.162,.062],[o-.058,.057,.138]])e.box(n,s,t,r+l,c,r+l,a)}function C1(e,n,t,i){const a=t/2,s=2.14,c=a-s,l=e.at(0,-s/2);Ni(l,n,t-s,.36,3.58,"#e2c597"),i(l,3.58,n,t-s,1.95,"#b29582");const d=e.at(-n/2,-s/2,-Le/2),f=t-s;d.box(0,.36+.2,.034,f,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const _=(m+.5)/77-.5;d.box(f*_,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])_n(d,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])_n(e,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,mi,m===-1.05);e.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),e.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),e.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),e.block(-n/2+.91,a+.207,1.871,.404,.144),e.block(-.97,a+.22,1.83,.423,.18);const p=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,_]of p.entries()){if(Xo(e,_,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const v=(_+p[m-1])/2,h=_-p[m-1];e.box(v,.36+.378,a-.12,h,.756,.18,"#e6dfcc"),e.box(v,.36+.78,a-.12,h,.088,.218,"#9b8064")}e.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),e.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),Wo(e,0,c-.035,2.79,n+1.06,3.05,.51)}function y1(e,n,t){const i=t/2,o=.29,r=-.89,a=i-1.43,s=n-1.72,c=e.at(.86,(a+r)/2);Ni(c,s,a-r,o,3.03,"#c14d36");const l=e.at(.86,a);zo(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),l.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let p=0;p<8;p++)l.box(-.98,3.76+p*.145,.047,5.1-.45*p,.052,.058,"#785636");for(const[p,m,_,v]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])l.rod([p,m,.102],[_,v,.102],.055,.055,"#c19665",4);l.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),_n(l,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),_n(l,.42,.018,o+.033,1.02,2.31,1,"#824526",!0),_n(l,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const p of[-3.69,1.491,3.691])l.box(p,1.681,.031,.075,2.719,.089,"#8e3c29");l.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),l.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),l.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const p of[-3.556,1.37])Xo(l,p,1.283,o,2.777,.181,"#f6ebd8");Wo(l,-1.062,-.083,1.97,6.011,2.883,.543,!1);const d=e.at(-.156,(r-i)/2);Ni(d,n-.312,i+r,.203,3.058,"#e3ab86"),zo(d,n-.312,i+r,3.058,1.69,"#b66f53");const f=d.at(0,(i+r)/2);_n(f,-3.81,.015,.91,1.31,1.52,2,"#964333"),_n(f,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),Wo(f,-2.78,0,1.41,4.23,2.694,.358),Xo(f,-4.18,1.04,.205,2.65,.125),f.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),f.block(-3.55,.566,1.89,1.196,.214);for(const p of[2.89,4.53])l.rod([p,0,4.15],[p+.065,2.25,4.15],.041,.029,mi),l.block(p,4.15,.08,.08,2.25);l.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function P1(e,n,t){const o=n-2.38,r=t/2,a=3.52,s=e.at(2.38/2,0);Ni(s,o,t,.44,a,"#b7694a"),zo(s.at(0,0,Le/2),t,o,a,2.49,"#ac5e40","#b6937e");const c=s.at(o/2,0,Le/2);for(let d=0;d<55;d++){const f=.47+d*.099,p=Math.min(t,Math.max(0,(6-f)/2.49*t));c.box(0,f,.025,p,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const _=m*.891+d%2*.448;Math.abs(_)<p/2&&c.box(_,f+.045,.027,.012,.089,.009,"#a57e61")}}for(const d of[-5.738,-2.69,.34,3.326,5.738])c.box(d,1.82,.06,.145,3.64,.162,"#a29683");for(const d of[.98,3.96])_n(c,d,.061,1.491,.78,1.196,1,"#6d513b");xt(s,0,.44,r+.032,o,a-.44,!1,[1.48,1.21,.85]);for(let d=-3.43;d<3.8;d+=.66)s.box(d,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const d of[-2.03,-.27])s.box(d,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),_n(s,2.05,r+.041,1.131,1.609,1.532,2);const l=e.at(-o/2,-.4);Ni(l,2.38,t-.8,.313,3.071,"#d5b995"),zo(l.at(0,0,Le/2),t-.8,2.38,3.071,1.823,"#b88963"),_n(l,0,r-.4,.985,1.31,1.47,2)}function L1(e,n,t,i,o=!1){const r=o?1.707:2.321,a=t/2,s=a-r,c=o?3.89:3.348,l=.29,d=e.at(0,-r/2);Ni(d,n,t-r,l,c,o?"#faf6e8":"#b2d7bd"),i(d,c,n,t-r,o?2.311:2.14,o?"#cba893":"#a28a78"),e.box(0,l/2,a-r/2,n,l,r,"#898277");for(let f=-2;f<=2;f++){const p=f*n/5;f===0?e.box(0,l+1.154,s+.039,1.049,2.31,.106,"#352e29"):(_n(e,p,s,.914,1.223,1.59,2,mi),e.box(p,.642,a-.144,n/5,.701,.153,o?"#ccc9b6":"#88877d"),e.box(p,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let f=0;f<6;f++)Xo(e,(f/5-.5)*(n-.223),a-.147,l,2.843,.132);Wo(e,0,s-.03,r+.573,n+.904,2.943,.485,!o)}function U1(e,n){if(![12,14,15,16,28].includes(e.id))return!1;const t=new Ze(e.x,e.z,e.yaw);return t.levelHouse(e.w,e.d,.29),t.ao(0,0,e.w*1.32,e.d*1.24),e.id===28?C1(t,e.w,e.d,n):e.id===14?y1(t,e.w,e.d):e.id===15?P1(t,e.w,e.d):L1(t,e.w,e.d,n,e.id===12),!0}const Hs="#c7bca8",D1="#78412b",Kc=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function Wr(e,n,t,i,o,r,a=!1){const s=t/2+.55,c=i/2+.56,l=[-s,n,c],d=[s,n,c],f=[s,n,-c],p=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),_=[-m,n+o,0],v=[m,n+o,0],h=2*s/3.7,u=2*c/3.7,M=(s-m)/3.7,g=Math.hypot(c,o)/3.7,x=Math.hypot(s-m,o)/3.7,b=Ee(r,1.35);if(e.face(l,d,v,_,b,"roof",null,[[0,0],[h,0],[h-M,g],[M,g]]),e.face(f,p,_,v,b,"roof",null,[[0,0],[h,0],[h-M,g],[M,g]]),e.face(d,f,v,null,b,"roof",null,[[0,0],[u,0],[u/2,x]]),e.face(p,l,_,null,b,"roof",null,[[0,0],[u,0],[u/2,x]]),a){e.box(0,n-.095,0,s*2,.2,c*2,Hs);return}for(const[A,T]of[[l,_],[d,v],[f,v],[p,_],[_,v]])e.rod(A,T,.099,.098,"#854e3e");e.box(0,n-.102,0,s*2,.205,c*2,"#714630"),e.box(0,n-.09,0,s*2+.04,.085,c*2+.04,Hs)}function ks(e,n,t,i,o,r,a){e.box(n,t,i+.027,o+.13,r+.14,.13,"#574233"),Xn(e,n,t-r/2,i+.103,o,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])e.box(n+s*(o/2+.017),t,i+.1,.065,r+.08,.083,a);e.box(n,t-r/2-.064,i+.112,o+.28,.098,.23,"#b3a698"),e.box(n,t+r/2+.056,i+.083,o+.18,.08,.157,a)}function I1(e){if(e.osm==851182190)return v1(e);if(U1(e,Wr)||Xc(e))return;const{x:n,z:t,yaw:i,w:o,d:r,id:a}=e,s=new Ze(n,t,i),c=jf.includes(a),l=r/2,d=Et(n,t)<51,f=z(.19,.47),p=f+(c?3.48:z(2.83,3.47)),m=Math.min(r*.25,z(1.24,2.13)),_=l-m;s.levelHouse(o,r,f);const v=c?"#edcc92":Xt(Kc),h=c?"#447260":Xt([D1,"#5b473c","#876348","#607772","#4c564a"]),u=Ee(v,1.17);s.box(0,(p+f)/2-.059,-m/2,o,p-f-.08,r-m,"#bdb4a1"),s.box(0,f/2,0,o+.27,f,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,f-.045,0,o+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,o*1.6,r*1.5);const M=p-.18;xt(s,0,f,_+.014,o,M-f,!1,Ee(u,.68)),f>.3&&xt(s,0,0,l+.104,o+.245,f-.098,!0);const g=s.at(0,-l,Le);xt(g,0,f,.014,o,M-f,!1,u);for(const T of[-1,1]){const y=s.at(T*o/2,-m/2,T*Le/2);if(xt(y,0,f,.014,r-m,M-f,!1,u),d&&xt(y,T*-m/2,0,.14,r+.185,f-.088,!0),d||r>13)for(const E of[-1,1])ks(y,E*(r-m)*.226,f+1.585,.021,1.47,1.53,h);a%2===0&&y.box(0,f+.19,.027,r-m,.38,.056,"#807465")}if(Wr(s,p,o,r,Math.min(3.28,Math.min(o,r)*z(.21,.32)),Xt(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),Et(n,t)>112)return;const x=Math.max(2,Math.round(o/3.5)),b=c?"#538471":Xt(["#dad1bc","#a6987c","#d7c8b0","#786459"]),A=c?"#4e8065":"#877461";for(let T=0;T<=x;T++){const y=(o-.45)*(T/x-.5);if(a%3!==2)for(const[S,w,P,U]of[[f+.66,f+.81,.146,.106],[f+.81,p-.45,.106,.092],[p-.45,p-.37,.092,.133],[p-.37,p-.29,.134,.14]])s.rod([y,S,l-.16],[y,w,l-.16],P,U,b,14);else s.box(y,(f+p)/2-.08,l-.16,.2,p-f-.09,.22,b);if(s.box(y,f+.34,l-.16,.28,.68,.3,A),s.box(y,f+.697,l-.16,.32,.095,.36,"#d7c9b4"),s.box(y,p-.36,l-.16,.28,.24,.34,h),d&&T!==0&&(T+a)%2===0&&Wc(s,y-.49,f+.02,l-.47,.365,a%4),T===x)continue;const E=(o-.45)*((T+.5)/x-.5);if(d){const S=p-.52;if(S-.165>f+2.45){s.box(E,S,_+.03,1.28,.235,.063,"#3a322a");for(let w=-1;w<=1;w++)s.box(E,S+.082*w,_+.074,1.32,.039,.08,h)}}if(T===Math.floor(x/2)||c&&T%2===1){s.box(E,f+1.225,_+.044,1.67,2.45,.151,"#514339"),Xn(s,E,f+.01,_+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const w of[-1,1])s.box(E+w*.124,f+1.14,_+.154,.032,.188,.056,"#af9155");if(d){const w=l-.7;s.rod([E,p-.16,w],[E,p-.47,w],.014,.014,"#39382e",5),s.rod([E,p-.55,w],[E,p-.43,w],.179,.046,"#475142",10),s.bulb(E,p-.574,w,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(E,_+.48,1.03,.55,"#8e643d","solid",f+.023);for(const P of[-1,1])s.ground(E+.39*P,_+.48,.041,.54,"#443927","solid",f+.027)}const S=Math.max(1,Math.ceil(f/.18)-1);for(let w=1;w<=S;w++){const P=f*(1-w/(S+1));s.box(E,P/2,l+.12+w*.274,2.06,P,.287,[1.08,1.06,1.02],"cement",1.55),s.box(E,P-.016,l+.134+w*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(E,l+.23+S*.138,2.09,.29*S+.16,f)}else if(ks(s,E,f+1.54,_+.02,Math.min(o/x-.6,2.04),1.66,h),d&&T%2===0){const S=f+.021,w=l-.52;for(const P of[-1,1]){const U=E+P*.59,N=w,I=s.at(U,N,.14*T),O=P===-1?"#9a5540":"#77543a";I.rod([0,S,0],[0,S+.247,0],.109,.163,O,9),I.rod([0,S+.212,0],[0,S+.26,0],.177,.177,"#b56f4d",9),I.bulb(0,S+.24,0,.16,.039,.16,"#332e20","solid",0);const H=.59+.126*Math.sin(T+a+P);for(let B=0;B<3;B++)I.at(0,0,B*Le/3).face([-H*.66,S+.15,0],[H*.66,S+.15,0],[H*.66,S+.15+H,.035],[-H*.66,S+.15+H,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(d){s.box(0,p-.29,l-.13,o+.14,.22,.25,A);for(let y=-o/2;y<o/2;y+=.53)s.box(y,p-.235,l-m/2,.082,.124,m+.81,"#5d4b3a");const T=s.at(0,l+.4);T.rod([-o/2-.54,p-.133,0],[o/2+.56,p-.133,0],.054,.054,"#746d62"),T.rod([o/2-.15,0,-.51],[o/2-.15,p-.13,0],.051,.051,"#7a756e")}c||s.ground(0,l+1.37,o+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function Vs(e,n,t,i,o,r=!1){const a=new Ze(e,n,t);a.box(0,o/2-.03,0,i,o+.06,.32,"#6e695d");for(const s of[0,Le])xt(a.at(0,0,s),0,0,.166,i,o,!0,[.916,.978,.93]);for(const s of[-1,1])xt(a.at(s*(i/2+.003),0,s*Le/2),0,0,0,.324,o,!0,[.82,.865,.87]);r&&a.box(0,o,0,i+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,i,.326,o+.04)}function N1(){const e=-Math.atan2(19.354,111.79);Vs(-3.156,Qe(-3.156)+2.087,e,17.605,.473);for(let o=0;o<127;o++){const r=z(-11.34,5.44),a=z(.043,.111);De.bulb(r,z(.043,.427),Qe(r)+1.94,a*1.27,a,.087,Xt(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}Vs(-21.98,Qe(-21.98)-2.93,e,11.53,.52,!0);const n=Le/2-.132;for(const o of[-101])for(const r of o===-101?[1,-1]:[1]){const a=new Ze(we(o)-2.547*r,o,n),s=o===-101?2.18:1.71;a.level=$a(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[o,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-o)/1.34);for(let s=0;s<a;s++){const c=o+(s+.5)/a*(r-o),l=we(c)-3.18,d=Le/2-Math.atan((we(c-.56)-we(c+.56))/1.12),f=new Ze(l,c,d),p=(c<0?.917:.55)+z(-.018,.021),m=(r-o)*1.015/a;f.level=$a(l,c),f.box(0,p/2,0,m,p,.372,"#79694e"),xt(f,0,0,.194,m,p,!0,[.99,.931,.779]);for(let _=0;_<9;_++)f.bulb(z(-.57,.57),z(.085,p-.061),.17,z(.093,.173),z(.071,.121),.081,Xt(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);f.block(0,0,m,.401,p)}}for(let o=0;o<102;o++){const r=-14.6+.197*o;if(r>0)continue;const a=new Ze(r,Qe(r)-2.369,e);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),o%3===0&&a.bulb(0,.038,z(-.29,.27),.089,.057,.071,"#6e654c")}const t=new Ze(-.594,-26.62,-.116);for(let o=0;o<40;o++){const r=(o-19.5)*.465;t.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let o=0;o<36;o++){const r=26.004+.38*o,a=we(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+z(-.24,.24)),s=r<32?21.93:14.23,c=new Ze((s+a)/2,r),l=(s-a)/2;c.face([-l,.016,-.19],[l,.016,-.19],[l,.016,.19],[-l,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[o,r]of[[9.38,10.26],[21.28,9.85]])new Ze(13.73,o,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const i=new Ze(-13.69,Qe(-13.69)+2.43,e);for(const o of[-1.41,1.41])i.box(o,1.06,0,.38,2.12,.38,"#965338"),i.box(o,2.075,0,.54,.139,.52,"#815034"),i.box(o,2.207,0,.47,.135,.47,"#c99771"),i.block(o,0,.41,.41,2.3)}function O1(){const e=new Ze(-36,Qe(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let t=0;t<12;t++){if(t===5)continue;const i=(t-5.5)*3.18;e.box(i,.31,0,3.18,.62,.19,"#777c70"),e.box(i,.807,0,3.18,.38,.169,n[t%5]),e.box(i,1.03,0,3.22,.07,.213,"#72795a"),e.box(i-1.54,.556,0,.175,1.11,.257,"#977155"),e.block(i,0,3.18,.18,1.08)}}function F1(e=B1){Mc.slice(Sc).forEach(e)}function B1(e){{if(Xc(e))return;const{x:n,z:t,w:i,d:o,yaw:r,id:a}=e,s=new Ze(n,t,r),c=z(.16,.5),l=c+z(2.95,3.62),d=o/2,f=Math.min(o*.23,1.38),p=d-f;s.levelHouse(i,o,c);const m=Ee(Xt(Kc),1.04);s.box(0,c/2,0,i+.19,c,o+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,i*1.52,o*1.5),xt(s,0,c,p,i,l-c,!1,Ee(m,.74)),xt(s.at(0,0,Le),0,c,d,i,l-c,!1,m),Xn(s,0,c,p+.023,Math.min(1.55,i*.45),2.36,0);for(const _ of[-1,1]){const v=s.at(_*i/2,-f/2,_*Le/2);xt(v,0,c,0,o-f,l-c,!1,m),o>4.5&&Xn(v,0,c+.71,.026,1.48,1.49,1),i>5.5&&Xn(s,_*i*.304,c+.71,p+.027,Math.min(1.85,i*.236),1.49,1),s.box(_*(i/2-.21),l/2,d-.14,.19,l,.19,a%3===0?"#8e7250":"#e8ddc2")}Wr(s,l,i,o,Math.min(3.18,Math.min(i,o)*z(.21,.35)),Xt(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function G1(e=I1){Mc.slice(0,Sc).forEach(e),O1(),N1(),b1()}function H1(){const e=[[-145,-111,-81,-44.1,-18,18,42,66,96,120,143].map(n=>[we(n)-(n===-44.1?3.48:2.87),n]),[-117,-93,-63,-39].map(n=>[n,Qe(n)+2.37])];for(const n of e)n.forEach(([t,i],o)=>{const r=new Ze(t,i);if(r.post(0,0,i===-44.1?.09:.13,7.42,i===-44.1?"#373937":"#756f63",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),i!==-44.1&&r.box(0,5.41,0,.38,.42,.33,"#5a5851"),Math.abs(i)>100)for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===e[1];if(i===-44.1){r.box(.095,2.72,.089,.31,.473,.135,"#cbcabe"),r.box(.095,2.962,.1,.34,.036,.16,"#a4a393");for(const c of[2.54,2.88,3.36])r.rod([0,c,0],[0,c+.036,0],.105,.105,"#949684",9);for(const c of[2.57,2.71,2.85])r.box(.098,c,.159,.036,.036,.016,"#303b35");const s=[[.14,2.95,.108],[.2,3.12,.102],[.18,3.25,.09],[.1,3.43,.03],[.086,5.51,.02]];for(let c=1;c<s.length;c++)r.rod(s[c-1],s[c],.013,.013,"#373832",5)}if(o%2===1&&i!==-44.1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),ea(s,1.852,0,c+.401)}if(o)for(let s=0;s<4;s++){const c=(s-1.5)*.264,l=s<3?7.03:5.43;r.box(c,l,0,.085,.196,.093,"#362f2e");const[d,f]=n[o-1];let p;const m=ft(d+c,f),_=ft(t+c,i),v=Math.hypot(t-d,i-f),h=Math.ceil(v/2);for(let u=0;u<=h;u++){const M=u/h,g=d+(t-d)*M+c,x=f+(i-f)*M,b=Math.min(.97,v*(s===3?.023:.014))*(1+.05*s),A=[g,l+m+(_-m)*M-4*b*M*(1-M)-ft(g,x),x];p&&De.rod(p,A,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),p=A}}})}const{sin:Rt,cos:vn,PI:Oi}=Math;function k1(e,n,t,i,o,r,a,s){const c=(l,d)=>{const f=a*d*Rt(Oi*l),p=r*(l-.5);return[n+vn(o)*p+f*Rt(o),t+.004+.004*l+.015*d*d*Rt(l*Oi),i-Rt(o)*p+f*vn(o)]};for(const l of[-1,1])for(let d=0;d<2;d++){const f=d*.5,p=f+.5;e.face(c(f,0),c(f,l),c(p,l),c(p,0),Ee(s,l<0?.81:1.04),"leaf")}}function V1(){for(const[a,s,c]of[[1,-19,-16],[1,-13,-8.6],[-1,-35,-30],[-1,-44,-39],[1,-44,-40],[1,90.5,94],[-1,81,86],[-1,91.9,94.1]])for(let l=0;l<18;l++){const d=s+(c-s)*(l+.5+.4*vn(39*l+s))/18,f=Hn(d,a,.13+.081*Rt(l*33)+.059*vn(l*1.48));k1(De,f,vt(f,d)-ft(f,d)+.005,d,l*2.4,.091+.042*vn(d),.029,["#765633","#957240","#916634","#aca25d","#625434"][l%5])}const e=(a,s)=>{const c=-3.76+5.82*a,l=Hn(c,-1)+.028+1.03*Rt(a*1.49)+s;return[l,vt(l,c)-ft(l,c)+.0028,c]};for(let a=0;a<32;a++){const s=a/32,c=s+1/32,l=.004+.005*Rt(Oi*s);a>24&&a%2||De.face(e(s,-l),e(c,-l),e(c,l),e(s,l),Ee("#aa9478",.67+.17*Rt(a*2.63)),"leaf")}for(let a=0;a<6;a++){const s=-40.8-a*.49,c=we(s)-3.74,l=new Ze(c,s,1.446);l.box(0,.081,0,.51,.224,.269,"#675f49","cement",.6),l.block(0,0,.51,.269,.204);for(let d=0;d<5;d++){const f=.093*d-.19;l.face([f-.05,.196,-.13],[f+.051,.196,-.131],[f+.046,.196,.142],[f-.049,.196,.142],Ee("#717344",.65+.31*Rt(a*4.2+d)),"leaf"),l.face([f-.05,.197,.141],[f+.051,.197,.141],[f+.053,.14+.045*Rt(d),.141],[f-.041,.11,.143],Ee("#5b6239",.75+.28*Rt(a+d*2.14)),"leaf")}}const n=-42.56,t=new Ze(we(n)+5.08,n,-.21),i=(a,s)=>[(a-.5)*1.35,.413+.164*Rt(s*Oi)+.039*vn(29*a+s*2.4)-.081*a-.12*(2*a-1)**4,s*.86];for(let a=0;a<7;a++)for(let s=0;s<28;s++){const c=s/28,l=a/7;t.face(i(c,l),i(c+1/28,l),i(c+1/28,l+1/7),i(c,l+1/7),Ee(s<21?"#b57695":"#50798b",.89+.14*Rt(s*1.01)),"leaf")}const o=we(-5.97)+3.96,r=new Ze(o,-5.97);r.post(0,0,.064,7.38,"#96948a",9),r.block(0,0,.13,.13,7.38),r.box(0,7.22,0,.23,.074,1.04,"#585957");for(let a=0;a<3;a++){const s=-5.97+.365*(a-1),c=we(-18)-2.87,l=ft(o,s)+7.369,d=ft(c,-18)+7.03;r.rod([0,7.22,s+5.97],[0,7.38,s+5.97],.037,.031,"#585247");let f;for(let p=0;p<=16;p++){const m=p/16,_=o+(c-o)*m,v=s+(-18-s)*m,h=[_,l+(d-l)*m-.98*m*(1-m)-ft(_,v),v];f&&De.rod(f,h,.008,.008,"#4f4d48",4),f=h}}}function z1(e,n,t){const i=new Ze(e,n);i.level=ft(e,n);const o=t*.56;for(let r=0;r<12;r++){const a=r*2.4,s=o*(.63+.31*(r%4)/3),c=.057+.041*Rt(r*3.81),l=[.081*vn(a),.012,.081*Rt(a)],d=[.048*vn(a),s,.048*Rt(a)];i.rod(l,d,.056,.047,r%3===0?"#7c7846":"#856b40",6,"palm",1.42);const f=(p,m)=>{const _=.108+p*c+.114*Rt(p*Oi)+p*p*.134,v=(.059+.035*Rt(4*p+r))*(1-.58*p)*m;return[_*vn(a)-v*Rt(a),s+.021*Rt(24*p+r)-p*(.46+.051*r)+.07*Rt(Oi*p),_*Rt(a)+v*vn(a)]};for(let p=0;p<5;p++)for(const m of[-1,1]){const _=p*.2;i.face(f(_,0),f(_,m),f(_+.2,m),f(_+.2,0),Ee(["#b69868","#84633e","#836447","#9b7b5d"][r%4],.72+.15*m+.17*vn(8*p+r)),"leaf")}}}function W1(e,n,t){const i=t===1,o=n*.5,r=Ec(t),a=e.slice(1).map(([d,f],p)=>{const[m,_]=e[p],v=Math.hypot(d-m,f-_);return{x:(_-f)/v,z:(d-m)/v,len:v}});function s(d){const f=a[Math.max(0,d-1)],p=a[Math.min(a.length-1,d)],m=Math.max(.75,1+f.x*p.x+f.z*p.z);return{x:(f.x+p.x)/m,z:(f.z+p.z)/m}}let c=0;const l=[];for(let d=0;d<a.length;d++){const f=a[d],p=s(d),m=s(d+1),[_,v]=e[d],h=i&&d===a.length-1?(Za-_)/f.z:f.len,u=Math.min(Math.abs(v),Math.abs(e[d+1][1]))<125,M=Math.ceil(h/(i?.285:u?.46:1.07));for(let g=d?1:0;g<=M;g++){const x=g*h/M,b=x/f.len,A=c+x,T=_+f.z*x,y=v-f.x*x,E=p.x+(m.x-p.x)*b,S=p.z+(m.z-p.z)*b,w=Tc(t,o,T),P=i&&g===M&&d===a.length-1,U=i?Math.max(0,Math.min(1,(T-5.38)/(Za-5.38))):0,N=(I,O=0)=>{const H=y+I*S,B=P?Hn(H,-1)+.004:T+I*E,X=Math.abs(I)-w;let ie=Go(t,X,w);return i&&(ie+=(Go(0,0,bc)-ie)*U+.0018*U),[B,ie+O,H]};l.push({X:T,Z:y,nx:E,nz:S,point:N,w,sw:r,l:A,seg:d})}c+=h}return l}const{sin:Bt,cos:Tn,PI:xr,abs:Mr,hypot:zs}=Math,Dn=e=>Math.min(1,Math.max(0,e)),Sr=(e,n,t)=>e.map((i,o)=>i+(n[o]-i)*t);function Ws({path:e,width:n},t){const i=t===1,o=W1(e,n,t);let r,a=19;const s=i?[1.6,1.39,1.115]:[1.53,1.407,1.164];for(const c of o){const{X:l,Z:d,w:f,sw:p,point:m,l:_}=c,v=zs(l,d)<114,h=.44+.16*Bt(_*1.86)+.079*Tn(7.45*_),M=[-f-p,-f-.105,-f,-f+.065,-f+.23,-f*.68,-f*.48,-f*.26,0,f*.26,f*.48,f*.68,f-.23,f-.065,f,f+.105,f+p].map((g,x)=>{const b=Mr(g)-f,A=b>0,T=m(g),y=Math.sign(g),E=_*y,S=Dn(h+.13*Bt(E*2.41)+.21*Tn(E*.38+.48)),w=.034*Bt(_*.88+g*.15)+.023*Tn(_*.5-g*3.2)+.018*Bt(_*3.73+x*8.56),P=.066*Math.exp(-(((Mr(g)/f-.5)/.176)**2)),U=Dn(1+b/(.13+.24*S)),N=Ee(Sr(s,[1.42,1.21,.93],U),1.03-P+w+U*(.11*S-.05)),I=Ee(Sr([1.15,1.09,.985],[.62,.54,.38],S),1.05+w-.19*Dn(b/p));return{u:g,l:_,p:T,color:N,concrete:I,edge:b,outer:A}});if(r){for(let g=0;g<M.length-1;g++){const x=[r[g],r[g+1],M[g+1],M[g]],b=M[g].outer||M[g+1].outer,A=i&&l>2.7&&!b,T=b?i?"gravel":"cement":A?"gravel":"asphalt",y=b?1.54:i?2.88:3.91;De.face(...x.map(E=>E.p),x.map(E=>b?E.concrete:A?Sr([.87,.81,.69],[1.93,1.72,1.43],Dn((E.p[0]-2.72)*.95+.09*Bt(E.p[2]*3.5)+.066*Tn(E.p[0]*2.55))):E.color),T,null,x.map(E=>[E.u/y+.14,E.l/y+.31]))}if(v&&(!i||l<4.83))for(const g of[-1,1]){const x=i?g:-g;if(!i&&x<0&&Mr(d-Qe(l-2.25))<2.45)continue;const b=g<0?2:14,A=r[b],T=M[b],y=.031+.024*(.5+.5*Bt(_*2.17+g))+.032*(.5+.5*Tn(_*7+g)),E=(w,P,U)=>{const N=A.p[0]+w*(T.p[0]-A.p[0])+g*c.nx*P,I=A.p[2]+w*(T.p[2]-A.p[2])+g*c.nz*P;return[N,Go(t,P,f)+U,I]},S=Ee([1.31,1.14,.884],.79+.15*Tn(_*3.42));if(De.face(E(0,-y*.45,.002),E(1,-y,.002),E(1,.037+y,.003),E(0,.09,.003),S,"gravel",[.23,.086]),!i&&Math.floor(_/2.93)!==Math.floor(A.l/2.93)){const w=(Math.floor(_/2.93)*2.93-A.l)/(_-A.l);De.face(E(w,.032,.004),E(w+.026,.032,.004),E(w+.11,p,.004),E(w+.084,p,.004),["#827a6c","#807668","#625545","#645540"])}for(let w=0;w<3;w++){const P=Bt(_*81.29+w*27+g),U=(w+.45+.3*P)/3,N=.105+.101*Bt(w*16+_*34+g),I=.007+.01*(P+1),O=E(U,N,.003),H=Ee([.31,.26,.192],1+.33*P);De.face([O[0]-I,O[1],O[2]],[O[0]+.2*I,O[1]+.42*I,O[2]+I],[O[0]+I,O[1],O[2]-I],null,H,"leaf")}}}if(!i&&_>a&&(a=_+36,!v&&zs(l,d)>137)){const[g,,x]=m(f+1.42);if(Ut(g,x)>.28&&!Ct(g,x,.4)){const b=new Ze(g,x,Math.atan2(-c.nx,-c.nz));b.post(0,0,.102,6.2,"#928473",6),b.block(0,0,.19,.19,6.2),b.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),b.box(0,5.99,1.8,.43,.12,.62,"#494b49"),ea(b,0,1.8,5.9)}}r=M}}function X1(e){Ws(e[0],0),Ws(e[1],1)}function K1(){const e=a=>Qe(a)-Tc(1,$f,a)*1.015,n=(a,s)=>{let c=-12.15+7.4*s,l=.42+(Hn(c,-1)-.43)*a;for(let f=0;f<3;f++)c=-12.15+(e(l)+12.17)*s,l=.42+.38*Bt(xr*s)*(1-a)+(Hn(c,-1)-.43)*a;const d=.032*Dn((Hn(c,-1)-l)/.46)*Dn((l-.1)/1.05)*Dn((c+12.4)/.7);return[l,Math.max(d,.021*Dn((l-3.6)/.55))+.002,c]};function t(a,s,c,l,d,f){for(let p=0;p<s;p++)for(let m=0;m<a;m++){const _=[c(m/a,p/s),c(m/a,(p+1)/s),c((m+1)/a,(p+1)/s),c((m+1)/a,p/s)],v=_.map(([h,,u])=>Ee(l,.9+.055*Tn(4*h+u)+.076*Bt(3*u+h)+.028*Tn(h*17+u*24)));De.face(..._,v,d,null,_.map(([h,,u])=>[h/f,-u/f]))}for(const p of[0,1])for(const m of[0,1]){const _=m?s:a,v=u=>m?c(p,u/_):c(u/_,p),h=([u,M,g])=>[u,Math.min(-.07,M-.124),g];for(let u=0;u<_;u++){const M=v(u),g=v(u+1);De.face(M,g,h(g),h(M),[Ee(l,.74),Ee(l,.74),Ee(l,.32),Ee(l,.32)],d,[.15,.11])}}}t(23,25,n,[1.98,1.78,1.5],"gravel",2.58);for(const a of[-1,1])t(19,10,(c,l)=>{const d=a>0?86.8+l*2.73+.054*c:88.52+c*.71+l*(2.87-.83*c)+.095*Bt(c*14+l*3),f=Hn(d,a,.06+c*(a>0?4.86:5.39)),p=Dn(8*Math.min(l,1-l,1-c));return[f,.006+.013*(1-c)**9+p*(.015+.008*Bt(c*xr)+.003*Bt(l*xr))-Math.min(0,zn(f,d)),d]},a>0?[1.92,1.73,1.49]:[1.15,.99,.794],"gravel",2.46);const i=new Ze(we(86.79)+3.06,86.79,-.148);for(const a of[-1,1])i.box(.41*a,-.053,0,.136,.324,.19,"#958e78","cement",.6),i.box(.41*a,.099,0,.172,.046,.214,"#c7bea7","cement",.5);i.box(0,.03,.056,1.04,.086,.23,"#b0a88c","cement",.65),i.box(0,-.097,.09,.69,.168,.03,"#393728");const o=new Ze(we(-14.68)+2.91,-14.68,-.2);o.post(0,0,.033,1.4,"#81796b",7),o.box(0,1.16,.046,.257,.371,.036,"#d6d5c4");for(const a of[1.05,1.27])o.box(0,a,.066,.018,.018,.01,"#655f50");const r=new Ze(we(-6.8)+2.79,-6.8,-.13);r.box(.55,.127,0,1.12,.48,.28,"#8e836b","cement",.8),r.box(.085,.122,0,.163,.489,.307,"#796e5a","cement",.45);for(let a=0;a<3;a++){const s=.18*a;r.box(.055,-.059+s,.157,.077,.046,.011,"#736954","cement",.16)}r.box(.55,.347,0,1.17,.063,.314,"#ada286","cement",.5),r.block(.55,0,1.12,.28,.39);for(const a of[-1,1])for(let s=0;s<838;s++){const c=-104.75+s*.25;if(Ir(a,c)||Ir(a,c+.25))continue;const l=(d,f)=>{const p=c+d,m=.5+.25*Bt(p*2.09+a)+.18*Bt(p*.84)+.07*Tn(p*8.9),_=f===0?.185+.111*m:f===1?.343:.405+.117*m;return[Hn(p,a,_),Go(0,_,bc)+.003,p]};for(let d=0;d<2;d++){const f=[l(0,d),l(.25,d),l(.25,d+1),l(0,d+1)],p=Ee([1.01,.89,.69],.81+.117*Bt(c*3.1)+.094*Tn(c*4.2+a)+.063*Bt(c*.8));De.face(...f,[p,p,Ee(p,.8),Ee(p,.8)],"gravel",null,f.map(([m,,_])=>[m/1.14,_/1.14]))}}}function Yc(e,n,t,i){const[o,r]=Jf(e,n,t);return[o,i-zn(o,r),r]}function Xs(e,n=!1){const t=Math.ceil((e.end-e.start)/(n?.45:1.19)),i=(o,r,a)=>Yc(e,o,r,a);for(let o=0;o<t;o++){let m=function(h,u,M,g,x,b,A,T="solid",y=[1,1]){const[E,S]=p(h,u,M),[w,P]=p(g,x,b);De.face(E,S,P,w,A,T,y)};const r=e.start+(e.end-e.start)*o/t,a=e.start+(e.end-e.start)*(o+1)/t,s=Qa(e,r),c=Qa(e,a),l=n?.091:.184,d=-e.depth*.55*s+.012,f=-e.depth*.55*c+.012,p=(h,u,M)=>[i(r,h,u),i(a,h,M)],_=Ee(n?"#302e21":"#233733",z(.81,1.07)),v=Ee(n?"#4f513c":"#5b7872",z(.82,1.15));if(m(-l,d,f,0,d+.004,f+.004,[_,_,v,v],"stream"),m(0,d+.004,f+.004,l,d,f,[v,v,_,_],"stream"),s*c>.5&&z()>.18){const h=r+z(.1,.7)*(a-r),u=d+(f-d)*(h-r)/(a-r)+.008;De.face(i(h,-l*.62,u),i(h+.013,-.01,u),i(h+.04,l*.47,u),null,"#8ba195")}if(n){for(const h of[-1,1]){const u=x=>.28+.044*Math.sin(2.14*x+h)+.022*Math.sin(7.34*x),M=i(r,h*u(r),-.043),g=i(a,h*u(a),-.043);De.face(i(r,h*.084,d-.018),i(a,h*.084,f-.018),g,M,[[.17,.14,.092],[.19,.15,.09],[.86,.78,.48],[.77,.67,.46]],"gravel",[.51,.28]),De.face(M,g,i(a,h*.439,.004),i(r,h*.439,.004),[[.47,.56,.32],[.42,.53,.29],[1.18,1.43,.84],[1.12,1.29,.8]],"grass",[.19,.1])}continue}for(const h of[-1,1]){const u=.045+.006*Math.sin(r*.74+h),M=.045+.006*Math.sin(a*.74+h),g=z(.8,1.07),x=Ee([1.2,1.15,1.07],g),b=Ee([.48,.54,.38],g);m(h*.116,d-.07,f-.07,h*.302,u,M,[[.095,.12,.1],[.092,.11,.1],b,b],"cement",[.64,.29]),m(h*.302,u,M,h*.443,u-.007,M-.007,[b,b,x,x],"cement",[.69,.115]),m(h*.443,u-.007,M-.007,h*.48,-.042,-.042,[x,x,b,b],"cement",[.72,.09]),o%2===0&&De.face(i(r,h*.302,u+.002),i(r+.016,h*.302,u+.002),i(r+.018,h*.443,u-.004),i(r,h*.443,u-.004),"#524f41")}}}function Y1(){const e=yt("stream");e.onBeforeCompile=n=>{n.uniforms.rainClock=gn.rainClock,n.uniforms.haze=gn.haze,n.vertexShader=`varying vec3 riverPos;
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
        #include <opaque_fragment>`)},Zf.forEach(n=>Xs(n,!n.lane)),Xs({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t,half:i,grate:o}of Qf){const r=t-i,a=t+i,s=(l,d,f)=>Yc(n,l,d,f),c=(l,d,f,p,m,_,v="solid")=>De.face(s(l,f,m),s(d,f,m),s(d,p,m),s(l,p,m),_,v,[(d-l)/1.8,(p-f)/1.8]);if(o){for(const l of[-1,1])c(r,a,.237*l,.387*l,.065,"#302f29");for(let l=r;l<a;l+=.088)c(l,l+.038,-.354,.354,.072,"#706c5b"),De.face(s(l,-.354,.072),s(l,.354,.072),s(l,.354,.033),s(l,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(t-.012,t+.012,-.492,.492,.074,"#45453e");for(const l of[r,a])De.face(s(l,-.505,.072),s(l,.505,.072),s(l,.505,-.04),s(l,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function ct(e,n,t,i,o,r,a,s,c,l=0,d="foliage"){const f=new Ze(e,t,r),p=s%2*.5,m=s<2?.5:0,_=Ee(c,s===0?.76:.48),v=Ee(c,1.19),h=l?2:1;for(let u=0;u<h;u++){const M=u/h,g=(u+1)/h,x=(T,y)=>[(T-.5)*i,n+y*o,l*(1-Math.abs(2*T-1))+y*a],b=p+.006+.488*M,A=p+.006+.488*g;f.face(x(M,0),x(g,0),x(g,1),x(M,1),[_,_,v,v],d,null,[[b,m+.006],[A,m+.006],[A,m+.494],[b,m+.494]])}}function ht(e,n,t,i=!1,o=0){Jh(e,n,t,i,o);const r=z(0,Le),a=t*z(1.09,1.49);Ac(e,n,.334*a,o+t),o<.08&&t>.65&&De.ao(e,n,a*1.22,a*.95,.025);const s=i?[1.17,1.11,1.23]:Xt([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const l=r+c*Le/2;ct(e,o-.056,n,a*.83,t*.81,l,z(-.26,.26)*t,i?2:3,Ee(s,.8),t>.95?.15*t:0)}}function ci(e,n,t){Fc(e,n,t,"banana",0),Et(e,n)<103&&Math.abs(e-we(n))<9&&z1(e,n,t),jo(e,n,t*.85,.75),Ac(e,n,t*.524,t);const i=z(0,Le);for(let o=0;o<2;o++){const r=i+o*Le/2,a=t*z(.81,1.13),s=t*z(.91,1.06),c=z(-.094,.094)*t;Et(e,n)>18&&ct(e,0,n,a*.67,s*.8,r,c,1,[.87,.85,.78],.05*t)}De.rod([e,0,n],[e+.07,1.19,n],.125,.076,"#a59856",6,"palm"),De.ao(e,n,t*.77,t*.82),De.block(e,n,.21,.21,1.6)}function ti(e,n,t,i=!0){const o=e+z(-.56,.56),r=n+z(-.6,.62),a=t*z(.34,.458),s=t*z(.017,.027)*(Et(e,n)<26?.648:1);jo(o,r,t*.55,1.4);const c=Xt([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(De.rod([e,-.05,n],[o,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),De.block(e,n,s*1.87,s*1.87,a),i&&(De.ao(e,n,4.5,4.5),Et(e,n)<32))for(let p=0;p<5;p++)De.rod([e+We(p*2.4)*s*2.84,.014,n+ze(p*2.4)*s*2.84],[e,s*3.8,n],.026,.121,"#574b35",5);const l=i?5:3,d=z()>.41,f=d?[.587,.61,.6]:[.861,.828,.786];for(let p=0;p<l;p++){const m=p*2.4,_=t*(p?z(.13,.269):.02),v=t*(p?z(.53,.74):.84),h=o+_*We(m),u=r+_*ze(m),M=t*z(.365,.514),g=.52+.2*We(p*7.91+e),x=a*g,b=x+(v-x)*.69,A=[e+(o-e)*g,x,n+(r-n)*g],T=[o+(h-o)*.68+.422*We(e+p*4.811),b,r+(u-r)*.59+.3*ze(n+p)],y=[.586,.528,.461];if(i&&Et(e,n)<101&&Math.abs(we(n)-e)<9&&p%2===0){const S=b*.72,w=.47*We(m+n),P=.77*ze(m+n),U=[T[0]+w,S+.6,T[2]+P];De.rod(A,U,s*.42,.018,y,5,"palm");for(let N=0;N<3;N++){const I=m+N*1.81;ct(U[0]+.47*We(I),U[1]-.63,U[2]+.58*ze(I),M*.57,M*.54,I,.15,3,[.51,.56,.53],.22,"fronds")}}if(i&&Et(e,n)<55){if(De.rod(A,T,s*.706,s*.39,y,6,"palm",1.56),De.rod(T,[h,v,u],s*.39,s*.085,y,5,"palm"),p%2===1){const S=[T[0]+.86*ze(m),b+1.07,T[2]-.62*We(m)];De.rod(T,S,s*.25,.023,y,4,"palm"),ct(S[0],S[1]-.77,S[2],M*.6,M*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else De.rod([o,a-.12,r],[h,v,u],s*.61,s*.115,y,4,"palm");const E=2;for(let S=0;S<E;S++){const w=m+S*Le/E,P=M*z(-.18,.2),U=d||p===0;ct(h+P*We(w),v-.31*M,u+P*ze(w),M*(i?1.04:1.5),M*z(.83,1.22),w,z(-.38,.38)*M,U?p%2?1:3:0,U?Ee(f,z(.71,1.11)):Ee(c,.774),0,U?"fronds":"foliage")}}}function So(e,n,t){const i=z(-.13,.13)*t,o=z(-.11,.11)*t,r=e+i,a=n+o;De.block(e,n,.33,.33,t);const s=[e+i*.62,t*.56,n+o*.62];De.rod([e,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",t*.28),De.rod(s,[r,t,a],.16,.121,"#c1b7ae",8,"palm",t*.23);const c=Math.min(8.75,t*.79);Fc(r,a,t+ft(e,n)-ft(r,a),"palm",c),jo(r,a,c*.68,.88);for(let l=0;l<3;l++){const d=Le*l/3;ct(r,t-c*.32,a,c*.62,c*.61,d,0,0,[.62,.69,.56],0,"fronds")}for(let l=0;l<4;l++)De.bulb(r+We(l*2)*.17,t-.26,a+ze(l*2)*.15,.14,.185,.14,"#677142")}function q1(e,n,t){const i=t*.44;for(let o=0;o<4;o++){const r=e+z(-.31,.28),a=n+z(-.32,.31);De.rod([r,0,a],[r+z(-.13,.19),i+.28,a+.065],.025,.019,"#887557",4)}ht(e,n,t-i,!1,i-.117),ct(e,i-.191,n,t*.64,t*.61,Le*.44,.083,0,[.74,.87,.58],.117)}const Xr=(e,n)=>n>=-103&&n<=103&&Math.abs(e-we(n))<11.5,fn=(e,n)=>Xr(e,n)||e>3.8&&e<8.4&&Math.abs(n-Qe(e))<1.93||zn(e,n)<-.05||e>0&&e<8.4&&n<-5.1&&n>-21||e>65&&e<75&&n<-459&&n>-476||n>26&&n<39.5&&e>we(n)+2.3&&e<22;function Er(e,n,t){De.rod([e,0,n],[e+.067,t*.82,n+.25],.059,.013,"#7d7355",5);for(let i=0;i<7;i++){const o=i*2.4,r=t*(.59+.059*i),a=e+.73*We(o),s=n+.71*ze(o);De.rod([e+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),ct(a,r-.27,s,1.46,.89,o,.1,0,[.77,.86,.54],.125)}De.block(e,n,.084,.094,t*.9)}function j1(){const e=(n,t,i,o,r,a=!1)=>{const s=we(t)+n*i,c=new Ze(s,t,0);c.level=ft(s,t);for(let l=0;l<17;l++){const d=l*2.4+t*1.65,f=o*(.69+.27*ze(l*4.177)+.065*We(l*3+t)),p=r*(.32+.67*l/16),m=v=>{const h=(a?.058:.022)*(.06+.94*We(Le*v)**.66),u=.02+f*(1.3*v-.46*v*v)-v*v*v*.76*p;return[-1,1].map(M=>[p*v*v*ze(d)+M*h*We(d),u,p*v*v*We(d)-M*h*ze(d)])},_=a?["#913441","#b74949","#9e4056"][l%3]:["#67803b","#638a49","#95a54b","#62753c"][l%4];for(let v=0;v<4;v++){const[h,u]=m(v/4),[M,g]=m((v+1)/4),x=Ee(_,.34+v*.24);c.face(h,u,g,M,[x,Ee(x,.91),Ee(x,1.2),Ee(x,1.36)],"leaf")}}};for(let n=0;n<10;n++)ht(we(86.27)+3.98+.49*n,86.27-.071*n,.91+.07*ze(n),!1,.59);for(let n=0;n<10;n++)ht(we(87.2)-4.3-.43*n,87.2-.061*n,.79+.09*We(n),!1,.06);for(const[n,t,i,o,r,a]of[[-1,91.82,3.11,.38,.28],[-1,92.18,3.68,.56,.36],[-1,92.49,4.07,.61,.3],[-1,83.6,3.9,1.63,.83],[-1,84.3,4.38,1.58,.8],[-1,83.2,4.75,1.53,.74],[1,90.27,4.28,.71,.58],[1,90.78,4.45,.51,.71],[1,91.4,3.89,.55,.45],[-1,-.46,4.73,1.39,.54,!0],[-1,-.02,4.6,1.05,.47,!0],[1,2.17,3.45,.92,.54],[1,1.8,3.63,1.04,.53],[1,-.1,3.41,.65,.46],[1,-3.99,4.26,1.26,.71],[1,-3.34,3.79,.84,.64],[1,-2.99,4.11,1.12,.61],[1,-2.02,3.72,.76,.52],[1,-1.61,4.41,.95,.61],[1,-.96,4.08,.86,.68],[1,-.68,3.86,.78,.59],[1,-5.68,3.49,.78,.53],[1,-6.21,3.58,.81,.57],[1,-11.27,3.37,1.29,.47],[1,-42.02,4.08,1.35,.54,!0],[1,-42.89,4.1,1.11,.54,!0],[1,-43.35,3.62,.87,.53],[-1,-45.15,4.23,1.13,.54],[-1,-39.94,3.42,1.18,.53]])e(n,t,i,o,r,a);for(const[n,t,i,o]of[[1,89.6,99,.43],[1,72,85.62,.52],[-1,72.5,87.8,.67],[1,-5.93,4.36,.46],[1,-13.18,-7.58,1.04],[1,-23.7,-15.44,.98],[1,-37.9,-26.3,.56],[1,-63,-42.98,.97],[-1,-43,-37.2,.81],[-1,-61,-45.34,.29],[1,-94,-69,.61],[-1,14,24,.51],[1,44,68,.71],[-1,91.73,96.6,.42]])for(let r=t;r<i;r+=.51){const a=we(r)+n*(3.46+.085*We(r*4.02));if(Ct(a,r,.09))continue;const s=n>0&&r>-15.9&&r<-4.55?.48:1,c=o*s*(.89+.18*ze(r*1.92)+.19*We(3.88*r));ht(a,r,c,!1,.012),c>.48&&ct(a-n*.34,.09,r,1.12,c*.78,.76*We(r*4),-.14,3,[1.16,1.21,.96],.14)}for(const[n,t,i]of[[-1,91.55,97.3],[-1,86.54,88.29],[1,89.87,96.4]])for(let o=t;o<i;o+=.183)for(let r=0;r<5;r++){const a=(n>0?3.49:2.77)+r*.333+.066*ze(o*15),s=we(o)+n*a,c=.22+.091*ze(o*4+r*5)+.043*We(o*17);ct(s,-.017,o,.65,c,.9*We(o*8.61+r),.027,1,[.78,.94,.66],.079,"verge")}for(const[n,t,i,o,r]of[[1,-44,3.91,1.92,2.18],[1,-44.45,4.23,2.4,2.52],[-1,-41.22,4.32,2.43,2.08],[-1,-43.71,4.23,3.11,2.54],[1,-6.3,5.4,1.75,2.14],[1,-3.48,5.35,1.12,1.71],[1,-1.31,6.24,.93,1.67],[1,1.43,4.96,.79,1.26],[-1,82.42,4.69,2.65,2.02]])for(let a=0;a<3;a++)ct(we(t)+n*i,-.018,t,r,o,.48+a*1.05,.15,3,[.55,.65,.58],.159,"fronds");for(let n=0;n<37;n++){const t=-4.65+n*.161,i=we(t)+3.83+.22*We(n);ct(i,-.05,t,1.21,.67+.18*ze(n*.85),n*.818,.082,3,[.57,.65,.57],.131,"fronds")}for(let n=0;n<19;n++){const t=-44.64-n*1.015;ht(we(t)-5.1,t,2.72+.49*ze(n*2.21),!1,.23)}}function $1(){const e=(i,o,r=1)=>!fn(i,o)&&Ut(i,o)>r&&!Ct(i,o,Math.min(.97,r)),n=(i,o,r,a)=>{(!Xr(i,o)&&e(i,o,.39)||Xr(i,o)&&o<46&&o>-39&&Ut(i,o)>.69&&!Ct(i,o,.33))&&a(i,o,r)};for(const[i,o,r]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(i,o,r,ti);for(const[i,o,r]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(i,o,r,So);for(const[i,o,r]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(i,o,r,ci);Er(-3.61,Qe(-3.61)-3.8,4.561),Er(-1.52,Qe(-1.52)-3.774,4.396);for(let i=0;i<26;i++){const o=-9.77+.39*i,r=Qe(o)-3.09;ht(o,r,z(.26,.595))}for(let i=0;i<195;i++){const o=-11.84+i%65*.2,r=Qe(o)-(2.91+.58*Math.floor(i/65)),a=z(.225,.61),s=z(0,Le);if(o+.84*a>.27)continue;const c=.81+.19*We(1.86*o-.96*r);ct(o,-.035,r,a*1.68,a*c,s,.15*ze(i*2.4),2,[.51*c,.72*c,.62*c],.084,"meadow"),i%3===0&&ct(o,-.035,r,a*1.32,a*.83,s+Le/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let i=0;i<26;i++){const o=z(-8.8,5.28);ht(o,Qe(o)+z(2.08,2.45),z(.57,1.126),!1,z(.186,.332))}for(const i of[-.33,1.23,1.91,2.84])ht(i,Qe(i)+2.16,z(.89,1.319),!0,.341);for(let i=-24;i<-21.4;i+=.776)ht(we(i)-4.64,i,z(1.46,2.227),!1,.345),ht(we(i)-3.59,i,z(.312,.688));for(let i=38;i<45;i+=.87)ht(10.8,i,z(1.13,2.224));for(let i=0;i<11;i++)ht(28+.64*i,31.235,z(1.05,2.244));Er(11.49,26.256,4.47);for(let i=0;i<7;i++)ht(4.44+.57*ze(i),-1.117+.85*We(i),1.157,!1,.129);for(let i=26.7;i<39.2;i+=.615)i>28.6&&i<36.7||ht(we(i)+4.293,i,.47);for(let i=-11.79;i<4.39;i+=.88)ht(i,Qe(i)+z(2.51,2.89),z(.91,1.53),!1,.358),i>-5&&q1(i,Qe(i)+z(3.53,3.97),z(1.99,2.93));for(const i of[3.75,-3.79,-8.76])ht(i,Qe(i)+2.25,z(.71,1.255),!0,.326);for(let i=-18;i<5;i+=.773){const o=i>0?-.37-.14*ze(i*3):i;(i<-6.19||i>2.15)&&ht(o,Qe(o)-z(3.81,4.07)-Math.max(0,i)*.79,z(.412,1.186)),i<3.3&&ht(o,Qe(o)-z(2.741,3.28)-Math.max(0,i)*.72,z(.23,.517))}for(const[i,o,r]of[[-1.33,4.93,3.68],[-43.66,6.21,3.01],[86.5,7,4.4]])ci(we(i)+o,i,r);for(const[i,o,r]of[[85,-6,2.25],[83.7,-6.3,1.8],[84,-4.8,1.63],[-1.2,-4.3,1.45],[-.5,-4,1.44],[.3,-4.35,1.17],[1,-4,1.05],[-39.5,-4.1,1.81],[-40.2,4,1.84],[-43.8,4.5,1.34]])ht(we(i)+o,i,r,i===-.5);for(let i=92.9;i<97.2;i+=.51)ht(we(i)-5.65,i,.97,!1,.045);for(let i=77.4;i<86.4;i+=.56)ht(we(i)+4.44,i,1.14,!1,.34);const t=(i,o,r,a)=>{const s=we(o)+r;Ct(s,o,.23)||i(s,o,a)};for(const[i,o,r]of[[3.9,6.9,10.6],[-12,7.8,10],[-45,7.4,8.6],[-53,-5.6,9.9],[87.9,8,11],[82,6,8.3],[75,-6,8],[72,6,10],[61,5,8],[52,-6,9.6],[47,7,12],[-5.3,5.4,9],[-14,5.9,9.3],[-26,5.5,11],[-35,6.4,9.7],[-44.5,5,11.2],[-50.6,5.3,9.6],[-56,6,9.4],[-68,5,12],[-76,-7,11],[-86,4.9,9],[-95,-6,9]])t(ti,i,o,r);for(const[i,o]of[[79.2,7.2],[71,-8],[54,6],[-47,-6],[-69,7],[-78,8],[-97,-6]])t(So,i,o,12.8);for(const[i,o,r]of[[.25,7.77,4.6],[-48.8,5,4.7],[84,7,4.2],[72,4.9,4],[57,-4,4.5],[-5.87,5.64,3.92],[-11,4.5,4],[-23,4.8,4.9],[-28,-4.5,4.1],[-45.2,-5,5.3],[-46.3,6.7,3.6],[-53,-5,4.8],[-59,-6,4.1],[-71,5.6,4.3],[-98,6,4.9]])t(ci,i,o,r);for(const[i,o,r,a]of[[84,88,-6.1,.75],[68,80,-4.6,1.12],[51,76,4.2,1.42],[47,61,-4.5,1.3],[-24,3,4.38,2.05],[-42,-24,4.73,1.41],[-90,-53,4.3,1.94],[-53,-42,4.6,1.33],[-97,-68,-4.1,1.6],[-43,-36,-4,1.55],[-65,-45,-5.17,2.35],[-35,-25,-5.2,1.42],[2,14,-3.9,1.5],[23,35,-3.9,1.5]])for(let s=i;s<=o;s+=.72){const c=s>-5.9&&s<1.13&&r>0,l=we(s)+r+(c?1.67:.18*ze(s*1.24)),d=c?.84+.54*ze(s*1.87):a*(.96+.17*ze(s*1.8)+.13*We(s*.84)+.073*ze(s*3.8));Ct(l,s,.11)||ht(l,s,d,!1,0)}for(let i=-99;i<=99;i+=.38)for(const o of[-1,1]){if(Ir(o,i))continue;const r=we(i)+o*(2.76+.067*ze(2*i));Ut(r,i)>.22&&!Ct(r,i,.12)&&ct(r,-.021,i,.64,.155+.065*ze(i*3),1.14+1.7*We(i*6.8),.08,2,[.6,.76,.54],.06,"meadow")}for(let i=0;i<176;i++){const o=z(-124,61),r=z(-123,124);!e(o,r,3.4)||o>-25&&o<26&&r>-42&&r<45||(i%4===0?So(o,r,z(8,15)):ti(o,r,z(7,14),Et(o,r)<78))}for(let i=0;i<82;i++){const o=i*2.4,r=z(113,144);e(We(o)*r,ze(o)*r,1.4)&&ti(We(o)*r,ze(o)*r,z(10,19),!1)}for(const i of[!1,!0])for(let o=-107;o<(i?109:-16);o+=1.56)for(const r of[-1,1]){if(i&&o>-41&&o<47)continue;const a=i?we(o)+r*z(3.44,6.37):o,s=i?o:Qe(o)+r*z(2.43,5.41);if(!e(a,s,.74))continue;const c=z();c<.113?ti(a,s,z(6.5,11.81)):c<.158?So(a,s,z(7,14)):c<.266?ci(a,s,z(2.9,4.76)):c<.88&&ht(a,s,z(.77,1.87),c<.321)}for(let i=-76;i<-38;i+=4.6)for(const o of[-1,1]){const r=Qe(i)+o*3.05;e(i,r,.51)&&ti(i,r,8.32+1.72*ze(i),!1),ht(i,Qe(i)+o*2.71,1.93)}for(let i=0;i<83;i++){const o=5-i*.365;for(const r of[-1,1]){const a=Qe(o)+r*(1.702+.185*We(i*4.251+r));fn(o,a)||ct(o,-.016,a,.384+.13*ze(i*5),.168+.08*We(i*2),Le*(.4+.354*ze(i*7.6+r)),.015,2,[.48,.53,.45],0,"meadow")}}for(let i=0;i<1710;i++){const o=z()<.61,r=i<668?z(-21,5):o?z(-108,108):z(-110,4),a=Xt([-1,1])*(z(.13,1.73)+(o?2.25:1.24)),s=o?we(r)+a:r,c=o?r:Qe(r)+a;if(fn(s,c)||Ut(s,c)<.13)continue;const l=z(.103,.387),d=z(0,Le);ct(s,-.026,c,.47,l,d,.023,2,[.55,.7,.53],0,"meadow"),i<360&&ct(s,-.015,c,.51,l,d+Le/2,0,2,[.51,.58,.47],0,"meadow")}for(const i of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const o of[-1,1]){const r=Qe(i)+o*3.12;ct(i,0,r,6.81,6.62,Le/2+.22*o,.4,0,[.7,.82,.73],0),ct(i,0,r,4.75,3.81,Le/2-.27*o,.15,3,[.78,.8,.73],0)}j1()}function Z1(){function e(i,o,r){const a=.017*r,s=z(0,Le),c=z()>.78,l=r*(c?.54:.34),d=r*(c?.68:.85);De.rod([i,0,o],[i,l+.18*r,o],a,a*.62,[.79,.73,.65],5,"palm",r/4),De.block(i,o,a*1.9,a*1.9,l+.12*r),De.ao(i,o,3.1,3.1,.024);const f=c?0:Xt([1,3]),p=Ee([.61,.64,.57],z(.88,1.27));for(let m=0;m<3;m++)ct(i,l-r*.08,o,d,r-l,s+m*Le/3,z(-.46,.46),f,p,0,"fronds");c||ct(i,l-r*.16,o,d*.77,r*.53,s+Le*.57,.47,0,[.74,.81,.74])}function n(i,o){return o<-457&&o>-475&&Math.abs(i-70)<8?!1:Et(i,o)>114&&Et(i,o)<563&&!Ct(i,o,1.45)&&Ut(i,o)>1.5}for(let i=0;i<1300;i++){const o=z(-555,555),r=z(-555,555);n(o,r)&&(e(o,r,z(5.8,14.7)),i%4===0&&n(o+4,r+3)&&e(o+4,r+3,z(6,12)))}for(const{x:i,z:o,len:r,dx:a,dz:s,half:c}of Nr)for(let l=.32;l<r;l+=z(.65,1.63)){const d=i+a*l/r,f=o+s*l/r;if(!(Et(d,f)<106||Et(d,f)>536))for(const p of[-1,1]){const m=x=>[d-s*x*p/r,f+a*x*p/r],[_,v]=m(c+z(.23,1.57));if(fn(_,v)||Ut(_,v)<.15||Ct(_,v,.13))continue;const h=z(0,Le);ct(_,-.01,v,z(.58,1.56),z(.15,.65),h,.18,2,[.6,.68,.54],0,"meadow");const[u,M]=m(c+z(2.2,5.67));if(!n(u,M))continue;const g=z();if(g<.066)e(u,M,z(6.7,13.5));else if(g<.087)ci(u,M,z(3.5,4.8));else if(g<.36){const x=z(.77,1.84);for(let b=0;b<2;b++)ct(u,0,M,x*1.68,x,h+Le*.5*b,.05,3,[.85,1,.87])}}}const t=new Set;for(const{x:i,z:o,dx:r,dz:a,len:s,half:c,idx:l}of Nr)for(const d of[-1,1])for(let f=0;f<(l<2?5:4);f++){const p=[4.3,5.4,6.3,7.8,9.1][f];for(let m=z(.1,p);m<s;m+=p*z(.76,1.15)){const _=m/s,v=d*(c+[4.4,9.9,16.8,25.6,37][f]+z(-1.7,1.7))/s,h=i+r*_-a*v,u=o+a*_+r*v;if(Et(h,u)>539||fn(h,u)||Ut(h,u)<2.42||Ct(h,u,1.48)||h>-25&&h<23&&u>-32&&u<39&&f===0)continue;const M=Math.floor(h/3.88)*4096+Math.floor(u/3.88);if(t.has(M))continue;t.add(M);const g=z(6.9,12.4)+f*1.16;f<2&&z()<.26?ci(h,u,z(3.2,5.6)):(e(h,u,g),Et(h,u)<137&&jo(h,u,g*.45,.57));const x=f===0?3:2;for(let b=0;b<x;b++){const A=h+z(-2.41,2.41),T=u+z(-2.41,2.41);if(fn(A,T)||Ct(A,T,.59)||Ut(A,T)<1.48)continue;const y=z(0,Le),E=z(1.5,3.2)+.5*f,S=Ee([.73,.86,.73],z(.67,1.06)),w=Xt([0,1,3,3]);for(const P of[y,y+Le/2])ct(A,-.067,T,E*1.45,E,P,.16,w,S,f===0?.16:0)}}}}function Q1(){for(let e=-536;e<536;e+=9)for(let n=-536;n<536;n+=9){const t=e+z(-3.5,3.5),i=n+z(-3.5,3.5);if(Et(t,i)>540||fn(t,i)||Ut(t,i)<26||Ct(t,i,1.7))continue;const o=z(0,Le),r=z(4.7,9.1),a=Ee([.63,.75,.68],z(.83,1.14)),s=z()<.31?1:0;for(const d of[o,o+Le/2])ct(t,-.09,i,r*1.28,r,d,.27,s,a);const c=t+3.6,l=i+z(-4,4);if(!Ct(c,l,.64)&&!fn(c,l))for(const d of[o,o+Le/2])ct(c,-.075,l,5.3,r*.45,d,.19,3,[.71,.79,.69])}}function J1(){for(const[e,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let t=e;t<n;t+=.88)for(const i of[-1,1]){const o=we(t)+i*z(3.57,4.42);fn(o,t)||Ct(o,t,.48)||Ut(o,t)<1.08||(z()<.06?ti(o,t,z(7.1,11.9),!1):z()<.09?ci(o,t,z(2.69,4.7)):ht(o,t,z(.72,1.85)))}}function eg(){J1();for(const{x:e,z:n,len:t,dx:i,dz:o,half:r}of Nr){const a=Math.atan2(-o,i);for(let s=0;s<t;s+=z(1.27,2.37)){const c=e+i*s/t,l=n+o*s/t;if(Et(c,l)>528)continue;const d=Et(c,l)<132;for(const f of[-1,1]){const p=new Ze(c,l,a),m=r+z(.23,.56),[_,v]=p.xz(0,m*f);if(fn(_,v)||Ut(_,v)<.14||Ct(_,v,.18))continue;const h=z(.14,.54),u=z();if(u>.56&&zn(...p.xz(0,f*(m+.48)))>-.025){const M=z(.68,1.56),g=m*f;p.face([-M*.55,.022,g+f*.54],[M*.5,.019,g+f*.47],[M*.36,.021,g-f*.21],[-M*.23,.019,g-f*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[M*.42,.41])}for(let M=0;M<(d?5:3);M++){const g=m+.53*M/3,[x,b]=p.xz(z(-.61,.61),f*g);if(fn(x,b)||Ut(x,b)<.12||Ct(x,b,.17))continue;const[A,T]=p.xz(0,f*(g+.3)),[y,E]=p.xz(0,f*(g-.3));if(zn(A,T)<-.025||zn(y,E)<-.025)continue;const S=h*z(.67,1.28)*(M===0?.68:1),w=M>0&&u<.27;ct(x,-S*(w?.15:.061),b,S*(w?1.21:1.06),S*.71,a+z(-1.34,1.34),S*z(-.13,.12),w?2:1,Ee([.74,.79,.84],z(.53,.99)),0,"verge")}if(u>.83){const[M,g]=p.xz(0,f*z(r+1.26,r+2.27));if(fn(M,g)||Ut(M,g)<.95||Ct(M,g,.79))continue;const x=z(.94,2.12);De.ao(M,g,x*.87,x*.83,.022);for(let b=0;b<2;b++)ct(M,-.099*x,g,x,x,a+b*Le*.5,.08,3,[.52,.64,.67],.06,"verge")}if(d&&u>.4)for(let M=0;M<5;M++){const g=z(-.9,.91),x=f*(r+z(-.29,.26)),b=p.at(g,x,z(0,Le)),A=z(.03,.097),T=Xt(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);b.face([-A,.047,0],[0,.048,.48*A],[A,.054,0],[.15*A,.053,-.31*A],[T,T,Ee(T,.63),Ee(T,.48)],"leaf")}}}}}function tg(e){const n=new lt(new kt(490,64,42),new Vt({map:Gt("kloofendal_48d_partly_cloudy_puresky"),side:Jt,fog:!1,depthWrite:!1,color:new ye(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,e.add(n),e.background=new ye(10935802),e.fog=new Rc(13161421,31,103),yt("far",{fog:!1},!0),eu.ridges.forEach((t,i)=>{const o=326-i*53;let r;for(let a=0;a<=t.length;a++){const s=an*a/t.length,c=We(s)*o,l=-ze(s)*o,d=t[a%t.length]*o/1e4-ft(c,l),f=[[c,-95-ft(c,l),l],[c,d,l]];if(r){const p=["#a7bac8","#849eac","#678b86"][i],m=t[(a+1)%t.length]-t[(a+t.length-1)%t.length],_=Ee(p,1+Math.max(-.11,Math.min(.11,m*.0016)));De.face(r[0],f[0],f[1],r[1],["#f2f0dc","#f2f0dc",_,_],"far")}r=f}}),n}function ng({path:e,width:n},t){const i=n/2;let o=0,r;const a=e.slice(1).map(([m,_],v)=>{const[h,u]=e[v],M=Et(m-h,_-u);return{x:(u-_)/M,z:(m-h)/M,len:M}}),s=Ec(t),c=[-i-s,-i,-i+.135,-i*.69,-i*.52,-i*.32,0,i*.34,i*.52,i*.69,i-.135,i,i+s],l=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],d=ru(t),f=[1.57,1.34,1.08];let p=19;for(let m=0;m<a.length;m++){const[_,v]=e[m],h=a[m],u=Math.ceil(h.len/1.89);for(let M=m?1:0;M<=u;M++){const g=M/u,x=o+h.len*g;let b=h.x,A=h.z;if(M===u&&a[m+1]){const P=a[m+1],U=Math.max(.8,1+h.x*P.x+h.z*P.z);b=(b+P.x)/U,A=(A+P.z)/U}const T=_+h.z*h.len*g,y=v-h.x*h.len*g,E=i,S=(P,U=0,N=d)=>[T+b*P+h.z*U,(N-ou(t,P,E))*Math.min(1,Math.max(0,(i+s-Math.abs(P))/s)),y+A*P-h.x*U],w=c.map((P,U)=>{const N=U<=2||U>=10,I=U===0||U===12,O=z(-1,1)*(I?.064:N?.024:.031)+.023*We(x*.91+U*.065)+(I?Math.sign(P)*.056*ze(x*.57+U):0),H=(.98+.055*We(.86*x+P)+.041*ze(x*.36-P*3.9)+z(-.034,.034))*l[U],B=U===1||U===11||I?P:P+O;return{u:B,l:x,point:S(B),color:Ee(f,H)}});if(r)for(let P=0;P<w.length-1;P++){const U=P===0||P===w.length-2,N=[r[P],r[P+1],w[P+1],w[P]],I=N.map(H=>H.point),O=U?2.2:5.6;De.face(...I,N.map(H=>U?Ee([1.32,1.13,.97],z(.94,1.05)):H.color),U?"gravel":"asphalt",null,N.map(H=>[H.u/O,H.l/O]))}if(r&&Et(T,y)<121)for(const P of[-1,1]){const U=P*E;for(let N=0;N<7;N++){const I=-N*h.len/(u*7),O=z(.02,.105),H=U+P*(.032*We(x*5.73+N)+z(-.034,.03)),B=H-P*O,X=H+P*z(.02,.15);De.face(S(B,I,d+.002),S(X,I+.08,d+.002),S(X,I-.179,d+.002),S(H,I-.084,d+.002),Ee([.82,.76,.64],z(.8,1.38)),"gravel",[.13,.162])}}if(z()<.105&&M>0){let P=z(-.72,.72)*i,U=-.65;const N=z(-.4,.4);for(let I=0;I<10;I++){const O=Math.min(i-.07,Math.max(-i+.07,P+z(-.126,.13)+N*.23)),H=U+z(.055,.214),B=z(.003,.014);De.face(S(P-B,U,d+.002),S(P+B,U,d+.002),S(O+B,H,d+.002),S(O-B,H,d+.002),"#383839","cracks"),P=O,U=H}}if(M%2===0)for(let P=0;P<2;P++){const U=(z()>.5?-1:1)*(i+z(-.22,.58)),[N,I,O]=S(U,z(-.54,.54),d+.008),H=z(.008,.046);Ut(N,O)<-.28||De.face([N-H,I,O],[N,I+.005,O+H*.6],[N+H,I,O-H*.55],null,Xt(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(x>p&&(p=x+36,Et(T,y)>137)){const[P,,U]=S(E+1.42);if(Ut(P,U)>.28&&!Ct(P,U,.4)){const N=new Ze(P,U,Math.atan2(-h.x,-h.z));N.post(0,0,.102,6.2,"#928473",6),N.block(0,0,.19,.19,6.2),N.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),N.box(0,5.99,1.8,.43,.12,.62,"#494b49"),ea(N,0,1.8,5.9)}}r=w}o+=h.len}}function ig(e){const t=56/ar;for(let i=-fo;i<fo;i+=56)for(let o=-fo;o<fo;o+=56){if(Et(i+56/2,o+56/2)>697)continue;const r=[],a=[],s=[],c=[],l=[];for(let p=0;p<=t;p++)for(let m=0;m<=t;m++){const _=i+m*ar,v=o+p*ar,h=Bo(_,v),u=1/Math.hypot(h.x,1,h.z),M=.86+.14*ze(.123*_+.059*v)+.06*We(.33*v)*We(.22*_);r.push(_,ft(_,v),v),a.push(1.18*M,1.33*M,.97*M),s.push(_/6.08,-v/6.08),l.push(-h.x*u,u,-h.z*u);const g=m+p*(t+1);m<t&&p<t&&!iu(_,v)&&c.push(g,g+t+1,g+1,g+t+1,g+t+2,g+1)}const d=new un;for(const[p,m,_]of[["position",r,3],["normal",l,3],["color",a,3],["uv",s,2]])d.setAttribute(p,new On(m,_));d.setIndex(c),d.computeBoundingSphere();const f=new lt(d,pt.grass);f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.name="grass",e.add(f),ai.push([f,"grass"])}}function og(e){yt("cracks"),ig(e);const n=new Map;for(const{x:i,z:o,n:r,step:a}of nu){const s=Math.floor(i/16)*2048+Math.floor(o/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:l,uv:d,index:f}=n.get(s),p=c.length/3;for(let m=0;m<=r;m++)for(let _=0;_<=r;_++){const v=i+_*a,h=o+m*a,u=zn(v,h),M=Math.min(1,-Math.min(0,u)*4),g=Math.min(1,Math.max(0,u)*2);c.push(v,ft(v,h),h),d.push(v/6.08,-h/6.08);const x=.86+.14*ze(.123*v+.059*h)+.06*We(.33*h)*We(.22*v);l.push(x*(1.18-M*.94+g*.14),x*(1.33-M*.94-g*.26),x*(.97-M*.56-g*.06));const b=p+m*(r+1)+_;_<r&&m<r&&f.push(b,b+r+1,b+1,b+r+1,b+r+2,b+1)}}for(const{v:i,color:o,uv:r,index:a}of n.values()){const s=new un;for(const[l,d,f]of[["position",i,3],["color",o,3],["uv",r,2]])s.setAttribute(l,new On(d,f));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new lt(s,pt.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",e.add(c),ai.push([c,"grass"])}X1(Ja),Ja.forEach((i,o)=>{o>1&&ng(i,o)});const t=Math.ceil(rr*an/2.32);for(let i=0;i<t;i++){const o=i*an/t;new Ze((rr-.18)*We(o),(rr-.18)*ze(o),o).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function rg(e,n,t){const i=new tu(15199999,15850176,1.26),o=new Zr(16773082,3.15);e.add(i,o,o.target),o.castShadow=!0;const r=19;Object.assign(o.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),o.shadow.mapSize.setScalar(1024),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-25e-5,o.shadow.normalBias=.025,o.shadow.radius=2,n.shadowMap.type=jr,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,l,d,f=!1)=>{i.color.copy(d.ambient),i.groundColor.copy(d.ground),i.intensity=d.hemi,o.color.copy(d.sun),o.intensity=d.power,!(!f&&Et(c-a,l-s)<5)&&(a=c,s=l,o.position.set(c,ft(c,l),l).addScaledVector(d.dir,57),o.target.position.set(c,ft(c,l),l),n.shadowMap.needsUpdate=!0)}}function ag(e,n=qt.maps,t=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":e?t?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function Ks(e){return e===401||e===403||e===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":e===429?"Kuota Google Maps habis.":e===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function sg(e,n,t,i,o){const r=()=>new Promise(F=>requestAnimationFrame(()=>F())),a=async F=>{i(F),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),l=c?.getExtension("WEBGL_debug_renderer_info"),d=l&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(l.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const f=d&&qt.maps.source!=="google"?null:e.getContext("webgl2",s),p=f?new Yh({canvas:e,context:f,...s}):null,m=p??(await es(async()=>{const{software:F}=await import("./cpu-Cv3gtNuS.js");return{software:F}},__vite__mapDeps([0,1,2]),import.meta.url)).software(e),_=new au,v=new li(55,1,.045,650);await a("Membentuk jalan dan permukaan tanah…"),su();const h=tg(_),u=rg(_,m);og(_),xi(10876),Y1(),K1(),V1(),Zn(_),await a("Menempatkan bangunan dan penghalang…"),xi(126483),G1(),H1(),l1(),Zn(_),xi(84679),await a("Menata pohon pisang, kelapa dan semak…"),$1(),Zn(_),await a("Menyiapkan jalan dan rumah hingga 500 m…"),xi(81481),F1(),Zn(_),await a("Menyiapkan kebun dan lampu jalan…"),xi(42361),Z1(),Zn(_),await a("Merapikan bahu jalan dan rumput…"),eg(),Zn(_),xi(19771),Q1(),Zn(_),vm(ai);const M=m1(_,h,u,p),g=nm(_,p),x=cu(p),b=f1(p,_,h),A=ai.filter(([,F])=>F==="far").map(([F])=>F);await a("Memuat karakter dan animasi…");const T=await a1(),y=hm(_,T.pedestrian);_.add(T.root);const E=_.children.find(F=>F instanceof Zr);let S=1,w=60,P=1/0,U=1/0,N=-1,I=!1,O=0,H=0;const B=matchMedia("(prefers-reduced-motion: reduce)");let X,ie=4/3,ce=!1,ae;function Be(F,$){ae={fov:sr(F,$).fov,bias:F.y-vt(F.x,F.z)-qt.camera.eye,x:F.x,z:F.z,zoom:n.zoom,portrait:$<1}}function q(F,$=4/3,K=!1){ce=K,F&&(ae=void 0);const se=!!X!=!!F||$!==ie;X=F,ie=$,se&&(P=1/0,Ie())}function te(){const F=v.aspect<=1;ae&&(!n.firstPerson||n.zoom!==ae.zoom||n.riding||I)&&(ae=void 0);const $=X?sr(X,ie).fov:!I&&n.portrait?F?47:33:I?F?77:Math.min(76,360/Math.PI*Math.atan(1.072/v.aspect)):n.firstPerson?ae&&ae.portrait===F?ae.fov:(F?81:69)+(n.zoom-qt.camera.distance)*5:F?64:55;v.fov!==$&&(v.fov=$,v.updateProjectionMatrix())}let fe=qt.reference.junction,oe=qt.reference.heading,ve=qt.reference.tilt;function J(F,$){I&&(oe-=F*.13,ve=Math.max(-62,Math.min(64,ve+$*.117)))}function le(F,$=qt.reference){fe=$.junction,oe=$.heading,ve=$.tilt,I=F,P=1/0,Ie()}function Ie(){if(X){const de=document.getElementById("stage").getBoundingClientRect(),xe=Math.min(de.width,de.height*ie);for(const ne of[e,document.getElementById("weatherFX")])Object.assign(ne.style,{inset:"auto",left:de.left+(de.width-xe)/2+"px",top:de.top+(de.height-xe/ie)/2+"px",width:xe+"px",height:xe/ie+"px"})}else for(const de of[e,document.getElementById("weatherFX")])for(const xe of["inset","left","top","width","height"])de.style.removeProperty(xe);const F=e.clientWidth||innerWidth,$=e.clientHeight||innerHeight;v.aspect=F/$,te(),v.updateProjectionMatrix();const K=qt.quality[t];"setMotionBudget"in m&&m.setMotionBudget(t==="Tinggi"?282e3:t==="Sedang"?76e3:73500);const se=p&&Ao.natural?Math.min(devicePixelRatio,Math.max(K.ratio,1.13)):S,Q=p&&t==="Tinggi"&&F>=1920?8294400:K.pixels;m.setPixelRatio(Math.min(se,Math.sqrt(Q/(F*$)))),m.setSize(F,$,!1)}function Ge(F){P=1/0,t=F;const $=qt.quality[F];if(S=Math.min(devicePixelRatio,$.ratio),w=p?$.detail:Math.min($.detail,36),p){for(const[se,Q]of Object.entries({roof:.023,cement:.009,palm:.016,teras:.006,gravel:.014})){const de=Reflect.get(pt,se);de.bumpMap=F==="Rendah"?null:de.map,de.bumpScale=Q}const K=E.shadow;K.map?.dispose(),K.map=null,K.mapSize.setScalar($.shadow||512),p.shadowMap.enabled=!0,p.shadowMap.type=F==="Rendah"?Yr:jr,p.shadowMap.needsUpdate=!0,_.traverse(se=>{se instanceof lt&&(se.material.needsUpdate=!0)})}_.fog instanceof Rc&&(_.fog.far=F==="Rendah"?98:F==="Sedang"?122:139),Ie()}Ge(t),addEventListener("resize",Ie);const Ce=ai.filter(([,F])=>F!=="far");function D(F){if(!(Math.hypot(P-F.x,U-F.z)<2)){P=F.x,U=F.z;for(const[$,K]of Ce){const se=$.geometry.boundingSphere,Q=K==="verge"||K==="litter"?Math.min(w,p?t==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(K)?w:p?t==="Rendah"?98:t==="Sedang"?122:146:91;$.visible=Math.hypot(se.center.x-F.x,se.center.z-F.z)<Q+se.radius}}}let Xe;const Oe=ag(!!p,qt.maps,navigator.onLine);function Ne(F){_.add(T.root),Xe?.dispose(),Xe=void 0,o(F+" Menggunakan rekonstruksi.")}if(Oe)Ne(Oe);else if(qt.maps.source==="google"&&p){await a("Menghubungkan Google Maps…");try{Xe=(await es(async()=>{const{createStream:F}=await import("./tiles-DgcSIse5.js");return{createStream:F}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(p,v,i),Xe.scene.add(T.root)}catch{Ne(Ks())}}const Te=()=>{Xe&&Ne("Koneksi terputus.")};addEventListener("offline",Te);let je=0,be=0;function L(F,$){te();const K=X??(I?fe:n);if(T.root.visible=!I&&!X,X){const Q=sr(X,ie).heading*Math.PI/180;v.position.set(X.x,X.y,X.z),v.lookAt(X.x+Math.sin(Q),X.y+Math.tan(X.tilt*Math.PI/180),X.z-Math.cos(Q))}else if(I){const Q=oe*Math.PI/180;v.position.set(K.x,vt(K.x,K.z)+2.26,K.z),v.lookAt(K.x+Math.sin(Q),v.position.y+Math.tan(ve*Math.PI/180),K.z-Math.cos(Q))}else if(n.portrait){T.update(n,F,!1);const Q=n.facing+n.orbit,de=n.y+(n.riding?1.628:1.596),xe=n.portraitZoom;v.position.set(n.x+Math.sin(Q)*xe,de+n.portraitTilt*xe,n.z-Math.cos(Q)*xe),v.lookAt(n.x,de,n.z)}else if(n.firstPerson){O=n.stride*Math.PI*2,H+=(Math.min(1,n.speed/1.55)-H)*(1-Math.exp(-16*F));const Q=n.eyePose(O,B.matches||H<.01?0:H);if(ae?.bias){const de=Math.hypot(n.x-ae.x,n.z-ae.z),xe=ae.bias*Math.max(0,1-de/1.6);Q.y+=xe,Q.ty+=xe,de>1.6&&(ae.bias=0)}v.position.set(Q.x,Q.y,Q.z),v.lookAt(Q.tx,Q.ty,Q.tz),T.update(n,F,!0)}else{const Q=n.camera(F,v.aspect);if(v.position.set(Q.x,Q.y,Q.z),!B.matches&&!Q.hide){const de=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),xe=n.stride*Math.PI*2,ne=.024*Math.sin(xe)*de+(n.cinema?.008*Math.sin($*2.83):0);v.position.x+=Math.cos(n.lookYaw)*ne,v.position.z+=Math.sin(n.lookYaw)*ne,v.position.y+=.019*de*Math.sin(2*xe)+(n.cinema?.008*Math.sin($*2.1):0)}v.lookAt(Q.tx,Q.target,Q.tz),T.update(n,F,Q.hide)}if(Xe){try{if(Xe.update())return m.render(Xe.scene,v),!0}catch(Q){Ne(Q instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(Q.message)?Q.message:Ks())}if(Xe)return!1}D(K);for(const Q of A)Q.position.copy(v.position),Q.updateMatrix();v.updateMatrixWorld();const se=M(K,v,$,t,I);return g(K,$,se,t),y(X?{x:X.x,z:X.z,cinema:!1}:n,v,F,se,I||!!X&&!ce,!!X&&ce),uu(K,v,se,!I&&(X?ce:Ao.life)),T.shadows(se.dir,se.shadow,se.day),p&&$-N>(t==="Tinggi"?.1:t==="Sedang"?.24:.45)&&(p.shadowMap.needsUpdate=!0,N=$),h.position.copy(v.position),b.update(v,se,$,t,S),x&&Ao.natural?x.draw(_,v,se,t,S,B.matches?0:n.turning):m.render(_,v),!X&&!I&&n.speed>.15&&(je+=F,be++,je>2.4&&(p&&be/je>46&&S<Math.min(qt.quality[t].ratio,devicePixelRatio)?(S=Math.min(qt.quality[t].ratio,devicePixelRatio,S+.08),Ie()):p&&be/je<27&&S>.64&&(S=Math.max(.64,S*.84),Ie()),je=0,be=0)),!0}await a("Memeriksa material dan jalur awal…");let R;const W=await Promise.race([Promise.all(Ho).then(()=>!0),new Promise(F=>R=window.setTimeout(()=>F(!1),9500))]);for(clearTimeout(R),(!W||Uc.length)&&o("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!L(.016,0);)await r();return n.ready(),{draw:L,studyView:le,filmView:q,matchView:Be,panStudy:J,change:Ge,get mode(){return Xe?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return Xe?.credits()},backend:p?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:F}=lu();return{blocked:F,obstacles:fu.length,ground:vt(n.x,n.z)}},dispose(){removeEventListener("resize",Ie),removeEventListener("offline",Te),T.dispose(),_.add(T.root),Xe?.dispose(),_.traverse(F=>{(F instanceof lt||F instanceof Qr)&&(F.geometry.dispose(),F.material.map?.dispose(),F.material.normalMap?.dispose(),F.material.roughnessMap?.dispose(),F.material.dispose())}),ai.length=0,x?.dispose(),b.dispose(),E.shadow.dispose(),p?.dispose(),_.clear()}}}const fg=Object.freeze(Object.defineProperty({__proto__:null,createWorld:sg},Symbol.toStringTag,{value:"Module"}));export{Am as G,Yh as W,lg as e,Ks as m,fg as w};
