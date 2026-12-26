import{aJ as pa,aK as qt,q as kt,C as Be,aL as xo,V as be,aM as ha,aN as Et,aO as jn,aP as Pt,W as vn,aQ as rt,aR as on,s as si,u as un,g as _t,e as bt,aS as En,aT as ma,aU as _a,L as Mt,aV as ga,aW as va,aX as Ea,v as ct,P as Pn,aY as Sa,aZ as pi,a_ as Bt,a$ as ii,b0 as ji,b1 as In,U as Nn,p as Ao,b2 as Ta,b3 as nn,b4 as ri,b5 as Ma,b6 as xa,b7 as An,b8 as Aa,b9 as Ra,ba,bb as Ca,bc as wa,bd as La,be as Pa,bf as ya,bg as Ua,bh as Da,bi as Ia,bj as Na,bk as Oa,bl as Fa,bm as Ba,bn as Ro,bo,bp as On,bq as $n,br as Gt,bs as Cn,bt as Co,bu as cn,bv as Ga,bw as Ha,bx as Va,by as ka,bz as wo,bA as za,bB as Wa,bC as Xa,a8 as Ka,bD as qe,X as qa,Y as Ya,bE as ja,k as dn,B as jt,a5 as Ht,M as ft,aI as Lo,bF as ln,bG as Nt,bH as oi,bI as Po,bJ as yo,bK as Fn,x as ai,bL as $a,bM as Za,bN as Qa,bO as Uo,bP as an,bQ as Ja,bR as es,bS as ts,bT as Do,bU as ns,bV as Io,bW as No,bX as hi,bY as mi,bZ as _i,b_ as gi,b$ as et,c0 as sr,c1 as cr,c2 as lr,c3 as fr,c4 as ur,c5 as dr,c6 as pr,c7 as hr,c8 as mr,c9 as _r,ca as gr,cb as vr,cc as Er,cd as Sr,ce as Tr,cf as Mr,cg as xr,ch as Ar,ci as Rr,cj as br,ck as Cr,cl as vi,cm as wr,cn as Lr,co as is,cp as Pr,cq as yr,cr as Ur,cs as Ii,ct as Ni,cu as Oi,cv as Fi,cw as Bi,cx as Gi,cy as Hi,cz as rs,cA as Dr,cB as os,cC as Zn,cD as as,cE as Ir,cF as Nr,ab as Vi,cG as ki,cH as zi,cI as ss,cJ as Oo,cK as cs,cL as ci,cM as ls,cN as fs,cO as Fo,a2 as li,cP as Or,cQ as $i,cR as Fr,cS as Bo,cT as Bn,cU as Sn,O as Go,d as Ut,cV as us,cW as ds,cX as ps,cY as Br,cZ as vt,c_ as hs,a as ms,c$ as _s,d0 as gs,d1 as vs,d2 as Es,d3 as Ss,d4 as Ts,d5 as Ms,d6 as xs,d7 as As,d8 as Rs,d9 as bs,da as Cs,db as ws,dc as Ls,dd as Ps,n as Tt,de as Yt,a6 as Vt,df as ys,dg as Wi,dh as Ho,G as fn,c as Us,T as Hn,a3 as Ds,a4 as Is,di as Vo,i as Ns,dj as ko,f as zo,F as _n,Z as Ei,dk as Os,dl as Fs,dm as Bs,dn as yn,dp as Wo,dq as Dt,dr as Gs,ac as Hs,D as Vs,ds as ks,dt as zs,du as Xo,dv as Ws,dw as Xs,dx as Ks,dy as Si,dz as qs,dA as Ys,dB as js,aa as $s,dC as Zs,dD as Qs,dE as Js,dF as e1,dG as Ko,dH as t1,dI as n1,dJ as qo,dK as i1,dL as Gr,dM as Hr,dN as Vr,dO as r1,dP as o1,dQ as a1,a9 as s1,l as kr,dR as c1,K as l1}from"./controller-CHBzhlpX.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yo(){let e=null,n=!1,t=null,i=null;function r(o,a){t(o,a),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function f1(e){const n=new WeakMap;function t(s,l){const f=s.array,p=s.usage,d=f.byteLength,m=e.createBuffer();e.bindBuffer(l,m),e.bufferData(l,f,p),s.onUploadCallback();let S;if(f instanceof Float32Array)S=e.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)S=e.SHORT;else if(f instanceof Uint32Array)S=e.UNSIGNED_INT;else if(f instanceof Int32Array)S=e.INT;else if(f instanceof Int8Array)S=e.BYTE;else if(f instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:S,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,l,f){const p=l.array,d=l.updateRanges;if(e.bindBuffer(f,s),d.length===0)e.bufferSubData(f,0,p);else{d.sort((S,C)=>S.start-C.start);let m=0;for(let S=1;S<d.length;S++){const C=d[m],A=d[S];A.start<=C.start+C.count+1?C.count=Math.max(C.count,A.start+A.count-C.start):(++m,d[m]=A)}d.length=m+1;for(let S=0,C=d.length;S<C;S++){const A=d[S];e.bufferSubData(f,A.start*p.BYTES_PER_ELEMENT,p,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=n.get(s);l&&(e.deleteBuffer(l.buffer),n.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const p=n.get(s);(!p||p.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,t(s,l));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,s,l),f.version=s.version}}return{get:r,remove:o,update:a}}var u1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E1=`#ifdef USE_BATCHING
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
#endif`,S1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I1=`#define PI 3.141592653589793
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
} // validated`,N1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O1=`vec3 transformedNormal = objectNormal;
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
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",k1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ec=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nc=`uniform bool receiveShadow;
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
#endif`,ic=`#ifdef USE_ENVMAP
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
#endif`,rc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ac=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cc=`PhysicalMaterial material;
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
#endif`,lc=`struct PhysicalMaterial {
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
}`,fc=`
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
#endif`,uc=`#if defined( RE_IndirectDiffuse )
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
#endif`,dc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_c=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ec=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sc=`#if defined( USE_POINTS_UV )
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
#endif`,Tc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ac=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bc=`#ifdef USE_MORPHTARGETS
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
#endif`,Cc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dc=`#ifdef USE_NORMALMAP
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
#endif`,Ic=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jc=`float getShadowMask() {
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
}`,$c=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zc=`#ifdef USE_SKINNING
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
#endif`,Qc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jc=`#ifdef USE_SKINNING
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
#endif`,el=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,il=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rl=`#ifdef USE_TRANSMISSION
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
#endif`,ol=`#ifdef USE_TRANSMISSION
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
#endif`,al=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ll=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ul=`uniform sampler2D t2D;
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
}`,dl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ml=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_l=`#include <common>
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
}`,gl=`#if DEPTH_PACKING == 3200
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
}`,vl=`#define DISTANCE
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
}`,El=`#define DISTANCE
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
}`,Sl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ml=`uniform float scale;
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
}`,xl=`uniform vec3 diffuse;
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
}`,Al=`#include <common>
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
}`,Rl=`uniform vec3 diffuse;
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
}`,bl=`#define LAMBERT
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
}`,Cl=`#define LAMBERT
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
}`,wl=`#define MATCAP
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
}`,Ll=`#define MATCAP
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
}`,Pl=`#define NORMAL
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
}`,yl=`#define NORMAL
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
}`,Ul=`#define PHONG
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
}`,Dl=`#define PHONG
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
}`,Il=`#define STANDARD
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
}`,Nl=`#define STANDARD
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
}`,Ol=`#define TOON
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
}`,Fl=`#define TOON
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
}`,Bl=`uniform float size;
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
}`,Gl=`uniform vec3 diffuse;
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
}`,Hl=`#include <common>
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
}`,Vl=`uniform vec3 color;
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
}`,kl=`uniform float rotation;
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
}`,zl=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:u1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:h1,alphatest_fragment:m1,alphatest_pars_fragment:_1,aomap_fragment:g1,aomap_pars_fragment:v1,batching_pars_vertex:E1,batching_vertex:S1,begin_vertex:T1,beginnormal_vertex:M1,bsdfs:x1,iridescence_fragment:A1,bumpmap_pars_fragment:R1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:C1,clipping_planes_pars_vertex:w1,clipping_planes_vertex:L1,color_fragment:P1,color_pars_fragment:y1,color_pars_vertex:U1,color_vertex:D1,common:I1,cube_uv_reflection_fragment:N1,defaultnormal_vertex:O1,displacementmap_pars_vertex:F1,displacementmap_vertex:B1,emissivemap_fragment:G1,emissivemap_pars_fragment:H1,colorspace_fragment:V1,colorspace_pars_fragment:k1,envmap_fragment:z1,envmap_common_pars_fragment:W1,envmap_pars_fragment:X1,envmap_pars_vertex:K1,envmap_physical_pars_fragment:ic,envmap_vertex:q1,fog_vertex:Y1,fog_pars_vertex:j1,fog_fragment:$1,fog_pars_fragment:Z1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:J1,lights_lambert_fragment:ec,lights_lambert_pars_fragment:tc,lights_pars_begin:nc,lights_toon_fragment:rc,lights_toon_pars_fragment:oc,lights_phong_fragment:ac,lights_phong_pars_fragment:sc,lights_physical_fragment:cc,lights_physical_pars_fragment:lc,lights_fragment_begin:fc,lights_fragment_maps:uc,lights_fragment_end:dc,logdepthbuf_fragment:pc,logdepthbuf_pars_fragment:hc,logdepthbuf_pars_vertex:mc,logdepthbuf_vertex:_c,map_fragment:gc,map_pars_fragment:vc,map_particle_fragment:Ec,map_particle_pars_fragment:Sc,metalnessmap_fragment:Tc,metalnessmap_pars_fragment:Mc,morphinstance_vertex:xc,morphcolor_vertex:Ac,morphnormal_vertex:Rc,morphtarget_pars_vertex:bc,morphtarget_vertex:Cc,normal_fragment_begin:wc,normal_fragment_maps:Lc,normal_pars_fragment:Pc,normal_pars_vertex:yc,normal_vertex:Uc,normalmap_pars_fragment:Dc,clearcoat_normal_fragment_begin:Ic,clearcoat_normal_fragment_maps:Nc,clearcoat_pars_fragment:Oc,iridescence_pars_fragment:Fc,opaque_fragment:Bc,packing:Gc,premultiplied_alpha_fragment:Hc,project_vertex:Vc,dithering_fragment:kc,dithering_pars_fragment:zc,roughnessmap_fragment:Wc,roughnessmap_pars_fragment:Xc,shadowmap_pars_fragment:Kc,shadowmap_pars_vertex:qc,shadowmap_vertex:Yc,shadowmask_pars_fragment:jc,skinbase_vertex:$c,skinning_pars_vertex:Zc,skinning_vertex:Qc,skinnormal_vertex:Jc,specularmap_fragment:el,specularmap_pars_fragment:tl,tonemapping_fragment:nl,tonemapping_pars_fragment:il,transmission_fragment:rl,transmission_pars_fragment:ol,uv_pars_fragment:al,uv_pars_vertex:sl,uv_vertex:cl,worldpos_vertex:ll,background_vert:fl,background_frag:ul,backgroundCube_vert:dl,backgroundCube_frag:pl,cube_vert:hl,cube_frag:ml,depth_vert:_l,depth_frag:gl,distanceRGBA_vert:vl,distanceRGBA_frag:El,equirect_vert:Sl,equirect_frag:Tl,linedashed_vert:Ml,linedashed_frag:xl,meshbasic_vert:Al,meshbasic_frag:Rl,meshlambert_vert:bl,meshlambert_frag:Cl,meshmatcap_vert:wl,meshmatcap_frag:Ll,meshnormal_vert:Pl,meshnormal_frag:yl,meshphong_vert:Ul,meshphong_frag:Dl,meshphysical_vert:Il,meshphysical_frag:Nl,meshtoon_vert:Ol,meshtoon_frag:Fl,points_vert:Bl,points_frag:Gl,shadow_vert:Hl,shadow_frag:Vl,sprite_vert:kl,sprite_frag:zl},re={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},yt={basic:{uniforms:vt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:vt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Be(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:vt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:vt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:vt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Be(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:vt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:vt([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:vt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:vt([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:vt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:vt([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:vt([re.common,re.displacementmap,{referencePosition:{value:new be},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:vt([re.lights,re.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};yt.physical={uniforms:vt([yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const zn={r:0,b:0,g:0},Qt=new $i,Wl=new Pt;function Xl(e,n,t,i,r,o,a){const s=new Be(0);let l=o===!0?0:1,f,p,d=null,m=0,S=null;function C(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:n).get(v)),v}function A(E){let v=!1;const P=C(E);P===null?c(s,l):P&&P.isColor&&(c(P,1),v=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function u(E,v){const P=C(v);P&&(P.isCubeTexture||P.mapping===ci)?(p===void 0&&(p=new ft(new li(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Or(yt.backgroundCube.uniforms),vertexShader:yt.backgroundCube.vertexShader,fragmentShader:yt.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(w,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Qt.copy(v.backgroundRotation),Qt.x*=-1,Qt.y*=-1,Qt.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Qt.y*=-1,Qt.z*=-1),p.material.uniforms.envMap.value=P,p.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Wl.makeRotationFromEuler(Qt)),p.material.toneMapped=rt.getTransfer(P.colorSpace)!==et,(d!==P||m!==P.version||S!==e.toneMapping)&&(p.material.needsUpdate=!0,d=P,m=P.version,S=e.toneMapping),p.layers.enableAll(),E.unshift(p,p.geometry,p.material,0,0,null)):P&&P.isTexture&&(f===void 0&&(f=new ft(new ai(2,2),new dn({name:"BackgroundMaterial",uniforms:Or(yt.background.uniforms),vertexShader:yt.background.vertexShader,fragmentShader:yt.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=P,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.toneMapped=rt.getTransfer(P.colorSpace)!==et,P.matrixAutoUpdate===!0&&P.updateMatrix(),f.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||m!==P.version||S!==e.toneMapping)&&(f.material.needsUpdate=!0,d=P,m=P.version,S=e.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null))}function c(E,v){E.getRGB(zn,Fo(e)),i.buffers.color.setClear(zn.r,zn.g,zn.b,v,a)}function T(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,v=1){s.set(E),l=v,c(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,c(s,l)},render:A,addToRenderList:u,dispose:T}}function Kl(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=m(null);let o=r,a=!1;function s(_,b,V,F,k){let z=!1;const N=d(F,V,b);o!==N&&(o=N,f(o.object)),z=S(_,F,V,k),z&&C(_,F,V,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(_,b,V,F),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function l(){return e.createVertexArray()}function f(_){return e.bindVertexArray(_)}function p(_){return e.deleteVertexArray(_)}function d(_,b,V){const F=V.wireframe===!0;let k=i[_.id];k===void 0&&(k={},i[_.id]=k);let z=k[b.id];z===void 0&&(z={},k[b.id]=z);let N=z[F];return N===void 0&&(N=m(l()),z[F]=N),N}function m(_){const b=[],V=[],F=[];for(let k=0;k<t;k++)b[k]=0,V[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:V,attributeDivisors:F,object:_,attributes:{},index:null}}function S(_,b,V,F){const k=o.attributes,z=b.attributes;let N=0;const j=V.getAttributes();for(const H in j)if(j[H].location>=0){const me=k[H];let Ee=z[H];if(Ee===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Ee=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Ee=_.instanceColor)),me===void 0||me.attribute!==Ee||Ee&&me.data!==Ee.data)return!0;N++}return o.attributesNum!==N||o.index!==F}function C(_,b,V,F){const k={},z=b.attributes;let N=0;const j=V.getAttributes();for(const H in j)if(j[H].location>=0){let me=z[H];me===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(me=_.instanceColor));const Ee={};Ee.attribute=me,me&&me.data&&(Ee.data=me.data),k[H]=Ee,N++}o.attributes=k,o.attributesNum=N,o.index=F}function A(){const _=o.newAttributes;for(let b=0,V=_.length;b<V;b++)_[b]=0}function u(_){c(_,0)}function c(_,b){const V=o.newAttributes,F=o.enabledAttributes,k=o.attributeDivisors;V[_]=1,F[_]===0&&(e.enableVertexAttribArray(_),F[_]=1),k[_]!==b&&(e.vertexAttribDivisor(_,b),k[_]=b)}function T(){const _=o.newAttributes,b=o.enabledAttributes;for(let V=0,F=b.length;V<F;V++)b[V]!==_[V]&&(e.disableVertexAttribArray(V),b[V]=0)}function E(_,b,V,F,k,z,N){N===!0?e.vertexAttribIPointer(_,b,V,k,z):e.vertexAttribPointer(_,b,V,F,k,z)}function v(_,b,V,F){A();const k=F.attributes,z=V.getAttributes(),N=b.defaultAttributeValues;for(const j in z){const H=z[j];if(H.location>=0){let ee=k[j];if(ee===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){const me=ee.normalized,Ee=ee.itemSize,ge=n.get(ee);if(ge===void 0)continue;const He=ge.buffer,K=ge.type,Q=ge.bytesPerElement,ae=K===e.INT||K===e.UNSIGNED_INT||ee.gpuType===Uo;if(ee.isInterleavedBufferAttribute){const ne=ee.data,Se=ne.stride,Ve=ee.offset;if(ne.isInstancedInterleavedBuffer){for(let X=0;X<H.locationSize;X++)c(H.location+X,ne.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let X=0;X<H.locationSize;X++)u(H.location+X);e.bindBuffer(e.ARRAY_BUFFER,He);for(let X=0;X<H.locationSize;X++)E(H.location+X,Ee/H.locationSize,K,me,Se*Q,(Ve+Ee/H.locationSize*X)*Q,ae)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)c(H.location+ne,ee.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<H.locationSize;ne++)u(H.location+ne);e.bindBuffer(e.ARRAY_BUFFER,He);for(let ne=0;ne<H.locationSize;ne++)E(H.location+ne,Ee/H.locationSize,K,me,Ee*Q,Ee/H.locationSize*ne*Q,ae)}}else if(N!==void 0){const me=N[j];if(me!==void 0)switch(me.length){case 2:e.vertexAttrib2fv(H.location,me);break;case 3:e.vertexAttrib3fv(H.location,me);break;case 4:e.vertexAttrib4fv(H.location,me);break;default:e.vertexAttrib1fv(H.location,me)}}}}T()}function P(){I();for(const _ in i){const b=i[_];for(const V in b){const F=b[V];for(const k in F)p(F[k].object),delete F[k];delete b[V]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const b=i[_.id];for(const V in b){const F=b[V];for(const k in F)p(F[k].object),delete F[k];delete b[V]}delete i[_.id]}function L(_){for(const b in i){const V=i[b];if(V[_.id]===void 0)continue;const F=V[_.id];for(const k in F)p(F[k].object),delete F[k];delete V[_.id]}}function I(){M(),a=!0,o!==r&&(o=r,f(o.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:L,initAttributes:A,enableAttribute:u,disableUnusedAttributes:T}}function ql(e,n,t){let i;function r(f){i=f}function o(f,p){e.drawArrays(i,f,p),t.update(p,i,1)}function a(f,p,d){d!==0&&(e.drawArraysInstanced(i,f,p,d),t.update(p,i,d))}function s(f,p,d){if(d===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,p,0,d);let S=0;for(let C=0;C<d;C++)S+=p[C];t.update(S,i,1)}function l(f,p,d,m){if(d===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let C=0;C<f.length;C++)a(f[C],p[C],m[C]);else{S.multiDrawArraysInstancedWEBGL(i,f,0,p,0,m,0,d);let C=0;for(let A=0;A<d;A++)C+=p[A]*m[A];t.update(C,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Yl(e,n,t,i){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==Bt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(L){const I=L===si&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==un&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==an&&!I)}function l(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const p=l(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const d=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),C=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=C>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:S,maxVertexTextures:C,maxTextureSize:A,maxCubemapSize:u,maxAttributes:c,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:P,maxSamples:w}}function jl(e){const n=this;let t=null,i=0,r=!1,o=!1;const a=new Ka,s=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){const S=d.length!==0||m||i!==0||r;return r=m,i=d.length,S},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,m){t=p(d,m,0)},this.setState=function(d,m,S){const C=d.clippingPlanes,A=d.clipIntersection,u=d.clipShadows,c=e.get(d);if(!r||C===null||C.length===0||o&&!u)o?p(null):f();else{const T=o?0:i,E=T*4;let v=c.clippingState||null;l.value=v,v=p(C,m,E,S);for(let P=0;P!==E;++P)v[P]=t[P];c.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=T}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function p(d,m,S,C){const A=d!==null?d.length:0;let u=null;if(A!==0){if(u=l.value,C!==!0||u===null){const c=S+A*4,T=m.matrixWorldInverse;s.getNormalMatrix(T),(u===null||u.length<c)&&(u=new Float32Array(c));for(let E=0,v=S;E!==A;++E,v+=4)a.copy(d[E]).applyMatrix4(T,s),a.normal.toArray(u,v),u[v+3]=a.constant}l.value=u,l.needsUpdate=!0}return n.numPlanes=A,n.numIntersection=0,u}}function $l(e){let n=new WeakMap;function t(a,s){return s===ki?a.mapping=Bn:s===zi&&(a.mapping=Sn),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===ki||s===zi)if(n.has(a)){const l=n.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const f=new ss(l.height);return f.fromEquirectangularTexture(e,a),n.set(a,f),a.addEventListener("dispose",r),t(f.texture,a.mapping)}else return null}}return a}function r(a){const s=a.target;s.removeEventListener("dispose",r);const l=n.get(s);l!==void 0&&(n.delete(s),l.dispose())}function o(){n=new WeakMap}return{get:i,dispose:o}}const mn=4,zr=[.125,.215,.35,.446,.526,.582],rn=20,Ti=new Go,Wr=new Be;let Mi=null,xi=0,Ai=0,Ri=!1;const tn=(1+Math.sqrt(5))/2,hn=1/tn,Xr=[new be(-tn,hn,0),new be(tn,hn,0),new be(-hn,0,tn),new be(hn,0,tn),new be(0,tn,-hn),new be(0,tn,hn),new be(-1,1,-1),new be(1,1,-1),new be(-1,1,1),new be(1,1,1)],Zl=new be;class Kr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,o={}){const{size:a=256,position:s=Zl}=o;Mi=this._renderer.getRenderTarget(),xi=this._renderer.getActiveCubeFace(),Ai=this._renderer.getActiveMipmapLevel(),Ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,i,r,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Mi,xi,Ai),this._renderer.xr.enabled=Ri,n.scissorTest=!1,Wn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Bn||n.mapping===Sn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Mi=this._renderer.getRenderTarget(),xi=this._renderer.getActiveCubeFace(),Ai=this._renderer.getActiveMipmapLevel(),Ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:si,format:Bt,colorSpace:Mt,depthBuffer:!1},r=qr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qr(n,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ql(o)),this._blurMaterial=Jl(o,n,t)}return r}_compileMaterial(n){const t=new ft(this._lodPlanes[0],n);this._renderer.compile(t,Ti)}_sceneToCubeUV(n,t,i,r,o){const l=new Pn(90,1,t,i),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,S=d.toneMapping;d.getClearColor(Wr),d.toneMapping=qt,d.autoClear=!1;const C=new Ut({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),A=new ft(new li,C);let u=!1;const c=n.background;c?c.isColor&&(C.color.copy(c),n.background=null,u=!0):(C.color.copy(Wr),u=!0);for(let T=0;T<6;T++){const E=T%3;E===0?(l.up.set(0,f[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+p[T],o.y,o.z)):E===1?(l.up.set(0,0,f[T]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+p[T],o.z)):(l.up.set(0,f[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+p[T]));const v=this._cubeSize;Wn(r,E*v,T>2?v:0,v,v),d.setRenderTarget(r),u&&d.render(A,l),d.render(n,l)}A.geometry.dispose(),A.material.dispose(),d.toneMapping=S,d.autoClear=m,n.background=c}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===Bn||n.mapping===Sn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yr());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=n;const l=this._cubeSize;Wn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ti)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Xr[(r-o-1)%Xr.length];this._blur(n,o-1,o,a,s)}t.autoClear=i}_blur(n,t,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,i,r,"latitudinal",o),this._halfBlur(a,n,i,i,r,"longitudinal",o)}_halfBlur(n,t,i,r,o,a,s){const l=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,d=new ft(this._lodPlanes[r],f),m=f.uniforms,S=this._sizeLods[i]-1,C=isFinite(o)?Math.PI/(2*S):2*Math.PI/(2*rn-1),A=o/C,u=isFinite(o)?1+Math.floor(p*A):rn;u>rn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${rn}`);const c=[];let T=0;for(let L=0;L<rn;++L){const I=L/A,M=Math.exp(-I*I/2);c.push(M),L===0?T+=M:L<u&&(T+=2*M)}for(let L=0;L<c.length;L++)c[L]=c[L]/T;m.envMap.value=n.texture,m.samples.value=u,m.weights.value=c,m.latitudinal.value=a==="latitudinal",s&&(m.poleAxis.value=s);const{_lodMax:E}=this;m.dTheta.value=C,m.mipInt.value=E-i;const v=this._sizeLods[r],P=3*v*(r>E-mn?r-E+mn:0),w=4*(this._cubeSize-v);Wn(t,P,w,3*v,2*v),l.setRenderTarget(t),l.render(d,Ti)}}function Ql(e){const n=[],t=[],i=[];let r=e;const o=e-mn+1+zr.length;for(let a=0;a<o;a++){const s=Math.pow(2,r);t.push(s);let l=1/s;a>e-mn?l=zr[a-e+mn-1]:a===0&&(l=0),i.push(l);const f=1/(s-2),p=-f,d=1+f,m=[p,p,d,p,d,d,p,p,d,d,p,d],S=6,C=6,A=3,u=2,c=1,T=new Float32Array(A*C*S),E=new Float32Array(u*C*S),v=new Float32Array(c*C*S);for(let w=0;w<S;w++){const L=w%3*2/3-1,I=w>2?0:-1,M=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];T.set(M,A*C*w),E.set(m,u*C*w);const _=[w,w,w,w,w,w];v.set(_,c*C*w)}const P=new jt;P.setAttribute("position",new Ht(T,A)),P.setAttribute("uv",new Ht(E,u)),P.setAttribute("faceIndex",new Ht(v,c)),n.push(P),r>mn&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function qr(e,n,t){const i=new vn(e,n,t);return i.texture.mapping=ci,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wn(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function Jl(e,n,t){const i=new Float32Array(rn),r=new be(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:rn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zi(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Yr(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zi(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function jr(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Zi(){return`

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
	`}function ef(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const l=s.mapping,f=l===ki||l===zi,p=l===Bn||l===Sn;if(f||p){let d=n.get(s);const m=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==m)return t===null&&(t=new Kr(e)),d=f?t.fromEquirectangular(s,d):t.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,n.set(s,d),d.texture;if(d!==void 0)return d.texture;{const S=s.image;return f&&S&&S.height>0||p&&S&&r(S)?(t===null&&(t=new Kr(e)),d=f?t.fromEquirectangular(s):t.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,n.set(s,d),s.addEventListener("dispose",o),d.texture):null}}}return s}function r(s){let l=0;const f=6;for(let p=0;p<f;p++)s[p]!==void 0&&l++;return l===f}function o(s){const l=s.target;l.removeEventListener("dispose",o);const f=n.get(l);f!==void 0&&(n.delete(l),f.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function tf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&jn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function nf(e,n,t,i){const r={},o=new WeakMap;function a(d){const m=d.target;m.index!==null&&n.remove(m.index);for(const C in m.attributes)n.remove(m.attributes[C]);m.removeEventListener("dispose",a),delete r[m.id];const S=o.get(m);S&&(n.remove(S),o.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function s(d,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,t.memory.geometries++),m}function l(d){const m=d.attributes;for(const S in m)n.update(m[S],e.ARRAY_BUFFER)}function f(d){const m=[],S=d.index,C=d.attributes.position;let A=0;if(S!==null){const T=S.array;A=S.version;for(let E=0,v=T.length;E<v;E+=3){const P=T[E+0],w=T[E+1],L=T[E+2];m.push(P,w,w,L,L,P)}}else if(C!==void 0){const T=C.array;A=C.version;for(let E=0,v=T.length/3-1;E<v;E+=3){const P=E+0,w=E+1,L=E+2;m.push(P,w,w,L,L,P)}}else return;const u=new(ps(m)?us:ds)(m,1);u.version=A;const c=o.get(d);c&&n.remove(c),o.set(d,u)}function p(d){const m=o.get(d);if(m){const S=d.index;S!==null&&m.version<S.version&&f(d)}else f(d);return o.get(d)}return{get:s,update:l,getWireframeAttribute:p}}function rf(e,n,t){let i;function r(m){i=m}let o,a;function s(m){o=m.type,a=m.bytesPerElement}function l(m,S){e.drawElements(i,S,o,m*a),t.update(S,i,1)}function f(m,S,C){C!==0&&(e.drawElementsInstanced(i,S,o,m*a,C),t.update(S,i,C))}function p(m,S,C){if(C===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,o,m,0,C);let u=0;for(let c=0;c<C;c++)u+=S[c];t.update(u,i,1)}function d(m,S,C,A){if(C===0)return;const u=n.get("WEBGL_multi_draw");if(u===null)for(let c=0;c<m.length;c++)f(m[c]/a,S[c],A[c]);else{u.multiDrawElementsInstancedWEBGL(i,S,0,o,m,0,A,0,C);let c=0;for(let T=0;T<C;T++)c+=S[T]*A[T];t.update(c,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=d}function of(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(o/3);break;case e.LINES:t.lines+=s*(o/2);break;case e.LINE_STRIP:t.lines+=s*(o-1);break;case e.LINE_LOOP:t.lines+=s*o;break;case e.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function af(e,n,t){const i=new WeakMap,r=new Et;function o(a,s,l){const f=a.morphTargetInfluences,p=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=p!==void 0?p.length:0;let m=i.get(s);if(m===void 0||m.count!==d){let M=function(){L.dispose(),i.delete(s),s.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();const S=s.morphAttributes.position!==void 0,C=s.morphAttributes.normal!==void 0,A=s.morphAttributes.color!==void 0,u=s.morphAttributes.position||[],c=s.morphAttributes.normal||[],T=s.morphAttributes.color||[];let E=0;S===!0&&(E=1),C===!0&&(E=2),A===!0&&(E=3);let v=s.attributes.position.count*E,P=1;v>n.maxTextureSize&&(P=Math.ceil(v/n.maxTextureSize),v=n.maxTextureSize);const w=new Float32Array(v*P*4*d),L=new Oo(w,v,P,d);L.type=an,L.needsUpdate=!0;const I=E*4;for(let _=0;_<d;_++){const b=u[_],V=c[_],F=T[_],k=v*P*4*_;for(let z=0;z<b.count;z++){const N=z*I;S===!0&&(r.fromBufferAttribute(b,z),w[k+N+0]=r.x,w[k+N+1]=r.y,w[k+N+2]=r.z,w[k+N+3]=0),C===!0&&(r.fromBufferAttribute(V,z),w[k+N+4]=r.x,w[k+N+5]=r.y,w[k+N+6]=r.z,w[k+N+7]=0),A===!0&&(r.fromBufferAttribute(F,z),w[k+N+8]=r.x,w[k+N+9]=r.y,w[k+N+10]=r.z,w[k+N+11]=F.itemSize===4?r.w:1)}}m={count:d,texture:L,size:new ct(v,P)},i.set(s,m),s.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let S=0;for(let A=0;A<f.length;A++)S+=f[A];const C=s.morphTargetsRelative?1:1-S;l.getUniforms().setValue(e,"morphTargetBaseInfluence",C),l.getUniforms().setValue(e,"morphTargetInfluences",f)}l.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:o}}function sf(e,n,t,i){let r=new WeakMap;function o(l){const f=i.render.frame,p=l.geometry,d=n.get(l,p);if(r.get(d)!==f&&(n.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==f&&(t.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const m=l.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return d}function a(){r=new WeakMap}function s(l){const f=l.target;f.removeEventListener("dispose",s),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const jo=new Fn,$r=new Ao(1,1),$o=new Oo,Zo=new As,Qo=new xs,Zr=[],Qr=[],Jr=new Float32Array(16),eo=new Float32Array(9),to=new Float32Array(4);function Mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let o=Zr[r];if(o===void 0&&(o=new Float32Array(r),Zr[r]=o),n!==0){i.toArray(o,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(o,s)}return o}function at(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function fi(e,n){let t=Qr[n];t===void 0&&(t=new Int32Array(n),Qr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function cf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function ff(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(at(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function df(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(at(t,i))return;to.set(i),e.uniformMatrix2fv(this.addr,!1,to),st(t,i)}}function pf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(at(t,i))return;eo.set(i),e.uniformMatrix3fv(this.addr,!1,eo),st(t,i)}}function hf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(at(t,i))return;Jr.set(i),e.uniformMatrix4fv(this.addr,!1,Jr),st(t,i)}}function mf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function _f(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function Ef(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function Tf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function Mf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function xf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?($r.compareFunction=wo,o=$r):o=jo,t.setTexture2D(n||o,r)}function Af(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Zo,r)}function Rf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||Qo,r)}function bf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||$o,r)}function Cf(e){switch(e){case 5126:return cf;case 35664:return lf;case 35665:return ff;case 35666:return uf;case 35674:return df;case 35675:return pf;case 35676:return hf;case 5124:case 35670:return mf;case 35667:case 35671:return _f;case 35668:case 35672:return gf;case 35669:case 35673:return vf;case 5125:return Ef;case 36294:return Sf;case 36295:return Tf;case 36296:return Mf;case 35678:case 36198:case 36298:case 36306:case 35682:return xf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return Rf;case 36289:case 36303:case 36311:case 36292:return bf}}function wf(e,n){e.uniform1fv(this.addr,n)}function Lf(e,n){const t=Mn(n,this.size,2);e.uniform2fv(this.addr,t)}function Pf(e,n){const t=Mn(n,this.size,3);e.uniform3fv(this.addr,t)}function yf(e,n){const t=Mn(n,this.size,4);e.uniform4fv(this.addr,t)}function Uf(e,n){const t=Mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Df(e,n){const t=Mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function If(e,n){const t=Mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Nf(e,n){e.uniform1iv(this.addr,n)}function Of(e,n){e.uniform2iv(this.addr,n)}function Ff(e,n){e.uniform3iv(this.addr,n)}function Bf(e,n){e.uniform4iv(this.addr,n)}function Gf(e,n){e.uniform1uiv(this.addr,n)}function Hf(e,n){e.uniform2uiv(this.addr,n)}function Vf(e,n){e.uniform3uiv(this.addr,n)}function kf(e,n){e.uniform4uiv(this.addr,n)}function zf(e,n,t){const i=this.cache,r=n.length,o=fi(t,r);at(i,o)||(e.uniform1iv(this.addr,o),st(i,o));for(let a=0;a!==r;++a)t.setTexture2D(n[a]||jo,o[a])}function Wf(e,n,t){const i=this.cache,r=n.length,o=fi(t,r);at(i,o)||(e.uniform1iv(this.addr,o),st(i,o));for(let a=0;a!==r;++a)t.setTexture3D(n[a]||Zo,o[a])}function Xf(e,n,t){const i=this.cache,r=n.length,o=fi(t,r);at(i,o)||(e.uniform1iv(this.addr,o),st(i,o));for(let a=0;a!==r;++a)t.setTextureCube(n[a]||Qo,o[a])}function Kf(e,n,t){const i=this.cache,r=n.length,o=fi(t,r);at(i,o)||(e.uniform1iv(this.addr,o),st(i,o));for(let a=0;a!==r;++a)t.setTexture2DArray(n[a]||$o,o[a])}function qf(e){switch(e){case 5126:return wf;case 35664:return Lf;case 35665:return Pf;case 35666:return yf;case 35674:return Uf;case 35675:return Df;case 35676:return If;case 5124:case 35670:return Nf;case 35667:case 35671:return Of;case 35668:case 35672:return Ff;case 35669:case 35673:return Bf;case 5125:return Gf;case 36294:return Hf;case 36295:return Vf;case 36296:return kf;case 35678:case 36198:case 36298:case 36306:case 35682:return zf;case 35679:case 36299:case 36307:return Wf;case 35680:case 36300:case 36308:case 36293:return Xf;case 36289:case 36303:case 36311:case 36292:return Kf}}class Yf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cf(t.type)}}class jf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qf(t.type)}}class $f{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const s=r[o];s.setValue(n,t[s.id],i)}}}const bi=/(\w+)(\])?(\[|\.)?/g;function no(e,n){e.seq.push(n),e.map[n.id]=n}function Zf(e,n,t){const i=e.name,r=i.length;for(bi.lastIndex=0;;){const o=bi.exec(i),a=bi.lastIndex;let s=o[1];const l=o[2]==="]",f=o[3];if(l&&(s=s|0),f===void 0||f==="["&&a+2===r){no(t,f===void 0?new Yf(s,e,n):new jf(s,e,n));break}else{let d=t.map[s];d===void 0&&(d=new $f(s),no(t,d)),t=d}}}class Qn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=n.getActiveUniform(t,r),a=n.getUniformLocation(t,o.name);Zf(o,a,this)}}setValue(n,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let o=0,a=t.length;o!==a;++o){const s=t[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(n,l.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,o=n.length;r!==o;++r){const a=n[r];a.id in t&&i.push(a)}return i}}function io(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Qf=37297;let Jf=0;function eu(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let a=r;a<o;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const ro=new qe;function tu(e){rt._getMatrix(ro,rt.workingColorSpace,e);const n=`mat3( ${ro.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case Bo:return[n,"LinearTransferOETF"];case et:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function oo(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=e.getShaderInfoLog(n).trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+eu(e.getShaderSource(n),a)}else return r}function nu(e,n){const t=tu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function iu(e,n){let t;switch(n){case Ms:t="Linear";break;case Ts:t="Reinhard";break;case Ss:t="Cineon";break;case Es:t="ACESFilmic";break;case vs:t="AgX";break;case gs:t="Neutral";break;case _s:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xn=new be;function ru(){rt.getLuminanceCoefficients(Xn);const e=Xn.x.toFixed(4),n=Xn.y.toFixed(4),t=Xn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ou(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wn).join(`
`)}function au(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function su(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=e.getActiveAttrib(n,r),a=o.name;let s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function wn(e){return e!==""}function ao(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function so(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const cu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xi(e){return e.replace(cu,fu)}const lu=new Map;function fu(e,n){let t=Fe[n];if(t===void 0){const i=lu.get(n);if(i!==void 0)t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Xi(t)}const uu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function co(e){return e.replace(uu,du)}function du(e,n,t,i){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function lo(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function pu(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Lo?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===ms?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Nt&&(n="SHADOWMAP_TYPE_VSM"),n}function hu(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Bn:case Sn:n="ENVMAP_TYPE_CUBE";break;case ci:n="ENVMAP_TYPE_CUBE_UV";break}return n}function mu(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Sn:n="ENVMAP_MODE_REFRACTION";break}return n}function _u(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ws:n="ENVMAP_BLENDING_MULTIPLY";break;case Cs:n="ENVMAP_BLENDING_MIX";break;case bs:n="ENVMAP_BLENDING_ADD";break}return n}function gu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vu(e,n,t,i){const r=e.getContext(),o=t.defines;let a=t.vertexShader,s=t.fragmentShader;const l=pu(t),f=hu(t),p=mu(t),d=_u(t),m=gu(t),S=ou(t),C=au(o),A=r.createProgram();let u,c,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(wn).join(`
`),u.length>0&&(u+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(wn).join(`
`),c.length>0&&(c+=`
`)):(u=[lo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wn).join(`
`),c=[lo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qt?"#define TONE_MAPPING":"",t.toneMapping!==qt?Fe.tonemapping_pars_fragment:"",t.toneMapping!==qt?iu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,nu("linearToOutputTexel",t.outputColorSpace),ru(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wn).join(`
`)),a=Xi(a),a=ao(a,t),a=so(a,t),s=Xi(s),s=ao(s,t),s=so(s,t),a=co(a),s=co(s),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,u=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,c=["#define varying in",t.glslVersion===Br?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Br?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const E=T+u+a,v=T+c+s,P=io(r,r.VERTEX_SHADER,E),w=io(r,r.FRAGMENT_SHADER,v);r.attachShader(A,P),r.attachShader(A,w),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function L(b){if(e.debug.checkShaderErrors){const V=r.getProgramInfoLog(A).trim(),F=r.getShaderInfoLog(P).trim(),k=r.getShaderInfoLog(w).trim();let z=!0,N=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,A,P,w);else{const j=oo(r,P,"vertex"),H=oo(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+j+`
`+H)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||k==="")&&(N=!1);N&&(b.diagnostics={runnable:z,programLog:V,vertexShader:{log:F,prefix:u},fragmentShader:{log:k,prefix:c}})}r.deleteShader(P),r.deleteShader(w),I=new Qn(r,A),M=su(r,A)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(A,Qf)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jf++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=P,this.fragmentShader=w,this}let Eu=0;class Su{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Tu(n),t.set(n,i)),i}}class Tu{constructor(n){this.id=Eu++,this.code=n,this.usedTimes=0}}function Mu(e,n,t,i,r,o,a){const s=new hs,l=new Su,f=new Set,p=[],d=r.logarithmicDepthBuffer,m=r.vertexTextures;let S=r.precision;const C={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(M){return f.add(M),M===0?"uv":`uv${M}`}function u(M,_,b,V,F){const k=V.fog,z=F.geometry,N=M.isMeshStandardMaterial?V.environment:null,j=(M.isMeshStandardMaterial?t:n).get(M.envMap||N),H=j&&j.mapping===ci?j.image.height:null,ee=C[M.type];M.precision!==null&&(S=r.getMaxPrecision(M.precision),S!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",S,"instead."));const me=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ee=me!==void 0?me.length:0;let ge=0;z.morphAttributes.position!==void 0&&(ge=1),z.morphAttributes.normal!==void 0&&(ge=2),z.morphAttributes.color!==void 0&&(ge=3);let He,K,Q,ae;if(ee){const $e=yt[ee];He=$e.vertexShader,K=$e.fragmentShader}else He=M.vertexShader,K=M.fragmentShader,l.update(M),Q=l.getVertexShaderID(M),ae=l.getFragmentShaderID(M);const ne=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),Ve=F.isInstancedMesh===!0,X=F.isBatchedMesh===!0,Ce=!!M.map,Ie=!!M.matcap,Te=!!j,R=!!M.aoMap,Qe=!!M.lightMap,xe=!!M.bumpMap,De=!!M.normalMap,de=!!M.displacementMap,Xe=!!M.emissiveMap,ve=!!M.metalnessMap,x=!!M.roughnessMap,h=M.anisotropy>0,O=M.clearcoat>0,Y=M.dispersion>0,Z=M.iridescence>0,q=M.sheen>0,_e=M.transmission>0,ie=h&&!!M.anisotropyMap,Ae=O&&!!M.clearcoatMap,we=O&&!!M.clearcoatNormalMap,J=O&&!!M.clearcoatRoughnessMap,fe=Z&&!!M.iridescenceMap,Le=Z&&!!M.iridescenceThicknessMap,ye=q&&!!M.sheenColorMap,pe=q&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Oe=!!M.specularColorMap,Je=!!M.specularIntensityMap,y=_e&&!!M.transmissionMap,se=_e&&!!M.thicknessMap,W=!!M.gradientMap,$=!!M.alphaMap,le=M.alphaTest>0,ce=!!M.alphaHash,Ne=!!M.extensions;let nt=qt;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(nt=e.toneMapping);const dt={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:He,fragmentShader:K,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:S,batching:X,batchingColor:X&&F._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&F.instanceColor!==null,instancingMorph:Ve&&F.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Mt,alphaToCoverage:!!M.alphaToCoverage,map:Ce,matcap:Ie,envMap:Te,envMapMode:Te&&j.mapping,envMapCubeUVHeight:H,aoMap:R,lightMap:Qe,bumpMap:xe,normalMap:De,displacementMap:m&&de,emissiveMap:Xe,normalMapObjectSpace:De&&M.normalMapType===fs,normalMapTangentSpace:De&&M.normalMapType===ls,metalnessMap:ve,roughnessMap:x,anisotropy:h,anisotropyMap:ie,clearcoat:O,clearcoatMap:Ae,clearcoatNormalMap:we,clearcoatRoughnessMap:J,dispersion:Y,iridescence:Z,iridescenceMap:fe,iridescenceThicknessMap:Le,sheen:q,sheenColorMap:ye,sheenRoughnessMap:pe,specularMap:ke,specularColorMap:Oe,specularIntensityMap:Je,transmission:_e,transmissionMap:y,thicknessMap:se,gradientMap:W,opaque:M.transparent===!1&&M.blending===Zn&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:le,alphaHash:ce,combine:M.combine,mapUv:Ce&&A(M.map.channel),aoMapUv:R&&A(M.aoMap.channel),lightMapUv:Qe&&A(M.lightMap.channel),bumpMapUv:xe&&A(M.bumpMap.channel),normalMapUv:De&&A(M.normalMap.channel),displacementMapUv:de&&A(M.displacementMap.channel),emissiveMapUv:Xe&&A(M.emissiveMap.channel),metalnessMapUv:ve&&A(M.metalnessMap.channel),roughnessMapUv:x&&A(M.roughnessMap.channel),anisotropyMapUv:ie&&A(M.anisotropyMap.channel),clearcoatMapUv:Ae&&A(M.clearcoatMap.channel),clearcoatNormalMapUv:we&&A(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&A(M.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&A(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&A(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&A(M.sheenColorMap.channel),sheenRoughnessMapUv:pe&&A(M.sheenRoughnessMap.channel),specularMapUv:ke&&A(M.specularMap.channel),specularColorMapUv:Oe&&A(M.specularColorMap.channel),specularIntensityMapUv:Je&&A(M.specularIntensityMap.channel),transmissionMapUv:y&&A(M.transmissionMap.channel),thicknessMapUv:se&&A(M.thicknessMap.channel),alphaMapUv:$&&A(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(De||h),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Ce||$),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&b.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ce&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===et,decodeVideoTextureEmissive:Xe&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_t,flipSided:M.side===bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=f.has(1),dt.vertexUv2s=f.has(2),dt.vertexUv3s=f.has(3),f.clear(),dt}function c(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const b in M.defines)_.push(b),_.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(T(_,M),E(_,M),_.push(e.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function T(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function E(M,_){s.disableAll(),_.supportsVertexTextures&&s.enable(0),_.instancing&&s.enable(1),_.instancingColor&&s.enable(2),_.instancingMorph&&s.enable(3),_.matcap&&s.enable(4),_.envMap&&s.enable(5),_.normalMapObjectSpace&&s.enable(6),_.normalMapTangentSpace&&s.enable(7),_.clearcoat&&s.enable(8),_.iridescence&&s.enable(9),_.alphaTest&&s.enable(10),_.vertexColors&&s.enable(11),_.vertexAlphas&&s.enable(12),_.vertexUv1s&&s.enable(13),_.vertexUv2s&&s.enable(14),_.vertexUv3s&&s.enable(15),_.vertexTangents&&s.enable(16),_.anisotropy&&s.enable(17),_.alphaHash&&s.enable(18),_.batching&&s.enable(19),_.dispersion&&s.enable(20),_.batchingColor&&s.enable(21),M.push(s.mask),s.disableAll(),_.fog&&s.enable(0),_.useFog&&s.enable(1),_.flatShading&&s.enable(2),_.logarithmicDepthBuffer&&s.enable(3),_.reverseDepthBuffer&&s.enable(4),_.skinning&&s.enable(5),_.morphTargets&&s.enable(6),_.morphNormals&&s.enable(7),_.morphColors&&s.enable(8),_.premultipliedAlpha&&s.enable(9),_.shadowMapEnabled&&s.enable(10),_.doubleSided&&s.enable(11),_.flipSided&&s.enable(12),_.useDepthPacking&&s.enable(13),_.dithering&&s.enable(14),_.transmission&&s.enable(15),_.sheen&&s.enable(16),_.opaque&&s.enable(17),_.pointsUvs&&s.enable(18),_.decodeVideoTexture&&s.enable(19),_.decodeVideoTextureEmissive&&s.enable(20),_.alphaToCoverage&&s.enable(21),M.push(s.mask)}function v(M){const _=C[M.type];let b;if(_){const V=yt[_];b=cs.clone(V.uniforms)}else b=M.uniforms;return b}function P(M,_){let b;for(let V=0,F=p.length;V<F;V++){const k=p[V];if(k.cacheKey===_){b=k,++b.usedTimes;break}}return b===void 0&&(b=new vu(e,_,M,o),p.push(b)),b}function w(M){if(--M.usedTimes===0){const _=p.indexOf(M);p[_]=p[p.length-1],p.pop(),M.destroy()}}function L(M){l.remove(M)}function I(){l.dispose()}return{getParameters:u,getProgramCacheKey:c,getUniforms:v,acquireProgram:P,releaseProgram:w,releaseShaderCache:L,programs:p,dispose:I}}function xu(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function r(a,s,l){e.get(a)[s]=l}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:o}}function Au(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function fo(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function uo(){const e=[];let n=0;const t=[],i=[],r=[];function o(){n=0,t.length=0,i.length=0,r.length=0}function a(d,m,S,C,A,u){let c=e[n];return c===void 0?(c={id:d.id,object:d,geometry:m,material:S,groupOrder:C,renderOrder:d.renderOrder,z:A,group:u},e[n]=c):(c.id=d.id,c.object=d,c.geometry=m,c.material=S,c.groupOrder=C,c.renderOrder=d.renderOrder,c.z=A,c.group=u),n++,c}function s(d,m,S,C,A,u){const c=a(d,m,S,C,A,u);S.transmission>0?i.push(c):S.transparent===!0?r.push(c):t.push(c)}function l(d,m,S,C,A,u){const c=a(d,m,S,C,A,u);S.transmission>0?i.unshift(c):S.transparent===!0?r.unshift(c):t.unshift(c)}function f(d,m){t.length>1&&t.sort(d||Au),i.length>1&&i.sort(m||fo),r.length>1&&r.sort(m||fo)}function p(){for(let d=n,m=e.length;d<m;d++){const S=e[d];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:s,unshift:l,finish:p,sort:f}}function Ru(){let e=new WeakMap;function n(i,r){const o=e.get(i);let a;return o===void 0?(a=new uo,e.set(i,[a])):r>=o.length?(a=new uo,o.push(a)):a=o[r],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function bu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new be,color:new Be};break;case"SpotLight":t={position:new be,direction:new be,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new be,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new be,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new be,halfWidth:new be,halfHeight:new be};break}return e[n.id]=t,t}}}function Cu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let wu=0;function Lu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Pu(e){const n=new bu,t=Cu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new be);const r=new be,o=new Pt,a=new Pt;function s(f){let p=0,d=0,m=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let S=0,C=0,A=0,u=0,c=0,T=0,E=0,v=0,P=0,w=0,L=0;f.sort(Lu);for(let M=0,_=f.length;M<_;M++){const b=f[M],V=b.color,F=b.intensity,k=b.distance,z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)p+=V.r*F,d+=V.g*F,m+=V.b*F;else if(b.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(b.sh.coefficients[N],F);L++}else if(b.isDirectionalLight){const N=n.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const j=b.shadow,H=t.get(b);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[S]=H,i.directionalShadowMap[S]=z,i.directionalShadowMatrix[S]=b.shadow.matrix,T++}i.directional[S]=N,S++}else if(b.isSpotLight){const N=n.get(b);N.position.setFromMatrixPosition(b.matrixWorld),N.color.copy(V).multiplyScalar(F),N.distance=k,N.coneCos=Math.cos(b.angle),N.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),N.decay=b.decay,i.spot[A]=N;const j=b.shadow;if(b.map&&(i.spotLightMap[P]=b.map,P++,j.updateMatrices(b),b.castShadow&&w++),i.spotLightMatrix[A]=j.matrix,b.castShadow){const H=t.get(b);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[A]=H,i.spotShadowMap[A]=z,v++}A++}else if(b.isRectAreaLight){const N=n.get(b);N.color.copy(V).multiplyScalar(F),N.halfWidth.set(b.width*.5,0,0),N.halfHeight.set(0,b.height*.5,0),i.rectArea[u]=N,u++}else if(b.isPointLight){const N=n.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),N.distance=b.distance,N.decay=b.decay,b.castShadow){const j=b.shadow,H=t.get(b);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[C]=H,i.pointShadowMap[C]=z,i.pointShadowMatrix[C]=b.shadow.matrix,E++}i.point[C]=N,C++}else if(b.isHemisphereLight){const N=n.get(b);N.skyColor.copy(b.color).multiplyScalar(F),N.groundColor.copy(b.groundColor).multiplyScalar(F),i.hemi[c]=N,c++}}u>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=d,i.ambient[2]=m;const I=i.hash;(I.directionalLength!==S||I.pointLength!==C||I.spotLength!==A||I.rectAreaLength!==u||I.hemiLength!==c||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==v||I.numSpotMaps!==P||I.numLightProbes!==L)&&(i.directional.length=S,i.spot.length=A,i.rectArea.length=u,i.point.length=C,i.hemi.length=c,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=v+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=L,I.directionalLength=S,I.pointLength=C,I.spotLength=A,I.rectAreaLength=u,I.hemiLength=c,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=v,I.numSpotMaps=P,I.numLightProbes=L,i.version=wu++)}function l(f,p){let d=0,m=0,S=0,C=0,A=0;const u=p.matrixWorldInverse;for(let c=0,T=f.length;c<T;c++){const E=f[c];if(E.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(u),d++}else if(E.isSpotLight){const v=i.spot[S];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(u),v.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(u),S++}else if(E.isRectAreaLight){const v=i.rectArea[C];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(u),a.identity(),o.copy(E.matrixWorld),o.premultiply(u),a.extractRotation(o),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),C++}else if(E.isPointLight){const v=i.point[m];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(u),m++}else if(E.isHemisphereLight){const v=i.hemi[A];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(u),A++}}}return{setup:s,setupView:l,state:i}}function po(e){const n=new Pu(e),t=[],i=[];function r(p){f.camera=p,t.length=0,i.length=0}function o(p){t.push(p)}function a(p){i.push(p)}function s(){n.setup(t)}function l(p){n.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function yu(e){let n=new WeakMap;function t(r,o=0){const a=n.get(r);let s;return a===void 0?(s=new po(e),n.set(r,[s])):o>=a.length?(s=new po(e),a.push(s)):s=a[o],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Uu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Du=`uniform sampler2D shadow_pass;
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
}`;function Iu(e,n,t){let i=new xo;const r=new ct,o=new ct,a=new Et,s=new qa({depthPacking:Ya}),l=new ja,f={},p=t.maxTextureSize,d={[En]:bt,[bt]:En,[_t]:_t},m=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Uu,fragmentShader:Du}),S=m.clone();S.defines.HORIZONTAL_PASS=1;const C=new jt;C.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new ft(C,m),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let c=this.type;this.render=function(w,L,I){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;const M=e.getRenderTarget(),_=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),V=e.state;V.setBlending(ln),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const F=c!==Nt&&this.type===Nt,k=c===Nt&&this.type!==Nt;for(let z=0,N=w.length;z<N;z++){const j=w[z],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ee=H.getFrameExtents();if(r.multiply(ee),o.copy(H.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/ee.x),r.x=o.x*ee.x,H.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/ee.y),r.y=o.y*ee.y,H.mapSize.y=o.y)),H.map===null||F===!0||k===!0){const Ee=this.type!==Nt?{minFilter:cn,magFilter:cn}:{};H.map!==null&&H.map.dispose(),H.map=new vn(r.x,r.y,Ee),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const me=H.getViewportCount();for(let Ee=0;Ee<me;Ee++){const ge=H.getViewport(Ee);a.set(o.x*ge.x,o.y*ge.y,o.x*ge.z,o.y*ge.w),V.viewport(a),H.updateMatrices(j,Ee),i=H.getFrustum(),v(L,I,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Nt&&T(H,I),H.needsUpdate=!1}c=this.type,u.needsUpdate=!1,e.setRenderTarget(M,_,b)};function T(w,L){const I=n.update(A);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,S.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,S.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vn(r.x,r.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(L,null,I,m,A,null),S.uniforms.shadow_pass.value=w.mapPass.texture,S.uniforms.resolution.value=w.mapSize,S.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(L,null,I,S,A,null)}function E(w,L,I,M){let _=null;const b=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)_=b;else if(_=I.isPointLight===!0?l:s,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const V=_.uuid,F=L.uuid;let k=f[V];k===void 0&&(k={},f[V]=k);let z=k[F];z===void 0&&(z=_.clone(),k[F]=z,L.addEventListener("dispose",P)),_=z}if(_.visible=L.visible,_.wireframe=L.wireframe,M===Nt?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:d[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const V=e.properties.get(_);V.light=I}return _}function v(w,L,I,M,_){if(w.visible===!1)return;if(w.layers.test(L.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Nt)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const F=n.update(w),k=w.material;if(Array.isArray(k)){const z=F.groups;for(let N=0,j=z.length;N<j;N++){const H=z[N],ee=k[H.materialIndex];if(ee&&ee.visible){const me=E(w,ee,M,_);w.onBeforeShadow(e,w,L,I,F,me,H),e.renderBufferDirect(I,null,F,me,w,H),w.onAfterShadow(e,w,L,I,F,me,H)}}}else if(k.visible){const z=E(w,k,M,_);w.onBeforeShadow(e,w,L,I,F,z,null),e.renderBufferDirect(I,null,F,z,w,null),w.onAfterShadow(e,w,L,I,F,z,null)}}const V=w.children;for(let F=0,k=V.length;F<k;F++)v(V[F],L,I,M,_)}function P(w){w.target.removeEventListener("dispose",P);for(const I in f){const M=f[I],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const Nu={[Hi]:Gi,[Bi]:Ni,[Fi]:Ii,[ri]:Oi,[Gi]:Hi,[Ni]:Bi,[Ii]:Fi,[Oi]:ri};function Ou(e,n){function t(){let y=!1;const se=new Et;let W=null;const $=new Et(0,0,0,0);return{setMask:function(le){W!==le&&!y&&(e.colorMask(le,le,le,le),W=le)},setLocked:function(le){y=le},setClear:function(le,ce,Ne,nt,dt){dt===!0&&(le*=nt,ce*=nt,Ne*=nt),se.set(le,ce,Ne,nt),$.equals(se)===!1&&(e.clearColor(le,ce,Ne,nt),$.copy(se))},reset:function(){y=!1,W=null,$.set(-1,0,0,0)}}}function i(){let y=!1,se=!1,W=null,$=null,le=null;return{setReversed:function(ce){if(se!==ce){const Ne=n.get("EXT_clip_control");ce?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),se=ce;const nt=le;le=null,this.setClear(nt)}},getReversed:function(){return se},setTest:function(ce){ce?ne(e.DEPTH_TEST):Se(e.DEPTH_TEST)},setMask:function(ce){W!==ce&&!y&&(e.depthMask(ce),W=ce)},setFunc:function(ce){if(se&&(ce=Nu[ce]),$!==ce){switch(ce){case Hi:e.depthFunc(e.NEVER);break;case Gi:e.depthFunc(e.ALWAYS);break;case Bi:e.depthFunc(e.LESS);break;case ri:e.depthFunc(e.LEQUAL);break;case Fi:e.depthFunc(e.EQUAL);break;case Oi:e.depthFunc(e.GEQUAL);break;case Ni:e.depthFunc(e.GREATER);break;case Ii:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$=ce}},setLocked:function(ce){y=ce},setClear:function(ce){le!==ce&&(se&&(ce=1-ce),e.clearDepth(ce),le=ce)},reset:function(){y=!1,W=null,$=null,le=null,se=!1}}}function r(){let y=!1,se=null,W=null,$=null,le=null,ce=null,Ne=null,nt=null,dt=null;return{setTest:function($e){y||($e?ne(e.STENCIL_TEST):Se(e.STENCIL_TEST))},setMask:function($e){se!==$e&&!y&&(e.stencilMask($e),se=$e)},setFunc:function($e,Ct,It){(W!==$e||$!==Ct||le!==It)&&(e.stencilFunc($e,Ct,It),W=$e,$=Ct,le=It)},setOp:function($e,Ct,It){(ce!==$e||Ne!==Ct||nt!==It)&&(e.stencilOp($e,Ct,It),ce=$e,Ne=Ct,nt=It)},setLocked:function($e){y=$e},setClear:function($e){dt!==$e&&(e.clearStencil($e),dt=$e)},reset:function(){y=!1,se=null,W=null,$=null,le=null,ce=null,Ne=null,nt=null,dt=null}}}const o=new t,a=new i,s=new r,l=new WeakMap,f=new WeakMap;let p={},d={},m=new WeakMap,S=[],C=null,A=!1,u=null,c=null,T=null,E=null,v=null,P=null,w=null,L=new Be(0,0,0),I=0,M=!1,_=null,b=null,V=null,F=null,k=null;const z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,j=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=j>=2);let ee=null,me={};const Ee=e.getParameter(e.SCISSOR_BOX),ge=e.getParameter(e.VIEWPORT),He=new Et().fromArray(Ee),K=new Et().fromArray(ge);function Q(y,se,W,$){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(y,ce),e.texParameteri(y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ne=0;Ne<W;Ne++)y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,$,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(se+Ne,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const ae={};ae[e.TEXTURE_2D]=Q(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=Q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=Q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=Q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ne(e.DEPTH_TEST),a.setFunc(ri),xe(!1),De(Dr),ne(e.CULL_FACE),R(ln);function ne(y){p[y]!==!0&&(e.enable(y),p[y]=!0)}function Se(y){p[y]!==!1&&(e.disable(y),p[y]=!1)}function Ve(y,se){return d[y]!==se?(e.bindFramebuffer(y,se),d[y]=se,y===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=se),y===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=se),!0):!1}function X(y,se){let W=S,$=!1;if(y){W=m.get(se),W===void 0&&(W=[],m.set(se,W));const le=y.textures;if(W.length!==le.length||W[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Ne=le.length;ce<Ne;ce++)W[ce]=e.COLOR_ATTACHMENT0+ce;W.length=le.length,$=!0}}else W[0]!==e.BACK&&(W[0]=e.BACK,$=!0);$&&e.drawBuffers(W)}function Ce(y){return C!==y?(e.useProgram(y),C=y,!0):!1}const Ie={[An]:e.FUNC_ADD,[xa]:e.FUNC_SUBTRACT,[Ma]:e.FUNC_REVERSE_SUBTRACT};Ie[Ls]=e.MIN,Ie[Ps]=e.MAX;const Te={[Ba]:e.ZERO,[Fa]:e.ONE,[Oa]:e.SRC_COLOR,[Na]:e.SRC_ALPHA,[Ia]:e.SRC_ALPHA_SATURATE,[Da]:e.DST_COLOR,[Ua]:e.DST_ALPHA,[ya]:e.ONE_MINUS_SRC_COLOR,[Pa]:e.ONE_MINUS_SRC_ALPHA,[La]:e.ONE_MINUS_DST_COLOR,[wa]:e.ONE_MINUS_DST_ALPHA,[Ca]:e.CONSTANT_COLOR,[ba]:e.ONE_MINUS_CONSTANT_COLOR,[Ra]:e.CONSTANT_ALPHA,[Aa]:e.ONE_MINUS_CONSTANT_ALPHA};function R(y,se,W,$,le,ce,Ne,nt,dt,$e){if(y===ln){A===!0&&(Se(e.BLEND),A=!1);return}if(A===!1&&(ne(e.BLEND),A=!0),y!==as){if(y!==u||$e!==M){if((c!==An||v!==An)&&(e.blendEquation(e.FUNC_ADD),c=An,v=An),$e)switch(y){case Zn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vi:e.blendFunc(e.ONE,e.ONE);break;case Nr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ir:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case Zn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vi:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Nr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ir:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}T=null,E=null,P=null,w=null,L.set(0,0,0),I=0,u=y,M=$e}return}le=le||se,ce=ce||W,Ne=Ne||$,(se!==c||le!==v)&&(e.blendEquationSeparate(Ie[se],Ie[le]),c=se,v=le),(W!==T||$!==E||ce!==P||Ne!==w)&&(e.blendFuncSeparate(Te[W],Te[$],Te[ce],Te[Ne]),T=W,E=$,P=ce,w=Ne),(nt.equals(L)===!1||dt!==I)&&(e.blendColor(nt.r,nt.g,nt.b,dt),L.copy(nt),I=dt),u=y,M=!1}function Qe(y,se){y.side===_t?Se(e.CULL_FACE):ne(e.CULL_FACE);let W=y.side===bt;se&&(W=!W),xe(W),y.blending===Zn&&y.transparent===!1?R(ln):R(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),a.setFunc(y.depthFunc),a.setTest(y.depthTest),a.setMask(y.depthWrite),o.setMask(y.colorWrite);const $=y.stencilWrite;s.setTest($),$&&(s.setMask(y.stencilWriteMask),s.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),s.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),Xe(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):Se(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(y){_!==y&&(y?e.frontFace(e.CW):e.frontFace(e.CCW),_=y)}function De(y){y!==rs?(ne(e.CULL_FACE),y!==b&&(y===Dr?e.cullFace(e.BACK):y===os?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Se(e.CULL_FACE),b=y}function de(y){y!==V&&(N&&e.lineWidth(y),V=y)}function Xe(y,se,W){y?(ne(e.POLYGON_OFFSET_FILL),(F!==se||k!==W)&&(e.polygonOffset(se,W),F=se,k=W)):Se(e.POLYGON_OFFSET_FILL)}function ve(y){y?ne(e.SCISSOR_TEST):Se(e.SCISSOR_TEST)}function x(y){y===void 0&&(y=e.TEXTURE0+z-1),ee!==y&&(e.activeTexture(y),ee=y)}function h(y,se,W){W===void 0&&(ee===null?W=e.TEXTURE0+z-1:W=ee);let $=me[W];$===void 0&&($={type:void 0,texture:void 0},me[W]=$),($.type!==y||$.texture!==se)&&(ee!==W&&(e.activeTexture(W),ee=W),e.bindTexture(y,se||ae[y]),$.type=y,$.texture=se)}function O(){const y=me[ee];y!==void 0&&y.type!==void 0&&(e.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function Y(){try{e.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Z(){try{e.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function q(){try{e.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function _e(){try{e.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ie(){try{e.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function we(){try{e.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function J(){try{e.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function fe(){try{e.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Le(){try{e.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ye(y){He.equals(y)===!1&&(e.scissor(y.x,y.y,y.z,y.w),He.copy(y))}function pe(y){K.equals(y)===!1&&(e.viewport(y.x,y.y,y.z,y.w),K.copy(y))}function ke(y,se){let W=f.get(se);W===void 0&&(W=new WeakMap,f.set(se,W));let $=W.get(y);$===void 0&&($=e.getUniformBlockIndex(se,y.name),W.set(y,$))}function Oe(y,se){const $=f.get(se).get(y);l.get(se)!==$&&(e.uniformBlockBinding(se,$,y.__bindingPointIndex),l.set(se,$))}function Je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),p={},ee=null,me={},d={},m=new WeakMap,S=[],C=null,A=!1,u=null,c=null,T=null,E=null,v=null,P=null,w=null,L=new Be(0,0,0),I=0,M=!1,_=null,b=null,V=null,F=null,k=null,He.set(0,0,e.canvas.width,e.canvas.height),K.set(0,0,e.canvas.width,e.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:ne,disable:Se,bindFramebuffer:Ve,drawBuffers:X,useProgram:Ce,setBlending:R,setMaterial:Qe,setFlipSided:xe,setCullFace:De,setLineWidth:de,setPolygonOffset:Xe,setScissorTest:ve,activeTexture:x,bindTexture:h,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:fe,texImage3D:Le,updateUBOMapping:ke,uniformBlockBinding:Oe,texStorage2D:we,texStorage3D:J,texSubImage2D:q,texSubImage3D:_e,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ae,scissor:ye,viewport:pe,reset:Je}}function Fu(e,n,t,i,r,o,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ct,p=new WeakMap;let d;const m=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(x,h){return S?new OffscreenCanvas(x,h):Rs("canvas")}function A(x,h,O){let Y=1;const Z=ve(x);if((Z.width>O||Z.height>O)&&(Y=O/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const q=Math.floor(Y*Z.width),_e=Math.floor(Y*Z.height);d===void 0&&(d=C(q,_e));const ie=h?C(q,_e):d;return ie.width=q,ie.height=_e,ie.getContext("2d").drawImage(x,0,0,q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+_e+")."),ie}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),x;return x}function u(x){return x.generateMipmaps}function c(x){e.generateMipmap(x)}function T(x){return x.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?e.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(x,h,O,Y,Z=!1){if(x!==null){if(e[x]!==void 0)return e[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let q=h;if(h===e.RED&&(O===e.FLOAT&&(q=e.R32F),O===e.HALF_FLOAT&&(q=e.R16F),O===e.UNSIGNED_BYTE&&(q=e.R8)),h===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.R8UI),O===e.UNSIGNED_SHORT&&(q=e.R16UI),O===e.UNSIGNED_INT&&(q=e.R32UI),O===e.BYTE&&(q=e.R8I),O===e.SHORT&&(q=e.R16I),O===e.INT&&(q=e.R32I)),h===e.RG&&(O===e.FLOAT&&(q=e.RG32F),O===e.HALF_FLOAT&&(q=e.RG16F),O===e.UNSIGNED_BYTE&&(q=e.RG8)),h===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RG8UI),O===e.UNSIGNED_SHORT&&(q=e.RG16UI),O===e.UNSIGNED_INT&&(q=e.RG32UI),O===e.BYTE&&(q=e.RG8I),O===e.SHORT&&(q=e.RG16I),O===e.INT&&(q=e.RG32I)),h===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RGB8UI),O===e.UNSIGNED_SHORT&&(q=e.RGB16UI),O===e.UNSIGNED_INT&&(q=e.RGB32UI),O===e.BYTE&&(q=e.RGB8I),O===e.SHORT&&(q=e.RGB16I),O===e.INT&&(q=e.RGB32I)),h===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),O===e.UNSIGNED_INT&&(q=e.RGBA32UI),O===e.BYTE&&(q=e.RGBA8I),O===e.SHORT&&(q=e.RGBA16I),O===e.INT&&(q=e.RGBA32I)),h===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),h===e.RGBA){const _e=Z?Bo:rt.getTransfer(Y);O===e.FLOAT&&(q=e.RGBA32F),O===e.HALF_FLOAT&&(q=e.RGBA16F),O===e.UNSIGNED_BYTE&&(q=_e===et?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&n.get("EXT_color_buffer_float"),q}function v(x,h){let O;return x?h===null||h===Nn||h===In?O=e.DEPTH24_STENCIL8:h===an?O=e.DEPTH32F_STENCIL8:h===oi&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Nn||h===In?O=e.DEPTH_COMPONENT24:h===an?O=e.DEPTH_COMPONENT32F:h===oi&&(O=e.DEPTH_COMPONENT16),O}function P(x,h){return u(x)===!0||x.isFramebufferTexture&&x.minFilter!==cn&&x.minFilter!==Gt?Math.log2(Math.max(h.width,h.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?h.mipmaps.length:1}function w(x){const h=x.target;h.removeEventListener("dispose",w),I(h),h.isVideoTexture&&p.delete(h)}function L(x){const h=x.target;h.removeEventListener("dispose",L),_(h)}function I(x){const h=i.get(x);if(h.__webglInit===void 0)return;const O=x.source,Y=m.get(O);if(Y){const Z=Y[h.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(x),Object.keys(Y).length===0&&m.delete(O)}i.remove(x)}function M(x){const h=i.get(x);e.deleteTexture(h.__webglTexture);const O=x.source,Y=m.get(O);delete Y[h.__cacheKey],a.memory.textures--}function _(x){const h=i.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),i.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(h.__webglFramebuffer[Y]))for(let Z=0;Z<h.__webglFramebuffer[Y].length;Z++)e.deleteFramebuffer(h.__webglFramebuffer[Y][Z]);else e.deleteFramebuffer(h.__webglFramebuffer[Y]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[Y])}else{if(Array.isArray(h.__webglFramebuffer))for(let Y=0;Y<h.__webglFramebuffer.length;Y++)e.deleteFramebuffer(h.__webglFramebuffer[Y]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let Y=0;Y<h.__webglColorRenderbuffer.length;Y++)h.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[Y]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}const O=x.textures;for(let Y=0,Z=O.length;Y<Z;Y++){const q=i.get(O[Y]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[Y])}i.remove(x)}let b=0;function V(){b=0}function F(){const x=b;return x>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+r.maxTextures),b+=1,x}function k(x){const h=[];return h.push(x.wrapS),h.push(x.wrapT),h.push(x.wrapR||0),h.push(x.magFilter),h.push(x.minFilter),h.push(x.anisotropy),h.push(x.internalFormat),h.push(x.format),h.push(x.type),h.push(x.generateMipmaps),h.push(x.premultiplyAlpha),h.push(x.flipY),h.push(x.unpackAlignment),h.push(x.colorSpace),h.join()}function z(x,h){const O=i.get(x);if(x.isVideoTexture&&de(x),x.isRenderTargetTexture===!1&&x.version>0&&O.__version!==x.version){const Y=x.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,x,h);return}}t.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+h)}function N(x,h){const O=i.get(x);if(x.version>0&&O.__version!==x.version){K(O,x,h);return}t.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+h)}function j(x,h){const O=i.get(x);if(x.version>0&&O.__version!==x.version){K(O,x,h);return}t.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+h)}function H(x,h){const O=i.get(x);if(x.version>0&&O.__version!==x.version){Q(O,x,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+h)}const ee={[On]:e.REPEAT,[bo]:e.CLAMP_TO_EDGE,[Ro]:e.MIRRORED_REPEAT},me={[cn]:e.NEAREST,[Co]:e.NEAREST_MIPMAP_NEAREST,[Cn]:e.NEAREST_MIPMAP_LINEAR,[Gt]:e.LINEAR,[$n]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},Ee={[Xa]:e.NEVER,[Wa]:e.ALWAYS,[za]:e.LESS,[wo]:e.LEQUAL,[ka]:e.EQUAL,[Va]:e.GEQUAL,[Ha]:e.GREATER,[Ga]:e.NOTEQUAL};function ge(x,h){if(h.type===an&&n.has("OES_texture_float_linear")===!1&&(h.magFilter===Gt||h.magFilter===$n||h.magFilter===Cn||h.magFilter===on||h.minFilter===Gt||h.minFilter===$n||h.minFilter===Cn||h.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(x,e.TEXTURE_WRAP_S,ee[h.wrapS]),e.texParameteri(x,e.TEXTURE_WRAP_T,ee[h.wrapT]),(x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY)&&e.texParameteri(x,e.TEXTURE_WRAP_R,ee[h.wrapR]),e.texParameteri(x,e.TEXTURE_MAG_FILTER,me[h.magFilter]),e.texParameteri(x,e.TEXTURE_MIN_FILTER,me[h.minFilter]),h.compareFunction&&(e.texParameteri(x,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(x,e.TEXTURE_COMPARE_FUNC,Ee[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===cn||h.minFilter!==Cn&&h.minFilter!==on||h.type===an&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){const O=n.get("EXT_texture_filter_anisotropic");e.texParameterf(x,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function He(x,h){let O=!1;x.__webglInit===void 0&&(x.__webglInit=!0,h.addEventListener("dispose",w));const Y=h.source;let Z=m.get(Y);Z===void 0&&(Z={},m.set(Y,Z));const q=k(h);if(q!==x.__cacheKey){Z[q]===void 0&&(Z[q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[q].usedTimes++;const _e=Z[x.__cacheKey];_e!==void 0&&(Z[x.__cacheKey].usedTimes--,_e.usedTimes===0&&M(h)),x.__cacheKey=q,x.__webglTexture=Z[q].texture}return O}function K(x,h,O){let Y=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(Y=e.TEXTURE_3D);const Z=He(x,h),q=h.source;t.bindTexture(Y,x.__webglTexture,e.TEXTURE0+O);const _e=i.get(q);if(q.version!==_e.__version||Z===!0){t.activeTexture(e.TEXTURE0+O);const ie=rt.getPrimaries(rt.workingColorSpace),Ae=h.colorSpace===nn?null:rt.getPrimaries(h.colorSpace),we=h.colorSpace===nn||ie===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let J=A(h.image,!1,r.maxTextureSize);J=Xe(h,J);const fe=o.convert(h.format,h.colorSpace),Le=o.convert(h.type);let ye=E(h.internalFormat,fe,Le,h.colorSpace,h.isVideoTexture);ge(Y,h);let pe;const ke=h.mipmaps,Oe=h.isVideoTexture!==!0,Je=_e.__version===void 0||Z===!0,y=q.dataReady,se=P(h,J);if(h.isDepthTexture)ye=v(h.format===ii,h.type),Je&&(Oe?t.texStorage2D(e.TEXTURE_2D,1,ye,J.width,J.height):t.texImage2D(e.TEXTURE_2D,0,ye,J.width,J.height,0,fe,Le,null));else if(h.isDataTexture)if(ke.length>0){Oe&&Je&&t.texStorage2D(e.TEXTURE_2D,se,ye,ke[0].width,ke[0].height);for(let W=0,$=ke.length;W<$;W++)pe=ke[W],Oe?y&&t.texSubImage2D(e.TEXTURE_2D,W,0,0,pe.width,pe.height,fe,Le,pe.data):t.texImage2D(e.TEXTURE_2D,W,ye,pe.width,pe.height,0,fe,Le,pe.data);h.generateMipmaps=!1}else Oe?(Je&&t.texStorage2D(e.TEXTURE_2D,se,ye,J.width,J.height),y&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,J.width,J.height,fe,Le,J.data)):t.texImage2D(e.TEXTURE_2D,0,ye,J.width,J.height,0,fe,Le,J.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){Oe&&Je&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,ye,ke[0].width,ke[0].height,J.depth);for(let W=0,$=ke.length;W<$;W++)if(pe=ke[W],h.format!==Bt)if(fe!==null)if(Oe){if(y)if(h.layerUpdates.size>0){const le=Fr(pe.width,pe.height,h.format,h.type);for(const ce of h.layerUpdates){const Ne=pe.data.subarray(ce*le/pe.data.BYTES_PER_ELEMENT,(ce+1)*le/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,ce,pe.width,pe.height,1,fe,Ne)}h.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,0,pe.width,pe.height,J.depth,fe,pe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,W,ye,pe.width,pe.height,J.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?y&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,0,pe.width,pe.height,J.depth,fe,Le,pe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,W,ye,pe.width,pe.height,J.depth,0,fe,Le,pe.data)}else{Oe&&Je&&t.texStorage2D(e.TEXTURE_2D,se,ye,ke[0].width,ke[0].height);for(let W=0,$=ke.length;W<$;W++)pe=ke[W],h.format!==Bt?fe!==null?Oe?y&&t.compressedTexSubImage2D(e.TEXTURE_2D,W,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(e.TEXTURE_2D,W,ye,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?y&&t.texSubImage2D(e.TEXTURE_2D,W,0,0,pe.width,pe.height,fe,Le,pe.data):t.texImage2D(e.TEXTURE_2D,W,ye,pe.width,pe.height,0,fe,Le,pe.data)}else if(h.isDataArrayTexture)if(Oe){if(Je&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,ye,J.width,J.height,J.depth),y)if(h.layerUpdates.size>0){const W=Fr(J.width,J.height,h.format,h.type);for(const $ of h.layerUpdates){const le=J.data.subarray($*W/J.data.BYTES_PER_ELEMENT,($+1)*W/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,J.width,J.height,1,fe,Le,le)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Le,J.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ye,J.width,J.height,J.depth,0,fe,Le,J.data);else if(h.isData3DTexture)Oe?(Je&&t.texStorage3D(e.TEXTURE_3D,se,ye,J.width,J.height,J.depth),y&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Le,J.data)):t.texImage3D(e.TEXTURE_3D,0,ye,J.width,J.height,J.depth,0,fe,Le,J.data);else if(h.isFramebufferTexture){if(Je)if(Oe)t.texStorage2D(e.TEXTURE_2D,se,ye,J.width,J.height);else{let W=J.width,$=J.height;for(let le=0;le<se;le++)t.texImage2D(e.TEXTURE_2D,le,ye,W,$,0,fe,Le,null),W>>=1,$>>=1}}else if(ke.length>0){if(Oe&&Je){const W=ve(ke[0]);t.texStorage2D(e.TEXTURE_2D,se,ye,W.width,W.height)}for(let W=0,$=ke.length;W<$;W++)pe=ke[W],Oe?y&&t.texSubImage2D(e.TEXTURE_2D,W,0,0,fe,Le,pe):t.texImage2D(e.TEXTURE_2D,W,ye,fe,Le,pe);h.generateMipmaps=!1}else if(Oe){if(Je){const W=ve(J);t.texStorage2D(e.TEXTURE_2D,se,ye,W.width,W.height)}y&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,Le,J)}else t.texImage2D(e.TEXTURE_2D,0,ye,fe,Le,J);u(h)&&c(Y),_e.__version=q.version,h.onUpdate&&h.onUpdate(h)}x.__version=h.version}function Q(x,h,O){if(h.image.length!==6)return;const Y=He(x,h),Z=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,x.__webglTexture,e.TEXTURE0+O);const q=i.get(Z);if(Z.version!==q.__version||Y===!0){t.activeTexture(e.TEXTURE0+O);const _e=rt.getPrimaries(rt.workingColorSpace),ie=h.colorSpace===nn?null:rt.getPrimaries(h.colorSpace),Ae=h.colorSpace===nn||_e===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const we=h.isCompressedTexture||h.image[0].isCompressedTexture,J=h.image[0]&&h.image[0].isDataTexture,fe=[];for(let $=0;$<6;$++)!we&&!J?fe[$]=A(h.image[$],!0,r.maxCubemapSize):fe[$]=J?h.image[$].image:h.image[$],fe[$]=Xe(h,fe[$]);const Le=fe[0],ye=o.convert(h.format,h.colorSpace),pe=o.convert(h.type),ke=E(h.internalFormat,ye,pe,h.colorSpace),Oe=h.isVideoTexture!==!0,Je=q.__version===void 0||Y===!0,y=Z.dataReady;let se=P(h,Le);ge(e.TEXTURE_CUBE_MAP,h);let W;if(we){Oe&&Je&&t.texStorage2D(e.TEXTURE_CUBE_MAP,se,ke,Le.width,Le.height);for(let $=0;$<6;$++){W=fe[$].mipmaps;for(let le=0;le<W.length;le++){const ce=W[le];h.format!==Bt?ye!==null?Oe?y&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,0,0,ce.width,ce.height,ye,ce.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,ke,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,0,0,ce.width,ce.height,ye,pe,ce.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,ke,ce.width,ce.height,0,ye,pe,ce.data)}}}else{if(W=h.mipmaps,Oe&&Je){W.length>0&&se++;const $=ve(fe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,se,ke,$.width,$.height)}for(let $=0;$<6;$++)if(J){Oe?y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,fe[$].width,fe[$].height,ye,pe,fe[$].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ke,fe[$].width,fe[$].height,0,ye,pe,fe[$].data);for(let le=0;le<W.length;le++){const Ne=W[le].image[$].image;Oe?y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,0,0,Ne.width,Ne.height,ye,pe,Ne.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,ke,Ne.width,Ne.height,0,ye,pe,Ne.data)}}else{Oe?y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ye,pe,fe[$]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ke,ye,pe,fe[$]);for(let le=0;le<W.length;le++){const ce=W[le];Oe?y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,0,0,ye,pe,ce.image[$]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,ke,ye,pe,ce.image[$])}}}u(h)&&c(e.TEXTURE_CUBE_MAP),q.__version=Z.version,h.onUpdate&&h.onUpdate(h)}x.__version=h.version}function ae(x,h,O,Y,Z,q){const _e=o.convert(O.format,O.colorSpace),ie=o.convert(O.type),Ae=E(O.internalFormat,_e,ie,O.colorSpace),we=i.get(h),J=i.get(O);if(J.__renderTarget=h,!we.__hasExternalTextures){const fe=Math.max(1,h.width>>q),Le=Math.max(1,h.height>>q);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?t.texImage3D(Z,q,Ae,fe,Le,h.depth,0,_e,ie,null):t.texImage2D(Z,q,Ae,fe,Le,0,_e,ie,null)}t.bindFramebuffer(e.FRAMEBUFFER,x),De(h)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,Z,J.__webglTexture,0,xe(h)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,Z,J.__webglTexture,q),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(x,h,O){if(e.bindRenderbuffer(e.RENDERBUFFER,x),h.depthBuffer){const Y=h.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,q=v(h.stencilBuffer,Z),_e=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=xe(h);De(h)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie,q,h.width,h.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,q,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,q,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,x)}else{const Y=h.textures;for(let Z=0;Z<Y.length;Z++){const q=Y[Z],_e=o.convert(q.format,q.colorSpace),ie=o.convert(q.type),Ae=E(q.internalFormat,_e,ie,q.colorSpace),we=xe(h);O&&De(h)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,we,Ae,h.width,h.height):De(h)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we,Ae,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,Ae,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(x,h){if(h&&h.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,x),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(h.depthTexture);Y.__renderTarget=h,(!Y.__webglTexture||h.depthTexture.image.width!==h.width||h.depthTexture.image.height!==h.height)&&(h.depthTexture.image.width=h.width,h.depthTexture.image.height=h.height,h.depthTexture.needsUpdate=!0),z(h.depthTexture,0);const Z=Y.__webglTexture,q=xe(h);if(h.depthTexture.format===ji)De(h)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(h.depthTexture.format===ii)De(h)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ve(x){const h=i.get(x),O=x.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==x.depthTexture){const Y=x.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),Y){const Z=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),h.__depthDisposeCallback=Z}h.__boundDepthTexture=Y}if(x.depthTexture&&!h.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Y=x.texture.mipmaps;Y&&Y.length>0?Se(h.__webglFramebuffer[0],x):Se(h.__webglFramebuffer,x)}else if(O){h.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[Y]),h.__webglDepthbuffer[Y]===void 0)h.__webglDepthbuffer[Y]=e.createRenderbuffer(),ne(h.__webglDepthbuffer[Y],x,!1);else{const Z=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=h.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,q)}}else{const Y=x.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),ne(h.__webglDepthbuffer,x,!1);else{const Z=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,q)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function X(x,h,O){const Y=i.get(x);h!==void 0&&ae(Y.__webglFramebuffer,x,x.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&Ve(x)}function Ce(x){const h=x.texture,O=i.get(x),Y=i.get(h);x.addEventListener("dispose",L);const Z=x.textures,q=x.isWebGLCubeRenderTarget===!0,_e=Z.length>1;if(_e||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=h.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(h.mipmaps&&h.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let Ae=0;Ae<h.mipmaps.length;Ae++)O.__webglFramebuffer[ie][Ae]=e.createFramebuffer()}else O.__webglFramebuffer[ie]=e.createFramebuffer()}else{if(h.mipmaps&&h.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<h.mipmaps.length;ie++)O.__webglFramebuffer[ie]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(_e)for(let ie=0,Ae=Z.length;ie<Ae;ie++){const we=i.get(Z[ie]);we.__webglTexture===void 0&&(we.__webglTexture=e.createTexture(),a.memory.textures++)}if(x.samples>0&&De(x)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<Z.length;ie++){const Ae=Z[ie];O.__webglColorRenderbuffer[ie]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);const we=o.convert(Ae.format,Ae.colorSpace),J=o.convert(Ae.type),fe=E(Ae.internalFormat,we,J,Ae.colorSpace,x.isXRRenderTarget===!0),Le=xe(x);e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,fe,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}e.bindRenderbuffer(e.RENDERBUFFER,null),x.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),ne(O.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),ge(e.TEXTURE_CUBE_MAP,h);for(let ie=0;ie<6;ie++)if(h.mipmaps&&h.mipmaps.length>0)for(let Ae=0;Ae<h.mipmaps.length;Ae++)ae(O.__webglFramebuffer[ie][Ae],x,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae);else ae(O.__webglFramebuffer[ie],x,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);u(h)&&c(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ie=0,Ae=Z.length;ie<Ae;ie++){const we=Z[ie],J=i.get(we);t.bindTexture(e.TEXTURE_2D,J.__webglTexture),ge(e.TEXTURE_2D,we),ae(O.__webglFramebuffer,x,we,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,0),u(we)&&c(e.TEXTURE_2D)}t.unbindTexture()}else{let ie=e.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ie=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,Y.__webglTexture),ge(ie,h),h.mipmaps&&h.mipmaps.length>0)for(let Ae=0;Ae<h.mipmaps.length;Ae++)ae(O.__webglFramebuffer[Ae],x,h,e.COLOR_ATTACHMENT0,ie,Ae);else ae(O.__webglFramebuffer,x,h,e.COLOR_ATTACHMENT0,ie,0);u(h)&&c(ie),t.unbindTexture()}x.depthBuffer&&Ve(x)}function Ie(x){const h=x.textures;for(let O=0,Y=h.length;O<Y;O++){const Z=h[O];if(u(Z)){const q=T(x),_e=i.get(Z).__webglTexture;t.bindTexture(q,_e),c(q),t.unbindTexture()}}}const Te=[],R=[];function Qe(x){if(x.samples>0){if(De(x)===!1){const h=x.textures,O=x.width,Y=x.height;let Z=e.COLOR_BUFFER_BIT;const q=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=i.get(x),ie=h.length>1;if(ie)for(let we=0;we<h.length;we++)t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const Ae=x.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let we=0;we<h.length;we++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),ie){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[we]);const J=i.get(h[we]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,O,Y,0,0,O,Y,Z,e.NEAREST),l===!0&&(Te.length=0,R.length=0,Te.push(e.COLOR_ATTACHMENT0+we),x.depthBuffer&&x.resolveDepthBuffer===!1&&(Te.push(q),R.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,R)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ie)for(let we=0;we<h.length;we++){t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.RENDERBUFFER,_e.__webglColorRenderbuffer[we]);const J=i.get(h[we]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.TEXTURE_2D,J,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&l){const h=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function xe(x){return Math.min(r.maxSamples,x.samples)}function De(x){const h=i.get(x);return x.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function de(x){const h=a.render.frame;p.get(x)!==h&&(p.set(x,h),x.update())}function Xe(x,h){const O=x.colorSpace,Y=x.format,Z=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||O!==Mt&&O!==nn&&(rt.getTransfer(O)===et?(Y!==Bt||Z!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),h}function ve(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(f.width=x.naturalWidth||x.width,f.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(f.width=x.displayWidth,f.height=x.displayHeight):(f.width=x.width,f.height=x.height),f}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=z,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=X,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=De}function Bu(e,n){function t(i,r=nn){let o;const a=rt.getTransfer(r);if(i===un)return e.UNSIGNED_BYTE;if(i===Po)return e.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===$a)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Za)return e.BYTE;if(i===Qa)return e.SHORT;if(i===oi)return e.UNSIGNED_SHORT;if(i===Uo)return e.INT;if(i===Nn)return e.UNSIGNED_INT;if(i===an)return e.FLOAT;if(i===si)return e.HALF_FLOAT;if(i===Ja)return e.ALPHA;if(i===es)return e.RGB;if(i===Bt)return e.RGBA;if(i===ji)return e.DEPTH_COMPONENT;if(i===ii)return e.DEPTH_STENCIL;if(i===ts)return e.RED;if(i===Do)return e.RED_INTEGER;if(i===ns)return e.RG;if(i===Io)return e.RG_INTEGER;if(i===No)return e.RGBA_INTEGER;if(i===hi||i===mi||i===_i||i===gi)if(a===et)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===hi)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mi)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_i)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gi)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===hi)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mi)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_i)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gi)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sr||i===cr||i===lr||i===fr)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===sr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ur||i===dr||i===pr)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ur||i===dr)return a===et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===pr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hr||i===mr||i===_r||i===gr||i===vr||i===Er||i===Sr||i===Tr||i===Mr||i===xr||i===Ar||i===Rr||i===br||i===Cr)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===hr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_r)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Er)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ar)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===br)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cr)return a===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vi||i===wr||i===Lr)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===vi)return a===et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===is||i===Pr||i===yr||i===Ur)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===vi)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Pr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ur)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===In?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hu=`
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

}`;class Vu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const r=new Fn,o=n.properties.get(r);o.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new dn({vertexShader:Gu,fragmentShader:Hu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ku extends Ea{constructor(n,t){super();const i=this;let r=null,o=1,a=null,s="local-floor",l=1,f=null,p=null,d=null,m=null,S=null,C=null;const A=new Vu,u=t.getContextAttributes();let c=null,T=null;const E=[],v=[],P=new ct;let w=null;const L=new Pn;L.viewport=new Et;const I=new Pn;I.viewport=new Et;const M=[L,I],_=new Sa;let b=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=E[K];return Q===void 0&&(Q=new pi,E[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=E[K];return Q===void 0&&(Q=new pi,E[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=E[K];return Q===void 0&&(Q=new pi,E[K]=Q),Q.getHandSpace()};function F(K){const Q=v.indexOf(K.inputSource);if(Q===-1)return;const ae=E[Q];ae!==void 0&&(ae.update(K.inputSource,K.frame,f||a),ae.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",z);for(let K=0;K<E.length;K++){const Q=v[K];Q!==null&&(v[K]=null,E[K].disconnect(Q))}b=null,V=null,A.reset(),n.setRenderTarget(c),S=null,m=null,d=null,r=null,T=null,He.stop(),i.isPresenting=!1,n.setPixelRatio(w),n.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(K){f=K},this.getBaseLayer=function(){return m!==null?m:S},this.getBinding=function(){return d},this.getFrame=function(){return C},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(c=n.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",z),u.xrCompatible!==!0&&await t.makeXRCompatible(),w=n.getPixelRatio(),n.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ne=null,Se=null;u.depth&&(Se=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=u.stencil?ii:ji,ne=u.stencil?In:Nn);const Ve={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:o};d=new XRWebGLBinding(r,t),m=d.createProjectionLayer(Ve),r.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),T=new vn(m.textureWidth,m.textureHeight,{format:Bt,type:un,depthTexture:new Ao(m.textureWidth,m.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:u.stencil,colorSpace:n.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const ae={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:o};S=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),T=new vn(S.framebufferWidth,S.framebufferHeight,{format:Bt,type:un,colorSpace:n.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(s),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function z(K){for(let Q=0;Q<K.removed.length;Q++){const ae=K.removed[Q],ne=v.indexOf(ae);ne>=0&&(v[ne]=null,E[ne].disconnect(ae))}for(let Q=0;Q<K.added.length;Q++){const ae=K.added[Q];let ne=v.indexOf(ae);if(ne===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=v.length){v.push(ae),ne=Ve;break}else if(v[Ve]===null){v[Ve]=ae,ne=Ve;break}if(ne===-1)break}const Se=E[ne];Se&&Se.connect(ae)}}const N=new be,j=new be;function H(K,Q,ae){N.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(ae.matrixWorld);const ne=N.distanceTo(j),Se=Q.projectionMatrix.elements,Ve=ae.projectionMatrix.elements,X=Se[14]/(Se[10]-1),Ce=Se[14]/(Se[10]+1),Ie=(Se[9]+1)/Se[5],Te=(Se[9]-1)/Se[5],R=(Se[8]-1)/Se[0],Qe=(Ve[8]+1)/Ve[0],xe=X*R,De=X*Qe,de=ne/(-R+Qe),Xe=de*-R;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xe),K.translateZ(de),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Se[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ve=X+de,x=Ce+de,h=xe-Xe,O=De+(ne-Xe),Y=Ie*Ce/x*ve,Z=Te*Ce/x*ve;K.projectionMatrix.makePerspective(h,O,Y,Z,ve,x),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ee(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let Q=K.near,ae=K.far;A.texture!==null&&(A.depthNear>0&&(Q=A.depthNear),A.depthFar>0&&(ae=A.depthFar)),_.near=I.near=L.near=Q,_.far=I.far=L.far=ae,(b!==_.near||V!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,V=_.far),L.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,_.layers.mask=L.layers.mask|I.layers.mask;const ne=K.parent,Se=_.cameras;ee(_,ne);for(let Ve=0;Ve<Se.length;Ve++)ee(Se[Ve],ne);Se.length===2?H(_,L,I):_.projectionMatrix.copy(L.projectionMatrix),me(K,_,ne)};function me(K,Q,ae){ae===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ta*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(m===null&&S===null))return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=K)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(_)};let Ee=null;function ge(K,Q){if(p=Q.getViewerPose(f||a),C=Q,p!==null){const ae=p.views;S!==null&&(n.setRenderTargetFramebuffer(T,S.framebuffer),n.setRenderTarget(T));let ne=!1;ae.length!==_.cameras.length&&(_.cameras.length=0,ne=!0);for(let X=0;X<ae.length;X++){const Ce=ae[X];let Ie=null;if(S!==null)Ie=S.getViewport(Ce);else{const R=d.getViewSubImage(m,Ce);Ie=R.viewport,X===0&&(n.setRenderTargetTextures(T,R.colorTexture,R.depthStencilTexture),n.setRenderTarget(T))}let Te=M[X];Te===void 0&&(Te=new Pn,Te.layers.enable(X),Te.viewport=new Et,M[X]=Te),Te.matrix.fromArray(Ce.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Ce.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),X===0&&(_.matrix.copy(Te.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ne===!0&&_.cameras.push(Te)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){const X=d.getDepthInformation(ae[0]);X&&X.isValid&&X.texture&&A.init(n,X,r.renderState)}}for(let ae=0;ae<E.length;ae++){const ne=v[ae],Se=E[ae];ne!==null&&Se!==void 0&&Se.update(ne,Q,f||a)}Ee&&Ee(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),C=null}const He=new Yo;He.setAnimationLoop(ge),this.setAnimationLoop=function(K){Ee=K},this.dispose=function(){}}}const Jt=new $i,zu=new Pt;function Wu(e,n){function t(u,c){u.matrixAutoUpdate===!0&&u.updateMatrix(),c.value.copy(u.matrix)}function i(u,c){c.color.getRGB(u.fogColor.value,Fo(e)),c.isFog?(u.fogNear.value=c.near,u.fogFar.value=c.far):c.isFogExp2&&(u.fogDensity.value=c.density)}function r(u,c,T,E,v){c.isMeshBasicMaterial||c.isMeshLambertMaterial?o(u,c):c.isMeshToonMaterial?(o(u,c),d(u,c)):c.isMeshPhongMaterial?(o(u,c),p(u,c)):c.isMeshStandardMaterial?(o(u,c),m(u,c),c.isMeshPhysicalMaterial&&S(u,c,v)):c.isMeshMatcapMaterial?(o(u,c),C(u,c)):c.isMeshDepthMaterial?o(u,c):c.isMeshDistanceMaterial?(o(u,c),A(u,c)):c.isMeshNormalMaterial?o(u,c):c.isLineBasicMaterial?(a(u,c),c.isLineDashedMaterial&&s(u,c)):c.isPointsMaterial?l(u,c,T,E):c.isSpriteMaterial?f(u,c):c.isShadowMaterial?(u.color.value.copy(c.color),u.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function o(u,c){u.opacity.value=c.opacity,c.color&&u.diffuse.value.copy(c.color),c.emissive&&u.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(u.map.value=c.map,t(c.map,u.mapTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,t(c.alphaMap,u.alphaMapTransform)),c.bumpMap&&(u.bumpMap.value=c.bumpMap,t(c.bumpMap,u.bumpMapTransform),u.bumpScale.value=c.bumpScale,c.side===bt&&(u.bumpScale.value*=-1)),c.normalMap&&(u.normalMap.value=c.normalMap,t(c.normalMap,u.normalMapTransform),u.normalScale.value.copy(c.normalScale),c.side===bt&&u.normalScale.value.negate()),c.displacementMap&&(u.displacementMap.value=c.displacementMap,t(c.displacementMap,u.displacementMapTransform),u.displacementScale.value=c.displacementScale,u.displacementBias.value=c.displacementBias),c.emissiveMap&&(u.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,u.emissiveMapTransform)),c.specularMap&&(u.specularMap.value=c.specularMap,t(c.specularMap,u.specularMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest);const T=n.get(c),E=T.envMap,v=T.envMapRotation;E&&(u.envMap.value=E,Jt.copy(v),Jt.x*=-1,Jt.y*=-1,Jt.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Jt.y*=-1,Jt.z*=-1),u.envMapRotation.value.setFromMatrix4(zu.makeRotationFromEuler(Jt)),u.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=c.reflectivity,u.ior.value=c.ior,u.refractionRatio.value=c.refractionRatio),c.lightMap&&(u.lightMap.value=c.lightMap,u.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,u.lightMapTransform)),c.aoMap&&(u.aoMap.value=c.aoMap,u.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,u.aoMapTransform))}function a(u,c){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,c.map&&(u.map.value=c.map,t(c.map,u.mapTransform))}function s(u,c){u.dashSize.value=c.dashSize,u.totalSize.value=c.dashSize+c.gapSize,u.scale.value=c.scale}function l(u,c,T,E){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,u.size.value=c.size*T,u.scale.value=E*.5,c.map&&(u.map.value=c.map,t(c.map,u.uvTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,t(c.alphaMap,u.alphaMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest)}function f(u,c){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,u.rotation.value=c.rotation,c.map&&(u.map.value=c.map,t(c.map,u.mapTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,t(c.alphaMap,u.alphaMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest)}function p(u,c){u.specular.value.copy(c.specular),u.shininess.value=Math.max(c.shininess,1e-4)}function d(u,c){c.gradientMap&&(u.gradientMap.value=c.gradientMap)}function m(u,c){u.metalness.value=c.metalness,c.metalnessMap&&(u.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,u.metalnessMapTransform)),u.roughness.value=c.roughness,c.roughnessMap&&(u.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,u.roughnessMapTransform)),c.envMap&&(u.envMapIntensity.value=c.envMapIntensity)}function S(u,c,T){u.ior.value=c.ior,c.sheen>0&&(u.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),u.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(u.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,u.sheenColorMapTransform)),c.sheenRoughnessMap&&(u.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,u.sheenRoughnessMapTransform))),c.clearcoat>0&&(u.clearcoat.value=c.clearcoat,u.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(u.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,u.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(u.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===bt&&u.clearcoatNormalScale.value.negate())),c.dispersion>0&&(u.dispersion.value=c.dispersion),c.iridescence>0&&(u.iridescence.value=c.iridescence,u.iridescenceIOR.value=c.iridescenceIOR,u.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(u.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,u.iridescenceMapTransform)),c.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),c.transmission>0&&(u.transmission.value=c.transmission,u.transmissionSamplerMap.value=T.texture,u.transmissionSamplerSize.value.set(T.width,T.height),c.transmissionMap&&(u.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,u.transmissionMapTransform)),u.thickness.value=c.thickness,c.thicknessMap&&(u.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=c.attenuationDistance,u.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(u.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(u.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=c.specularIntensity,u.specularColor.value.copy(c.specularColor),c.specularColorMap&&(u.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,u.specularColorMapTransform)),c.specularIntensityMap&&(u.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,u.specularIntensityMapTransform))}function C(u,c){c.matcap&&(u.matcap.value=c.matcap)}function A(u,c){const T=n.get(c).light;u.referencePosition.value.setFromMatrixPosition(T.matrixWorld),u.nearDistance.value=T.shadow.camera.near,u.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Xu(e,n,t,i){let r={},o={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const v=E.program;i.uniformBlockBinding(T,v)}function f(T,E){let v=r[T.id];v===void 0&&(C(T),v=p(T),r[T.id]=v,T.addEventListener("dispose",u));const P=E.program;i.updateUBOMapping(T,P);const w=n.render.frame;o[T.id]!==w&&(m(T),o[T.id]=w)}function p(T){const E=d();T.__bindingPointIndex=E;const v=e.createBuffer(),P=T.__size,w=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,P,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,v),v}function d(){for(let T=0;T<s;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(T){const E=r[T.id],v=T.uniforms,P=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let w=0,L=v.length;w<L;w++){const I=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,_=I.length;M<_;M++){const b=I[M];if(S(b,w,M,P)===!0){const V=b.__offset,F=Array.isArray(b.value)?b.value:[b.value];let k=0;for(let z=0;z<F.length;z++){const N=F[z],j=A(N);typeof N=="number"||typeof N=="boolean"?(b.__data[0]=N,e.bufferSubData(e.UNIFORM_BUFFER,V+k,b.__data)):N.isMatrix3?(b.__data[0]=N.elements[0],b.__data[1]=N.elements[1],b.__data[2]=N.elements[2],b.__data[3]=0,b.__data[4]=N.elements[3],b.__data[5]=N.elements[4],b.__data[6]=N.elements[5],b.__data[7]=0,b.__data[8]=N.elements[6],b.__data[9]=N.elements[7],b.__data[10]=N.elements[8],b.__data[11]=0):(N.toArray(b.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,b.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(T,E,v,P){const w=T.value,L=E+"_"+v;if(P[L]===void 0)return typeof w=="number"||typeof w=="boolean"?P[L]=w:P[L]=w.clone(),!0;{const I=P[L];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return P[L]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function C(T){const E=T.uniforms;let v=0;const P=16;for(let L=0,I=E.length;L<I;L++){const M=Array.isArray(E[L])?E[L]:[E[L]];for(let _=0,b=M.length;_<b;_++){const V=M[_],F=Array.isArray(V.value)?V.value:[V.value];for(let k=0,z=F.length;k<z;k++){const N=F[k],j=A(N),H=v%P,ee=H%j.boundary,me=H+ee;v+=ee,me!==0&&P-me<j.storage&&(v+=P-me),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=j.storage}}}const w=v%P;return w>0&&(v+=P-w),T.__size=v,T.__cache={},this}function A(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function u(T){const E=T.target;E.removeEventListener("dispose",u);const v=a.indexOf(E.__bindingPointIndex);a.splice(v,1),e.deleteBuffer(r[E.id]),delete r[E.id],delete o[E.id]}function c(){for(const T in r)e.deleteBuffer(r[T]);a=[],r={},o={}}return{bind:l,update:f,dispose:c}}class Yd{constructor(n={}){const{canvas:t=pa(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=n;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=a;const C=new Uint32Array(4),A=new Int32Array(4);let u=null,c=null;const T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let P=!1;this._outputColorSpace=kt;let w=0,L=0,I=null,M=-1,_=null;const b=new Et,V=new Et;let F=null;const k=new Be(0);let z=0,N=t.width,j=t.height,H=1,ee=null,me=null;const Ee=new Et(0,0,N,j),ge=new Et(0,0,N,j);let He=!1;const K=new xo;let Q=!1,ae=!1;const ne=new Pt,Se=new Pt,Ve=new be,X=new Et,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function Te(){return I===null?H:1}let R=i;function Qe(g,U){return t.getContext(g,U)}try{const g={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ha}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",ce,!1),R===null){const U="webgl2";if(R=Qe(U,g),R===null)throw Qe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let xe,De,de,Xe,ve,x,h,O,Y,Z,q,_e,ie,Ae,we,J,fe,Le,ye,pe,ke,Oe,Je,y;function se(){xe=new tf(R),xe.init(),Oe=new Bu(R,xe),De=new Yl(R,xe,n,Oe),de=new Ou(R,xe),De.reverseDepthBuffer&&m&&de.buffers.depth.setReversed(!0),Xe=new of(R),ve=new xu,x=new Fu(R,xe,de,ve,De,Oe,Xe),h=new $l(v),O=new ef(v),Y=new f1(R),Je=new Kl(R,Y),Z=new nf(R,Y,Xe,Je),q=new sf(R,Z,Y,Xe),ye=new af(R,De,x),J=new jl(ve),_e=new Mu(v,h,O,xe,De,Je,J),ie=new Wu(v,ve),Ae=new Ru,we=new yu(xe),Le=new Xl(v,h,O,de,q,S,l),fe=new Iu(v,q,De),y=new Xu(R,Xe,De,de),pe=new ql(R,xe,Xe),ke=new rf(R,xe,Xe),Xe.programs=_e.programs,v.capabilities=De,v.extensions=xe,v.properties=ve,v.renderLists=Ae,v.shadowMap=fe,v.state=de,v.info=Xe}se();const W=new ku(v,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const g=xe.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){const g=xe.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(g){g!==void 0&&(H=g,this.setSize(N,j,!1))},this.getSize=function(g){return g.set(N,j)},this.setSize=function(g,U,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=g,j=U,t.width=Math.floor(g*H),t.height=Math.floor(U*H),B===!0&&(t.style.width=g+"px",t.style.height=U+"px"),this.setViewport(0,0,g,U)},this.getDrawingBufferSize=function(g){return g.set(N*H,j*H).floor()},this.setDrawingBufferSize=function(g,U,B){N=g,j=U,H=B,t.width=Math.floor(g*B),t.height=Math.floor(U*B),this.setViewport(0,0,g,U)},this.getCurrentViewport=function(g){return g.copy(b)},this.getViewport=function(g){return g.copy(Ee)},this.setViewport=function(g,U,B,G){g.isVector4?Ee.set(g.x,g.y,g.z,g.w):Ee.set(g,U,B,G),de.viewport(b.copy(Ee).multiplyScalar(H).round())},this.getScissor=function(g){return g.copy(ge)},this.setScissor=function(g,U,B,G){g.isVector4?ge.set(g.x,g.y,g.z,g.w):ge.set(g,U,B,G),de.scissor(V.copy(ge).multiplyScalar(H).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(g){de.setScissorTest(He=g)},this.setOpaqueSort=function(g){ee=g},this.setTransparentSort=function(g){me=g},this.getClearColor=function(g){return g.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(g=!0,U=!0,B=!0){let G=0;if(g){let D=!1;if(I!==null){const te=I.texture.format;D=te===No||te===Io||te===Do}if(D){const te=I.texture.type,oe=te===un||te===Nn||te===oi||te===In||te===Po||te===yo,ue=Le.getClearColor(),he=Le.getClearAlpha(),Ue=ue.r,Pe=ue.g,Me=ue.b;oe?(C[0]=Ue,C[1]=Pe,C[2]=Me,C[3]=he,R.clearBufferuiv(R.COLOR,0,C)):(A[0]=Ue,A[1]=Pe,A[2]=Me,A[3]=he,R.clearBufferiv(R.COLOR,0,A))}else G|=R.COLOR_BUFFER_BIT}U&&(G|=R.DEPTH_BUFFER_BIT),B&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Le.dispose(),Ae.dispose(),we.dispose(),ve.dispose(),h.dispose(),O.dispose(),q.dispose(),Je.dispose(),y.dispose(),_e.dispose(),W.dispose(),W.removeEventListener("sessionstart",er),W.removeEventListener("sessionend",tr),$t.stop()};function $(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const g=Xe.autoReset,U=fe.enabled,B=fe.autoUpdate,G=fe.needsUpdate,D=fe.type;se(),Xe.autoReset=g,fe.enabled=U,fe.autoUpdate=B,fe.needsUpdate=G,fe.type=D}function ce(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function Ne(g){const U=g.target;U.removeEventListener("dispose",Ne),nt(U)}function nt(g){dt(g),ve.remove(g)}function dt(g){const U=ve.get(g).programs;U!==void 0&&(U.forEach(function(B){_e.releaseProgram(B)}),g.isShaderMaterial&&_e.releaseShaderCache(g))}this.renderBufferDirect=function(g,U,B,G,D,te){U===null&&(U=Ce);const oe=D.isMesh&&D.matrixWorld.determinant()<0,ue=sa(g,U,B,G,D);de.setMaterial(G,oe);let he=B.index,Ue=1;if(G.wireframe===!0){if(he=Z.getWireframeAttribute(B),he===void 0)return;Ue=2}const Pe=B.drawRange,Me=B.attributes.position;let ze=Pe.start*Ue,Ye=(Pe.start+Pe.count)*Ue;te!==null&&(ze=Math.max(ze,te.start*Ue),Ye=Math.min(Ye,(te.start+te.count)*Ue)),he!==null?(ze=Math.max(ze,0),Ye=Math.min(Ye,he.count)):Me!=null&&(ze=Math.max(ze,0),Ye=Math.min(Ye,Me.count));const ot=Ye-ze;if(ot<0||ot===1/0)return;Je.setup(D,G,ue,B,he);let it,Ke=pe;if(he!==null&&(it=Y.get(he),Ke=ke,Ke.setIndex(it)),D.isMesh)G.wireframe===!0?(de.setLineWidth(G.wireframeLinewidth*Te()),Ke.setMode(R.LINES)):Ke.setMode(R.TRIANGLES);else if(D.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),de.setLineWidth(Re*Te()),D.isLineSegments?Ke.setMode(R.LINES):D.isLineLoop?Ke.setMode(R.LINE_LOOP):Ke.setMode(R.LINE_STRIP)}else D.isPoints?Ke.setMode(R.POINTS):D.isSprite&&Ke.setMode(R.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)jn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Ke.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Re=D._multiDrawStarts,lt=D._multiDrawCounts,je=D._multiDrawCount,wt=he?Y.get(he).bytesPerElement:1,pn=ve.get(G).currentProgram.getUniforms();for(let St=0;St<je;St++)pn.setValue(R,"_gl_DrawID",St),Ke.render(Re[St]/wt,lt[St])}else if(D.isInstancedMesh)Ke.renderInstances(ze,ot,D.count);else if(B.isInstancedBufferGeometry){const Re=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,lt=Math.min(B.instanceCount,Re);Ke.renderInstances(ze,ot,lt)}else Ke.render(ze,ot)};function $e(g,U,B){g.transparent===!0&&g.side===_t&&g.forceSinglePass===!1?(g.side=bt,g.needsUpdate=!0,kn(g,U,B),g.side=En,g.needsUpdate=!0,kn(g,U,B),g.side=_t):kn(g,U,B)}this.compile=function(g,U,B=null){B===null&&(B=g),c=we.get(B),c.init(U),E.push(c),B.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),g!==B&&g.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),c.setupLights();const G=new Set;return g.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const te=D.material;if(te)if(Array.isArray(te))for(let oe=0;oe<te.length;oe++){const ue=te[oe];$e(ue,B,D),G.add(ue)}else $e(te,B,D),G.add(te)}),c=E.pop(),G},this.compileAsync=function(g,U,B=null){const G=this.compile(g,U,B);return new Promise(D=>{function te(){if(G.forEach(function(oe){ve.get(oe).currentProgram.isReady()&&G.delete(oe)}),G.size===0){D(g);return}setTimeout(te,10)}xe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ct=null;function It(g){Ct&&Ct(g)}function er(){$t.stop()}function tr(){$t.start()}const $t=new Yo;$t.setAnimationLoop(It),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(g){Ct=g,W.setAnimationLoop(g),g===null?$t.stop():$t.start()},W.addEventListener("sessionstart",er),W.addEventListener("sessionend",tr),this.render=function(g,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),g.isScene===!0&&g.onBeforeRender(v,g,U,I),c=we.get(g,E.length),c.init(U),E.push(c),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(Se),ae=this.localClippingEnabled,Q=J.init(this.clippingPlanes,ae),u=Ae.get(g,T.length),u.init(),T.push(u),W.enabled===!0&&W.isPresenting===!0){const te=v.xr.getDepthSensingMesh();te!==null&&ui(te,U,-1/0,v.sortObjects)}ui(g,U,0,v.sortObjects),u.finish(),v.sortObjects===!0&&u.sort(ee,me),Ie=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ie&&Le.addToRenderList(u,g),this.info.render.frame++,Q===!0&&J.beginShadows();const B=c.state.shadowsArray;fe.render(B,g,U),Q===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=u.opaque,D=u.transmissive;if(c.setupLights(),U.isArrayCamera){const te=U.cameras;if(D.length>0)for(let oe=0,ue=te.length;oe<ue;oe++){const he=te[oe];ir(G,D,g,he)}Ie&&Le.render(g);for(let oe=0,ue=te.length;oe<ue;oe++){const he=te[oe];nr(u,g,he,he.viewport)}}else D.length>0&&ir(G,D,g,U),Ie&&Le.render(g),nr(u,g,U);I!==null&&L===0&&(x.updateMultisampleRenderTarget(I),x.updateRenderTargetMipmap(I)),g.isScene===!0&&g.onAfterRender(v,g,U),Je.resetDefaultState(),M=-1,_=null,E.pop(),E.length>0?(c=E[E.length-1],Q===!0&&J.setGlobalState(v.clippingPlanes,c.state.camera)):c=null,T.pop(),T.length>0?u=T[T.length-1]:u=null};function ui(g,U,B,G){if(g.visible===!1)return;if(g.layers.test(U.layers)){if(g.isGroup)B=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(U);else if(g.isLight)c.pushLight(g),g.castShadow&&c.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||K.intersectsSprite(g)){G&&X.setFromMatrixPosition(g.matrixWorld).applyMatrix4(Se);const oe=q.update(g),ue=g.material;ue.visible&&u.push(g,oe,ue,B,X.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||K.intersectsObject(g))){const oe=q.update(g),ue=g.material;if(G&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),X.copy(g.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),X.copy(oe.boundingSphere.center)),X.applyMatrix4(g.matrixWorld).applyMatrix4(Se)),Array.isArray(ue)){const he=oe.groups;for(let Ue=0,Pe=he.length;Ue<Pe;Ue++){const Me=he[Ue],ze=ue[Me.materialIndex];ze&&ze.visible&&u.push(g,oe,ze,B,X.z,Me)}}else ue.visible&&u.push(g,oe,ue,B,X.z,null)}}const te=g.children;for(let oe=0,ue=te.length;oe<ue;oe++)ui(te[oe],U,B,G)}function nr(g,U,B,G){const D=g.opaque,te=g.transmissive,oe=g.transparent;c.setupLightsView(B),Q===!0&&J.setGlobalState(v.clippingPlanes,B),G&&de.viewport(b.copy(G)),D.length>0&&Vn(D,U,B),te.length>0&&Vn(te,U,B),oe.length>0&&Vn(oe,U,B),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ir(g,U,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[G.id]===void 0&&(c.state.transmissionRenderTarget[G.id]=new vn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?si:un,minFilter:on,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const te=c.state.transmissionRenderTarget[G.id],oe=G.viewport||b;te.setSize(oe.z*v.transmissionResolutionScale,oe.w*v.transmissionResolutionScale);const ue=v.getRenderTarget();v.setRenderTarget(te),v.getClearColor(k),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&Le.render(B);const he=v.toneMapping;v.toneMapping=qt;const Ue=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),c.setupLightsView(G),Q===!0&&J.setGlobalState(v.clippingPlanes,G),Vn(g,B,G),x.updateMultisampleRenderTarget(te),x.updateRenderTargetMipmap(te),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Me=0,ze=U.length;Me<ze;Me++){const Ye=U[Me],ot=Ye.object,it=Ye.geometry,Ke=Ye.material,Re=Ye.group;if(Ke.side===_t&&ot.layers.test(G.layers)){const lt=Ke.side;Ke.side=bt,Ke.needsUpdate=!0,rr(ot,B,G,it,Ke,Re),Ke.side=lt,Ke.needsUpdate=!0,Pe=!0}}Pe===!0&&(x.updateMultisampleRenderTarget(te),x.updateRenderTargetMipmap(te))}v.setRenderTarget(ue),v.setClearColor(k,z),Ue!==void 0&&(G.viewport=Ue),v.toneMapping=he}function Vn(g,U,B){const G=U.isScene===!0?U.overrideMaterial:null;for(let D=0,te=g.length;D<te;D++){const oe=g[D],ue=oe.object,he=oe.geometry,Ue=oe.group;let Pe=oe.material;Pe.allowOverride===!0&&G!==null&&(Pe=G),ue.layers.test(B.layers)&&rr(ue,U,B,he,Pe,Ue)}}function rr(g,U,B,G,D,te){g.onBeforeRender(v,U,B,G,D,te),g.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),D.onBeforeRender(v,U,B,G,g,te),D.transparent===!0&&D.side===_t&&D.forceSinglePass===!1?(D.side=bt,D.needsUpdate=!0,v.renderBufferDirect(B,U,G,D,g,te),D.side=En,D.needsUpdate=!0,v.renderBufferDirect(B,U,G,D,g,te),D.side=_t):v.renderBufferDirect(B,U,G,D,g,te),g.onAfterRender(v,U,B,G,D,te)}function kn(g,U,B){U.isScene!==!0&&(U=Ce);const G=ve.get(g),D=c.state.lights,te=c.state.shadowsArray,oe=D.state.version,ue=_e.getParameters(g,D.state,te,U,B),he=_e.getProgramCacheKey(ue);let Ue=G.programs;G.environment=g.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(g.isMeshStandardMaterial?O:h).get(g.envMap||G.environment),G.envMapRotation=G.environment!==null&&g.envMap===null?U.environmentRotation:g.envMapRotation,Ue===void 0&&(g.addEventListener("dispose",Ne),Ue=new Map,G.programs=Ue);let Pe=Ue.get(he);if(Pe!==void 0){if(G.currentProgram===Pe&&G.lightsStateVersion===oe)return ar(g,ue),Pe}else ue.uniforms=_e.getUniforms(g),g.onBeforeCompile(ue,v),Pe=_e.acquireProgram(ue,he),Ue.set(he,Pe),G.uniforms=ue.uniforms;const Me=G.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Me.clippingPlanes=J.uniform),ar(g,ue),G.needsLights=la(g),G.lightsStateVersion=oe,G.needsLights&&(Me.ambientLightColor.value=D.state.ambient,Me.lightProbe.value=D.state.probe,Me.directionalLights.value=D.state.directional,Me.directionalLightShadows.value=D.state.directionalShadow,Me.spotLights.value=D.state.spot,Me.spotLightShadows.value=D.state.spotShadow,Me.rectAreaLights.value=D.state.rectArea,Me.ltc_1.value=D.state.rectAreaLTC1,Me.ltc_2.value=D.state.rectAreaLTC2,Me.pointLights.value=D.state.point,Me.pointLightShadows.value=D.state.pointShadow,Me.hemisphereLights.value=D.state.hemi,Me.directionalShadowMap.value=D.state.directionalShadowMap,Me.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Me.spotShadowMap.value=D.state.spotShadowMap,Me.spotLightMatrix.value=D.state.spotLightMatrix,Me.spotLightMap.value=D.state.spotLightMap,Me.pointShadowMap.value=D.state.pointShadowMap,Me.pointShadowMatrix.value=D.state.pointShadowMatrix),G.currentProgram=Pe,G.uniformsList=null,Pe}function or(g){if(g.uniformsList===null){const U=g.currentProgram.getUniforms();g.uniformsList=Qn.seqWithValue(U.seq,g.uniforms)}return g.uniformsList}function ar(g,U){const B=ve.get(g);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function sa(g,U,B,G,D){U.isScene!==!0&&(U=Ce),x.resetTextureUnits();const te=U.fog,oe=G.isMeshStandardMaterial?U.environment:null,ue=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Mt,he=(G.isMeshStandardMaterial?O:h).get(G.envMap||oe),Ue=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Pe=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Me=!!B.morphAttributes.position,ze=!!B.morphAttributes.normal,Ye=!!B.morphAttributes.color;let ot=qt;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ot=v.toneMapping);const it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ke=it!==void 0?it.length:0,Re=ve.get(G),lt=c.state.lights;if(Q===!0&&(ae===!0||g!==_)){const ht=g===_&&G.id===M;J.setState(G,g,ht)}let je=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==lt.state.version||Re.outputColorSpace!==ue||D.isBatchedMesh&&Re.batching===!1||!D.isBatchedMesh&&Re.batching===!0||D.isBatchedMesh&&Re.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Re.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Re.instancing===!1||!D.isInstancedMesh&&Re.instancing===!0||D.isSkinnedMesh&&Re.skinning===!1||!D.isSkinnedMesh&&Re.skinning===!0||D.isInstancedMesh&&Re.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Re.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Re.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Re.instancingMorph===!1&&D.morphTexture!==null||Re.envMap!==he||G.fog===!0&&Re.fog!==te||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==J.numPlanes||Re.numIntersection!==J.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==Pe||Re.morphTargets!==Me||Re.morphNormals!==ze||Re.morphColors!==Ye||Re.toneMapping!==ot||Re.morphTargetsCount!==Ke)&&(je=!0):(je=!0,Re.__version=G.version);let wt=Re.currentProgram;je===!0&&(wt=kn(G,U,D));let pn=!1,St=!1,xn=!1;const tt=wt.getUniforms(),xt=Re.uniforms;if(de.useProgram(wt.program)&&(pn=!0,St=!0,xn=!0),G.id!==M&&(M=G.id,St=!0),pn||_!==g){de.buffers.depth.getReversed()?(ne.copy(g.projectionMatrix),ma(ne),_a(ne),tt.setValue(R,"projectionMatrix",ne)):tt.setValue(R,"projectionMatrix",g.projectionMatrix),tt.setValue(R,"viewMatrix",g.matrixWorldInverse);const gt=tt.map.cameraPosition;gt!==void 0&&gt.setValue(R,Ve.setFromMatrixPosition(g.matrixWorld)),De.logarithmicDepthBuffer&&tt.setValue(R,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&tt.setValue(R,"isOrthographic",g.isOrthographicCamera===!0),_!==g&&(_=g,St=!0,xn=!0)}if(D.isSkinnedMesh){tt.setOptional(R,D,"bindMatrix"),tt.setOptional(R,D,"bindMatrixInverse");const ht=D.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),tt.setValue(R,"boneTexture",ht.boneTexture,x))}D.isBatchedMesh&&(tt.setOptional(R,D,"batchingTexture"),tt.setValue(R,"batchingTexture",D._matricesTexture,x),tt.setOptional(R,D,"batchingIdTexture"),tt.setValue(R,"batchingIdTexture",D._indirectTexture,x),tt.setOptional(R,D,"batchingColorTexture"),D._colorsTexture!==null&&tt.setValue(R,"batchingColorTexture",D._colorsTexture,x));const At=B.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&ye.update(D,B,wt),(St||Re.receiveShadow!==D.receiveShadow)&&(Re.receiveShadow=D.receiveShadow,tt.setValue(R,"receiveShadow",D.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(xt.envMap.value=he,xt.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(xt.envMapIntensity.value=U.environmentIntensity),St&&(tt.setValue(R,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&ca(xt,xn),te&&G.fog===!0&&ie.refreshFogUniforms(xt,te),ie.refreshMaterialUniforms(xt,G,H,j,c.state.transmissionRenderTarget[g.id]),Qn.upload(R,or(Re),xt,x)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qn.upload(R,or(Re),xt,x),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&tt.setValue(R,"center",D.center),tt.setValue(R,"modelViewMatrix",D.modelViewMatrix),tt.setValue(R,"normalMatrix",D.normalMatrix),tt.setValue(R,"modelMatrix",D.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ht=G.uniformsGroups;for(let gt=0,di=ht.length;gt<di;gt++){const Zt=ht[gt];y.update(Zt,wt),y.bind(Zt,wt)}}return wt}function ca(g,U){g.ambientLightColor.needsUpdate=U,g.lightProbe.needsUpdate=U,g.directionalLights.needsUpdate=U,g.directionalLightShadows.needsUpdate=U,g.pointLights.needsUpdate=U,g.pointLightShadows.needsUpdate=U,g.spotLights.needsUpdate=U,g.spotLightShadows.needsUpdate=U,g.rectAreaLights.needsUpdate=U,g.hemisphereLights.needsUpdate=U}function la(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(g,U,B){const G=ve.get(g);G.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ve.get(g.texture).__webglTexture=U,ve.get(g.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:B,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,U){const B=ve.get(g);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};const fa=R.createFramebuffer();this.setRenderTarget=function(g,U=0,B=0){I=g,w=U,L=B;let G=!0,D=null,te=!1,oe=!1;if(g){const he=ve.get(g);if(he.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(he.__webglFramebuffer===void 0)x.setupRenderTarget(g);else if(he.__hasExternalTextures)x.rebindTextures(g,ve.get(g.texture).__webglTexture,ve.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){const Me=g.depthTexture;if(he.__boundDepthTexture!==Me){if(Me!==null&&ve.has(Me)&&(g.width!==Me.image.width||g.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(g)}}const Ue=g.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(oe=!0);const Pe=ve.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?D=Pe[U][B]:D=Pe[U],te=!0):g.samples>0&&x.useMultisampledRTT(g)===!1?D=ve.get(g).__webglMultisampledFramebuffer:Array.isArray(Pe)?D=Pe[B]:D=Pe,b.copy(g.viewport),V.copy(g.scissor),F=g.scissorTest}else b.copy(Ee).multiplyScalar(H).floor(),V.copy(ge).multiplyScalar(H).floor(),F=He;if(B!==0&&(D=fa),de.bindFramebuffer(R.FRAMEBUFFER,D)&&G&&de.drawBuffers(g,D),de.viewport(b),de.scissor(V),de.setScissorTest(F),te){const he=ve.get(g.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,B)}else if(oe){const he=ve.get(g.texture),Ue=U;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.__webglTexture,B,Ue)}else if(g!==null&&B!==0){const he=ve.get(g.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,he.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(g,U,B,G,D,te,oe){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ve.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&oe!==void 0&&(ue=ue[oe]),ue){de.bindFramebuffer(R.FRAMEBUFFER,ue);try{const he=g.texture,Ue=he.format,Pe=he.type;if(!De.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=g.width-G&&B>=0&&B<=g.height-D&&R.readPixels(U,B,G,D,Oe.convert(Ue),Oe.convert(Pe),te)}finally{const he=I!==null?ve.get(I).__webglFramebuffer:null;de.bindFramebuffer(R.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(g,U,B,G,D,te,oe){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ve.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&oe!==void 0&&(ue=ue[oe]),ue)if(U>=0&&U<=g.width-G&&B>=0&&B<=g.height-D){de.bindFramebuffer(R.FRAMEBUFFER,ue);const he=g.texture,Ue=he.format,Pe=he.type;if(!De.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Me),R.bufferData(R.PIXEL_PACK_BUFFER,te.byteLength,R.STREAM_READ),R.readPixels(U,B,G,D,Oe.convert(Ue),Oe.convert(Pe),0);const ze=I!==null?ve.get(I).__webglFramebuffer:null;de.bindFramebuffer(R.FRAMEBUFFER,ze);const Ye=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ga(R,Ye,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Me),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,te),R.deleteBuffer(Me),R.deleteSync(Ye),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,U=null,B=0){const G=Math.pow(2,-B),D=Math.floor(g.image.width*G),te=Math.floor(g.image.height*G),oe=U!==null?U.x:0,ue=U!==null?U.y:0;x.setTexture2D(g,0),R.copyTexSubImage2D(R.TEXTURE_2D,B,0,0,oe,ue,D,te),de.unbindTexture()};const ua=R.createFramebuffer(),da=R.createFramebuffer();this.copyTextureToTexture=function(g,U,B=null,G=null,D=0,te=null){te===null&&(D!==0?(jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=D,D=0):te=0);let oe,ue,he,Ue,Pe,Me,ze,Ye,ot;const it=g.isCompressedTexture?g.mipmaps[te]:g.image;if(B!==null)oe=B.max.x-B.min.x,ue=B.max.y-B.min.y,he=B.isBox3?B.max.z-B.min.z:1,Ue=B.min.x,Pe=B.min.y,Me=B.isBox3?B.min.z:0;else{const At=Math.pow(2,-D);oe=Math.floor(it.width*At),ue=Math.floor(it.height*At),g.isDataArrayTexture?he=it.depth:g.isData3DTexture?he=Math.floor(it.depth*At):he=1,Ue=0,Pe=0,Me=0}G!==null?(ze=G.x,Ye=G.y,ot=G.z):(ze=0,Ye=0,ot=0);const Ke=Oe.convert(U.format),Re=Oe.convert(U.type);let lt;U.isData3DTexture?(x.setTexture3D(U,0),lt=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(x.setTexture2DArray(U,0),lt=R.TEXTURE_2D_ARRAY):(x.setTexture2D(U,0),lt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const je=R.getParameter(R.UNPACK_ROW_LENGTH),wt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pn=R.getParameter(R.UNPACK_SKIP_PIXELS),St=R.getParameter(R.UNPACK_SKIP_ROWS),xn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,it.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,it.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ue),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Me);const tt=g.isDataArrayTexture||g.isData3DTexture,xt=U.isDataArrayTexture||U.isData3DTexture;if(g.isDepthTexture){const At=ve.get(g),ht=ve.get(U),gt=ve.get(At.__renderTarget),di=ve.get(ht.__renderTarget);de.bindFramebuffer(R.READ_FRAMEBUFFER,gt.__webglFramebuffer),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let Zt=0;Zt<he;Zt++)tt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ve.get(g).__webglTexture,D,Me+Zt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ve.get(U).__webglTexture,te,ot+Zt)),R.blitFramebuffer(Ue,Pe,oe,ue,ze,Ye,oe,ue,R.DEPTH_BUFFER_BIT,R.NEAREST);de.bindFramebuffer(R.READ_FRAMEBUFFER,null),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(D!==0||g.isRenderTargetTexture||ve.has(g)){const At=ve.get(g),ht=ve.get(U);de.bindFramebuffer(R.READ_FRAMEBUFFER,ua),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,da);for(let gt=0;gt<he;gt++)tt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,At.__webglTexture,D,Me+gt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,At.__webglTexture,D),xt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ht.__webglTexture,te,ot+gt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ht.__webglTexture,te),D!==0?R.blitFramebuffer(Ue,Pe,oe,ue,ze,Ye,oe,ue,R.COLOR_BUFFER_BIT,R.NEAREST):xt?R.copyTexSubImage3D(lt,te,ze,Ye,ot+gt,Ue,Pe,oe,ue):R.copyTexSubImage2D(lt,te,ze,Ye,Ue,Pe,oe,ue);de.bindFramebuffer(R.READ_FRAMEBUFFER,null),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else xt?g.isDataTexture||g.isData3DTexture?R.texSubImage3D(lt,te,ze,Ye,ot,oe,ue,he,Ke,Re,it.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(lt,te,ze,Ye,ot,oe,ue,he,Ke,it.data):R.texSubImage3D(lt,te,ze,Ye,ot,oe,ue,he,Ke,Re,it):g.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,ze,Ye,oe,ue,Ke,Re,it.data):g.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,ze,Ye,it.width,it.height,Ke,it.data):R.texSubImage2D(R.TEXTURE_2D,te,ze,Ye,oe,ue,Ke,Re,it);R.pixelStorei(R.UNPACK_ROW_LENGTH,je),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pn),R.pixelStorei(R.UNPACK_SKIP_ROWS,St),R.pixelStorei(R.UNPACK_SKIP_IMAGES,xn),te===0&&U.generateMipmaps&&R.generateMipmap(lt),de.unbindTexture()},this.copyTextureToTexture3D=function(g,U,B=null,G=null,D=0){return jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,U,B,G,D)},this.initRenderTarget=function(g){ve.get(g).__webglFramebuffer===void 0&&x.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?x.setTextureCube(g,0):g.isData3DTexture?x.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?x.setTexture2DArray(g,0):x.setTexture2D(g,0),de.unbindTexture()},this.resetState=function(){w=0,L=0,I=null,de.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return va}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}const{sin:Ci,cos:Kn,PI:qn}=Math,Ze=Yt.lerp;function Ku(e){const n=v=>e.getObjectByName(v),t=n("Pelvis"),i=n("Chest"),r=n("Head"),o=["L","R"].map((v,P)=>({s:P?1:-1,upper:n("Thigh"+v),lower:n("Calf"+v),shoe:n("Shoe"+v),arm:n("UpperArm"+v),elbow:n("Forearm"+v)})),a=new be(0,-1,0),s=new be,l=new be,f=new be,p=new Vt,d=new Vt,m=new Vt,S=new $i;let C=0,A=0,u=0,c=0,T=1;function E(v,P,w,L){const I=-v.lower.position.y,M=-v.shoe.position.y,_=Tt(s.length(),.045,I+M-1e-4);s.normalize();const b=(I*I-M*M+_*_)/(2*_);l.addScaledVector(s,-l.dot(s)).normalize(),f.copy(s).multiplyScalar(b).addScaledVector(l,Math.sqrt(Math.max(0,I*I-b*b))),s.multiplyScalar(_).sub(f),p.setFromUnitVectors(a,f.normalize()),d.setFromUnitVectors(a,s.normalize()),m.setFromEuler(S.set(P,w,0)),v.upper.quaternion.slerp(p,L),v.lower.quaternion.slerp(p.invert().multiply(d),L),v.shoe.quaternion.slerp(d.invert().multiply(m),L)}return function(P,w){if(P.riding||P.portrait){C=A=u=c=0;return}const L=1-Math.exp(-w*19),I=Math.hypot(P.localRight,P.localForward);I>.09&&(A=Ze(A,P.localRight/I,L),C=Ze(C,P.localForward/I,L));const M=Tt(Math.abs(P.turning)*.32,0,1);u=Ze(u,Tt(I/.84,0,1),L),P.airborne&&c<.03&&(T=Kn(P.stride*qn*2)>0?1:-1),c=Ze(c,P.airborne?1:0,1-Math.exp(-w*(P.airborne?17:23)));const{duck:_,prone:b,landing:V}=P,F=M*(1-u)*(1-b),k=1-c,z=Math.max(u,F,_,b,c,V),N=P.stride*2*qn,j=Kn(N),H=Ci(N),ee=Tt((P.speed-1.8)/1.9,0,1)*(1-_),me=A*A,Ee=me*u,ge=k*u,He=Math.max(0,-C),K=ge*(1-b),Q=Tt(P.peekX,-1.12,1.12)*(1-.64*b),ae=-j*C*K*(.15+.08*ee);if(r.rotation.y-=Q*.68,r.rotation.x-=Tt(P.lookPitch-.105,-.44,.7)*.36,z<.001){i.rotation.y-=Q*.19;return}const ne=_*(1-b),Se=Ci(N+ee*.45)**2,Ve=.811+.048*Se-.062*ee-.035*Ee,X=Ze(Ze(.862,Ve,u),.556+.035*Se*ge,_);t.position.y=Ze(t.position.y,Ze(X,.157+.015*ge*Kn(2*N),b)-.119*V-.072*c,Math.min(1,z*1.6)),t.position.x=Ze(t.position.x,.024*H*ge+.031*ge*b*j,z),t.position.z=.065*ne+.055*V,t.rotation.y=Ze(t.rotation.y,-.25*ae+.082*b*j*u,z);const Ce=-.031-(.05+.17*ee)*C*u-.36*ne-.17*c-.26*V,Ie=Ze(Ce,-1.31,b);i.rotation.x=Ze(i.rotation.x,Ie,z),i.rotation.z=Ze(i.rotation.z,-A*ge*(.065+.1*ee)+.026*K*H,z),i.rotation.y=Ze(i.rotation.y,ae-.135*A*K-.115*b*j*u,z)-Q*.19,r.rotation.x=Ze(r.rotation.x,-Ie*.85-.32*Tt(P.lookPitch-.105,-.45,.58),z),r.rotation.y=Ze(r.rotation.y,-ae*.67+.09*A*K-Q*.68,z);for(const Te of o){const{s:R,arm:Qe,elbow:xe}=Te,De=(P.stride+(R>0?0:.5))%1,de=.5-.172*ee,Xe=Math.max(0,(De-de)/(1-de)),ve=Ci(qn*Xe)**2,x=Xe?-.5*Kn(qn*Xe):.5-De/de,h=(.7+.14*ee-.208*ne)*(1-.41*me),O=ge*h*x;let Y=R*(.032+.052*ne+.029*Ee)+A*O-.62*t.position.x;Y=R*Math.max(-.035,R*Y);let Z=-C*O+.057*A*ge*R-.043*R*(1-u)+F*.085*j*R*Math.sign(P.turning),q=.112+.008-t.position.y+ve*((.106+.17*ee)*ge+.064*F);const _e=T===R;Y=Ze(Y,R*.05,c),Z=Ze(Z,_e?-.25:.23,c),q=Ze(q,_e?-.34-.12*Tt(-P.vy/4,0,1):-.495,c);const ie=R*j*ge;s.set(Ze(Y,R*(.089+.053*ie),b),Ze(q,-.024+.052*ve*ge,b),Ze(Z,.684-.072*ie,b)),l.set(R*(.11+.22*ne+.9*b)+.34*A*K,-.07*b,-1+.91*b);const Ae=Ze(-(.22+.31*ee)*ve*ge*(1-1.4*He)-.29*c,-1.12,b);E(Te,Ae,-R*(.086+.13*ne+.23*b)-A*K*.23,z);const J=-R*j*K*(.32+.36*ee)*(C+.22*A)-.13-.26*ee+.17*ne+.09*V+c*(_e?-.5:.45),fe=.35+ee*.89+.48*ne+.32*Ee+.52*c;Qe.rotation.x=Ze(Qe.rotation.x,Ze(J,1.61-.28*ie,b),z),Qe.rotation.z=Ze(Qe.rotation.z,R*(.146+.19*Ee+.32*c+.17*V+.21*b)-.16*j*A*ge,z),xe.rotation.x=Ze(xe.rotation.x,Ze(fe,1.22+.29*ie,b),z),xe.rotation.z=Ze(xe.rotation.z,-R*(.065+.16*ne+.27*b),z)}}}function qu(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},a={},s=e[0].morphTargetsRelative,l=new jt;let f=0;for(let p=0;p<e.length;++p){const d=e[p];let m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in d.attributes){if(!i.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;o[S]===void 0&&(o[S]=[]),o[S].push(d.attributes[S]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in d.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[S]===void 0&&(a[S]=[]),a[S].push(d.morphAttributes[S])}if(n){let S;if(t)S=d.index.count;else if(d.attributes.position!==void 0)S=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,S,p),f+=S}}if(t){let p=0;const d=[];for(let m=0;m<e.length;++m){const S=e[m].index;for(let C=0;C<S.count;++C)d.push(S.getX(C)+p);p+=e[m].attributes.position.count}l.setIndex(d)}for(const p in o){const d=ho(o[p]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;l.setAttribute(p,d)}for(const p in a){const d=a[p][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[p]=[];for(let m=0;m<d;++m){const S=[];for(let A=0;A<a[p].length;++A)S.push(a[p][A][m]);const C=ho(S);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;l.morphAttributes[p].push(C)}}return l}function ho(e){let n,t,i,r=-1,o=0;for(let f=0;f<e.length;++f){const p=e[f];if(n===void 0&&(n=p.array.constructor),n!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=p.count*t}const a=new n(o),s=new Ht(a,t,i);let l=0;for(let f=0;f<e.length;++f){const p=e[f];if(p.isInterleavedBufferAttribute){const d=l/t;for(let m=0,S=p.count;m<S;m++)for(let C=0;C<t;C++){const A=p.getComponent(m,C);s.setComponent(m+d,C,A)}}else a.set(p.array,l);l+=p.count*t}return r!==void 0&&(s.gpuType=r),s}function jd(e){let n=0;for(const i in e.attributes){const r=e.getAttribute(i);n+=r.count*r.itemSize*r.array.BYTES_PER_ELEMENT}const t=e.getIndex();return n+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,n}function mo(e,n){if(n===ys)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Wi||n===Ho){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===Wi)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const sn=(...e)=>new be(...e),{sin:Jn,cos:ei,PI:Qi}=Math,Kt="#b2b8b6",ti="#191d22",Yu="#e9642f",Ot="#243038",Jo="#ffa329",ju=sn(0,1,0);function Ln(e){const n=new fn,t=[];e.add(n);function i(l,f,p){l.clearGroups();const d=new Float32Array(l.attributes.position.count*3),m=new Be(f);for(let S=0;S<d.length;S+=3)m.toArray(d,S);l.setAttribute("color",new Ht(d,3)),l.translate(...p),t.push(l)}function r(l,f,p,d=Yu,m=8){const S=sn(...f).sub(sn(...l)),C=sn(...l).lerp(sn(...f),.5),A=new Is(p,p,S.length(),m);A.applyQuaternion(new Vt().setFromUnitVectors(ju,S.normalize())),i(A,d,C.toArray())}function o(l,f,p,d=[0,0,0],m=36){i(new Ds(l,f,7,m).rotateY(Qi/2),p,d)}function a(l,f,p){i(new li(...f),p,l)}function s(){const l=new ft(qu(t),new Hn({vertexColors:!0,roughness:.62,metalness:.16}));l.receiveShadow=!0,n.add(l);for(const f of t)f.dispose();return n}return{group:n,tube:r,torus:o,box:a,put:i,finish:s}}function _o(e,n){const t=Ln(e);t.torus(.317,.028,ti),t.torus(.289,.014,Kt),t.torus(.283,.007,Ot),t.tube([-.079,0,0],[.079,0,0],.024,Kt),t.torus(.071,.006,Kt,[-.041,0,0],18);for(let r=0;r<22;r++){const o=2*Qi*r/22;t.tube([r%2?.036:-.036,0,0],[0,.286*ei(o),.286*Jn(o)],.00165,"#929da4",4)}for(const r of[-1,1])t.box([0,r*.224,0],[.024,.046,.087],Jo);const i=t.finish();return i.position.set(0,.345,n),i}function $u(e){const n=new fn;e.add(n);const t=Ln(n),i=[0,.304,.052],r=[0,.745,.168],o=[0,.789,-.397];t.tube(i,[0,.693,-.437],.038),t.tube(r,o,.026),t.tube(i,r,.03),t.tube(r,[0,.85,.19],.019,Kt),t.tube([0,.666,-.438],[0,.85,-.38],.034),t.tube([-.07,.304,.052],[.07,.304,.052],.041,Ot),t.torus(.096,.009,Ot,[.063,.304,.052],26),t.torus(.048,.008,Kt,[.063,.345,.55],20);for(const E of[-1,1]){const v=[E*.062,.345,.55];t.tube([E*.037,.304,.052],v,.016),t.tube(r,v,.014),t.tube([.066,.304+E*.095,.052],[.066,.345+E*.048,.55],.005,Ot,5)}t.put(new Us(1,14,7).scale(.084,.032,.123),ti,[0,.851,.19]),t.box([0,.845,.1],[.074,.038,.133],ti),t.box([0,.795,.223],[.063,.035,.024],"#ea2316"),t.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),t.finish();const a=Ln(n);a.group.position.z=-.535;for(const E of[-1,1])a.tube([.059*E,.345,0],[.047*E,.676,.095],.018,Ot),a.tube([.047*E,.676,.095],[0,.691,.1],.019,Ot),a.tube([0,.98,.065],[.203*E,1.011,.083],.014,Kt),a.tube([.194*E,1.01,.083],[.315*E,1.01,.101],.021,ti),a.tube([.184*E,1.011,.072],[.274*E,.99,.024],.008,Ot);a.tube([0,.808,.145],[0,.951,.167],.018,Kt),a.tube([0,.951,.167],[0,.98,.065],.021,Ot),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=_o(a.group,0),l=_o(n,.55),f=[-1,1].map(E=>{const v=Ln(n);v.box([0,0,0],[.112,.024,.088],Ot),v.box([0,0,.046],[.079,.012,.005],Jo);const P=Ln(n);return P.tube([0,0,0],[0,.164,0],.012,Kt),P.group.position.set(E*.081,.304,.052),{s:E,foot:v.finish(),lever:P.finish()}}),p=E=>e.getObjectByName(E),d=p("Pelvis"),m=p("Chest"),S=p("Head"),C=f.map(({s:E})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(v=>p(v+(E<0?"L":"R")))),A=new be;function u(E,v,P,w,L,I,M){const _=M*Math.acos(Yt.clamp((L*L+I*I-P*P-w*w)/(2*P*w),-1,1)),b=Math.atan2(I,L)-Math.atan2(w*Jn(_),P+w*ei(_));return E.rotation.set(b,0,0),v.rotation.set(_,0,0),b+_}let c=1;function T(E,v){if(n.visible=E.riding,!E.riding){c=1;return}c+=((E.speed<.22?1:0)-c)*(1-Math.exp(-v*13));const P=E.pedalPhase,w=Math.min(1,E.speed/2.4),L=.012*w*Jn(P);s.rotation.x=l.rotation.x=-E.odometer/.345,a.group.rotation.y=-E.steering*.41,d.position.set(L-.024*c,.955+.006*w*ei(P*2)-.079*c,.177-.069*c),d.rotation.set(0,0,L*1.2);const I=-.5-.11*w;m.rotation.set(I,L*1.8,-L*1.8),S.rotation.set(-I*.92,-E.steering*.28,L);for(let M=0;M<2;M++){const{s:_,foot:b,lever:V}=f[M],[F,k,z,N,j]=C[M],H=P+(_===1?0:Qi);V.rotation.x=-H,b.position.set(.114*_,.304+.164*ei(H),.052-.164*Jn(H));const ee=M===0?c:0,me=d.position.y-.008-Yt.lerp(b.position.y+.126,.113,ee),Ee=Yt.lerp(d.position.z-b.position.z-.081,.061,ee),ge=u(F,k,.39,.377,me,Ee,-1);F.rotation.z=(.034+.147*ee)*_,z.rotation.set(-ge,0,-F.rotation.z),A.set(.254*_,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(d.position).applyAxisAngle(sn(0,0,1),-d.rotation.z).sub(m.position).applyAxisAngle(sn(1,0,0),-I).sub(N.position),u(N,j,.288,.308,-A.y,-A.z,1),N.rotation.z=_*.088}}return{animate:T,vehicle:n}}let ni=71979;function $d(e){ni=e}function ea(e=0,n=1){return ni=Math.imul(ni,1664525)+1013904223>>>0,e+(n-e)*ni/4294967296}const Zd=e=>e[Math.floor(ea(0,e.length))],Zu=Math.PI,go=Zu*2,wi=Math.sin,vo=Math.cos;function Gn(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");t(r,e,n);const o=new Ns(i);return o.colorSpace=kt,o.anisotropy=4,o}const Qu=new Vo,Ki=[],Ju=[];function pt(e){let n;Ki.push(new Promise(i=>n=i));const t=Qu.load("./../assets/"+e+".webp",n,void 0,()=>{Ju.push(e);const i=document.createElement("canvas");i.width=i.height=1;const r=i.getContext("2d");r.fillStyle="#ccc",r.fillRect(0,0,1,1),t.image=i,t.needsUpdate=!0,n()});return t.colorSpace=kt,t.anisotropy=4,t.wrapS=t.wrapT=On,t}const Tn={};function ut(e,n={},t=!1){const i=t?Ut:zo;return Tn[e]=new i({side:_t,vertexColors:!0,...n})}ut("solid");ut("cement",{map:pt("beton")});ut("litter",{map:pt("serasah")});const ta=pt("pematang");ta.anisotropy=1;ut("verge",{map:ta,alphaTest:.46},!0);ut("teras",{map:pt("teras")});for(const[e,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const t=e==="meadow"?Tn.fronds.map:pt(n);t.anisotropy=1,ut(e,{map:t,alphaTest:e==="meadow"?.72:.52},e==="meadow")}function Qd(e,n,t,i,r,o,a,s="#fff"){const l=a%2*.5,f=a<2?.5:0,p=l+.006,d=l+.494,m=f+.006,S=f+.494;e.face([n-r/2,t,i],[n+r/2,t,i],[n+r/2,t+o,i],[n-r/2,t+o,i],s,a===1?"windows":"teras",null,[[p,m],[d,m],[d,S],[p,S]])}function Jd(e,n,t,i,r,o,a=!1,s=[1.14,1.12,1.1]){const l=Math.max(1,Math.round(r/(a?1.44:3.3))),f=a?0:.5;for(let p=0;p<l;p++){const d=n+r*(p/l-.5),m=d+r/l,S=f+(p%2?.494:.006),C=f+(p%2?.006:.494),A=.006+Math.min(.488,o*(a?.32:.135)),u=Xt(s,.61);e.face([d,t,i],[m,t,i],[m,t+o,i],[d,t+o,i],[u,u,s,s],"teras",null,[[S,.006],[C,.006],[C,A],[S,A]])}}ut("leaf");ut("vehicle");ut("grass",{map:pt("grass_ground")});ut("windows",{map:Tn.teras.map,emissiveMap:Tn.teras.map});ut("bulbs",{},!0);ut("pools",{map:Gn(96,96,(e,n,t)=>{const i=e.createRadialGradient(48,48,1,48,48,48);i.addColorStop(0,"rgba(255,191,110,.73)"),i.addColorStop(.44,"rgba(255,159,76,.36)"),i.addColorStop(1,"rgba(254,171,78,0)"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1,blending:Vi,opacity:0},!0);const na=pt("worn_asphalt_nor_gl"),ia=pt("worn_asphalt_rough");na.colorSpace=ia.colorSpace=nn;const ed={sheet:{value:null},mirrorProjection:{value:new Pt},reflection:{value:0},water:{value:0},rainClock:{value:new ct},haze:{value:new Be},aggregate:{value:pt("worn_asphalt")}},ra=Tn.asphalt=new Hn({map:pt("aerial_asphalt_01"),normalMap:na,normalScale:new ct(.52,.52),roughnessMap:ia,roughness:1,vertexColors:!0,side:_t});ra.map.anisotropy=8;ra.onBeforeCompile=e=>{Object.assign(e.uniforms,ed),e.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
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
 `)};function e0(e,n,t,i=5.86){e.bulb(n,i,t,.264,.076,.145,"#fff7d6","bulbs",0),e.face([n-4.9,.061,t+5.4],[n+4.9,.061,t+5.4],[n+4.9,.061,t-5.4],[n-4.9,.061,t-5.4],"#fff","pools"),td.push([...e.xz(n,t),i])}const td=[];ut("gravel",{map:pt("brown_mud_dry")});ut("roof",{map:pt("roof_tiles")});ut("palm",{map:pt("palm_tree_bark")});ut("shadow",{map:Gn(128,128,(e,n,t)=>{const i=e.createRadialGradient(64,64,3,64,64,64);i.addColorStop(0,"#1b1720b0"),i.addColorStop(.55,"#1b17204a"),i.addColorStop(1,"#1b172000"),e.fillStyle=i,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1},!0);const Li=new Map;function Xt(e,n=1){if(typeof e!="string")return n===1?e:e.map(i=>i*n);Li.has(e)||Li.set(e,new Be(e).toArray());const t=Li.get(e);return n===1?t:[t[0]*n,t[1]*n,t[2]*n]}const Un=new li,nd=new ko(1,0),id=new ko(1,1),rd=(()=>{const e=Un.attributes.position,n=Un.attributes.normal,t=Array.from(Un.index.array),i=[],r=[];for(let a=0;a<24;a++){const s=new be().fromBufferAttribute(e,a),l=new be().fromBufferAttribute(n,a),f=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(r[f]??=[]).push(a),i.push(s.multiplyScalar(.82).addScaledVector(l,.09))}function o(a,s,l){const f=i[a],p=i[s].clone().sub(f),d=i[l].clone().sub(f);p.cross(d).dot(f)<0?t.push(a,l,s):t.push(a,s,l)}for(let a=0;a<8;a++){o(...r[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const l=S=>r[S].filter(C=>!n.getComponent(C,s)),[f,p]=l(a),[d,m]=l(a|1<<s);o(f,p,m),o(f,m,d)}}return t})(),od=[],Dn=new Map;function t0(e){for(const[n,t]of Dn){const i=new jt;i.setAttribute("position",new _n(t.v,3)),i.setAttribute("color",new _n(t.col,3)),i.setAttribute("uv",new _n(t.uv,2)),i.setIndex(t.i),i.computeVertexNormals(),i.computeBoundingSphere();const r=new ft(i,Tn[t.name]);r.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(t.name),r.receiveShadow=!0,r.name=t.name,r.matrixAutoUpdate=!1,e.add(r),od.push([r,t.name]),Dn.delete(n)}}function Rn(e,n,t){const i=e==="verge"||e==="litter"?23:e==="far"?999:Math.abs(n)>125||Math.abs(t)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(e)?21:73,r=e+Math.floor(n/i+.5)+"_"+Math.floor(t/i+.5);return Dn.has(r)||Dn.set(r,{name:e,v:[],col:[],uv:[],i:[]}),Dn.get(r)}class Ji{constructor(n=0,t=0,i=0){this.x=n,this.z=t,this.yaw=i,this.c=vo(i),this.s=wi(i)}xz(n,t){return[this.x+n*this.c+t*this.s,this.z+t*this.c-n*this.s]}at(n,t,i=0){const r=new Ji(...this.xz(n,t),this.yaw+i);return r.level=this.level,r}levelHouse(n,t,i){this.level=Ei(this.x,this.z);for(const r of[-1,1])for(const o of[-1,1])this.level=Math.max(this.level,Ei(...this.xz(r*n/2,o*t/2))-i+.16)}block(n,t,i,r,o=4){Os(...this.xz(n,t),i,r,this.yaw,o)}vertex(n,t,i,r,o,a,s){const l=this.x+t*this.c+r*this.s,f=this.z+r*this.c-t*this.s,p=this.level!==void 0&&!["shadow","gravel"].includes(n.name),d=p&&i>.009?this.level:Ei(l,f)-(p?.07:0);n.v.push(l,i+d,f),n.col.push(o[0],o[1],o[2]),n.uv.push(a,s)}face(n,t,i,r,o,a="solid",s=[1,1],l){const f=Rn(a,...this.xz(n[0],n[2])),p=f.v.length/3,[d,m]=s||[1,1],S=l||[[0,0],[d,0],[d,m],[0,m]],C=Array.isArray(o)&&typeof o[0]!="number",A=r?[n,t,i,r]:[n,t,i];for(let u=0;u<A.length;u++){const c=A[u];this.vertex(f,c[0],c[1],c[2],Xt(C?o[u]:o),S[u][0],S[u][1])}f.i.push(p,p+1,p+2),r&&f.i.push(p,p+2,p+3)}plane(n,t,i,r,o,a,s="solid",l){this.face([n-r/2,t-o/2,i],[n+r/2,t-o/2,i],[n+r/2,t+o/2,i],[n-r/2,t+o/2,i],a,s,l)}ground(n,t,i,r,o,a="solid",s=.012,l=1){this.face([n-i/2,s,t+r/2],[n+i/2,s,t+r/2],[n+i/2,s,t-r/2],[n-i/2,s,t-r/2],o,a,[i/l,r/l])}ao(n,t,i,r,o=.038){this.ground(n,t,i,r,"#ffffff","shadow",o,1),Rn("shadow",...this.xz(n-i/2,t+r/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,t,i,r,o,a,s,l="solid",f=1){const p=Rn(l,...this.xz(n,i)),d=p.v.length/3,m=Un.attributes,S=Math.min(r,o,a),C=Math.abs(this.x)<132&&Math.abs(this.z)<142,A=S>.018&&(C||S>.19&&Math.abs(this.x)<88)?Math.min(.22*S,S>.58?.065:.032):0,u=Xt(s),c=Xt(u,t<=o*.52?.64:.91);for(let T=0;T<24;T++){const E=m.position.getX(T),v=m.position.getY(T),P=m.position.getZ(T);this.vertex(p,n+E*(r-(T<8?0:2*A)),t+v*(o-(T>=8&&T<16?0:2*A)),i+P*(a-(T>=16?0:2*A)),v<0?c:u,m.uv.getX(T)*(T<8?a:r)/f,m.uv.getY(T)*(T>=8&&T<16?a:o)/f)}for(const T of A?rd:Un.index.array)p.i.push(d+T)}bulb(n,t,i,r,o,a,s,l="leaf",f=.08){const p=Rn(l,...this.xz(n,i)),d=(Math.max(r,o,a)>.067&&Math.hypot(this.x+n,this.z+i)<102?id:nd).attributes.position,m=p.v.length/3,S=Xt(s),C=ea(-1,1);for(let A=0;A<d.count;A++){const u=d.getX(A),c=d.getY(A),T=d.getZ(A),E=1+f*wi(21*u-56*c+93*T+5*C);this.vertex(p,n+u*r*E,t+c*o*E,i+T*a*E,Xt(S,.87+.28*c+.06*E),u,c),p.i.push(m+A)}}rod(n,t,i,r,o,a=6,s="solid",l=1){a>=5&&Math.max(i,r)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(i,r)>.085?14:10));const f=new be(t[0]-n[0],t[1]-n[1],t[2]-n[2]).normalize(),p=new be(Math.abs(f.x)<.8?1:0,Math.abs(f.x)<.8?0:1,0).cross(f).normalize(),d=new be().crossVectors(f,p),m=Rn(s,...this.xz(n[0],n[2])),S=m.v.length/3,C=Xt(o),A=Xt(C,.86);for(let u=0;u<=a;u++){const c=vo(go*u/a),T=wi(go*u/a),E=c*p.x+T*d.x,v=c*p.y+T*d.y,P=c*p.z+T*d.z;this.vertex(m,n[0]+E*i,n[1]+v*i,n[2]+P*i,A,u/a,0),this.vertex(m,t[0]+E*r,t[1]+v*r,t[2]+P*r,C,u/a,l);let w=S+u*2;u<a&&m.i.push(w,w+2,w+1,w+2,w+3,w+1)}}post(n,t,i,r,o,a=7,s="solid"){this.rod([n,0,t],[n,r,t],i,i*.88,o,a,s,Math.max(r/3,1))}}const n0=new Ji;function i0(e,n,t,i,r=3,o=null){const a=Gn(1024,Math.round(1024/r),(s,l,f)=>{s.fillStyle=t,s.fillRect(0,0,l,f),s.strokeStyle=i,s.lineWidth=5,s.strokeRect(12,12,l-24,f-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=i;for(const[p,d,m,S]of n)s.fillStyle=S||i,s.font="bold "+Math.round(f*m)+"px sans-serif",s.fillText(p,l/2,f*d,l*.91);o&&o(s,l,f)});return ut(e,{map:a}),e}const Yn=[[.012,.018,-.068,-.022,612,35,1060],[.018,.031,-.088,-.009,606,55,1056],[.028,.043,-.096,.003,588,82,1032],[.042,.055,-.098,.017,561,101,990],[.052,.062,-.096,.033,541,111,949],[.06,.066,-.099,.045,526,119,918],[.068,.069,-.097,.059,510,126,889],[.081,.073,-.094,.072,484,135,847],[.088,.076,-.094,.081,470,141,818],[.096,.079,-.095,.088,454,145,788],[.105,.081,-.095,.095,436,148,754],[.118,.083,-.095,.099,409,151,706],[.132,.083,-.093,.103,380,151,657],[.141,.082,-.093,.105,361,152,627],[.152,.082,-.097,.106,338,153,593],[.163,.083,-.1,.104,316,154,546],[.187,.085,-.098,.101,267,163,462],[.214,.083,-.092,.092,207,168,373],[.236,.078,-.074,.079,161,165,291],[.254,.065,-.051,.055,123,130,214],[.269,.042,-.032,.042,87,88,151],[.277,.001,.002,.003,69,2,117]],{sin:We,cos:mt,PI:zt,exp:ad}=Math,Lt=(e,n)=>ad(-(e*e)/(n*n));function sd(e){e.clear();const n=pt("wajah"),t=pt("profil"),i=[],r=new fn;e.add(r);function o(c,T,E,v,P,w,L=.84){const I=[],M=[],_=[],b=[];for(let z=0;z<=v;z++)for(let N=0;N<=E;N++){const[j,H,ee,me,Ee,ge=1]=P(N/E,z/v,z);I.push(j,H,ee),M.push(me,1-Ee),b.push(ge,ge,ge);const He=z*(E+1)+N;N<E&&z<v&&_.push(He,He+E+1,He+1,He+1,He+E+1,He+E+2)}const V=new jt;for(const[z,N,j]of[["position",I,3],["uv",M,2],["color",b,3]])V.setAttribute(z,new _n(N,j));V.setIndex(_),V.computeVertexNormals();const F=new zo({map:T,side:_t,vertexColors:!0});F.emissiveMap=T;const k=new ft(V,F);k.name=w,k.receiveShadow=!0,i.push([F,L,k]),c.add(k)}function a(c,T,E){const[v,P,w,L,I,M,_]=T,b=mt(c),V=We(c)*P,F=Math.abs(V),k=(L+w)*.5-(L-w)*.5*(b>0?b**.76:b),z=Lt(V,.013)*(.024*Lt(v-.098,.016)+.012*Lt(v-.119,.028))+.009*Lt(F-.013,.009)*Lt(v-.093,.009),N=.007*Lt(F-.034,.018)*Lt(v-.137,.012),j=.006*Lt(F-.045,.023)*Lt(v-.114,.02),H=k+(N-z-j)*Math.max(0,b);if(E){const ee=Yt.clamp(694+H*3660,440,928);return[V,v,H,ee/1152,_/2048,b<0?.52:.94]}return[V,v,H,(321-M*We(c)*(1-.19*Lt(v-.048,.052)))/639,(I+We(c)*16-12*Lt(v-.037,.036))/1137,1.16]}o(e.parent,n,30,7,(c,T)=>{const E=2*zt*(c-.5),v=.057+.027*(1-T)**3+.003*T*T;return[We(E)*v,.495+.117*T,-.015+.005*T-mt(E)*v*.96,(319-60*We(E))/639,(675-58*T)/1137,.95-.24*T]},"Leher",.75);const s=new Fn;s.colorSpace=kt;const l=Promise.all(Ki.slice(-2)).then(()=>{const c=document.createElement("canvas"),T=c.width=1024,E=c.height=560,v=c.getContext("2d"),P=v.createImageData(T,E);function w({image:_}){const b=document.createElement("canvas");b.width=_.width,b.height=_.height;const V=b.getContext("2d");V.drawImage(_,0,0);const F=V.getImageData(0,0,b.width,b.height).data;return(k,z,N)=>F[((k*b.width|0)+(z*b.height|0)*b.width)*4+N]}const L=w(n),I=w(t),M=Yn.length-1;for(let _=0;_<T;_++){const b=((_+.5)/T-.5)*zt*2,V=Yt.smoothstep(Math.abs(b),.88,1.53),F=Yn.map(k=>{const z=a(b,k,!1),N=a(b,k,!0);return[z[3],z[4],N[3],N[4]]});for(let k=0;k<E;k++){const z=(1-(k+.5)/E)*M,N=z|0,j=F[N],H=F[N+1],ee=z-N,me=j[0]+ee*(H[0]-j[0]),Ee=j[1]+ee*(H[1]-j[1]),ge=j[2]+ee*(H[2]-j[2]),He=j[3]+ee*(H[3]-j[3]),K=4*(k*T+_);for(let Q=0;Q<3;Q++)P.data[K+Q]=(1-V)*L(me,Ee,Q)+V*I(ge,He,Q);P.data[K+3]=255}}v.putImageData(P,0,0),s.image=c,s.needsUpdate=!0});Ki.push(l),o(e,s,88,Yn.length-1,(c,T,E)=>{const v=(c-.5)*zt*2,[P,w,L]=a(v,Yn[E],!1);return[P,w,L,c,1-T,.56+.56*Yt.smoothstep(mt(v),-.42,.48)]},"Wajah");for(const c of[-1,1])o(e,t,12,10,(T,E)=>{const v=(T-.5)*zt,P=Math.sin(zt*E)**.58,w=.004+.022*We(v)*P+.006*(E-.5);return[c*(.076+.02*mt(v)*P),.07+.065*E,w,(736+79*We(v)*P)/1152,(854-205*E)/2048,.9]},"Telinga");o(e,t,40,12,(c,T)=>{const E=c*zt*2,v=mt(E),P=(1-T)*(1.72-1.08*v),w=We(P)*(1+.032*We(E*9+T*6)+.017*We(E*17-T*4)),L=.011-.12*w*v;return[We(E)*w*.106,.16+.13*mt(P),L,(710+L*1470)/1152,(108+330*(1-T))/2048,.71]},"Rambut");const f=[],p=[],d=[],m=[];function S(c,T,E,v=.53){const P=new Fs(c.map(_=>new be(..._))),w=14,L=7,I=f.length/3,M=P.computeFrenetFrames(w,!1);for(let _=0;_<=w;_++){const b=_/w,V=P.getPointAt(b),F=T*(.03+Math.sin(Math.PI*(.21+.79*b))**.86)*(1-.38*b);for(let k=0;k<L;k++){const z=k*2*zt/L,N=V.clone().addScaledVector(M.normals[_],F*mt(z)).addScaledVector(M.binormals[_],v*F*We(z));f.push(...N.toArray()),d.push(...new Be(E).multiplyScalar((.62+.32*We(b*zt))*(k===1?1.4:1)).toArray()),m.push(k/L,b);const j=I+_*L+k,H=I+_*L+(k+1)%L;_<w&&p.push(j,H,j+L,j+L,H,H+L)}}}const C=["#252328","#191a20","#2c2c31","#121317","#35333a"];for(const c of[-1,1]){for(let T=0;T<14;T++){const E=T/13,v=c*(.012+.028*E),P=.013+.006*We(2.4*T);S([[v,.269,-.046+.09*E],[c*(.042+.013*We(T)),.275+.015*We(4*T+.9*c),-.051+.11*E],[c*(.083+.016*mt(3.4*T+c)),.241+.015*We(T),-.041+.12*E],[c*(.096+.012*We(T)),.194+.008*mt(T+2*c),-.017+.103*E],[c*(.093+.012*mt(1.8*T)),.124+.035*We(5*T),.029+.068*E]],P,C[T%5])}for(let T=0;T<9;T++){const E=T/9,v=T<3;S([[c*(.006+.005*T),.25,-.085+.006*T],[c*(.021+E*.043+.006*We(T+c)),.224+.03*E,-.103+.036*E],[c*(.041+.044*E+.007*We(T+2*c)),.18+.021*E+.004*c,-.095+.034*E],[c*(.071+.019*E+.011*We(T)),.147+.031*E+.006*We(T*6+c),-.068+.038*E],[c*(.101+.005*We(T)),.135+.032*E,-.014+.021*E]],v?.0017:.0085,v?["#bebcc0","#686973","#96949c"][T]:C[T%5],.44)}for(let T=0;T<6;T++){const E=c*(.075+.005*T);S([[E,.158,.038],[E,.091,.058],[E*.97,.03,.045],[E*1.11,-.025,.035],[E*1.21,-.037-.011*mt(T),.041]],.011,T===2?"#77767b":C[T%5])}}for(const c of[-1,1])for(let T=0;T<13;T++){const E=T/13;S([[c*.009,.257,-.056+.07*E],[c*(.03+.021*E),.279+.016*We(T*5+c),-.05+.096*E],[c*(.09+.014*We(T*3+c)),.245+.017*We(T*8),-.031+.081*E],[c*(.105+.01*We(T*4+c)),.182+.028*mt(T),.008+.083*E],[c*(.094+.019*We(T)),.132+.033*mt(T),.039+.07*E]],T%3===0?.0014:.0027,T===2?"#6e6762":C[T%5],.6)}for(let c=0;c<26;c++){const T=2*c/25-1,E=.095*T,v=.104-.044*T*T;S([[E*.81,.208,v*.92],[E,.117,v+.018],[E*.89,.019,v+.014],[E*1.16,-.08+.022*mt(c*3),v+.045],[E*1.05+.009*We(c),-.147+.047*Math.abs(T)+.027*We(7*c),v+.061]],.012+.006*We(c*4)**2,c===5||c===21?"#62636e":C[c%5])}const A=new jt;for(const[c,T,E]of[["position",f,3],["color",d,3],["uv",m,2]])A.setAttribute(c,new _n(T,E));A.setIndex(p),A.computeVertexNormals();const u=new ft(A,new Hn({vertexColors:!0,side:_t,roughness:.55}));return r.add(u),(c,T,E,v)=>{r.rotation.x=.026*T*We(c*2-.7),r.rotation.z=.021*T*mt(c-.3);for(const[P,w,L]of i){const I=L.name!=="Rambut";L.receiveShadow=!(I&&v),P.emissive.setRGB(1,.925,.85).multiplyScalar((.022+(I&&v?.49:.33)*E)*w)}}}class cd extends Bs{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Cd(t)})}load(n,t,i,r){const o=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const f=yn.extractUrlBase(n);a=yn.resolveURL(f,this.path)}else a=yn.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){r?r(f):console.error(f),o.manager.itemError(n),o.manager.itemEnd(n)},l=new Wo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(n,function(f){try{o.parse(f,a,function(p){t(p),o.manager.itemEnd(n)},s)}catch(p){s(p)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let o;const a={},s={},l=new TextDecoder;if(typeof n=="string")o=JSON.parse(n);else if(n instanceof ArrayBuffer)if(l.decode(new Uint8Array(n,0,4))===oa){try{a[Ge.KHR_BINARY_GLTF]=new wd(n)}catch(d){r&&r(d);return}o=JSON.parse(a[Ge.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(n));else o=n;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Vd(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const d=this.pluginCallbacks[p](f);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[d.name]=d,a[d.name]=!0}if(o.extensionsUsed)for(let p=0;p<o.extensionsUsed.length;++p){const d=o.extensionsUsed[p],m=o.extensionsRequired||[];switch(d){case Ge.KHR_MATERIALS_UNLIT:a[d]=new ud;break;case Ge.KHR_DRACO_MESH_COMPRESSION:a[d]=new Ld(o,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:a[d]=new Pd;break;case Ge.KHR_MESH_QUANTIZATION:a[d]=new yd;break;default:m.indexOf(d)>=0&&s[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}f.setExtensions(a),f.setPlugins(s),f.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,o){i.parse(n,t,r,o)})}}function ld(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fd{constructor(n){this.parser=n,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[n];let f;const p=new Be(16777215);l.color!==void 0&&p.setRGB(l.color[0],l.color[1],l.color[2],Mt);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":f=new Vs(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Hs(p),f.distance=d;break;case"spot":f=new Gs(p),f.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,f.angle=l.spot.outerConeAngle,f.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return f.position.set(0,0,0),Ft(f,l),l.intensity!==void 0&&(f.intensity=l.intensity),f.name=t.createUniqueName(l.name||"light_"+n),r=Promise.resolve(f),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,o=i.json.nodes[n],s=(o.extensions&&o.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return i._getNodeRef(t.cache,s,l)})}}class ud{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(n,t,i){const r=[];n.color=new Be(1,1,1),n.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const a=o.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],Mt),n.opacity=a[3]}o.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",o.baseColorTexture,kt))}return Promise.all(r)}}class dd{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}}class pd{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(o.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ct(s,s)}return Promise.all(o)}}class hd{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class md{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(o)}}class _d{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Mt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&o.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,kt)),a.sheenRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(o)}}class gd{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&o.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(o)}}class vd{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&o.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(s[0],s[1],s[2],Mt),Promise.all(o)}}class Ed{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class Sd{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&o.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(s[0],s[1],s[2],Mt),a.specularColorTexture!==void 0&&o.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,kt)),Promise.all(o)}}class Td{constructor(n){this.parser=n,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&o.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(o)}}class Md{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&o.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(o)}}class xd{constructor(n){this.parser=n,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const o=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,o.source,a)}}class Ad{constructor(n){this.parser=n,this.name=Ge.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;const a=o.extensions[t],s=r.images[a.source];let l=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(l=f)}return i.loadTextureImage(n,a.source,l)}}class Rd{constructor(n){this.parser=n,this.name=Ge.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;const a=o.extensions[t],s=r.images[a.source];let l=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(l=f)}return i.loadTextureImage(n,a.source,l)}}class bd{constructor(n){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(s){const l=r.byteOffset||0,f=r.byteLength||0,p=r.count,d=r.byteStride,m=new Uint8Array(s,l,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(p,d,m,r.mode,r.filter).then(function(S){return S.buffer}):a.ready.then(function(){const S=new ArrayBuffer(p*d);return a.decodeGltfBuffer(new Uint8Array(S),p,d,m,r.mode,r.filter),S})})}else return null}}class Cd{constructor(n){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const f of r.primitives)if(f.mode!==Rt.TRIANGLES&&f.mode!==Rt.TRIANGLE_STRIP&&f.mode!==Rt.TRIANGLE_FAN&&f.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],l={};for(const f in a)s.push(this.parser.getDependency("accessor",a[f]).then(p=>(l[f]=p,l[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const p=f.pop(),d=p.isGroup?p.children:[p],m=f[0].count,S=[];for(const C of d){const A=new Pt,u=new be,c=new Vt,T=new be(1,1,1),E=new ks(C.geometry,C.material,m);for(let v=0;v<m;v++)l.TRANSLATION&&u.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&c.fromBufferAttribute(l.ROTATION,v),l.SCALE&&T.fromBufferAttribute(l.SCALE,v),E.setMatrixAt(v,A.compose(u,c,T));for(const v in l)if(v==="_COLOR_0"){const P=l[v];E.instanceColor=new zs(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&C.geometry.setAttribute(v,l[v]);Xo.prototype.copy.call(E,C),this.parser.assignFinalMaterial(E),S.push(E)}return p.isGroup?(p.clear(),p.add(...S),p):S[0]}))}}const oa="glTF",bn=12,Eo={JSON:1313821514,BIN:5130562};class wd{constructor(n){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,bn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==oa)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-bn,o=new DataView(n,bn);let a=0;for(;a<r;){const s=o.getUint32(a,!0);a+=4;const l=o.getUint32(a,!0);if(a+=4,l===Eo.JSON){const f=new Uint8Array(n,bn+a,s);this.content=i.decode(f)}else if(l===Eo.BIN){const f=bn+a;this.body=n.slice(f,f+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ld{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,o=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},l={},f={};for(const p in a){const d=qi[p]||p.toLowerCase();s[d]=a[p]}for(const p in n.attributes){const d=qi[p]||p.toLowerCase();if(a[p]!==void 0){const m=i.accessors[n.attributes[p]],S=gn[m.componentType];f[d]=S.name,l[d]=m.normalized===!0}}return t.getDependency("bufferView",o).then(function(p){return new Promise(function(d,m){r.decodeDracoFile(p,function(S){for(const C in S.attributes){const A=S.attributes[C],u=l[C];u!==void 0&&(A.normalized=u)}d(S)},s,f,Mt,m)})})}}class Pd{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class yd{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class aa extends r1{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=n*r*3+r;for(let a=0;a!==r;a++)t[a]=i[o+a];return t}interpolate_(n,t,i,r){const o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,l=s*2,f=s*3,p=r-t,d=(i-t)/p,m=d*d,S=m*d,C=n*f,A=C-f,u=-2*S+3*m,c=S-m,T=1-u,E=c-m+d;for(let v=0;v!==s;v++){const P=a[A+v+s],w=a[A+v+l]*p,L=a[C+v+s],I=a[C+v]*p;o[v]=T*P+E*w+u*L+c*I}return o}}const Ud=new Vt;class Dd extends aa{interpolate_(n,t,i,r){const o=super.interpolate_(n,t,i,r);return Ud.fromArray(o).normalize().toArray(o),o}}const Rt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},gn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},So={9728:cn,9729:Gt,9984:Co,9985:$n,9986:Cn,9987:on},To={33071:bo,33648:Ro,10497:On},Pi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Id={CUBICSPLINE:void 0,LINEAR:qo,STEP:n1},yi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Nd(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Hn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),e.DefaultMaterial}function en(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ft(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Od(e,n,t){let i=!1,r=!1,o=!1;for(let f=0,p=n.length;f<p;f++){const d=n[f];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(o=!0),i&&r&&o)break}if(!i&&!r&&!o)return Promise.resolve(e);const a=[],s=[],l=[];for(let f=0,p=n.length;f<p;f++){const d=n[f];if(i){const m=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):e.attributes.position;a.push(m)}if(r){const m=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):e.attributes.normal;s.push(m)}if(o){const m=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):e.attributes.color;l.push(m)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(l)]).then(function(f){const p=f[0],d=f[1],m=f[2];return i&&(e.morphAttributes.position=p),r&&(e.morphAttributes.normal=d),o&&(e.morphAttributes.color=m),e.morphTargetsRelative=!0,e})}function Fd(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bd(e){let n;const t=e.extensions&&e.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Ui(t.attributes):n=e.indices+":"+Ui(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+Ui(e.targets[i]);return n}function Ui(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Yi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gd(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Hd=new Pt;class Vd{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new ld,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,o=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const l=s.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,o=s.indexOf("Firefox")>-1,a=o?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||o&&a<98?this.textureLoader=new Vo(this.options.manager):this.textureLoader=new Ws(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return en(o,s,r),Ft(s,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(const l of s.scenes)l.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,o=t.length;r<o;r++){const a=t[r].joints;for(let s=0,l=a.length;s<l;s++)n[a[s]].isBone=!0}for(let r=0,o=n.length;r<o;r++){const a=n[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),o=(a,s)=>{const l=this.associations.get(a);l!=null&&this.associations.set(s,l);for(const[f,p]of a.children.entries())o(p,s.children[f])};return o(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const o=n(t[r]);o&&i.push(o)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(o,a){return i.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(o,a){i.load(yn.resolveURL(t.uri,r.path),o,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const a=Pi[r.type],s=gn[r.componentType],l=r.normalized===!0,f=new s(r.count*a);return Promise.resolve(new Ht(f,a,l))}const o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(a){const s=a[0],l=Pi[r.type],f=gn[r.componentType],p=f.BYTES_PER_ELEMENT,d=p*l,m=r.byteOffset||0,S=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,C=r.normalized===!0;let A,u;if(S&&S!==d){const c=Math.floor(m/S),T="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+c+":"+r.count;let E=t.cache.get(T);E||(A=new f(s,c*S,r.count*S/p),E=new Xs(A,S/p),t.cache.add(T,E)),u=new i1(E,l,m%S/p,C)}else s===null?A=new f(r.count*l):A=new f(s,m,r.count*l),u=new Ht(A,l,C);if(r.sparse!==void 0){const c=Pi.SCALAR,T=gn[r.sparse.indices.componentType],E=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,P=new T(a[1],E,r.sparse.count*c),w=new f(a[2],v,r.sparse.count*l);s!==null&&(u=new Ht(u.array.slice(),u.itemSize,u.normalized)),u.normalized=!1;for(let L=0,I=P.length;L<I;L++){const M=P[L];if(u.setX(M,w[L*l]),l>=2&&u.setY(M,w[L*l+1]),l>=3&&u.setZ(M,w[L*l+2]),l>=4&&u.setW(M,w[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}u.normalized=C}return u})}loadTexture(n){const t=this.json,i=this.options,o=t.textures[n].source,a=t.images[o];let s=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(s=l)}return this.loadTextureImage(n,o,s)}loadTextureImage(n,t,i){const r=this,o=this.json,a=o.textures[n],s=o.images[t],l=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const f=this.loadImageSource(t,i).then(function(p){p.flipY=!1,p.name=a.name||s.name||"",p.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(p.name=s.uri);const m=(o.samplers||{})[a.sampler]||{};return p.magFilter=So[m.magFilter]||Gt,p.minFilter=So[m.minFilter]||on,p.wrapS=To[m.wrapS]||On,p.wrapT=To[m.wrapT]||On,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==cn&&p.minFilter!==Gt,r.associations.set(p,{textures:n}),p}).catch(function(){return null});return this.textureCache[l]=f,f}loadImageSource(n,t){const i=this,r=this.json,o=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(d=>d.clone());const a=r.images[n],s=self.URL||self.webkitURL;let l=a.uri||"",f=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){f=!0;const m=new Blob([d],{type:a.mimeType});return l=s.createObjectURL(m),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const p=Promise.resolve(l).then(function(d){return new Promise(function(m,S){let C=m;t.isImageBitmapLoader===!0&&(C=function(A){const u=new Fn(A);u.needsUpdate=!0,m(u)}),t.load(yn.resolveURL(d,o.path),C,void 0,S)})}).then(function(d){return f===!0&&s.revokeObjectURL(l),Ft(d,a),d.userData.mimeType=a.mimeType||Gd(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[n]=p,p}assignTexture(n,t,i,r){const o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),o.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const l=o.associations.get(a);a=o.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),o.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new Ks,Si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(s,l)),i=l}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new qs,Si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(s,l)),i=l}if(r||o||a){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),o&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=i.clone(),o&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(i))),i=l}n.material=i}getMaterialType(){return Hn}loadMaterial(n){const t=this,i=this.json,r=this.extensions,o=i.materials[n];let a;const s={},l=o.extensions||{},f=[];if(l[Ge.KHR_MATERIALS_UNLIT]){const d=r[Ge.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),f.push(d.extendParams(s,o,t))}else{const d=o.pbrMetallicRoughness||{};if(s.color=new Be(1,1,1),s.opacity=1,Array.isArray(d.baseColorFactor)){const m=d.baseColorFactor;s.color.setRGB(m[0],m[1],m[2],Mt),s.opacity=m[3]}d.baseColorTexture!==void 0&&f.push(t.assignTexture(s,"map",d.baseColorTexture,kt)),s.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,s.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(s,"metalnessMap",d.metallicRoughnessTexture)),f.push(t.assignTexture(s,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(n,s)})))}o.doubleSided===!0&&(s.side=_t);const p=o.alphaMode||yi.OPAQUE;if(p===yi.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,p===yi.MASK&&(s.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&a!==Ut&&(f.push(t.assignTexture(s,"normalMap",o.normalTexture)),s.normalScale=new ct(1,1),o.normalTexture.scale!==void 0)){const d=o.normalTexture.scale;s.normalScale.set(d,d)}if(o.occlusionTexture!==void 0&&a!==Ut&&(f.push(t.assignTexture(s,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&a!==Ut){const d=o.emissiveFactor;s.emissive=new Be().setRGB(d[0],d[1],d[2],Mt)}return o.emissiveTexture!==void 0&&a!==Ut&&f.push(t.assignTexture(s,"emissiveMap",o.emissiveTexture,kt)),Promise.all(f).then(function(){const d=new a(s);return o.name&&(d.name=o.name),Ft(d,o),t.associations.set(d,{materials:n}),o.extensions&&en(r,d,o),d})}createUniqueName(n){const t=Ys.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function o(s){return i[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(l){return Mo(l,s,t)})}const a=[];for(let s=0,l=n.length;s<l;s++){const f=n[s],p=Bd(f),d=r[p];if(d)a.push(d.promise);else{let m;f.extensions&&f.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?m=o(f):m=Mo(new jt,f,t),r[p]={primitive:f,promise:m},a.push(m)}}return Promise.all(a)}loadMesh(n){const t=this,i=this.json,r=this.extensions,o=i.meshes[n],a=o.primitives,s=[];for(let l=0,f=a.length;l<f;l++){const p=a[l].material===void 0?Nd(this.cache):this.getDependency("material",a[l].material);s.push(p)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(l){const f=l.slice(0,l.length-1),p=l[l.length-1],d=[];for(let S=0,C=p.length;S<C;S++){const A=p[S],u=a[S];let c;const T=f[S];if(u.mode===Rt.TRIANGLES||u.mode===Rt.TRIANGLE_STRIP||u.mode===Rt.TRIANGLE_FAN||u.mode===void 0)c=o.isSkinnedMesh===!0?new js(A,T):new ft(A,T),c.isSkinnedMesh===!0&&c.normalizeSkinWeights(),u.mode===Rt.TRIANGLE_STRIP?c.geometry=mo(c.geometry,Ho):u.mode===Rt.TRIANGLE_FAN&&(c.geometry=mo(c.geometry,Wi));else if(u.mode===Rt.LINES)c=new $s(A,T);else if(u.mode===Rt.LINE_STRIP)c=new Zs(A,T);else if(u.mode===Rt.LINE_LOOP)c=new Qs(A,T);else if(u.mode===Rt.POINTS)c=new Js(A,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+u.mode);Object.keys(c.geometry.morphAttributes).length>0&&Fd(c,o),c.name=t.createUniqueName(o.name||"mesh_"+n),Ft(c,o),u.extensions&&en(r,c,u),t.assignFinalMaterial(c),d.push(c)}for(let S=0,C=d.length;S<C;S++)t.associations.set(d[S],{meshes:n,primitives:S});if(d.length===1)return o.extensions&&en(r,d[0],o),d[0];const m=new fn;o.extensions&&en(r,m,o),t.associations.set(m,{meshes:n});for(let S=0,C=d.length;S<C;S++)m.add(d[S]);return m})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pn(Yt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Go(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ft(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,o=t.joints.length;r<o;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const o=r.pop(),a=r,s=[],l=[];for(let f=0,p=a.length;f<p;f++){const d=a[f];if(d){s.push(d);const m=new Pt;o!==null&&m.fromArray(o.array,f*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new e1(s,l)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],o=r.name?r.name:"animation_"+n,a=[],s=[],l=[],f=[],p=[];for(let d=0,m=r.channels.length;d<m;d++){const S=r.channels[d],C=r.samplers[S.sampler],A=S.target,u=A.node,c=r.parameters!==void 0?r.parameters[C.input]:C.input,T=r.parameters!==void 0?r.parameters[C.output]:C.output;A.node!==void 0&&(a.push(this.getDependency("node",u)),s.push(this.getDependency("accessor",c)),l.push(this.getDependency("accessor",T)),f.push(C),p.push(A))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(l),Promise.all(f),Promise.all(p)]).then(function(d){const m=d[0],S=d[1],C=d[2],A=d[3],u=d[4],c=[];for(let T=0,E=m.length;T<E;T++){const v=m[T],P=S[T],w=C[T],L=A[T],I=u[T];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const M=i._createAnimationTracks(v,P,w,L,I);if(M)for(let _=0;_<M.length;_++)c.push(M[_])}return new Ko(o,void 0,c)})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(o){const a=i._getNodeRef(i.meshCache,r.mesh,o);return r.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let l=0,f=r.weights.length;l<f;l++)s.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],o=i._loadNodeShallow(n),a=[],s=r.children||[];for(let f=0,p=s.length;f<p;f++)a.push(i.getDependency("node",s[f]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([o,Promise.all(a),l]).then(function(f){const p=f[0],d=f[1],m=f[2];m!==null&&p.traverse(function(S){S.isSkinnedMesh&&S.bind(m,Hd)});for(let S=0,C=d.length;S<C;S++)p.add(d[S]);return p})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const o=t.nodes[n],a=o.name?r.createUniqueName(o.name):"",s=[],l=r._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return l&&s.push(l),o.camera!==void 0&&s.push(r.getDependency("camera",o.camera).then(function(f){return r._getNodeRef(r.cameraCache,o.camera,f)})),r._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let p;if(o.isBone===!0?p=new t1:f.length>1?p=new fn:f.length===1?p=f[0]:p=new Xo,p!==f[0])for(let d=0,m=f.length;d<m;d++)p.add(f[d]);if(o.name&&(p.userData.name=o.name,p.name=a),Ft(p,o),o.extensions&&en(i,p,o),o.matrix!==void 0){const d=new Pt;d.fromArray(o.matrix),p.applyMatrix4(d)}else o.translation!==void 0&&p.position.fromArray(o.translation),o.rotation!==void 0&&p.quaternion.fromArray(o.rotation),o.scale!==void 0&&p.scale.fromArray(o.scale);return r.associations.has(p)||r.associations.set(p,{}),r.associations.get(p).nodes=n,p}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,o=new fn;i.name&&(o.name=r.createUniqueName(i.name)),Ft(o,i),i.extensions&&en(t,o,i);const a=i.nodes||[],s=[];for(let l=0,f=a.length;l<f;l++)s.push(r.getDependency("node",a[l]));return Promise.all(s).then(function(l){for(let p=0,d=l.length;p<d;p++)o.add(l[p]);const f=p=>{const d=new Map;for(const[m,S]of r.associations)(m instanceof Si||m instanceof Fn)&&d.set(m,S);return p.traverse(m=>{const S=r.associations.get(m);S!=null&&d.set(m,S)}),d};return r.associations=f(o),o})}_createAnimationTracks(n,t,i,r,o){const a=[],s=n.name?n.name:n.uuid,l=[];Wt[o.path]===Wt.weights?n.traverse(function(m){m.morphTargetInfluences&&l.push(m.name?m.name:m.uuid)}):l.push(s);let f;switch(Wt[o.path]){case Wt.weights:f=Hr;break;case Wt.rotation:f=Vr;break;case Wt.translation:case Wt.scale:f=Gr;break;default:switch(i.itemSize){case 1:f=Hr;break;case 2:case 3:default:f=Gr;break}break}const p=r.interpolation!==void 0?Id[r.interpolation]:qo,d=this._getArrayFromAccessor(i);for(let m=0,S=l.length;m<S;m++){const C=new f(l[m]+"."+Wt[o.path],t.array,d,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(C),a.push(C)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Yi(t.constructor),r=new Float32Array(t.length);for(let o=0,a=t.length;o<a;o++)r[o]=t[o]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof Vr?Dd:aa;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kd(e,n,t){const i=n.attributes,r=new o1;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],l=s.min,f=s.max;if(l!==void 0&&f!==void 0){if(r.set(new be(l[0],l[1],l[2]),new be(f[0],f[1],f[2])),s.normalized){const p=Yi(gn[s.componentType]);r.min.multiplyScalar(p),r.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=n.targets;if(o!==void 0){const s=new be,l=new be;for(let f=0,p=o.length;f<p;f++){const d=o[f];if(d.POSITION!==void 0){const m=t.json.accessors[d.POSITION],S=m.min,C=m.max;if(S!==void 0&&C!==void 0){if(l.setX(Math.max(Math.abs(S[0]),Math.abs(C[0]))),l.setY(Math.max(Math.abs(S[1]),Math.abs(C[1]))),l.setZ(Math.max(Math.abs(S[2]),Math.abs(C[2]))),m.normalized){const A=Yi(gn[m.componentType]);l.multiplyScalar(A)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const a=new a1;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=a}function Mo(e,n,t){const i=n.attributes,r=[];function o(a,s){return t.getDependency("accessor",a).then(function(l){e.setAttribute(s,l)})}for(const a in i){const s=qi[a]||a.toLowerCase();s in e.attributes||r.push(o(i[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});r.push(a)}return rt.workingColorSpace!==Mt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Ft(e,n),kd(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?Od(e,n.targets,t):e})}async function r0(e=s1){const n=new AbortController,t=setTimeout(()=>n.abort(),18e3);try{let i=function(X,Ce,Ie){Ve=.16+.84*Ie,z.material.opacity=.38*Ce;const Te=X.x/Math.max(.85,X.y),R=X.z/Math.max(.85,X.y);Te===Ee&&R===ge||(Ee=Te,ge=R,z.position.set(-.88*Te,.019-.88*(Te*I.x+R*I.z),-.88*R),me=-1,r())},r=function(){if(!(ae<.02&&me>=0&&me<.02&&!He)){me=ae,F.updateMatrixWorld(!0),N.clearRect(0,0,128,128),N.strokeStyle="#121924",N.lineCap="round",N.lineJoin="round";for(const{nodes:X,size:Ce}of H)N.beginPath(),N.lineWidth=Ce,X.forEach((Ie,Te)=>{ee.setFromMatrixPosition(Ie.matrixWorld).sub(F.position);const R=Ie.name==="Head"?.155:0,Qe=64+40*(ee.x-Ee*(ee.y+Q+R-.88)),xe=64+40*(ee.z-ge*(ee.y+Q+R-.88));Te?N.lineTo(Qe,xe):(N.moveTo(Qe,xe),N.lineTo(Qe+.1,xe))}),N.stroke();if(S.vehicle.visible){N.lineWidth=1.9;const X=(Ce,Ie,Te=!1)=>{ee.set(0,Ce,Ie).applyMatrix4(S.vehicle.matrixWorld).sub(F.position);const R=64+40*(ee.x-Ee*(ee.y-.88)),Qe=64+40*(ee.z-ge*(ee.y-.88));Te?N.moveTo(R,Qe):N.lineTo(R,Qe)};N.beginPath();for(const Ce of[-.535,.55])for(let Ie=0;Ie<=24;Ie++){const Te=Ie*Math.PI/12;X(.345+.317*Math.sin(Te),Ce+.317*Math.cos(Te),!Ie)}X(.345,.55,!0),X(.306,.05),X(.69,-.43),X(.345,-.535),X(.345,.55,!0),X(.74,.16),X(.78,-.4),X(.96,-.43),N.stroke()}k.needsUpdate=!0}},o=function(X,Ce,Ie){if((F.position.x!==X.x||F.position.z!==X.z)&&(I=e(X.x,X.z),I.x=Tt(I.x,-.18,.18),I.z=Tt(I.z,-.18,.18),V.quaternion.setFromUnitVectors(P,w.set(-I.x,1,-I.z).normalize()),c.setFromUnitVectors(u,w),z.quaternion.copy(V.quaternion),z.position.set(-.88*Ee,.019-.88*(Ee*I.x+ge*I.z),-.88*ge)),F.position.set(X.x,X.y+.003,X.z),T.setFromAxisAngle(u,-X.facing),l.quaternion.copy(c).multiply(T),X.riding){const xe=Math.sin(X.facing),De=-Math.cos(X.facing),de=kr(X.x+xe*.535,X.z+De*.535),Xe=kr(X.x-xe*.55,X.z-De*.55),ve=Math.atan2(de-Xe,1.085);F.position.y=Math.max(F.position.y-.04,(de+Xe)*.5+.003),l.quaternion.copy(T),l.rotateX(ve),l.rotateZ(X.lean)}l.visible=!Ie,Q=X.lift;const Te=X.facing+X.duck+2*X.prone+X.lift+X.landing+X.peekX;He=Math.abs(Te-K)>5e-4,K=Te,V.position.y=.013-Q,V.material.opacity=1-.88*Q,V.scale.y=1+X.prone*.68,V.scale.x=1+X.prone*.44,z.position.y=.019-.88*(Ee*I.x+ge*I.z)-Q,ae+=(X.speed-ae)*(1-Math.exp(-Ce*23));const R=Tt(ae/.48,0,1),Qe=Tt((ae-1.8)/1.9,0,1);M.weight=1-R,_.weight=R*(1-Qe),b.weight=R*Qe,ne=X.stride,_.timeScale=b.timeScale=0,_.time=ne*_.getClip().duration,b.time=ne*b.getClip().duration;for(const{bone:xe,q:De,pos:de}of L)xe.quaternion.copy(De),xe.position.copy(de);f.update(Ce);for(const{bone:xe,q:De,pos:de}of L)De.copy(xe.quaternion),de.copy(xe.position);C(X,Ce),E.copy(T).invert().multiply(c).multiply(T).invert(),v.quaternion.premultiply(E),Se+=(X.turning-Se)*(1-Math.exp(-Ce*10)),v.rotateZ(-Se*.022*R),v.rotateX(-.04*Tt((X.speed-ae)*3,-1,1)),p.rotateY(-.085*Se),X.riding!==S.vehicle.visible&&(me=-1),S.animate(X,Ce),m(X.riding?X.pedalPhase:ne*Math.PI*2,R,Ve,X.portrait),r()};const a=await fetch(l1("penjelajah.glb"),{signal:n.signal});if(!a.ok)throw Error();const s=await new cd().parseAsync(await a.arrayBuffer(),""),l=s.scene,f=new c1(l),p=l.getObjectByName("Head"),d=l.clone(!0),m=sd(p),S=$u(l),C=Ku(l),A=pt("kain");l.traverse(X=>{X instanceof ft&&(X.receiveShadow=!0,X.material.name==="Kain"&&(X.material.map=A,X.material.needsUpdate=!0))});const u=new be(0,1,0),c=new Vt,T=new Vt,E=new Vt,v=l.getObjectByName("Chest"),P=new be(0,0,1),w=new be,L=["Pelvis","Chest","Head",...["L","R"].flatMap(X=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(Ce=>Ce+X))].map(X=>{const Ce=l.getObjectByName(X);return{bone:Ce,q:Ce.quaternion.clone(),pos:Ce.position.clone()}});let I=e(0,0);const[M,_,b]=["Idle","Walk","Run"].map(X=>f.clipAction(Ko.findByName(s.animations,X)).play()),V=new ft(new ai(1.26,1.07),new Ut({map:Gn(96,96,X=>{const Ce=X.createRadialGradient(48,48,0,48,48,48);Ce.addColorStop(0,"#151323cc"),Ce.addColorStop(.52,"#211d2c66"),Ce.addColorStop(1,"#16132200"),X.fillStyle=Ce,X.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));V.quaternion.setFromUnitVectors(new be(0,0,1),new be(-I.x,1,-I.z).normalize());const F=new fn;F.add(l,V);const k=Gn(128,128,()=>{});k.name="cast";const z=new ft(new ai(3.2,3.2),new Ut({map:k,transparent:!0,depthWrite:!1,opacity:.38}));z.quaternion.copy(V.quaternion),z.position.set(-.7,.019-.7*I.x-.35*I.z,-.35),F.add(z);const N=k.image.getContext("2d",{willReadFrequently:!0}),j=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const X of["L","R"])j.push([["Thigh"+X,"Calf"+X,"Shoe"+X],6.5],[["UpperArm"+X,"Forearm"+X],6]);const H=j.map(([X,Ce])=>({nodes:X.map(Ie=>l.getObjectByName(Ie)),size:Ce})),ee=new be;let me=-1,Ee=.84,ge=.4,He=!0,K=0,Q=0,ae=0,ne=0,Se=0,Ve=1;return{root:F,pedestrian:d,update:o,shadows:i,dispose(){f.stopAllAction(),f.uncacheRoot(l)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(t)}}const zd=6767.5,Wd=17948.9,Xd=[[-124.9,-1456.92],[-162.8,-1214.53],[-153.33,-1136.86],[3.01,-860.35],[140.59,-638.56],[192.53,-548.25],[223.03,-521.77],[230.11,-434.74],[184.54,-316.16],[146.76,-293.61],[82.3,-253.3],[35.25,-197.78],[14.96,-112.35],[0,0],[28,63.81],[93.03,157.44],[118.28,208.62],[186.55,488.3],[182.47,552.77],[52.76,677.5],[59.87,735.15]],Kd=JSON.parse('{"half":58,"step":195,"heights":[623,659,688,649,613,607,611,621,639,640,647,635,630,642,629,584,619,645,692,692,688,690,693,693,691,685,668,669,668,710,735,803,836,823,799,820,837,799,760,749,733,747,756,752,777,758,730,763,768,753,752,726,697,657,623,610,602,607,614,613,616,608,610,603,609,610,615,613,609,612,607,617,625,627,635,636,638,645,647,650,657,657,657,654,651,668,683,724,732,738,658,603,578,552,472,538,527,520,443,423,371,371,363,364,371,379,377,378,361,372,368,355,356,366,384,407,409,630,659,675,636,629,632,656,653,664,660,680,656,650,653,623,595,631,684,706,710,701,699,706,704,703,690,665,678,686,730,780,848,853,846,824,850,850,790,771,739,754,759,794,804,818,778,762,791,861,841,776,709,697,649,641,633,618,614,623,630,637,623,622,618,619,624,630,625,618,620,615,623,637,642,652,648,651,655,656,661,665,668,666,665,661,683,716,756,777,749,796,678,620,522,501,599,627,602,525,515,432,388,376,371,382,382,380,380,371,376,370,363,374,404,420,406,411,681,679,663,661,661,663,680,680,677,687,708,691,673,675,641,602,638,692,723,721,712,713,716,714,711,694,685,686,730,802,792,814,885,860,859,876,845,802,772,768,762,786,821,847,863,842,819,898,868,797,750,758,696,671,664,656,645,633,638,645,644,644,632,627,632,636,639,638,637,630,630,630,649,652,655,660,661,662,668,671,674,677,677,677,675,693,728,752,777,816,838,776,682,620,540,611,688,637,619,568,538,431,387,379,387,392,383,384,373,372,375,380,398,401,434,442,450,739,732,706,696,688,684,701,712,714,707,720,701,693,687,641,611,654,722,739,727,726,731,729,721,711,704,695,692,692,774,750,793,879,900,878,882,841,825,799,774,785,777,802,854,892,900,873,959,895,807,817,779,722,689,685,671,647,648,655,666,663,654,643,635,642,643,645,646,650,653,641,644,645,659,666,674,674,675,680,680,687,688,689,688,692,686,697,722,733,756,789,832,801,752,676,617,694,710,686,690,602,506,462,395,408,391,390,388,393,374,378,393,422,429,443,468,486,749,745,743,742,718,716,709,739,751,737,742,727,724,708,660,627,675,706,748,741,740,741,741,734,722,705,705,697,695,709,735,781,842,916,941,915,879,842,833,817,845,836,807,813,880,891,903,929,894,867,873,806,743,714,705,702,670,664,671,667,672,664,659,658,659,655,654,657,664,655,653,659,658,663,676,682,686,689,691,692,699,700,700,700,703,705,708,716,719,736,777,812,827,849,771,688,701,768,770,629,569,467,428,405,407,407,400,398,405,383,383,403,447,464,465,509,516,756,775,775,756,730,727,735,761,763,773,778,755,751,709,680,636,676,724,755,751,749,757,753,750,727,714,719,701,699,701,716,775,816,859,958,951,909,889,866,864,860,855,865,874,836,892,922,919,911,900,876,829,783,757,770,736,709,686,689,678,681,691,672,671,673,667,665,668,673,666,665,667,665,678,685,692,693,700,707,704,709,712,711,713,715,714,716,717,723,725,760,760,782,818,828,767,783,823,773,759,650,587,494,419,419,427,425,428,432,427,391,419,440,500,493,509,530,776,796,797,789,781,812,783,802,838,847,808,783,749,720,702,665,673,730,773,770,759,771,761,752,730,747,737,734,712,706,723,761,811,900,942,940,931,919,921,916,887,905,911,886,856,888,922,907,878,850,843,820,811,824,827,765,715,708,706,700,703,708,697,692,689,679,678,681,685,676,675,677,677,689,696,705,706,714,722,719,715,724,723,726,727,725,725,732,730,726,731,739,762,801,840,830,835,743,647,658,661,643,523,438,430,434,433,443,422,424,415,435,462,525,555,573,592,791,828,875,830,833,849,866,873,836,857,858,801,755,721,691,673,694,725,778,784,768,780,773,779,754,767,771,749,727,719,742,774,809,872,909,962,954,928,916,915,922,934,938,867,869,923,930,896,879,857,844,843,841,866,845,787,754,734,727,720,724,716,710,704,705,698,690,697,698,698,693,689,692,707,713,714,722,728,733,736,729,733,736,736,739,738,736,739,740,756,745,750,778,831,857,892,818,655,576,570,586,533,521,440,434,453,448,433,427,422,427,445,463,495,532,590,599,869,875,879,849,837,840,865,872,850,872,852,817,739,725,695,691,702,746,790,797,780,786,780,791,767,821,794,772,744,729,759,796,819,853,881,920,916,953,948,926,912,914,882,879,920,938,930,900,870,870,855,861,876,843,873,819,768,748,734,729,723,727,722,723,717,706,700,713,707,708,708,703,702,714,720,732,735,737,746,751,745,747,749,753,752,750,747,742,750,759,757,764,840,881,896,933,868,695,581,518,520,471,459,450,439,450,461,455,444,447,449,460,479,511,554,586,593,895,895,887,859,847,844,875,876,877,866,856,845,796,734,695,760,753,783,807,807,797,792,795,795,796,801,816,780,764,742,756,776,820,834,867,933,927,925,926,915,914,910,896,945,938,965,966,916,920,894,906,883,885,880,869,814,830,752,745,737,748,738,735,741,740,729,723,724,727,728,719,724,720,725,740,748,749,750,754,771,766,760,762,765,765,761,756,750,758,760,758,763,802,857,913,957,858,727,619,539,522,499,468,454,456,456,461,464,459,458,470,473,494,511,531,547,574,912,910,866,868,852,849,866,882,882,869,858,840,766,752,704,736,795,814,812,814,806,807,803,805,796,800,829,820,774,773,766,782,793,805,832,926,926,918,915,912,916,912,939,933,949,938,939,941,967,918,898,887,921,902,887,848,860,761,773,793,761,753,756,759,749,742,737,734,729,736,731,733,746,746,755,761,767,764,772,785,775,778,781,781,779,772,766,760,759,760,761,765,772,819,853,924,869,824,700,608,599,574,518,482,463,468,472,480,465,473,473,482,482,495,498,528,554,918,887,875,875,855,851,859,883,881,873,865,838,797,761,744,776,823,824,820,826,823,817,809,804,795,844,834,828,810,800,792,834,831,904,834,863,909,916,919,915,921,933,939,969,959,930,940,961,967,953,928,917,904,907,907,891,850,778,781,820,809,773,776,774,761,758,756,748,742,745,748,746,756,772,780,776,780,780,782,793,793,801,800,794,795,790,778,771,769,772,771,768,776,792,844,899,926,884,749,729,685,656,588,498,468,474,481,485,484,489,484,491,485,488,505,533,567,942,899,885,878,867,882,884,879,875,871,866,802,755,749,850,853,834,827,838,829,836,829,824,828,801,858,890,876,855,824,827,841,857,910,897,898,913,921,925,922,916,919,942,947,933,935,982,961,988,966,934,943,913,906,922,933,926,795,797,812,817,815,800,793,786,779,814,843,783,766,772,770,775,792,797,791,790,794,797,806,806,811,816,808,806,799,792,782,783,797,795,778,778,809,812,856,907,921,861,782,775,630,534,497,477,483,495,497,493,493,494,512,499,492,505,526,556,967,918,916,904,877,909,896,881,875,872,872,801,775,869,894,863,851,840,842,842,847,851,843,866,885,818,852,902,875,883,879,860,891,922,919,878,923,926,928,926,921,923,936,937,935,940,970,955,965,986,955,943,909,901,892,877,867,806,812,827,831,822,816,817,812,863,875,841,826,815,795,804,792,803,810,807,803,807,810,817,818,826,827,824,821,814,804,796,801,803,821,818,856,853,849,868,867,834,822,776,765,717,633,577,509,520,503,507,499,504,510,513,530,526,508,530,554,968,928,944,906,892,907,888,888,882,872,837,795,859,907,908,885,865,863,874,884,857,869,853,882,902,871,852,874,885,920,923,901,916,933,938,939,896,947,925,927,928,932,949,947,945,949,960,964,971,954,936,934,915,905,859,852,834,838,826,840,849,837,830,837,850,894,858,845,835,817,825,821,822,822,822,825,825,826,821,832,834,840,850,843,835,829,812,812,810,803,816,819,819,823,830,842,868,917,828,745,701,667,665,662,555,528,518,516,517,524,519,522,551,569,539,549,559,944,922,938,941,891,897,900,922,912,872,826,827,896,897,901,894,882,879,881,887,882,879,862,884,897,894,868,864,884,927,931,899,938,951,957,957,929,917,928,933,936,938,946,952,957,976,990,987,1000,960,894,893,908,880,871,864,852,845,857,877,868,854,855,852,851,865,857,854,846,828,842,832,836,839,839,839,839,843,837,846,850,857,856,858,861,864,846,824,832,822,834,827,827,824,830,853,883,917,832,719,638,605,628,632,547,529,536,530,537,553,555,550,548,576,575,577,579,897,902,909,913,905,928,935,937,948,903,864,818,848,898,909,930,893,894,895,898,892,889,875,891,895,886,866,872,875,923,936,942,945,965,946,941,924,927,932,943,943,948,954,959,962,981,997,994,982,960,949,953,910,893,882,872,858,896,939,898,931,888,881,866,866,865,870,869,865,859,859,841,848,854,855,854,858,861,855,858,863,867,870,880,882,886,857,845,847,847,849,861,849,880,844,862,883,890,810,739,694,645,570,607,568,554,542,556,568,567,570,573,570,586,595,597,603,868,874,880,889,925,949,938,945,950,912,886,827,849,907,909,939,904,899,907,905,902,885,882,885,892,881,877,887,886,923,936,957,968,954,946,945,939,936,948,952,956,956,961,961,969,985,989,983,937,946,957,935,925,918,887,876,901,947,934,917,951,916,896,884,879,879,886,892,877,872,869,856,862,871,874,870,873,875,877,873,874,881,883,893,897,914,916,880,878,883,872,889,916,944,925,935,912,949,906,815,758,699,626,555,551,580,561,568,591,574,582,606,600,612,601,601,641,899,917,895,891,947,944,946,949,951,933,902,842,852,898,922,933,926,923,928,915,913,903,892,891,899,884,892,903,903,933,938,961,971,952,957,965,958,949,955,969,971,966,966,964,977,990,989,970,971,972,969,942,935,937,938,913,954,946,936,938,947,947,916,917,902,903,906,904,898,892,890,876,875,885,893,886,883,893,900,888,890,891,903,905,905,930,942,926,927,947,927,922,928,950,1005,1025,1035,1000,875,836,742,701,663,604,570,573,569,581,592,581,604,628,615,628,631,607,642,943,928,927,911,934,973,932,943,937,928,913,909,852,893,927,941,942,944,937,935,936,922,913,899,906,899,920,917,933,963,959,960,963,960,966,984,989,977,968,990,989,987,983,973,974,1004,1005,990,999,1015,986,972,975,952,971,991,968,964,961,955,965,962,943,944,936,930,930,930,923,917,914,902,895,897,907,903,899,911,911,905,907,910,917,919,922,940,956,965,955,966,960,948,946,995,1048,1062,1073,1053,936,848,858,697,653,659,630,590,584,597,604,609,625,640,650,646,643,629,648,949,934,933,936,952,941,928,921,915,915,913,917,873,874,933,945,952,949,957,942,952,939,931,915,917,942,954,925,949,1022,1010,1011,981,977,977,999,1010,985,979,991,1005,1003,999,988,1022,1045,1026,1011,1029,1008,1006,998,1001,997,1004,1031,986,987,986,988,988,980,968,967,950,943,948,960,956,946,941,931,917,915,920,920,914,925,928,926,931,927,929,934,937,959,968,979,978,986,993,1004,1028,1016,1025,1030,1034,1041,969,858,785,811,742,780,733,704,632,609,602,632,627,647,663,648,664,674,657,950,940,956,990,983,960,953,944,928,919,920,919,885,921,889,902,956,960,967,956,969,953,940,941,936,975,938,967,975,1053,1116,1099,1020,997,1012,988,995,994,1001,1015,1020,1026,1012,1011,1062,1050,1039,1044,1043,1026,1013,1015,1013,1018,1030,1032,1007,1010,1012,1012,1013,1001,999,992,967,973,986,982,978,972,975,948,939,934,935,935,930,938,943,946,952,950,943,944,948,962,985,989,983,999,1013,1027,1030,1030,1026,1032,1033,1040,1072,927,898,857,790,830,749,672,646,641,609,617,626,649,673,677,683,689,699,952,958,972,984,997,1040,1007,1000,998,991,981,1010,934,912,930,910,906,969,972,970,970,962,960,962,961,955,954,983,980,1033,1110,1088,1074,1068,1009,1013,1014,1025,1043,1050,1042,1048,1055,1074,1085,1073,1071,1065,1058,1043,1031,1034,1031,1050,1049,1049,1042,1036,1049,1054,1045,1035,1024,1017,998,998,1007,1013,993,991,993,978,963,956,959,953,950,960,968,964,971,964,961,971,962,963,1000,1002,988,1004,1014,1029,1033,1035,1030,1032,1036,1037,1057,1077,1002,929,943,896,807,759,725,650,634,658,657,650,663,692,703,709,720,950,958,974,983,1002,1001,1054,1068,1088,1031,1031,1061,996,970,954,964,930,921,976,986,988,991,980,989,986,979,1013,992,992,1032,1156,1107,1102,1079,1039,1064,1088,1086,1098,1103,1098,1064,1092,1112,1108,1092,1096,1076,1066,1058,1054,1054,1048,1066,1068,1077,1064,1067,1073,1072,1071,1064,1047,1047,1024,1021,1034,1037,1020,1024,1011,998,993,980,979,980,973,982,988,983,986,984,983,989,977,984,1010,1013,1009,1006,1015,1027,1035,1040,1036,1033,1038,1039,1055,1103,1016,942,903,919,860,807,730,714,670,668,697,757,717,695,714,723,721,959,972,996,1002,1030,1039,1009,1028,1083,1093,1056,1076,1053,973,996,1012,978,941,942,1004,1017,1009,1002,1013,1025,1038,1041,1012,1039,1084,1178,1148,1127,1056,1067,1097,1116,1138,1130,1144,1091,1081,1095,1126,1139,1125,1122,1097,1091,1083,1074,1072,1082,1086,1101,1102,1093,1096,1095,1100,1105,1086,1078,1068,1054,1052,1058,1064,1051,1051,1042,1030,1022,1010,1000,1003,1013,1006,1001,1002,1003,1005,1005,1005,996,997,1039,1044,1040,1039,1044,1036,1044,1044,1052,1044,1040,1043,1046,1091,939,900,852,853,800,769,717,699,690,675,726,802,761,739,732,729,730,969,987,1013,1028,1050,1025,1049,1049,1050,1081,1080,1056,1045,992,1038,1090,1020,979,954,1016,1032,1026,1051,1042,1042,1103,1082,1047,1040,1103,1220,1183,1105,1080,1069,1135,1158,1175,1165,1124,1143,1094,1106,1132,1156,1153,1149,1111,1101,1109,1102,1109,1110,1115,1125,1128,1129,1124,1127,1131,1132,1121,1106,1085,1085,1082,1082,1090,1095,1095,1075,1080,1069,1039,1027,1032,1035,1032,1024,1022,1025,1026,1026,1019,1010,1008,1046,1060,1058,1068,1068,1056,1056,1060,1060,1058,1049,1045,1051,1079,1039,944,885,815,790,750,739,728,701,703,711,785,770,765,758,755,747,994,1010,1037,1058,1057,1074,1093,1109,1072,1148,1143,1083,1074,1013,1074,1064,1108,1094,963,1006,1051,1039,1103,1053,1087,1135,1168,1127,1052,1107,1251,1176,1126,1116,1159,1130,1208,1203,1178,1162,1128,1137,1122,1143,1165,1175,1165,1154,1126,1137,1134,1134,1147,1149,1155,1152,1153,1158,1160,1160,1160,1150,1133,1117,1111,1123,1113,1125,1130,1123,1113,1123,1118,1101,1079,1057,1059,1056,1059,1052,1046,1050,1046,1038,1024,1022,1049,1080,1090,1071,1086,1070,1067,1070,1066,1057,1056,1059,1103,1116,1131,1044,909,921,829,828,856,826,822,776,769,774,778,782,778,766,768,1013,1037,1050,1086,1083,1074,1124,1120,1094,1182,1220,1143,1105,1071,1065,1069,1104,1109,1043,977,1022,1066,1092,1106,1148,1159,1209,1161,1103,1119,1264,1225,1146,1177,1216,1157,1196,1215,1186,1199,1186,1202,1191,1177,1193,1202,1192,1180,1182,1163,1169,1173,1183,1191,1198,1186,1183,1190,1194,1190,1192,1179,1160,1141,1140,1146,1144,1155,1157,1148,1146,1154,1148,1143,1121,1102,1090,1085,1086,1080,1071,1066,1061,1055,1040,1043,1087,1096,1106,1091,1090,1076,1072,1081,1082,1102,1098,1144,1204,1232,1120,1046,1059,1016,958,950,886,842,812,781,772,778,790,785,794,773,778,1056,1059,1071,1113,1125,1124,1166,1133,1129,1216,1267,1242,1178,1119,1116,1082,1134,1147,1136,1046,1003,1049,1071,1106,1158,1201,1231,1169,1153,1143,1283,1274,1205,1215,1293,1265,1208,1265,1211,1251,1261,1261,1256,1231,1210,1221,1222,1221,1208,1194,1198,1194,1202,1229,1232,1225,1220,1223,1229,1225,1226,1215,1190,1174,1180,1176,1180,1181,1187,1185,1185,1183,1174,1177,1144,1127,1121,1109,1111,1107,1103,1088,1071,1065,1057,1073,1096,1111,1117,1112,1100,1092,1081,1091,1098,1118,1126,1175,1214,1195,1167,1127,1144,1085,1083,1003,919,874,829,823,777,782,796,790,793,787,786,1100,1071,1080,1090,1120,1152,1207,1165,1221,1261,1263,1282,1218,1145,1153,1108,1167,1196,1192,1098,1044,1020,1065,1064,1109,1128,1237,1245,1229,1198,1294,1364,1308,1283,1374,1329,1316,1311,1310,1309,1332,1343,1330,1266,1225,1250,1263,1250,1240,1234,1233,1232,1235,1244,1267,1272,1247,1267,1263,1259,1257,1241,1226,1207,1212,1211,1208,1212,1210,1213,1223,1216,1213,1205,1193,1175,1164,1139,1137,1138,1128,1113,1098,1094,1081,1094,1119,1134,1117,1123,1119,1123,1113,1103,1099,1100,1122,1173,1179,1152,1188,1240,1205,1184,1066,964,972,870,867,863,802,800,803,806,798,796,799,1126,1106,1091,1098,1144,1111,1152,1214,1183,1269,1277,1284,1239,1169,1164,1145,1206,1187,1207,1103,1086,1091,1064,1096,1091,1115,1190,1279,1318,1245,1278,1405,1312,1329,1425,1430,1390,1358,1368,1421,1423,1415,1393,1293,1272,1269,1276,1294,1279,1267,1262,1259,1271,1277,1298,1304,1304,1308,1296,1292,1282,1277,1256,1254,1249,1242,1244,1248,1231,1247,1248,1252,1239,1238,1226,1203,1184,1165,1156,1160,1160,1140,1126,1125,1120,1116,1135,1148,1134,1131,1130,1131,1133,1115,1118,1130,1142,1150,1130,1137,1178,1176,1164,1202,1133,1082,977,960,894,931,858,903,818,816,812,811,808,1151,1136,1127,1121,1179,1165,1196,1196,1189,1282,1300,1303,1291,1236,1178,1185,1239,1238,1233,1156,1105,1089,1116,1136,1115,1122,1164,1242,1345,1281,1325,1439,1464,1452,1493,1495,1487,1366,1435,1466,1468,1465,1448,1382,1337,1320,1322,1332,1322,1302,1301,1307,1334,1338,1337,1349,1343,1343,1327,1325,1320,1308,1293,1296,1293,1285,1279,1278,1272,1277,1276,1274,1270,1262,1242,1224,1220,1199,1178,1183,1179,1172,1161,1148,1145,1163,1167,1161,1158,1146,1147,1142,1145,1139,1148,1154,1141,1135,1131,1124,1120,1123,1132,1177,1240,1232,1140,1067,994,986,956,964,865,861,842,826,814,1172,1184,1179,1166,1200,1209,1183,1259,1241,1236,1243,1308,1341,1296,1188,1178,1232,1289,1250,1203,1173,1125,1102,1117,1127,1144,1181,1239,1351,1333,1355,1463,1496,1560,1502,1528,1544,1415,1438,1514,1500,1500,1502,1469,1342,1362,1377,1375,1373,1366,1383,1373,1394,1382,1381,1393,1392,1385,1371,1352,1347,1339,1334,1340,1341,1325,1338,1314,1308,1299,1309,1304,1299,1287,1271,1258,1255,1229,1215,1208,1203,1200,1187,1172,1161,1175,1188,1176,1172,1156,1159,1157,1153,1151,1149,1145,1144,1140,1136,1122,1117,1115,1121,1155,1193,1166,1128,1081,1071,1055,952,939,920,912,876,848,842,1183,1189,1186,1188,1192,1197,1234,1307,1302,1336,1330,1338,1355,1321,1233,1185,1284,1342,1340,1282,1283,1143,1156,1137,1164,1150,1163,1194,1251,1304,1382,1504,1550,1568,1536,1578,1548,1470,1505,1567,1560,1552,1538,1513,1392,1471,1440,1445,1436,1426,1449,1464,1445,1431,1425,1425,1438,1429,1412,1406,1391,1383,1382,1384,1375,1373,1377,1349,1348,1334,1336,1333,1323,1313,1311,1292,1271,1256,1245,1232,1224,1218,1207,1202,1204,1210,1204,1191,1193,1185,1171,1168,1166,1153,1147,1160,1160,1153,1136,1125,1111,1110,1108,1111,1115,1090,1063,1047,1038,1017,969,956,934,927,908,870,850,1192,1192,1191,1190,1191,1197,1205,1215,1226,1274,1298,1333,1378,1355,1267,1210,1247,1316,1360,1303,1236,1160,1166,1166,1180,1222,1177,1207,1239,1325,1355,1443,1614,1644,1573,1605,1573,1549,1555,1620,1623,1634,1572,1614,1463,1519,1504,1497,1502,1504,1534,1539,1519,1501,1477,1477,1480,1477,1457,1451,1439,1435,1426,1417,1418,1417,1408,1397,1387,1358,1353,1357,1351,1339,1333,1324,1308,1272,1262,1255,1241,1236,1230,1229,1221,1229,1222,1207,1198,1186,1179,1178,1181,1182,1164,1219,1183,1174,1144,1132,1123,1118,1104,1100,1089,1076,1060,1050,1035,1016,997,961,951,944,919,893,879,1187,1192,1191,1193,1193,1199,1206,1212,1238,1229,1268,1301,1327,1372,1297,1282,1259,1268,1316,1255,1204,1188,1188,1190,1208,1225,1196,1222,1236,1289,1369,1507,1643,1599,1612,1614,1627,1627,1627,1642,1697,1715,1667,1657,1478,1585,1560,1577,1577,1577,1600,1615,1591,1558,1541,1523,1520,1512,1498,1495,1487,1488,1482,1470,1459,1469,1459,1443,1440,1393,1382,1386,1384,1370,1363,1347,1323,1309,1285,1271,1258,1253,1247,1244,1241,1232,1228,1221,1207,1193,1193,1182,1183,1174,1168,1214,1169,1211,1223,1145,1135,1121,1103,1093,1084,1069,1058,1047,1026,1009,994,969,957,940,924,896,883,1175,1191,1192,1194,1192,1195,1193,1207,1230,1241,1282,1288,1331,1312,1356,1347,1288,1293,1299,1240,1255,1218,1251,1214,1221,1226,1235,1243,1273,1290,1379,1448,1506,1648,1685,1649,1672,1721,1667,1718,1718,1744,1737,1713,1531,1625,1612,1643,1641,1630,1673,1668,1648,1616,1604,1581,1578,1567,1549,1546,1532,1539,1528,1516,1501,1511,1492,1477,1460,1439,1416,1412,1414,1405,1392,1376,1358,1332,1308,1293,1289,1280,1275,1270,1259,1244,1234,1227,1205,1198,1196,1190,1186,1183,1181,1180,1177,1213,1165,1152,1132,1123,1111,1098,1087,1069,1056,1042,1024,1012,995,988,970,955,945,915,895,1161,1184,1185,1165,1167,1189,1203,1214,1257,1258,1321,1383,1431,1364,1416,1365,1339,1375,1319,1281,1267,1266,1315,1279,1251,1254,1275,1285,1304,1308,1353,1411,1455,1577,1732,1704,1730,1758,1716,1795,1788,1797,1823,1759,1678,1680,1701,1701,1718,1718,1728,1720,1708,1681,1665,1641,1621,1624,1609,1612,1596,1594,1578,1562,1553,1554,1538,1517,1494,1476,1453,1444,1446,1430,1418,1403,1384,1358,1337,1324,1312,1311,1298,1285,1267,1254,1242,1244,1230,1210,1205,1193,1192,1188,1185,1181,1177,1173,1179,1153,1142,1130,1117,1094,1076,1059,1051,1044,1032,1017,1007,988,977,966,960,928,915,1158,1168,1178,1183,1188,1191,1223,1236,1308,1328,1358,1404,1448,1413,1452,1452,1431,1394,1328,1307,1309,1318,1311,1376,1354,1268,1286,1296,1328,1361,1348,1362,1431,1561,1776,1779,1804,1816,1832,1758,1887,1898,1899,1833,1821,1785,1762,1762,1775,1800,1794,1766,1767,1751,1708,1704,1685,1670,1679,1662,1660,1646,1630,1621,1606,1615,1575,1558,1528,1511,1504,1496,1478,1463,1450,1428,1419,1388,1364,1354,1346,1336,1312,1303,1287,1277,1264,1273,1231,1229,1223,1203,1201,1193,1192,1185,1179,1173,1167,1162,1153,1141,1133,1103,1077,1066,1047,1034,1022,1020,1003,993,979,961,951,948,940,1132,1154,1180,1189,1197,1215,1291,1290,1369,1411,1370,1442,1471,1414,1472,1496,1455,1386,1372,1423,1383,1387,1361,1401,1451,1336,1303,1319,1326,1372,1394,1404,1413,1587,1771,1846,1894,1840,1874,1889,1887,1999,1951,1907,1883,1884,1883,1819,1840,1855,1847,1835,1832,1800,1765,1765,1747,1736,1730,1720,1714,1702,1690,1678,1662,1683,1613,1586,1569,1553,1543,1531,1517,1499,1486,1473,1446,1418,1399,1385,1374,1360,1343,1322,1306,1297,1291,1272,1258,1246,1235,1218,1212,1207,1198,1192,1185,1179,1171,1165,1159,1149,1129,1111,1082,1066,1052,1048,1037,1018,1006,998,986,975,964,961,955,1122,1150,1178,1171,1188,1212,1268,1319,1332,1336,1372,1463,1485,1474,1501,1574,1484,1459,1440,1514,1469,1484,1427,1464,1479,1417,1369,1350,1357,1388,1398,1433,1427,1558,1732,1872,1967,1917,1968,1925,1972,2036,2003,2015,1984,1971,1908,1891,1904,1916,1896,1897,1887,1855,1831,1828,1808,1803,1785,1782,1782,1763,1752,1733,1722,1680,1659,1632,1618,1593,1588,1570,1552,1550,1526,1508,1490,1476,1434,1425,1405,1394,1373,1346,1326,1313,1304,1286,1276,1258,1247,1228,1222,1213,1204,1198,1190,1180,1178,1177,1177,1162,1143,1121,1084,1075,1062,1049,1042,1029,1017,1006,991,980,978,971,968,1139,1128,1156,1209,1246,1205,1250,1297,1363,1418,1416,1478,1486,1522,1501,1578,1504,1497,1496,1565,1569,1578,1482,1506,1489,1495,1407,1379,1387,1411,1420,1441,1470,1514,1608,1741,1858,1935,2013,2050,2039,2132,2126,2090,2109,2069,1954,1959,1975,1974,1967,1960,1952,1918,1895,1879,1869,1856,1838,1846,1857,1821,1814,1792,1766,1743,1694,1673,1659,1657,1641,1618,1611,1585,1566,1544,1518,1492,1475,1453,1446,1431,1403,1363,1360,1344,1312,1302,1306,1264,1256,1244,1229,1219,1210,1205,1206,1189,1190,1193,1184,1175,1143,1121,1097,1083,1067,1055,1044,1028,1021,1010,1008,991,985,975,973,1142,1151,1170,1239,1245,1257,1237,1259,1272,1312,1399,1487,1503,1524,1537,1595,1541,1519,1549,1599,1651,1661,1544,1582,1607,1511,1494,1408,1414,1438,1445,1470,1480,1508,1535,1606,1655,1821,1909,1978,2125,2181,2208,2173,2150,2071,2027,2016,2042,2026,2017,2006,2005,1977,1951,1927,1943,1922,1923,1907,1914,1891,1877,1840,1815,1784,1742,1728,1717,1710,1687,1680,1670,1642,1623,1584,1551,1528,1514,1491,1479,1451,1492,1463,1410,1382,1338,1319,1291,1273,1261,1248,1233,1228,1221,1229,1257,1208,1202,1199,1180,1164,1136,1115,1103,1087,1077,1064,1050,1037,1028,1022,1015,995,981,976,975,1116,1164,1168,1186,1251,1266,1256,1267,1350,1367,1336,1386,1458,1532,1561,1604,1582,1566,1627,1633,1735,1766,1686,1696,1712,1636,1511,1454,1436,1459,1469,1484,1513,1531,1560,1580,1621,1642,1752,1897,1994,2016,2047,2132,2132,2084,2063,2067,2076,2074,2065,2063,2047,2040,2009,1986,2011,1988,1992,1973,1984,1965,1933,1883,1873,1837,1803,1794,1779,1757,1736,1731,1712,1678,1651,1620,1589,1562,1537,1527,1526,1506,1522,1495,1408,1383,1354,1325,1297,1284,1273,1258,1245,1238,1225,1278,1281,1227,1210,1192,1186,1169,1134,1114,1102,1088,1082,1070,1054,1045,1034,1031,1023,1010,1014,1006,1025,1134,1171,1189,1172,1220,1258,1270,1281,1307,1351,1404,1461,1534,1603,1563,1647,1617,1614,1682,1725,1744,1818,1772,1724,1668,1596,1540,1493,1470,1485,1497,1517,1540,1563,1583,1618,1641,1665,1693,1764,1775,1871,2002,2159,2149,2130,2088,2101,2113,2118,2116,2115,2101,2096,2074,2079,2082,2068,2062,2049,2063,2015,1975,1968,1945,1899,1869,1869,1845,1827,1793,1777,1760,1714,1687,1656,1617,1600,1572,1558,1535,1519,1496,1457,1422,1392,1364,1338,1307,1289,1282,1275,1315,1286,1241,1246,1246,1220,1207,1199,1194,1183,1135,1120,1107,1093,1088,1077,1051,1043,1040,1035,1031,1022,1003,957,962,1116,1165,1187,1198,1196,1228,1262,1294,1313,1340,1432,1475,1518,1598,1613,1637,1654,1649,1681,1747,1821,1795,1739,1679,1632,1599,1585,1522,1497,1486,1528,1546,1563,1580,1608,1632,1665,1694,1693,1738,1793,1949,2132,2175,2198,2177,2162,2138,2149,2162,2174,2171,2150,2167,2140,2161,2163,2150,2140,2136,2128,2069,2052,2048,2014,1957,1942,1941,1910,1888,1851,1827,1784,1747,1714,1683,1658,1625,1595,1575,1558,1537,1508,1470,1435,1399,1370,1337,1311,1300,1290,1283,1279,1266,1251,1243,1237,1224,1212,1205,1199,1191,1143,1114,1108,1095,1089,1085,1049,1045,1042,1038,1035,1027,976,923,932,1104,1157,1179,1210,1200,1223,1256,1277,1321,1345,1383,1426,1479,1509,1600,1651,1695,1681,1686,1722,1819,1814,1733,1686,1644,1611,1606,1582,1542,1532,1532,1558,1589,1619,1648,1671,1712,1736,1757,1777,1917,2095,2235,2229,2269,2225,2230,2181,2192,2209,2227,2234,2236,2244,2235,2240,2244,2231,2231,2225,2193,2159,2145,2112,2084,2048,2021,2003,1980,1956,1924,1869,1843,1795,1755,1722,1689,1652,1630,1598,1575,1547,1506,1480,1440,1409,1370,1334,1313,1304,1294,1284,1273,1264,1254,1247,1233,1225,1217,1206,1204,1200,1191,1187,1165,1102,1094,1088,1066,1046,1043,1040,1027,1001,970,889,889,1167,1110,1170,1210,1218,1226,1239,1298,1342,1360,1433,1499,1545,1615,1667,1699,1748,1749,1709,1729,1804,1785,1738,1704,1691,1697,1651,1619,1545,1561,1554,1576,1597,1654,1690,1727,1756,1789,1820,1847,1973,2015,2213,2254,2273,2277,2240,2225,2242,2258,2278,2295,2305,2323,2318,2314,2329,2323,2330,2302,2261,2243,2204,2199,2157,2133,2097,2076,2049,2023,1989,1946,1884,1838,1799,1744,1715,1678,1647,1616,1588,1558,1520,1489,1449,1411,1369,1332,1320,1308,1298,1287,1276,1268,1260,1242,1232,1225,1243,1211,1205,1203,1198,1195,1181,1163,1160,1176,1140,1119,1079,1050,1001,972,951,897,859,1271,1229,1149,1189,1210,1216,1248,1303,1376,1361,1399,1417,1454,1567,1610,1718,1719,1770,1759,1769,1857,1835,1807,1793,1776,1681,1650,1612,1591,1594,1591,1612,1639,1675,1724,1760,1801,1843,1877,1904,1959,1991,2095,2103,2243,2305,2270,2273,2300,2314,2326,2362,2371,2404,2416,2410,2411,2424,2394,2384,2355,2313,2290,2274,2250,2221,2185,2152,2124,2091,2053,2006,1940,1877,1818,1764,1725,1694,1660,1619,1588,1566,1532,1492,1456,1426,1390,1343,1326,1314,1304,1296,1283,1272,1256,1244,1233,1225,1218,1212,1206,1202,1200,1194,1191,1180,1143,1140,1111,1121,1063,1021,980,956,922,901,851,1383,1309,1251,1197,1178,1198,1227,1281,1357,1411,1442,1499,1550,1540,1549,1595,1687,1731,1779,1852,1888,1960,1905,1914,1801,1700,1665,1633,1636,1637,1644,1709,1651,1697,1748,1806,1849,1876,1912,1948,1971,2031,2075,2120,2186,2311,2356,2336,2353,2362,2387,2420,2454,2489,2493,2509,2502,2517,2496,2483,2441,2368,2371,2374,2344,2287,2266,2226,2200,2157,2107,2049,1977,1895,1840,1794,1750,1710,1681,1643,1602,1572,1539,1506,1467,1441,1409,1372,1335,1320,1312,1299,1285,1278,1259,1252,1258,1226,1216,1210,1207,1203,1198,1196,1193,1181,1132,1110,1068,1098,1072,1020,953,936,900,867,855,1360,1418,1315,1302,1255,1214,1209,1239,1274,1289,1320,1440,1464,1504,1572,1619,1691,1780,1830,1870,1873,1853,1863,1862,1892,1762,1717,1688,1695,1702,1783,1836,1721,1712,1868,1892,1901,1929,1959,1988,2016,2050,2101,2145,2169,2210,2281,2366,2384,2401,2450,2492,2528,2563,2571,2569,2600,2605,2587,2595,2517,2476,2469,2476,2417,2382,2334,2310,2266,2215,2155,2089,2007,1933,1870,1823,1762,1718,1679,1630,1592,1561,1539,1505,1472,1448,1425,1398,1357,1331,1315,1299,1288,1276,1268,1261,1270,1236,1230,1208,1206,1202,1198,1194,1202,1211,1100,1092,1073,1055,1039,988,957,929,900,878,861,1369,1444,1350,1334,1404,1345,1308,1327,1400,1399,1440,1434,1498,1578,1594,1668,1738,1783,1831,1799,1787,1800,1827,1910,1991,1905,1823,1846,1834,1831,1866,1969,1815,1756,1911,2031,1958,1984,2001,2033,2062,2080,2121,2165,2216,2251,2267,2327,2442,2471,2495,2553,2620,2620,2652,2672,2704,2687,2691,2690,2616,2607,2554,2550,2495,2445,2407,2372,2317,2261,2196,2115,2052,1978,1900,1830,1770,1722,1663,1627,1588,1561,1530,1499,1467,1448,1427,1412,1385,1355,1316,1314,1282,1275,1265,1258,1252,1248,1236,1208,1204,1202,1207,1208,1234,1161,1098,1080,1066,1034,1007,982,959,926,901,892,880,1377,1433,1338,1386,1429,1456,1479,1360,1367,1480,1491,1514,1561,1622,1625,1675,1771,1815,1783,1732,1806,1799,1861,1938,1996,1986,2027,2042,1991,2010,1968,2090,1951,1910,1917,2045,2021,2029,2047,2069,2099,2117,2140,2186,2221,2278,2335,2350,2407,2481,2586,2628,2680,2731,2756,2772,2788,2789,2792,2772,2731,2704,2654,2597,2552,2511,2470,2417,2364,2303,2234,2146,2081,1997,1922,1836,1783,1728,1684,1625,1588,1565,1547,1496,1465,1452,1424,1395,1388,1376,1341,1306,1273,1267,1250,1248,1248,1289,1288,1223,1207,1206,1204,1204,1158,1114,1082,1058,1039,1026,1007,981,956,930,915,896,894,1412,1365,1386,1418,1429,1497,1518,1504,1380,1408,1419,1461,1563,1629,1657,1678,1775,1733,1712,1777,1804,1887,1913,1967,1994,2045,2075,2119,2151,2154,2139,2163,2140,2063,2033,2112,2037,2053,2082,2100,2131,2157,2189,2227,2259,2300,2361,2416,2466,2517,2602,2665,2750,2797,2842,2847,2891,2882,2869,2876,2852,2805,2732,2663,2621,2564,2537,2476,2428,2348,2263,2148,2107,2010,1943,1882,1793,1737,1690,1636,1604,1578,1545,1497,1465,1435,1410,1405,1408,1402,1358,1316,1261,1256,1249,1240,1239,1314,1304,1240,1218,1224,1222,1239,1270,1217,1213,1124,1107,1051,1034,991,951,932,929,908,897,1407,1413,1451,1435,1467,1498,1539,1606,1483,1437,1474,1425,1511,1635,1756,1742,1664,1647,1754,1772,1849,1891,1848,1874,1979,2010,2002,2034,2049,2082,2096,2095,2141,2194,2221,2275,2154,2080,2110,2140,2163,2189,2224,2263,2298,2333,2413,2470,2522,2574,2633,2717,2789,2873,2925,2959,2991,3000,2994,2969,2929,2860,2794,2746,2682,2640,2591,2526,2443,2354,2308,2223,2135,2045,1969,1888,1828,1759,1692,1637,1593,1562,1519,1485,1458,1435,1414,1401,1398,1372,1408,1351,1304,1241,1226,1214,1222,1231,1262,1244,1250,1263,1301,1308,1337,1337,1241,1131,1062,1009,1015,1030,960,934,943,916,900,1435,1407,1421,1463,1448,1473,1489,1528,1572,1578,1595,1452,1470,1594,1632,1597,1651,1698,1742,1807,1799,1808,1851,1857,1878,1933,1994,2047,2020,2063,2117,2158,2225,2258,2258,2318,2309,2181,2152,2168,2198,2218,2258,2292,2330,2367,2431,2495,2585,2619,2707,2772,2849,2939,3015,3067,3114,3115,3107,3065,2995,2913,2871,2797,2754,2685,2639,2585,2502,2416,2341,2231,2130,2064,1969,1888,1817,1757,1706,1657,1624,1580,1538,1501,1476,1458,1431,1420,1398,1386,1352,1286,1231,1207,1202,1194,1203,1214,1217,1211,1222,1274,1291,1263,1303,1310,1261,1150,1019,970,965,986,984,921,910,888,870,1458,1440,1424,1467,1480,1512,1492,1519,1546,1597,1602,1560,1498,1539,1579,1645,1721,1741,1758,1788,1808,1827,1879,1905,1910,1980,2031,2026,2045,2070,2116,2183,2225,2282,2285,2341,2348,2195,2189,2196,2226,2262,2293,2322,2362,2411,2441,2524,2593,2696,2744,2845,2924,3000,3092,3152,3225,3214,3222,3140,3039,2999,2947,2851,2800,2733,2682,2642,2558,2466,2347,2246,2142,2048,1978,1907,1845,1784,1733,1673,1626,1567,1525,1494,1473,1470,1429,1408,1390,1378,1353,1303,1215,1210,1194,1187,1186,1188,1197,1187,1203,1243,1230,1221,1245,1272,1297,1182,1043,915,932,941,941,914,881,869,839,1445,1441,1435,1517,1518,1552,1563,1579,1581,1579,1589,1606,1582,1541,1651,1704,1734,1756,1775,1792,1809,1831,1849,1905,1956,1979,2019,1963,2031,2111,2157,2165,2202,2269,2322,2291,2295,2310,2211,2221,2246,2285,2323,2370,2399,2462,2504,2554,2624,2718,2803,2896,2982,3089,3181,3249,3303,3314,3329,3239,3147,3069,2987,2885,2817,2757,2790,2678,2585,2484,2358,2251,2154,2065,1994,1919,1846,1779,1713,1656,1605,1556,1513,1476,1454,1460,1441,1377,1353,1340,1331,1240,1215,1201,1192,1183,1163,1162,1167,1164,1174,1209,1177,1192,1187,1240,1227,1174,1042,915,883,879,886,895,827,818,797,1453,1445,1458,1513,1538,1551,1560,1568,1603,1611,1623,1621,1628,1640,1675,1686,1690,1775,1786,1790,1818,1835,1870,1902,1912,1960,1930,2020,2015,2116,2154,2181,2186,2203,2214,2218,2285,2340,2237,2249,2278,2305,2338,2399,2439,2497,2545,2602,2661,2746,2834,2938,3045,3147,3268,3349,3355,3353,3425,3306,3218,3093,2981,2906,2841,2774,2717,2694,2558,2482,2370,2261,2134,2046,1961,1907,1826,1775,1707,1650,1596,1546,1507,1470,1444,1413,1381,1351,1342,1317,1269,1231,1195,1186,1183,1242,1153,1147,1139,1146,1147,1192,1123,1144,1153,1194,1161,1120,985,932,835,819,829,847,787,771,742,1527,1470,1463,1512,1533,1532,1533,1548,1578,1611,1670,1673,1650,1656,1692,1721,1741,1753,1787,1814,1834,1862,1886,1899,1916,1898,1929,1969,2005,2050,2101,2145,2158,2174,2189,2262,2271,2328,2354,2270,2304,2334,2355,2403,2447,2503,2570,2647,2708,2790,2869,2967,3076,3201,3331,3330,3350,3402,3376,3320,3199,3090,2984,2898,2798,2724,2652,2618,2609,2477,2377,2308,2220,2115,2020,1945,1857,1768,1702,1641,1581,1546,1499,1472,1434,1405,1373,1344,1326,1308,1268,1234,1209,1186,1171,1202,1141,1144,1138,1128,1132,1157,1072,1085,1137,1117,1122,1158,1070,950,862,816,721,774,743,733,714,1566,1533,1535,1494,1506,1514,1521,1539,1555,1650,1630,1599,1661,1719,1729,1738,1744,1761,1774,1794,1817,1836,1880,1904,1927,1947,1974,1992,2013,2101,2126,2152,2180,2197,2228,2266,2322,2327,2334,2407,2327,2353,2389,2427,2459,2517,2599,2643,2729,2824,2912,3017,3113,3231,3330,3326,3344,3403,3375,3301,3181,3056,2936,2853,2783,2694,2626,2572,2553,2494,2399,2302,2190,2093,1994,1918,1844,1805,1715,1623,1566,1528,1498,1469,1432,1407,1386,1377,1364,1349,1285,1261,1222,1184,1162,1149,1144,1137,1127,1114,1113,1131,1041,1059,1092,1061,1068,1114,1058,952,941,902,778,667,670,686,669,1523,1495,1486,1521,1493,1508,1518,1533,1591,1574,1563,1628,1700,1718,1781,1683,1735,1792,1816,1817,1826,1869,1885,1898,1916,1914,1953,2019,2071,2089,2125,2133,2165,2193,2223,2255,2272,2317,2363,2404,2366,2378,2402,2431,2477,2524,2582,2656,2749,2847,2941,3011,3108,3196,3317,3351,3410,3376,3330,3253,3136,3020,2939,2818,2753,2655,2578,2532,2507,2425,2347,2273,2167,2089,1997,1918,1837,1772,1726,1650,1592,1542,1502,1470,1440,1408,1392,1359,1341,1339,1259,1223,1208,1183,1158,1135,1110,1132,1104,1105,1093,1069,1004,1001,1003,965,1025,1076,1103,1086,1013,901,836,690,625,609,614,1443,1414,1515,1513,1519,1492,1504,1523,1530,1540,1586,1662,1716,1723,1639,1653,1728,1810,1875,1874,1843,1850,1871,1875,1956,1995,2006,2007,2056,2079,2085,2117,2157,2150,2232,2284,2321,2372,2421,2474,2502,2396,2411,2445,2481,2537,2607,2675,2752,2817,2893,2987,3066,3146,3216,3274,3305,3298,3226,3155,3069,2983,2875,2806,2714,2641,2573,2514,2468,2386,2305,2217,2133,2052,1970,1913,1836,1745,1689,1628,1571,1534,1498,1459,1430,1389,1360,1338,1299,1281,1239,1216,1190,1169,1142,1133,1112,1085,1108,1087,1063,999,992,968,951,946,957,990,1049,1003,924,856,817,747,643,594,570,1415,1453,1540,1528,1543,1532,1522,1521,1527,1551,1593,1651,1614,1591,1648,1760,1843,1862,1807,1813,1822,1866,1905,1946,1977,1965,1995,2037,2041,2053,2078,2101,2104,2172,2175,2271,2285,2338,2430,2462,2522,2445,2478,2485,2563,2608,2608,2673,2764,2830,2897,2955,3010,3089,3119,3164,3182,3196,3138,3059,2987,2905,2827,2742,2650,2575,2530,2474,2418,2361,2267,2190,2098,2016,1934,1869,1805,1723,1655,1604,1561,1517,1485,1459,1428,1368,1341,1317,1290,1257,1217,1198,1178,1156,1124,1101,1093,1082,1076,1055,1030,995,975,961,949,936,930,923,994,953,907,921,874,757,753,635,602,1520,1532,1535,1552,1543,1551,1540,1540,1535,1535,1547,1567,1602,1668,1717,1797,1800,1750,1777,1808,1865,1869,1886,1898,1923,1954,1986,2010,2009,2046,2069,2063,2116,2140,2153,2207,2283,2355,2410,2514,2610,2615,2582,2569,2649,2737,2705,2777,2825,2840,2892,2907,2926,3003,3042,3055,3073,3074,3058,2986,2906,2842,2771,2683,2634,2553,2448,2423,2372,2328,2254,2166,2067,1994,1923,1823,1767,1707,1634,1591,1545,1493,1460,1445,1399,1374,1328,1303,1277,1244,1219,1195,1159,1144,1118,1093,1060,1050,1034,1026,1008,985,968,956,953,931,919,905,914,943,913,830,777,793,712,626,595,1498,1607,1578,1615,1585,1566,1570,1603,1605,1569,1613,1569,1649,1734,1774,1683,1737,1756,1780,1888,1919,1872,1878,1897,1901,1941,1962,1989,2033,2050,2056,2066,2094,2114,2138,2167,2212,2275,2391,2533,2587,2619,2719,2709,2735,2677,2776,2829,2840,2881,2846,2811,2856,2909,2917,2942,2960,2954,2937,2891,2872,2787,2728,2662,2576,2520,2444,2370,2329,2274,2212,2118,2026,1952,1893,1825,1755,1662,1615,1561,1519,1482,1454,1428,1399,1379,1345,1324,1280,1248,1197,1173,1150,1118,1094,1071,1065,1029,1016,1025,984,974,957,947,937,916,893,891,875,924,881,783,759,730,746,641,596,1439,1544,1635,1642,1668,1643,1617,1621,1644,1613,1701,1663,1634,1617,1630,1717,1836,1803,1814,1891,1929,1941,1878,1903,1907,1932,1954,2001,2005,2031,2039,2071,2083,2105,2136,2227,2312,2352,2411,2417,2471,2600,2686,2661,2662,2663,2684,2721,2711,2770,2735,2729,2754,2793,2805,2843,2855,2824,2840,2766,2789,2732,2652,2584,2533,2465,2406,2347,2269,2228,2167,2090,1995,1921,1856,1795,1723,1667,1618,1548,1495,1452,1420,1404,1389,1365,1329,1302,1280,1253,1208,1176,1136,1092,1085,1067,1047,1020,1001,1002,953,955,951,938,917,909,888,872,876,888,767,704,685,665,677,607,582,1495,1528,1562,1608,1681,1704,1704,1728,1742,1752,1790,1811,1780,1754,1762,1829,1934,1872,1841,1844,1938,1929,1930,1939,1930,1965,1968,1991,2007,2024,2045,2057,2094,2132,2192,2184,2220,2211,2243,2345,2508,2610,2611,2634,2598,2605,2600,2632,2661,2679,2643,2642,2672,2693,2717,2732,2740,2709,2728,2626,2660,2628,2589,2520,2457,2394,2352,2298,2241,2169,2116,2053,1983,1919,1834,1769,1703,1640,1579,1529,1472,1430,1404,1383,1362,1342,1305,1270,1249,1227,1187,1158,1111,1075,1063,1039,1017,1023,999,983,955,948,936,926,906,907,878,866,853,866,857,775,712,672,561,536,508,1529,1526,1579,1647,1665,1683,1649,1634,1744,1767,1772,1799,1853,1810,1831,1907,1891,1929,1869,1914,1920,1915,1928,1952,1961,1955,1960,1977,1992,2006,2022,2041,2072,2108,2137,2155,2201,2280,2382,2469,2504,2543,2534,2598,2499,2515,2544,2578,2584,2549,2552,2524,2580,2596,2625,2634,2628,2604,2604,2557,2540,2483,2479,2421,2353,2309,2271,2228,2179,2128,2078,2022,1937,1878,1824,1753,1684,1632,1572,1510,1464,1412,1380,1356,1330,1315,1273,1255,1228,1201,1173,1146,1101,1066,1042,1012,995,993,981,969,958,960,916,911,898,892,878,845,821,816,798,792,800,718,580,530,522,1587,1631,1647,1660,1629,1579,1640,1720,1651,1679,1719,1814,1780,1818,1858,1856,1869,1946,1903,1912,1899,1920,1948,1946,1946,1966,1973,1971,1985,2003,2015,2024,2046,2083,2122,2151,2253,2345,2391,2364,2351,2420,2460,2505,2420,2460,2434,2482,2516,2439,2474,2459,2484,2503,2527,2526,2513,2501,2481,2461,2422,2377,2368,2313,2254,2187,2176,2138,2090,2064,2009,1978,1920,1846,1766,1710,1650,1598,1538,1481,1435,1387,1363,1333,1303,1294,1260,1237,1200,1173,1153,1127,1076,1053,1031,995,985,973,950,949,936,931,949,891,887,877,869,844,801,792,776,761,757,752,632,605,620,1571,1558,1525,1535,1528,1616,1651,1636,1682,1761,1795,1748,1739,1750,1821,1833,1855,1894,1902,1903,1908,1964,1960,1964,1947,1956,1964,1982,1992,1999,2016,2025,2049,2093,2120,2165,2270,2314,2334,2295,2238,2326,2389,2407,2307,2390,2411,2414,2411,2417,2396,2398,2381,2414,2429,2417,2396,2393,2371,2376,2322,2316,2221,2218,2159,2116,2072,2043,2015,1972,1942,1902,1871,1793,1729,1671,1604,1556,1516,1465,1419,1374,1336,1299,1276,1265,1229,1203,1181,1151,1135,1109,1054,1047,1015,998,989,945,934,929,920,921,918,887,877,876,851,830,790,768,736,741,727,763,753,736,712,1468,1477,1480,1506,1513,1542,1579,1611,1677,1668,1702,1783,1822,1785,1772,1832,1849,1838,1858,1908,1926,1980,2001,1957,1952,1956,1971,1982,1990,1996,2014,2038,2064,2085,2120,2201,2198,2256,2274,2225,2172,2248,2341,2352,2274,2342,2336,2356,2323,2354,2354,2327,2301,2327,2334,2310,2290,2284,2266,2270,2250,2216,2163,2120,2071,2013,1981,1961,1928,1904,1868,1840,1798,1751,1691,1635,1587,1527,1480,1433,1375,1348,1303,1278,1245,1233,1205,1173,1156,1121,1103,1082,1051,1030,1012,992,977,962,932,931,914,898,895,874,856,841,818,803,776,746,714,686,688,732,793,727,698,1553,1456,1481,1540,1581,1626,1622,1659,1675,1732,1758,1782,1830,1880,1837,1797,1818,1884,1942,1969,1951,1948,2017,2001,1948,1954,1973,1979,1987,1995,2004,2027,2082,2144,2183,2137,2137,2187,2191,2169,2142,2201,2281,2290,2224,2293,2257,2292,2286,2280,2259,2249,2235,2244,2243,2210,2197,2178,2159,2158,2156,2104,2086,1983,1942,1915,1891,1865,1837,1831,1804,1756,1717,1699,1639,1586,1527,1531,1457,1393,1358,1305,1277,1254,1225,1197,1177,1150,1125,1101,1088,1048,1037,1018,1010,985,953,932,912,908,874,866,883,861,830,822,789,777,756,730,713,689,678,713,729,590,548,1603,1509,1501,1539,1643,1674,1626,1671,1722,1755,1773,1779,1841,1832,1843,1851,1863,1961,1974,1966,1961,2017,2028,2006,1950,1952,1969,1968,1977,1993,2027,2097,2104,2098,2085,2066,2159,2140,2111,2064,2099,2129,2183,2183,2166,2208,2218,2243,2224,2209,2174,2166,2171,2166,2159,2135,2105,2089,2057,2061,2062,2025,1975,1941,1854,1836,1810,1784,1772,1748,1731,1691,1657,1622,1585,1528,1483,1505,1465,1379,1320,1280,1247,1221,1202,1173,1150,1126,1098,1072,1069,1043,1014,1008,999,973,945,945,919,899,859,850,854,842,817,802,774,746,738,716,703,682,685,724,782,680,632,1592,1627,1633,1636,1642,1585,1645,1682,1727,1719,1776,1812,1825,1854,1902,1953,1991,1955,1991,1977,1935,1965,1976,1967,1954,1972,1974,1989,2019,2054,2081,2075,2003,2039,2029,2001,2143,2076,2051,1992,2015,2056,2097,2091,2152,2179,2173,2178,2150,2131,2115,2070,2103,2097,2083,2045,2012,2001,1970,1966,1969,1958,1894,1849,1806,1736,1719,1709,1707,1687,1660,1623,1588,1570,1541,1494,1445,1409,1380,1348,1291,1247,1215,1185,1166,1144,1120,1099,1069,1044,1027,1016,1016,1008,979,978,952,948,913,897,831,833,824,820,802,795,766,740,726,709,689,676,675,687,698,702,611,1577,1592,1595,1601,1601,1558,1630,1673,1656,1734,1746,1842,1915,1957,2002,1977,1975,1987,1977,1960,1973,2002,1989,1968,1958,1969,2005,2073,2036,2028,1980,2001,1955,2038,1978,2022,2064,2010,2015,1973,1959,2020,2001,2062,2070,2119,2111,2108,2077,2054,2040,2021,2039,2028,2010,1966,1919,1925,1901,1887,1878,1869,1839,1780,1731,1699,1653,1642,1644,1627,1593,1573,1545,1515,1487,1453,1407,1370,1340,1282,1265,1223,1184,1151,1135,1121,1091,1072,1050,1028,1008,990,989,980,961,931,918,905,883,850,815,816,796,793,784,759,722,716,714,692,696,680,655,621,610,620,632,1552,1565,1569,1557,1580,1620,1652,1678,1739,1785,1830,1851,1853,1939,1917,1966,2035,2016,1967,1971,2013,2027,2013,1961,1996,2005,2073,2139,2071,2016,1927,1927,1912,1937,1952,1995,1962,1982,1992,1936,1888,1947,2031,2001,2053,2084,2038,2045,2054,2009,1992,1945,1960,1947,1934,1899,1864,1841,1836,1812,1792,1790,1755,1714,1665,1629,1600,1586,1580,1569,1539,1523,1492,1461,1435,1400,1363,1339,1304,1255,1222,1199,1152,1123,1100,1100,1070,1031,1020,1006,996,982,958,906,896,869,881,873,847,828,805,789,770,765,763,754,714,696,692,674,656,662,639,623,598,585,596,1545,1535,1527,1549,1598,1641,1691,1725,1722,1751,1763,1794,1905,1921,1964,2032,2025,1975,1936,1982,2008,2034,1983,2047,2081,2106,2131,2124,2022,2021,1959,1879,1908,1882,1930,1910,1900,1974,1898,1891,1839,1936,1983,1965,1979,2026,1985,1970,1978,1932,1911,1867,1870,1867,1860,1829,1804,1764,1762,1734,1705,1702,1672,1632,1595,1573,1529,1512,1515,1498,1480,1460,1443,1410,1380,1357,1325,1301,1266,1212,1198,1165,1131,1096,1075,1059,1054,1011,980,988,970,962,934,899,867,854,839,833,808,796,789,761,751,751,744,729,704,674,666,656,636,633,632,613,595,573,539,1495,1519,1531,1532,1549,1596,1617,1686,1733,1767,1838,1884,1923,1974,2004,2001,1987,1931,1958,2017,2030,2055,2015,2040,2090,2077,2034,2062,2033,1945,1937,1947,1870,1834,1869,1862,1879,1887,1839,1852,1797,1892,1926,1925,1946,1951,1978,1911,1908,1869,1837,1803,1787,1779,1777,1759,1735,1724,1682,1658,1639,1628,1602,1571,1526,1516,1468,1449,1436,1443,1431,1407,1392,1371,1341,1314,1294,1265,1241,1191,1168,1136,1068,1068,1027,1003,983,978,954,942,926,938,902,871,853,828,813,804,791,778,765,739,742,722,716,714,694,677,652,629,608,607,600,588,576,565,550,1496,1520,1538,1525,1548,1571,1611,1705,1751,1780,1811,1829,1849,1903,1913,1915,1903,1964,1973,1984,2016,2047,2049,2058,2072,2073,2005,2009,1996,1983,1900,1831,1832,1794,1826,1883,1814,1808,1791,1767,1780,1848,1884,1902,1884,1865,1902,1876,1866,1806,1767,1761,1712,1718,1711,1696,1671,1661,1631,1583,1582,1559,1527,1510,1468,1454,1426,1381,1388,1380,1380,1360,1340,1327,1304,1274,1253,1227,1201,1176,1143,1108,1019,1023,986,966,948,940,936,902,893,894,881,849,834,820,789,776,770,757,744,720,702,702,699,694,670,663,633,607,594,593,576,574,560,556,545,1475,1485,1509,1524,1558,1635,1688,1720,1725,1760,1800,1858,1932,1948,1912,1951,1965,2030,1994,1958,2024,1994,2022,2093,2060,2028,1956,1916,1886,1885,1875,1885,1838,1764,1773,1827,1788,1775,1798,1734,1813,1802,1806,1856,1850,1831,1825,1800,1787,1781,1730,1704,1688,1649,1658,1635,1617,1597,1581,1542,1507,1497,1465,1435,1410,1377,1365,1342,1338,1321,1334,1316,1290,1280,1266,1246,1209,1186,1168,1111,1107,1088,1008,1017,976,956,940,921,899,893,878,862,855,833,819,798,782,758,750,736,709,694,685,674,670,667,658,640,642,609,600,582,573,558,545,527,522,1479,1495,1525,1573,1617,1607,1629,1692,1743,1812,1872,1862,1887,1974,2001,2000,2023,2011,1996,1964,2055,2067,2099,2074,2016,1959,1964,1871,1826,1827,1848,1786,1797,1735,1699,1736,1761,1734,1775,1700,1755,1723,1767,1814,1811,1785,1758,1752,1703,1709,1695,1694,1635,1608,1592,1561,1550,1527,1514,1484,1449,1452,1408,1394,1358,1317,1316,1291,1292,1274,1285,1272,1260,1226,1232,1201,1174,1139,1125,1087,1076,1048,1000,967,963,955,921,903,887,861,854,840,828,809,810,792,779,755,702,708,679,671,669,660,646,642,636,636,615,597,569,573,560,543,525,506,504,1463,1479,1524,1570,1633,1719,1688,1693,1686,1775,1841,1890,1991,2026,1975,1994,2000,1960,1936,2026,2061,1994,2074,2025,1985,1959,1875,1881,1849,1802,1774,1813,1742,1710,1693,1661,1719,1690,1678,1685,1685,1678,1722,1752,1727,1730,1729,1695,1657,1616,1654,1650,1568,1547,1511,1508,1481,1459,1451,1427,1398,1382,1360,1345,1310,1270,1270,1248,1219,1235,1229,1225,1212,1193,1173,1154,1143,1114,1085,1060,1034,1017,965,927,946,932,900,880,862,842,805,797,803,791,788,782,763,733,697,677,665,663,647,636,627,619,605,610,608,579,558,556,547,538,516,494,495,1469,1469,1505,1601,1667,1700,1749,1782,1861,1870,1911,1948,1954,1963,1908,1970,1960,1936,1967,1995,2029,1965,2008,1947,1958,1902,1863,1859,1778,1741,1774,1716,1734,1678,1649,1610,1652,1650,1616,1620,1620,1601,1640,1648,1678,1670,1675,1624,1605,1573,1585,1588,1534,1479,1461,1440,1429,1418,1387,1355,1353,1327,1319,1277,1259,1240,1217,1199,1172,1177,1177,1183,1164,1157,1132,1114,1089,1077,1060,1034,1003,976,961,889,904,900,889,854,846,827,807,782,765,767,766,753,731,698,679,673,652,613,612,613,603,597,589,599,596,585,550,541,525,517,508,483,474,1443,1470,1527,1553,1643,1677,1675,1742,1801,1824,1871,1885,1898,1951,1876,1953,1887,1951,1887,1974,1940,1982,1916,1912,1885,1888,1823,1800,1766,1712,1692,1668,1620,1599,1608,1582,1548,1602,1563,1578,1651,1538,1544,1565,1614,1594,1608,1586,1542,1519,1525,1510,1484,1447,1409,1371,1376,1357,1331,1298,1309,1283,1265,1237,1212,1186,1178,1152,1130,1122,1126,1134,1131,1115,1093,1081,1029,1025,1008,995,970,949,922,878,868,870,867,840,819,815,794,775,759,743,741,726,706,692,666,665,634,602,583,582,582,585,582,583,581,570,536,529,522,501,490,479,469,1436,1448,1489,1564,1663,1657,1720,1757,1795,1828,1827,1850,1935,1919,1856,1885,1848,1895,1854,1897,1895,1895,1878,1856,1758,1762,1794,1756,1717,1662,1633,1616,1596,1481,1551,1490,1520,1527,1539,1515,1571,1503,1483,1498,1520,1505,1527,1516,1505,1477,1462,1435,1416,1391,1341,1322,1319,1305,1279,1255,1247,1238,1214,1190,1154,1149,1130,1132,1077,1075,1078,1082,1078,1067,1041,1038,1003,985,969,977,954,921,887,852,846,849,838,817,808,811,788,776,753,740,713,708,689,655,642,634,625,585,561,577,558,560,560,567,554,538,520,474,472,484,462,456,446,1496,1435,1504,1595,1627,1632,1666,1741,1763,1818,1766,1843,1905,1831,1804,1837,1790,1825,1839,1825,1826,1827,1858,1789,1686,1665,1738,1719,1617,1600,1519,1574,1537,1452,1520,1480,1445,1475,1492,1487,1502,1439,1411,1460,1441,1457,1449,1440,1447,1403,1387,1382,1376,1317,1325,1278,1251,1266,1235,1203,1203,1194,1169,1146,1120,1105,1076,1093,1073,1047,1037,1034,1029,1020,1001,975,964,946,932,943,940,896,843,831,818,819,811,789,784,780,762,749,738,729,718,705,662,645,632,619,608,584,560,553,537,527,535,528,522,488,477,461,441,438,442,443,443,1496,1444,1514,1518,1568,1587,1611,1674,1714,1719,1742,1777,1812,1765,1797,1818,1779,1757,1774,1824,1797,1783,1767,1735,1653,1616,1669,1619,1593,1589,1516,1449,1452,1388,1435,1415,1383,1435,1424,1449,1443,1414,1391,1379,1372,1379,1390,1365,1379,1366,1344,1336,1339,1269,1269,1226,1199,1205,1199,1166,1161,1154,1123,1098,1092,1061,1043,1050,1036,995,982,994,983,987,986,958,933,914,910,900,875,868,843,799,781,784,778,772,766,748,732,730,719,714,706,696,664,617,619,610,580,574,551,533,526,514,499,506,490,461,448,446,433,423,430,434,434,1453,1423,1486,1522,1551,1571,1579,1595,1673,1680,1632,1699,1725,1731,1718,1775,1766,1726,1705,1747,1716,1706,1689,1647,1628,1540,1623,1578,1571,1526,1490,1392,1374,1392,1312,1322,1324,1402,1367,1377,1387,1344,1320,1340,1319,1298,1301,1322,1336,1323,1282,1272,1286,1249,1224,1176,1160,1139,1144,1127,1123,1098,1092,1058,1053,1042,1024,1005,998,977,949,929,954,946,959,939,909,882,881,859,840,824,802,787,770,774,769,751,742,729,721,707,699,693,695,678,637,595,586,566,554,547,537,524,503,502,486,484,477,456,446,432,414,413,417,411,383,1491,1425,1445,1529,1553,1569,1557,1594,1600,1632,1624,1634,1724,1699,1681,1713,1719,1630,1680,1644,1669,1632,1632,1615,1539,1514,1599,1540,1515,1466,1435,1378,1366,1337,1308,1261,1244,1376,1310,1292,1348,1329,1251,1293,1297,1228,1262,1264,1277,1280,1231,1256,1259,1195,1144,1135,1107,1100,1099,1091,1076,1065,1059,1026,997,993,985,944,946,933,931,911,899,918,911,911,892,867,842,832,816,797,791,774,760,761,751,733,720,707,702,675,665,668,668,665,595,571,576,560,531,524,520,500,490,481,475,467,459,446,431,425,403,401,403,403,377,1496,1474,1458,1501,1535,1530,1491,1582,1656,1569,1547,1572,1705,1646,1618,1634,1582,1670,1613,1567,1586,1553,1563,1511,1503,1470,1498,1469,1539,1458,1395,1340,1317,1287,1255,1236,1236,1322,1273,1290,1316,1288,1219,1270,1198,1191,1202,1209,1209,1217,1201,1202,1225,1156,1115,1096,1085,1069,1056,1053,1046,1043,1005,999,958,968,941,935,902,918,881,876,877,887,893,870,855,859,816,803,789,777,779,761,746,740,732,720,702,691,680,669,648,652,648,643,567,553,550,555,525,505,504,491,472,451,464,457,443,428,428,418,403,391,380,372,365,1478,1464,1464,1513,1493,1518,1509,1597,1620,1489,1487,1596,1630,1583,1578,1601,1581,1603,1558,1520,1568,1524,1466,1481,1496,1444,1466,1434,1482,1399,1354,1328,1286,1242,1260,1163,1184,1291,1216,1261,1285,1255,1183,1204,1168,1123,1130,1135,1160,1157,1163,1130,1156,1148,1095,1057,1037,1035,1017,1011,1001,990,975,965,933,935,913,906,883,869,869,832,850,861,861,854,835,819,809,798,770,767,751,738,729,711,712,695,688,676,664,659,640,636,634,606,540,546,536,535,530,497,483,474,467,450,442,443,433,419,415,414,406,382,373,367,362,1467,1451,1419,1459,1501,1499,1477,1550,1581,1440,1517,1538,1629,1551,1534,1551,1549,1540,1572,1573,1518,1487,1442,1415,1440,1406,1458,1410,1441,1364,1270,1273,1250,1215,1179,1226,1107,1173,1190,1237,1210,1268,1189,1175,1152,1139,1058,1058,1110,1088,1078,1090,1097,1106,1040,1003,990,989,980,987,982,955,968,926,903,912,911,870,864,836,822,816,818,822,830,836,812,790,757,776,770,729,736,725,710,701,681,673,672,668,662,656,632,616,610,569,532,530,521,521,516,503,481,473,458,454,427,427,426,413,406,392,384,375,365,355,353,1445,1400,1451,1422,1502,1434,1432,1462,1529,1408,1449,1511,1531,1541,1493,1452,1522,1485,1531,1547,1470,1466,1420,1420,1379,1385,1388,1407,1343,1341,1248,1199,1228,1193,1213,1150,1143,1056,1113,1180,1185,1213,1192,1124,1135,1134,1150,1000,1009,1049,1054,1033,1067,1038,1014,995,978,954,956,959,951,932,941,901,884,860,874,835,827,802,814,787,793,812,815,807,794,748,735,739,722,707,712,701,688,681,680,665,657,652,649,632,619,617,595,563,511,519,511,500,502,495,483,470,453,449,432,410,408,406,402,383,372,366,354,353,350,1387,1332,1366,1441,1464,1447,1427,1454,1490,1422,1440,1456,1468,1487,1427,1445,1447,1420,1449,1473,1447,1405,1406,1404,1383,1353,1344,1411,1342,1216,1231,1167,1244,1244,1200,1137,1100,1049,997,1108,1136,1145,1205,1184,1141,1119,1089,1025,952,986,990,999,996,968,976,993,980,961,928,913,925,918,893,864,865,830,854,819,774,776,783,748,771,761,787,756,744,724,713,700,709,691,687,682,672,663,656,644,649,636,632,617,608,601,575,540,510,506,506,505,481,481,471,464,453,443,417,392,387,393,387,374,362,356,336,347,338,1270,1353,1360,1410,1431,1453,1394,1406,1480,1366,1402,1410,1415,1431,1393,1390,1377,1373,1401,1408,1398,1359,1369,1375,1360,1331,1354,1363,1331,1231,1167,1148,1201,1219,1185,1181,1111,1076,959,1094,1118,1163,1149,1147,1120,1166,1124,1042,951,908,901,901,892,948,950,938,942,946,905,865,899,883,870,820,841,812,800,801,789,777,738,716,742,732,729,730,721,706,699,675,678,680,669,651,656,643,637,634,630,602,616,607,603,587,567,541,512,496,502,489,472,466,467,463,448,437,421,404,390,374,375,368,363,351,337,328,324,1315,1321,1357,1343,1404,1411,1393,1391,1393,1321,1362,1336,1371,1403,1386,1377,1339,1318,1383,1369,1332,1316,1364,1365,1344,1289,1317,1300,1289,1184,1162,1127,1164,1187,1144,1122,1092,991,949,1113,1128,1135,1104,1103,1083,1088,1072,1084,1038,940,845,804,805,917,931,893,920,894,900,875,853,854,846,823,804,807,796,786,750,749,695,709,712,708,699,695,696,693,674,666,646,664,657,637,635,628,635,613,606,584,584,589,582,571,556,550,511,482,474,473,467,460,450,450,439,440,425,397,380,368,362,367,353,344,337,331,322,1251,1297,1355,1313,1327,1362,1365,1330,1310,1296,1296,1279,1311,1361,1348,1320,1281,1334,1329,1314,1289,1307,1352,1347,1353,1337,1268,1248,1312,1254,1146,1100,1167,1132,1144,1095,1086,932,958,1076,1096,1087,1086,1050,1092,1070,1036,1056,1044,997,892,771,769,855,871,903,881,895,894,857,830,773,805,788,777,759,771,742,724,723,716,691,703,684,677,676,673,672,658,644,634,641,637,628,612,616,603,598,584,584,572,566,573,562,554,538,496,475,480,453,452,452,449,431,428,423,410,398,385,370,359,356,354,333,329,322,314,1272,1282,1299,1288,1314,1361,1309,1289,1284,1263,1260,1251,1247,1310,1336,1286,1289,1323,1292,1302,1276,1300,1343,1346,1349,1282,1243,1217,1208,1242,1204,1132,1109,1107,1100,1079,1041,924,956,1068,1045,1076,1073,1069,1026,1057,1055,1032,1027,1009,896,801,745,828,759,821,768,828,874,852,816,764,742,733,756,752,725,716,697,706,693,661,681,665,669,659,656,654,637,632,620,620,618,606,597,602,589,578,582,569,564,549,551,549,541,517,489,478,467,453,440,439,437,425,423,407,409,390,377,370,359,358,338,329,324,312,304,1249,1247,1273,1286,1284,1335,1309,1255,1266,1240,1232,1223,1241,1254,1282,1235,1301,1310,1283,1266,1263,1337,1356,1336,1305,1224,1276,1240,1171,1189,1212,1131,1076,1102,1078,1026,973,891,981,1044,1019,1027,1049,1050,1040,1024,1027,1019,1048,997,974,840,723,736,695,685,708,787,847,825,717,715,692,693,699,724,718,688,675,675,678,658,653,646,648,645,643,639,635,616,604,610,600,588,582,580,579,569,560,558,548,547,541,532,525,508,484,475,460,441,440,429,416,409,402,402,393,383,371,360,346,350,328,324,306,301,298,1213,1209,1258,1261,1262,1301,1269,1217,1233,1216,1225,1219,1220,1229,1218,1223,1274,1269,1243,1227,1290,1338,1344,1259,1249,1191,1219,1219,1173,1138,1063,1119,1007,1053,1067,1020,938,846,967,1003,1019,999,998,1053,1047,1029,1023,1024,1020,966,890,803,759,676,664,659,679,752,761,764,708,681,672,662,679,695,693,660,654,641,649,631,632,622,624,631,633,624,611,604,585,602,589,573,569,565,561,557,543,545,539,532,526,526,519,498,490,472,458,426,419,407,402,393,392,390,376,379,367,354,342,342,334,328,310,292,295,1151,1211,1235,1248,1250,1272,1241,1203,1198,1194,1251,1191,1192,1183,1210,1255,1253,1228,1209,1304,1372,1369,1324,1257,1201,1194,1166,1210,1185,1169,1143,1038,959,881,969,989,907,825,916,998,1001,973,980,1021,1023,1033,991,1014,991,846,826,765,684,657,623,649,659,727,740,658,663,641,623,632,644,651,648,642,627,615,614,618,625,609,611,611,610,605,594,581,567,580,581,567,556,549,548,541,533,521,526,505,511,508,502,491,485,478,470,447,399,395,401,380,383,372,364,354,354,346,335,346,339,325,318,285,272,1138,1197,1251,1220,1227,1219,1212,1204,1167,1204,1218,1228,1177,1145,1203,1211,1222,1184,1239,1312,1338,1327,1298,1241,1196,1153,1176,1200,1140,1127,1105,1104,1065,917,853,829,830,805,932,1004,968,944,963,1003,1015,1003,1017,959,966,808,755,754,734,651,608,598,616,670,695,612,637,606,605,612,613,625,627,624,604,599,578,595,608,590,592,593,586,590,580,574,553,566,563,556,545,538,531,528,526,519,514,508,502,488,494,485,467,466,453,410,391,386,380,378,374,371,356,352,344,338,322,324,327,318,307,300,279,1156,1205,1240,1208,1137,1173,1209,1177,1174,1169,1180,1216,1191,1140,1197,1188,1159,1180,1272,1304,1302,1274,1250,1241,1187,1136,1166,1191,1168,1110,1128,1080,1058,1010,890,825,775,778,844,993,949,935,970,999,988,990,955,987,927,803,729,711,709,643,625,572,598,631,660,584,587,559,583,592,591,607,608,600,594,583,563,575,588,575,574,573,573,578,571,561,545,549,547,542,537,529,520,515,514,508,504,492,487,480,486,479,462,454,438,415,408,387,371,366,361,364,355,346,329,320,317,314,310,305,299,290,294,1147,1193,1193,1180,1134,1176,1161,1126,1175,1162,1194,1182,1154,1138,1177,1136,1181,1291,1272,1238,1245,1227,1212,1197,1182,1116,1164,1144,1172,1134,1080,1075,1001,1024,906,848,766,770,862,933,982,968,919,967,991,958,959,928,848,797,740,713,775,647,609,587,553,620,622,551,559,550,571,575,577,580,584,580,584,573,531,563,570,565,554,555,560,564,556,547,542,532,534,524,524,520,514,500,496,500,486,483,484,469,468,470,455,451,442,414,386,374,360,357,361,343,341,342,329,323,306,316,313,307,294,289,284,1119,1120,1127,1146,1105,1137,1099,1120,1142,1126,1173,1171,1110,1141,1138,1124,1238,1251,1244,1232,1183,1189,1189,1178,1156,1109,1167,1165,1064,1124,1071,1032,1004,950,861,783,747,895,945,913,932,919,889,948,971,962,942,892,856,840,802,788,796,638,636,647,589,560,580,538,545,544,561,563,552,559,558,564,553,550,537,522,535,529,538,536,547,553,544,537,529,518,473,520,511,502,499,493,488,483,476,472,471,464,455,460,455,435,428,399,386,375,362,350,344,337,324,323,314,311,310,309,304,289,289,282,280,1084,1089,1069,1107,1068,1087,1094,1114,1113,1115,1151,1143,1098,1079,1084,1179,1199,1208,1185,1198,1145,1174,1160,1144,1154,1096,1107,1126,1041,1018,983,1018,976,980,868,741,705,775,779,822,851,874,892,904,928,920,931,884,835,787,754,735,711,670,640,557,622,527,570,520,523,526,537,547,537,540,540,545,531,532,532,486,512,513,528,521,530,535,536,524,520,510,493,465,496,496,482,477,473,467,461,457,456,451,442,439,444,428,417,400,389,375,364,355,342,335,320,316,310,309,298,292,281,276,270,264,261,1077,1094,1077,1071,1056,1052,1095,1093,1093,1136,1123,1106,1071,1064,1122,1172,1168,1145,1158,1166,1139,1141,1133,1133,1109,1075,1099,1089,994,995,954,944,987,907,830,764,636,702,707,719,743,767,798,832,895,888,850,811,776,807,783,756,746,736,595,536,602,492,505,504,512,508,522,528,510,523,516,512,517,502,507,482,494,504,510,505,514,524,520,514,507,497,496,466,463,480,475,469,463,461,451,451,442,437,431,430,421,422,407,388,388,370,361,351,337,328,316,310,308,300,292,283,277,269,263,253,249,1067,1081,1065,1037,1059,1068,1080,1078,1089,1114,1118,1079,1064,1057,1169,1126,1157,1114,1147,1141,1106,1117,1091,1104,1087,1109,1056,1063,1013,915,929,905,943,834,780,700,619,645,668,687,703,723,774,764,800,787,774,754,741,857,843,720,744,670,566,515,535,540,494,482,499,508,506,508,505,505,503,498,498,485,488,482,469,484,501,498,499,500,499,499,485,484,537,487,429,408,460,456,450,446,441,431,428,429,421,416,419,407,408,391,381,373,358,352,340,321,316,303,294,286,290,280,265,262,255,248,240,1056,1002,974,1026,1070,1039,1071,1080,1111,1089,1075,1007,1005,1100,1097,1066,1110,1112,1127,1127,1094,1090,1068,1047,1052,1074,1053,1029,984,855,773,821,882,812,772,667,614,627,630,671,708,726,760,737,758,772,747,723,722,851,753,678,670,599,583,532,498,489,490,450,467,493,493,494,490,489,483,480,476,474,473,468,439,472,482,486,485,484,481,481,480,480,513,488,450,410,447,448,439,439,430,420,414,422,414,408,401,402,392,389,376,357,353,333,329,318,311,300,292,285,280,269,262,258,254,247,238,995,863,895,1049,1045,1052,1064,1076,1064,1031,940,928,988,1055,1015,1051,1105,1077,1099,1063,1090,1068,1084,1024,1030,1044,1032,1021,1019,935,810,754,751,760,729,690,637,581,600,650,700,729,714,706,728,756,733,703,685,671,678,647,631,580,510,491,494,454,437,439,470,483,478,482,471,475,473,465,453,456,456,455,435,461,453,469,474,470,465,471,467,516,470,492,471,456,391,431,436,426,422,414,405,409,404,398,379,390,378,379,366,354,342,339,325,312,307,298,300,288,279,269,260,252,244,240,236,831,866,948,1015,970,1010,1025,941,906,843,835,1001,992,934,1052,1069,1069,1008,1020,1033,1059,1033,1044,998,996,1023,1011,935,973,955,807,708,691,711,656,643,609,559,610,655,669,672,678,667,680,690,698,697,657,632,604,594,553,538,500,476,480,469,418,418,464,467,462,472,464,462,469,458,446,443,443,440,431,445,445,457,454,459,452,453,469,468,465,429,456,409,411,433,412,419,410,406,399,393,398,388,381,373,377,368,363,355,344,327,322,308,299,295,293,284,269,252,252,248,243,237,239,760,809,925,997,943,915,966,849,801,770,858,1005,915,967,1051,1050,1046,946,953,1003,1002,995,998,998,945,985,956,875,927,901,835,757,657,600,591,601,575,550,592,632,644,646,665,637,643,654,672,726,669,647,586,573,549,503,483,478,466,457,369,444,450,453,446,452,448,441,454,447,436,430,433,411,422,431,430,441,436,444,441,447,434,429,413,409,423,394,372,410,405,405,397,398,389,386,380,379,372,367,360,358,353,347,337,332,320,307,305,290,291,271,264,242,237,245,244,248,242,726,760,826,877,926,817,825,748,737,736,881,883,884,982,1012,993,976,955,917,940,977,942,987,984,912,935,936,857,839,698,658,650,640,557,567,567,560,510,565,598,607,603,638,606,610,632,645,702,654,618,576,555,510,487,466,451,437,446,396,433,434,439,435,434,436,437,437,433,426,419,420,407,412,420,418,418,421,425,429,459,424,396,438,379,379,373,383,389,390,393,384,383,378,378,374,369,362,360,353,351,341,331,333,326,322,305,297,295,275,268,262,248,233,227,242,252,243,708,747,764,839,883,839,745,704,700,703,807,788,921,925,949,957,901,932,883,932,935,898,949,952,899,906,916,909,840,859,790,727,607,549,510,510,539,497,548,563,562,579,601,594,585,602,621,656,634,599,594,557,502,468,456,433,420,420,383,428,425,428,424,419,427,424,421,416,416,408,388,391,401,404,411,414,409,418,429,467,405,372,396,385,354,342,371,379,378,381,380,367,359,361,361,355,349,353,345,336,332,323,315,312,309,299,283,282,279,266,264,248,238,231,228,236,225,691,721,742,821,862,802,713,678,669,666,727,742,875,863,873,920,897,881,903,903,898,920,941,937,868,900,868,881,905,903,840,679,625,581,516,478,522,494,530,519,541,603,580,569,556,567,574,607,610,576,587,622,568,488,461,424,408,416,358,406,415,414,416,409,416,414,404,402,398,395,386,378,389,386,395,395,397,412,428,429,407,353,337,341,333,362,358,365,367,369,367,361,352,355,349,345,339,337,330,322,318,315,309,301,293,296,283,275,264,264,253,244,232,223,213,214,216,649,698,717,776,767,783,709,675,645,650,631,681,774,821,857,869,880,824,873,855,859,896,880,856,875,900,896,922,907,834,739,693,659,594,511,469,469,495,515,506,528,560,584,552,532,531,563,577,580,551,580,572,555,553,536,484,401,392,348,396,402,403,402,399,395,400,389,392,392,383,383,369,380,376,383,379,393,439,403,412,396,369,322,320,321,344,347,350,356,359,353,350,343,346,340,335,334,324,327,318,307,303,302,295,291,284,282,269,255,258,248,238,227,217,211,202,204]}'),Di={east:zd,north:Wd,river:Xd,overview:Kd};function o0(e=!1){const{half:n,heights:t,step:i}=Di.overview,r=n*2+1,o=e?3072.88:Di.east,a=e?18489.18:Di.north,s=[],l=[],f=[],p=[],d=new Be;for(let C=0;C<r;C++)for(let A=0;A<r;A++){const u=C*r+A,c=o+(A-n)*i,T=(C-n)*i-a,E=Math.hypot(c,T),v=405-153*C/r,P=Math.max(-.45,Math.min(.5,((t[u+1]||t[u])-(t[u-1]||t[u]))/197)),w=Math.max(0,Math.min(1,(t[u]-350)/500,(n-Math.abs(A-n))/9,(r-1-C)/7)),L=Math.max(0,t[u]-(e?125:232))*v/E;s.push(c*v/E,L*(e?1.88:1.44)*w-5*(1-w),T*v/E),d.set(t[u]>2970?"#777b88":"#325566").multiplyScalar(.96+P),d.lerp(new Be("#bfd8ea"),.1+.15*(1-C/r)+.11*(1-w)),d.lerp(new Be("#c7e0ee"),Math.pow(1-Math.min(1,L*w/68),2)),l.push(d.r,d.g,d.b),p.push(A/r,C/r),A*C&&f.push(u-r-1,u-1,u,u-r-1,u,u-r)}const m=new jt;for(const[C,A,u]of[["position",s,3],["color",l,3],["uv",p,2]])m.setAttribute(C,new _n(A,u));m.setIndex(f),m.computeVertexNormals();const S=new ft(m,new Ut({vertexColors:!0,fog:!1,side:_t}));return S.name="Gunung Slamet • GLO-30",S.renderOrder=-3,S}export{$d as A,jd as B,cd as G,Ji as P,Fe as S,Yd as W,r0 as a,qu as b,Gn as c,vo as d,go as e,wi as f,Xt as g,ed as h,pt as i,i0 as j,ut as k,td as l,Tn as m,Qd as n,Zd as o,Zu as p,ea as q,Di as r,o0 as s,Ki as t,e0 as u,n0 as v,Jd as w,od as x,t0 as y,Ju as z};
