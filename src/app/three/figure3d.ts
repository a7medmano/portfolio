import type * as ThreeNS from 'three';
import type { GLTFLoader as GLTFLoaderT } from 'three/addons/loaders/GLTFLoader.js';

type Three = typeof ThreeNS;
type Loader = typeof GLTFLoaderT;
const w = (typeof window !== 'undefined' ? window : {}) as unknown as Record<string, unknown>;

/**
 * 3D assistant figure. Loads three.js and the scanned model only when the browser is idle, renders the
 * scan in the corner launcher, and leaves the drawn SVG in place whenever the 3D cannot run (no WebGL,
 * reduced motion, small screens, load failure).
 * To go back to the drawn figure: set FIG3D_ENABLED to false.
 */
export function initFigure3d(): void {
  const FIG3D_ENABLED = false; // grey untextured bust over the footer; drawn figure until a textured GLB lands
  const MIN_WIDTH = 641; // small screens keep the drawn figure
  const FPS_CAP = 30;
  const W = 58;
  const H = 84; // css px, same footprint as the drawn figure

  const btn = document.getElementById('assistBtn');
  const host = btn && btn.querySelector('.av3d');
  const canvas = host && (host.querySelector('.fig-gl') as HTMLCanvasElement | null);
  if (!btn || !host || !canvas) return;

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
  const allowed = (): boolean =>
    FIG3D_ENABLED &&
    window.innerWidth >= MIN_WIDTH &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) &&
    webglOK();
  if (!allowed()) return;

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
        /* drawn figure stays */
      });
  };
  const idle = (fn: () => void) => {
    if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 2500 });
    else setTimeout(fn, 1200);
  };
  if (document.readyState === 'complete') idle(boot);
  else window.addEventListener('load', () => idle(boot));

  function start(THREE: Three, GLTFLoader: Loader): void {
    let renderer: ThreeNS.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas!,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }
    const fail = () => {
      try {
        renderer.dispose();
      } catch {
        /* already gone */
      }
      btn!.classList.remove('fig3d');
      w['__fig3d'] = 'failed';
    };

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    renderer.setClearAlpha(0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, W / H, 0.05, 30);
    const pivot = new THREE.Group();
    scene.add(pivot);

    scene.add(new THREE.HemisphereLight(0xaab2dd, 0x140b22, 1.4));
    const key = new THREE.DirectionalLight(0xe8ecff, 2.4);
    key.position.set(0.9, 1.3, 2.6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x8b5cf6, 4.0);
    rim.position.set(-1.5, 1.1, -1.8);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0x7b86c8, 1.0);
    fill.position.set(-1.3, -0.9, 1.9);
    const rimR = new THREE.DirectionalLight(0x7c3aed, 2.4);
    rimR.position.set(1.2, 0.3, -1.7);
    scene.add(rimR);
    scene.add(fill);

    const mat = new THREE.MeshStandardMaterial({
      color: 0x3a3a46,
      roughness: 0.86,
      metalness: 0.04,
      flatShading: false,
    });

    const loader = new GLTFLoader();
    loader.load(
      'assets/models/ahmed.glb',
      (gltf) => {
        const root = gltf.scene || gltf.scenes[0];
        if (!root) return fail();
        root.traverse((o) => {
          const m = o as ThreeNS.Mesh;
          if (m.isMesh) {
            // the scan ships positions only: without normals the surface renders black
            if (m.geometry && !m.geometry.attributes['normal']) m.geometry.computeVertexNormals();
            m.material = mat;
            m.frustumCulled = false;
          }
        });
        const box = new THREE.Box3().setFromObject(root);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        root.position.sub(center);
        pivot.add(root);

        const vFov = (camera.fov * Math.PI) / 180;
        let dist = (size.y / 2 / Math.tan(vFov / 2)) * 1.04;
        const hFov = 2 * Math.atan(Math.tan(vFov / 2) * (W / H));
        const distW = (Math.max(size.x, size.z) / 2 / Math.tan(hFov / 2)) * 1.12;
        dist = Math.max(dist, distW);
        camera.position.set(0, 0, dist);
        camera.lookAt(0, 0, 0);
        w['__fig3dInfo'] = {
          size: [+size.x.toFixed(2), +size.y.toFixed(2), +size.z.toFixed(2)],
          dist: +dist.toFixed(2),
        };

        const t0 = performance.now();
        let frames = 0;
        let msTotal = 0;
        let last = 0;
        let raf = 0;
        let visible = true;
        let scrolling = false;
        let scrollT: ReturnType<typeof setTimeout> | undefined;

        if ('IntersectionObserver' in window) {
          new IntersectionObserver(
            (es) => {
              visible = es[0].isIntersecting;
            },
            { threshold: 0.01 },
          ).observe(canvas!);
        }
        window.addEventListener(
          'scroll',
          () => {
            scrolling = true;
            clearTimeout(scrollT);
            scrollT = setTimeout(() => {
              scrolling = false;
            }, 170);
          },
          { passive: true },
        );
        canvas!.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          fail();
        });

        const paused = () =>
          !visible ||
          scrolling ||
          document.hidden ||
          document.documentElement.classList.contains('menu-open');
        const frame = (now: number) => {
          raf = requestAnimationFrame(frame);
          if (now - last < 1000 / FPS_CAP) return;
          last = now;
          if (paused()) return;
          const t = (now - t0) / 1000;
          pivot.rotation.y = 0.3 + Math.sin(t * 0.55) * 0.14;
          pivot.position.y = Math.sin(t * 1.05) * 0.012;
          const s = performance.now();
          renderer.render(scene, camera);
          msTotal += performance.now() - s;
          frames++;
          w['__fig3d'] = { frames, avgMs: msTotal / frames };
        };

        btn!.classList.add('fig3d');
        raf = requestAnimationFrame(frame);

        // drop the context if the launcher goes away for good
        window.addEventListener('pagehide', () => {
          cancelAnimationFrame(raf);
          try {
            renderer.dispose();
          } catch {
            /* already gone */
          }
        });
      },
      undefined,
      () => fail(),
    );
  }
}
