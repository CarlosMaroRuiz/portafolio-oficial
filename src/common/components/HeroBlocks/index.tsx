import { useEffect, useRef } from "react";
import type * as ThreeNamespace from "three";
import type { Props } from "./type";

type Three = typeof ThreeNamespace;

type Block = ThreeNamespace.Mesh & {
  userData: { ax: "x" | "z"; ph: number; sp: number };
};

type SceneOptions = {
  wireColor: string;
  gridColor: string;
  purple: string;
  lime: string;
};

/**
 * Escena isométrica con bloques que se alargan y encogen solos.
 * Recibe `THREE` ya importado para que three.js no entre en el bundle inicial:
 * se carga aparte con `import()` cuando el componente se monta.
 * Devuelve la función de limpieza.
 */
function createScene(
  THREE: Three,
  host: HTMLDivElement,
  { wireColor, gridColor, purple, lime }: SceneOptions
): () => void {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const cv = renderer.domElement;
  cv.style.cssText =
    "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";
  host.appendChild(cv);

  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -50, 80);
  const root = new THREE.Group();
  scene.add(root);

  // En three recientes las luces son físicas: valores más altos que en r128
  scene.add(new THREE.AmbientLight(0xffffff, 1.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.8);
  key.position.set(6, 10, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x8a7bff, 1.1);
  fill.position.set(-6, 3, -4);
  scene.add(fill);

  const dark = new THREE.MeshStandardMaterial({
    color: 0x2a2b32,
    roughness: 0.55,
    metalness: 0.2,
  });
  const darker = new THREE.MeshStandardMaterial({
    color: 0x1b1c21,
    roughness: 0.6,
    metalness: 0.2,
  });

  const blocks: Block[] = [];

  const box = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    m: ThreeNamespace.Material,
    anim = true
  ) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m) as unknown as Block;
    o.position.set(x, y, z);
    root.add(o);
    if (anim) {
      const i = blocks.length;
      o.userData = { ax: i % 2 ? "z" : "x", ph: i * 1.3, sp: 0.7 + (i % 4) * 0.18 };
      blocks.push(o);
    }
    return o;
  };

  const wire = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.LineBasicMaterial({
      color: wireColor,
      transparent: true,
      opacity: 0.8,
    });
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(g), mat);
    l.position.set(x, y, z);
    root.add(l);
    const p = new THREE.Mesh(
      g,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.06,
        depthWrite: false,
      })
    );
    p.position.copy(l.position);
    root.add(p);
  };

  // plataforma (fija)
  box(8.4, 0.5, 8.4, 0, -0.25, 0, darker, false);
  box(8, 0.06, 8, 0, 0.03, 0, dark, false);

  // bloques oscuros
  box(1.8, 4.4, 1.8, -0.9, 2.2, -2.4, dark);
  box(2.4, 1.3, 2.4, 0.8, 0.65, 0.2, dark);
  box(1.9, 1.4, 1.9, -2.6, 0.7, 0.1, dark);
  box(2.2, 0.9, 1.6, -0.3, 0.45, 2.3, darker);
  box(1.8, 0.5, 1.4, -0.3, 1.0, 2.3, dark);
  box(1.6, 0.6, 1.6, 2.8, 0.3, -0.2, dark);
  box(0.9, 0.6, 0.9, -2.7, 0.3, 2.7, dark);

  // cubos lima
  const limeMat = new THREE.MeshStandardMaterial({
    color: lime,
    roughness: 0.4,
    emissive: 0x6b8a10,
    emissiveIntensity: 0.25,
  });
  const lime1 = box(0.9, 0.9, 0.9, -2.6, 1.85, 0.1, limeMat);
  box(0.9, 0.9, 0.9, 2.9, 0.5, 2.4, limeMat);

  // cubo morado translúcido
  const purpleMat = new THREE.MeshPhysicalMaterial({
    color: purple,
    transparent: true,
    opacity: 0.82,
    roughness: 0.15,
    emissive: 0x4a20c8,
    emissiveIntensity: 0.45,
  });
  const cube = box(1.9, 1.9, 1.9, 0.8, 2.25, 0.2, purpleMat);
  cube.add(
    new THREE.LineSegments(
      new THREE.EdgesGeometry(cube.geometry),
      new THREE.LineBasicMaterial({ color: 0xcbb8ff })
    )
  );

  // cajas de alambre
  wire(2.6, 3.2, 2.6, -2.6, 1.6, 0.1);
  wire(2.4, 3.0, 2.4, 2.7, 1.5, -1.6);
  wire(2.0, 2.0, 2.0, 2.9, 1.0, 2.4);
  wire(2.4, 2.6, 2.2, -0.5, 1.3, 2.5);

  // rejilla
  const grid = new THREE.GridHelper(16, 16, gridColor, gridColor);
  const gm = grid.material as ThreeNamespace.LineBasicMaterial;
  gm.transparent = true;
  gm.opacity = 0.85;
  grid.position.y = -0.52;
  root.add(grid);

  // cámara isométrica + giro con arrastre (el scroll de la página no se bloquea)
  const baseY = Math.PI / 4;
  const elev = Math.atan(1 / Math.SQRT2);
  let rotY = baseY;
  let tY = baseY;
  let dragging = false;
  let lx = 0;

  const down = (e: PointerEvent) => {
    dragging = true;
    lx = e.clientX;
    cv.setPointerCapture(e.pointerId);
    cv.style.cursor = "grabbing";
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    tY -= (e.clientX - lx) * 0.008;
    lx = e.clientX;
  };
  const up = () => {
    dragging = false;
    cv.style.cursor = "grab";
  };
  cv.addEventListener("pointerdown", down);
  cv.addEventListener("pointermove", move);
  cv.addEventListener("pointerup", up);
  cv.addEventListener("pointercancel", up);

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    const a = w / h;
    const v = Math.max(7.2, (7.2 / a) * 0.95);
    cam.left = -v * a;
    cam.right = v * a;
    cam.top = v;
    cam.bottom = -v;
    cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // no animar si está fuera de pantalla
  let visible = true;
  const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
  io.observe(host);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t0 = performance.now();
  let raf = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const t = (now - t0) / 1000;
    rotY += (tY - rotY) * 0.12;
    const d = 24;
    cam.position.set(
      Math.sin(rotY) * Math.cos(elev) * d,
      Math.sin(elev) * d + 1.8,
      Math.cos(rotY) * Math.cos(elev) * d
    );
    cam.lookAt(0, 1.4, 0);

    if (!reduce) {
      cube.position.y = 2.25 + Math.sin(t * 1.2) * 0.12;
      cube.rotation.y = Math.sin(t * 0.5) * 0.12;
      lime1.position.y = 1.85 + Math.sin(t * 1.4 + 1) * 0.05;
      for (const b of blocks) {
        const u = b.userData;
        b.scale[u.ax] = 0.9 + 0.6 * Math.sin(t * u.sp + u.ph);
      }
    }
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    cv.removeEventListener("pointerdown", down);
    cv.removeEventListener("pointermove", move);
    cv.removeEventListener("pointerup", up);
    cv.removeEventListener("pointercancel", up);
    scene.traverse((o) => {
      const m = o as ThreeNamespace.Mesh;
      m.geometry?.dispose?.();
      const mat = m.material as
        | ThreeNamespace.Material
        | ThreeNamespace.Material[]
        | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose?.();
    });
    renderer.dispose();
    if (cv.parentNode === host) host.removeChild(cv);
  };
}

export default function HeroBlocks({
  className,
  wireColor = "#9a9a96",
  gridColor = "#b5b5ae",
  purple = "#7c4dff",
  lime = "#d6f55c",
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void import("three").then((THREE) => {
      if (cancelled) return;
      cleanup = createScene(THREE, host, { wireColor, gridColor, purple, lime });
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [wireColor, gridColor, purple, lime]);

  return (
    <div
      ref={hostRef}
      className={className}
      role="img"
      aria-label="Ilustración isométrica de bloques animados"
    />
  );
}
