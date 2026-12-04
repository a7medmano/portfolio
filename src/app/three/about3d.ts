import type * as ThreeNS from 'three';
import type { GLTFLoader as GLTFLoaderT } from 'three/addons/loaders/GLTFLoader.js';

type Three = typeof ThreeNS;
type Loader = typeof GLTFLoaderT;
const w = (typeof window !== 'undefined' ? window : {}) as unknown as Record<string, unknown>;

/**
 * Live 3D portrait in the About slot. Renders the scanned bust in WebGL in place of the flat photo.
 * The model is loaded by URL (MODEL below), so dropping a new GLB at that path replaces the figure with
 * no rebuild. If WebGL is unavailable, the model fails, or the browser asks for reduced motion, the
 * existing photo stays as it is.
 * Switch: set ABOUT3D_ENABLED to false to go back to the photo everywhere.
 */
export function initAbout3d(): void {
  const ABOUT3D_ENABLED = false; // t33 still paints a pale face patch on the hood collar; flip to true to ship
  const MODEL = 'assets/models/ahmed_t33.glb'; // swap the file here
  const MODEL_V = '20261204t33'; // bump to bust the cache on a new file
  const FOV = 26; // framing from the asset agent
  const MARGIN = 1.06; // >1 leaves breathing room; 0.96 cropped the crown
  const FPS_CAP = 30;

  const fig = document.querySelector<HTMLElement>('[data-suit-slot="about"]');
  if (!fig || !ABOUT3D_ENABLED) return;

  const webglOK = (): boolean => {
    try {
      const c = document.createElement('canvas');
      return !!(
        (window as unknown as { WebGLRenderingContext?: unknown }).WebGLRenderingContext &&
        (c.getContext('webgl2') || c.getContext('webgl'))
      );
    } catch {
      return false;
    }
  };
  if (!webglOK()) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'about-gl';
  canvas.setAttribute('aria-hidden', 'true');
  fig.appendChild(canvas);

  let started = false;
  const boot = () => {
    if (started) return;
    started = true;
    import('three')
      .then((THREE) =>
        import('three/addons/loaders/GLTFLoader.js').then((m) => ({
          THREE,
          GLTFLoader: m.GLTFLoader,
        })),
      )
      .then((lib) => start(lib.THREE as Three, lib.GLTFLoader))
      .catch(() => {
        /* photo stays */
      });
  };
  const idle = (fn: () => void) => {
    if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 3000 });
    else setTimeout(fn, 1400);
  };
  if (document.readyState === 'complete') idle(boot);
  else window.addEventListener('load', () => idle(boot));

  function start(THREE: Three, GLTFLoader: Loader): void {
    let renderer: ThreeNS.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.01, 100);
    renderer.setClearAlpha(0);
    if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2c3a, 1.5));
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(1.6, 2.2, 3.2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xcfc2ff, 0.9);
    fill.position.set(-2.2, 0.6, 2.4);
    scene.add(fill);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let visible = true;
    let dirty = true;
    let last = 0;
    let raf = 0;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (es) => {
          visible = es[0].isIntersecting;
        },
        { threshold: 0.01 },
      ).observe(canvas);
    }

    const size = () => {
      const cw = canvas.clientWidth || fig!.clientWidth || 320;
      const ch = canvas.clientHeight || fig!.clientHeight || 400;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(cw, ch, false);
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      dirty = true;
    };
    const render = () => renderer.render(scene, camera);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (!dirty && now - last < 1000 / FPS_CAP) return;
      last = now;
      dirty = false;
      render();
    };

    const loader = new GLTFLoader();
    loader.load(
      MODEL + '?v=' + MODEL_V,
      (gltf) => {
        const root = gltf.scene || (gltf.scenes && gltf.scenes[0]);
        if (!root) return;
        root.traverse((o) => {
          const m = o as ThreeNS.Mesh;
          if (m.isMesh) {
            if (m.geometry && !m.geometry.attributes['normal']) m.geometry.computeVertexNormals();
            m.frustumCulled = false;
            if (m.material) (m.material as ThreeNS.Material).side = THREE.FrontSide;
          }
        });
        const box = new THREE.Box3().setFromObject(root);
        const center = box.getCenter(new THREE.Vector3());
        const dim = box.getSize(new THREE.Vector3());
        root.position.sub(center); // centred at y = 0
        pivot.add(root);

        const vFov = (FOV * Math.PI) / 180;
        const distH = (dim.y / 2 / Math.tan(vFov / 2)) * MARGIN;
        size();
        const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
        const distW = (Math.max(dim.x, dim.z) / 2 / Math.tan(hFov / 2)) * MARGIN;
        const dist = Math.max(distH, distW);
        camera.position.set(0, 0, dist);
        camera.lookAt(0, 0, 0);
        w['__about3dInfo'] = {
          size: [+dim.x.toFixed(2), +dim.y.toFixed(2), +dim.z.toFixed(2)],
          dist: +dist.toFixed(2),
          fov: FOV,
        };
        fig!.classList.add('has-3d');
        render();
        raf = requestAnimationFrame(loop);
      },
      undefined,
      () => {
        /* photo stays */
      },
    );

    let rt: ReturnType<typeof setTimeout> | undefined;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(rt);
        rt = setTimeout(() => {
          size();
          render();
        }, 160);
      },
      { passive: true },
    );
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      fig!.classList.remove('has-3d');
      cancelAnimationFrame(raf);
    });
  }
}
