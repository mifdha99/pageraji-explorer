import * as T from 'three';

// One GPU draw for the volume of rain around the camera. A line has two
// endpoints with the same seed. Wrap the base only, so lines never span
// opposite edges of the volume. The normal depth test occludes distant drops.
export function showers(scene) {
  const n = 8500;
  const geom = new T.BufferGeometry();
  const data = new Float32Array(n * 6),
    ends = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const x = Math.random(),
      y = Math.random(),
      z = Math.random();
    data.set([x, y, z, x, y, z], 6 * i);
    ends[2 * i + 1] = 1;
  }
  geom.setAttribute('position', new T.BufferAttribute(data, 3));
  geom.setAttribute('tip', new T.BufferAttribute(ends, 1));
  const uniforms = {
    drift: { value: 0 },
    tick: { value: 0 },
    wind: { value: 0 },
    strength: { value: 0 },
    baseTint: { value: new T.Color() },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    vertexShader: `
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
    }`,
    fragmentShader: `
    varying float opacity;
    uniform vec3 baseTint;
    void main(){
      gl_FragColor=vec4(baseTint,opacity);
      #include <colorspace_fragment>
    }`,
  });
  const lines = new T.LineSegments(geom, mat);
  lines.frustumCulled = false;
  lines.renderOrder = 4;
  lines.visible = false;
  lines.name = 'Hujan';
  scene.add(lines);
  let travel = 0,
    drift = 0,
    previous = 0;
  return (c, t, quality, reduced) => {
    const dt = Math.min(0.25, Math.max(0, t - previous));
    previous = t;
    lines.visible = c.rain > 0.001;
    if (!lines.visible) return;
    const density = quality === 'Rendah' ? 3100 : quality === 'Sedang' ? 6400 : n;
    geom.setDrawRange(0, 2 * Math.floor(density * c.rain * (reduced ? 0.36 : 1)));
    travel += dt;
    drift += dt * c.wind * (0.86 + 0.14 * Math.sin(t * 0.57));
    uniforms.tick.value = travel;
    uniforms.wind.value = c.wind;
    uniforms.drift.value = drift;
    uniforms.strength.value = c.rain;
    uniforms.baseTint.value.setRGB(0.69, 0.81, 0.96).multiplyScalar(0.45 + 0.55 * c.day);
  };
}
