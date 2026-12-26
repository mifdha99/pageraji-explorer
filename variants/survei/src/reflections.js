import * as T from 'three';
import { surface } from './kit.js';
import { slopeAt, height } from './surface';

// A low-resolution mirror across a tangent plane near the viewer.
// Only the above-ground layer is visible to this camera. Never sample a target
// while drawing into it. Reuse the prior projection between refreshes.
export function roadMirror(renderer, scene, sky) {
  const normal = new T.Vector3(0, 1, 0);
  const plane = new T.Plane().setFromNormalAndCoplanarPoint(normal, new T.Vector3(0, 0.038, 0));
  const image = new T.PerspectiveCamera();
  const direction = new T.Vector3(),
    origin = new T.Vector3(),
    view = new T.Vector3();
  const reflected = new Set([
    'teras',
    'windows',
    'palm',
    'roof',
    'fronds',
    'foliage',
    'bulbs',
    'far',
    'solid',
  ]);
  for (const obj of scene.children) {
    if (obj.isLight || obj === sky || reflected.has(obj.name)) obj.layers.enable(1);
  }
  image.layers.set(1);
  let target,
    stamp = '',
    refreshed = -10;
  function update(camera, c, time, quality, scale) {
    if (!renderer || quality === 'Rendah' || scale < 0.76 || c.water < 0.07) {
      surface.reflection.value = 0;
      return;
    }
    const width = quality === 'Tinggi' ? 512 : 320;
    const key = c.key + ':' + width + ':' + camera.aspect + ':' + camera.fov;
    camera.getWorldDirection(direction);
    if (target && stamp === key && time - refreshed < 0.95) {
      if (time - refreshed < (quality === 'Tinggi' ? 0.088 : 0.142)) return;
      if (origin.distanceToSquared(camera.position) < 0.006 && direction.distanceToSquared(view) < 0.00007)
        return;
    }
    stamp = key;
    refreshed = time;
    view.copy(direction);
    origin.copy(camera.position);
    if (!target) {
      target = new T.WebGLRenderTarget(width, Math.round(width * 0.67));
      surface.sheet.value = target.texture;
    }
    target.setSize(width, Math.round(width * 0.67));
    const x = origin.x + view.x * 6,
      z = origin.z + view.z * 6;
    const slope = slopeAt(x, z);
    normal.set(-slope.x, 1, -slope.z).normalize();
    plane.setFromNormalAndCoplanarPoint(normal, new T.Vector3(x, height(x, z) + 0.038, z));
    image.position.copy(origin).addScaledVector(normal, -2 * plane.distanceToPoint(origin));
    image.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(normal);
    image.lookAt(direction.reflect(normal).add(image.position));
    image.projectionMatrix.copy(camera.projectionMatrix);
    image.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    image.updateMatrixWorld();
    surface.mirrorProjection.value.multiplyMatrices(image.projectionMatrix, image.matrixWorldInverse);
    const prev = renderer.getRenderTarget(),
      shadow = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    try {
      renderer.setRenderTarget(target);
      renderer.render(scene, image);
      surface.reflection.value = 0.94;
    } finally {
      renderer.setRenderTarget(prev);
      renderer.shadowMap.needsUpdate = shadow;
    }
  }
  return {
    update,
    dispose() {
      surface.sheet.value = null;
      target?.dispose();
    },
  };
}
