import * as T from 'three';
import { TilesRenderer } from '3d-tiles-renderer/three';
import { GoogleCloudAuthPlugin } from '3d-tiles-renderer/core/plugins';
import { GLTFExtensionsPlugin } from '3d-tiles-renderer/three/plugins';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { settings } from './config';
import { mapFailure } from './mapPolicy';
// Ellipsoidal altitude from an independent survey. No Google mesh queries.
export function ecefToLocal([lat, lon]: number[], alt: number) {
  const p = (lat * Math.PI) / 180,
    l = (lon * Math.PI) / 180,
    { sin, cos } = Math;
  const e2 = 0.0066943799901413165,
    n = 6378137 / Math.sqrt(1 - e2 * sin(p) ** 2);
  const east = new T.Vector3(-sin(l), cos(l), 0);
  const up = new T.Vector3(cos(p) * cos(l), cos(p) * sin(l), sin(p));
  const south = east.clone().cross(up);
  return new T.Matrix4()
    .makeBasis(east, up, south)
    .setPosition((n + alt) * up.x, (n + alt) * up.y, (n * (1 - e2) + alt) * up.z)
    .invert();
}
export function createStream(
  renderer: T.WebGLRenderer,
  camera: T.PerspectiveCamera,
  report: (message: string) => void,
) {
  const scene = new T.Scene(),
    tiles = new TilesRenderer(),
    cfg = settings.maps;
  const draco = new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  let problem = '',
    ready = false,
    visible = 0;
  const auth = new GoogleCloudAuthPlugin({ apiToken: cfg.key, autoRefreshToken: false });
  // Map transport errors to actionable messages without printing credentials.
  const transport = auth as unknown as {
    auth: { refreshToken: (opt: RequestInit) => Promise<unknown> };
    fetchData: (uri: string, opt: RequestInit) => Promise<any>;
  };
  const fetchData = transport.fetchData.bind(auth);
  let rootPending = true;
  transport.fetchData = async (uri, opt) => {
    // In the pinned 0.4.19 plugin the initial fetch assumes a successful
    // tileset. Its refreshToken path checks HTTP status and returns the same
    // root manifest, so use that path once, without a second billable request.
    if (rootPending) {
      rootPending = false;
      try {
        return await transport.auth.refreshToken(opt);
      } catch (e) {
        const status = e instanceof Error ? Number(e.message.match(/code (\d{3})/)?.[1]) : 0;
        problem = mapFailure(status);
        throw new Error(problem);
      }
    }
    const result = await fetchData(uri, opt);
    const code = result instanceof Response ? result.status : result?.error?.code;
    if (code >= 400) {
      problem = mapFailure(code);
      throw new Error(problem);
    }
    return result;
  };
  tiles.registerPlugin(auth);
  tiles.registerPlugin(new GLTFExtensionsPlugin({ dracoLoader: draco }));
  tiles.fetchOptions = { cache: 'no-store' };
  tiles.group.matrixAutoUpdate = false;
  tiles.group.matrix.copy(ecefToLocal(settings.center, cfg.altitude));
  tiles.group.matrixWorldNeedsUpdate = true;
  scene.add(tiles.group, new T.HemisphereLight(0xfff9ef, 0xd0d8df, 1.65));
  const light = new T.DirectionalLight(0xfff5e5, 2);
  light.position.set(38, 45, 18);
  scene.add(light);
  tiles.setCamera(camera);
  tiles.addEventListener('load-error', () => {
    problem = problem || mapFailure();
  });
  tiles.addEventListener('tile-visibility-change', (e) => {
    visible += e.visible ? 1 : -1;
  });
  tiles.addEventListener('tiles-load-end', () => {
    if (visible > 0) ready = true;
  });
  let waitingSince = performance.now();
  return {
    scene,
    update() {
      camera.updateMatrixWorld();
      tiles.group.updateMatrixWorld(true);
      tiles.setResolutionFromRenderer(camera, renderer);
      tiles.update();
      if (visible > 0 && tiles.loadProgress >= 0.999) ready = true;
      if (ready && visible > 0) waitingSince = performance.now();
      else if (performance.now() - waitingSince > cfg.timeLimit) problem = mapFailure(408);
      if (problem) throw new Error(problem);
      if (!ready) report('Memuat Google Maps 3D…');
      return ready && visible > 0;
    },
    credits() {
      return tiles
        .getAttributions([])
        .filter((a) => a.type === 'string')
        .map((a) => a.value)
        .join(' · ');
    },
    dispose() {
      tiles.dispose();
      draco.dispose();
      scene.clear();
    },
  };
}
