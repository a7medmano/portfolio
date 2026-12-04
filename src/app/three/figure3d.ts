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
  const FIG3D_ENABLED = true; // photo-textured bust (assets/models/ahmed_photo.glb); drawn figure stays as the fallback
  const MIN_WIDTH = 0; // phones get the 3D figure too, at a smaller size
  const FPS_CAP = 30;
  const small = window.innerWidth <= 767;
  const W = small ? 36 : 58;
  const H = small ? 52 : 84; // css px, same footprint as the drawn figure
  const MAX_YAW = 0.26; // 15 degrees: the photo texture holds up to about 25
  const MAX_PITCH = 0.12;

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
    webglOK();
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
    renderer.toneMapping = THREE.NoToneMapping; // the photo texture already has its light baked in
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, W / H, 0.05, 30);
    const pivot = new THREE.Group();
    scene.add(pivot);

    // Unlit material plus a faint purple rim, so the baked photo light is not lit twice.
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms['rimColor'] = { value: new THREE.Color(0x8b5cf6) };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vRimN;\nvarying vec3 vRimV;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nvRimN = normalize(normalMatrix * normal);\nvRimV = -(modelViewMatrix * vec4(position, 1.0)).xyz;',
        );
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 rimColor;\nvarying vec3 vRimN;\nvarying vec3 vRimV;')
        .replace(
          '#include <opaque_fragment>',
          'float rimF = pow(1.0 - clamp(dot(normalize(vRimN), normalize(vRimV)), 0.0, 1.0), 3.0);\n outgoingLight += rimColor * rimF * 0.35;\n#include <opaque_fragment>',
        );
    };

    const loader = new GLTFLoader();
    loader.load(
      'assets/models/ahmed_photo.glb',
      (gltf) => {
        const root = gltf.scene || gltf.scenes[0];
        if (!root) return fail();
        root.traverse((o) => {
          const m = o as ThreeNS.Mesh;
          if (m.isMesh) {
            // the scan ships positions only: without normals the surface renders black
            if (m.geometry && !m.geometry.attributes['normal']) m.geometry.computeVertexNormals();
            const src = m.material as ThreeNS.MeshStandardMaterial;
            if (src && src.map) {
              src.map.colorSpace = THREE.SRGBColorSpace;
              src.map.anisotropy = 4;
              mat.map = src.map;
            }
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
        let dist = (size.y / 2 / Math.tan(vFov / 2)) * 1.0;
        const hFov = 2 * Math.atan(Math.tan(vFov / 2) * (W / H));
        const distW = (Math.max(size.x, size.z) / 2 / Math.tan(hFov / 2)) * 1.12;
        dist = Math.max(dist, distW);
        camera.position.set(0, 0, dist);
        camera.lookAt(0, 0, 0);
        w['__fig3dInfo'] = {
          size: [+size.x.toFixed(2), +size.y.toFixed(2), +size.z.toFixed(2)],
          dist: +dist.toFixed(2),
        };

        // mouse follow: the bust turns towards the pointer, never past MAX_YAW
        let px = 0;
        let py = 0;
        window.addEventListener(
          'pointermove',
          (e) => {
            if (e.pointerType === 'touch') return;
            const r = canvas!.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 3;
            px = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.5)));
            py = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.5)));
          },
          { passive: true },
        );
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
          const sway = reduced ? 0 : Math.sin(t * 0.55) * 0.09;
          const ty = Math.max(-MAX_YAW, Math.min(MAX_YAW, px * MAX_YAW + sway));
          const tp = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, py * MAX_PITCH));
          pivot.rotation.y += (ty - pivot.rotation.y) * 0.12;
          pivot.rotation.x += (tp - pivot.rotation.x) * 0.12;
          pivot.position.y = reduced ? 0 : Math.sin(t * 1.05) * 0.01;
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
