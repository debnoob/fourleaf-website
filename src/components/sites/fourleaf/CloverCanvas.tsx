"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { clover } from "@/lib/fourleaf/clover-state";
import { LEAF_PATHS } from "./CloverMark";
import { getLenis } from "@/lib/fourleaf/motion";
import type { Leaf } from "@/lib/fourleaf/site";

type LeafMesh = {
  h: import("three").Group;
  mat: import("three").MeshPhysicalMaterial;
  lift: number;
  glow: number;
  dir: import("three").Vector2;
  ang: number;
};

/**
 * One fixed/absolute WebGL canvas that renders a glossy 3D four-leaf clover and glides
 * between whichever `[data-clover]` anchor is most visible. Anchors choose a highlighted
 * leaf via `data-leaf` ("hero" | "ctl" | "menu" | "all" | index) and scale via `data-size`.
 */
export function CloverCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const init = async () => {
      if (disposed) return;
      const [THREE, { SVGLoader }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/SVGLoader.js"),
        import("three/examples/jsm/environments/RoomEnvironment.js"),
      ]);
      if (disposed || !ref.current) return;
      const canvas = ref.current;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.74;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      let vw = innerWidth,
        vh = innerHeight,
        size = 0,
        anchors: HTMLElement[] = [],
        seenVersion = -1;
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -5000, 5000);
      camera.position.z = 1500;

      const key = new THREE.DirectionalLight(0xffffff, 2);
      key.position.set(-300, 500, 800);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x9dffc4, 1.3);
      rim.position.set(600, -300, -200);
      scene.add(rim);

      const root = new THREE.Group(),
        tilt = new THREE.Group(),
        spin = new THREE.Group(),
        model = new THREE.Group();
      root.add(tilt);
      tilt.add(spin);
      spin.add(model);
      scene.add(root);

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2500 2500"><g transform="translate(0,2500) scale(0.1,-0.1)">${LEAF_PATHS.map(
        (d) => `<path d="${d}"/>`,
      ).join("")}</g></svg>`;
      const parsed = new SVGLoader().parse(svg);
      const leaves: LeafMesh[] = [];
      const geos: import("three").BufferGeometry[] = [];
      parsed.paths.forEach((p) => {
        const geo = new THREE.ExtrudeGeometry(SVGLoader.createShapes(p), {
          depth: 180,
          bevelEnabled: true,
          bevelThickness: 64,
          bevelSize: 42,
          bevelSegments: 6,
          curveSegments: 28,
        });
        const mat = new THREE.MeshPhysicalMaterial({
          color: 0x168a42,
          roughness: 0.3,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          sheen: 0.4,
          sheenColor: new THREE.Color(0x7dffb0),
          emissive: 0x06381a,
          emissiveIntensity: 0.1,
        });
        const holder = new THREE.Group();
        holder.add(new THREE.Mesh(geo, mat));
        model.add(holder);
        geos.push(geo);
        leaves.push({ h: holder, mat, lift: 0, glow: 0, dir: new THREE.Vector2(), ang: 0 });
      });
      model.rotation.x = Math.PI;

      // Normalise to a unit box centred on the origin.
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const dims = box.getSize(new THREE.Vector3());
      const k = 1 / Math.max(dims.x, dims.y);
      model.scale.setScalar(k);
      model.position.set(-center.x * k, -center.y * k, -center.z * k);
      model.updateMatrixWorld(true);

      const v = new THREE.Vector3();
      let radius = 0;
      model.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        const pos = o.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++)
          radius = Math.max(radius, v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).length());
      });
      const reach = radius + Math.hypot(80, 150) * k;

      leaves.forEach((l) => {
        const c = new THREE.Box3().setFromObject(l.h).getCenter(new THREE.Vector3());
        l.dir.set(c.x, c.y).normalize();
        l.ang = Math.atan2(l.dir.y, l.dir.x);
      });
      const order = (a: number) => (Math.PI - a + 2 * Math.PI) % (2 * Math.PI);
      const sorted = [...leaves].sort((a, b) => order(a.ang) - order(b.ang));

      const ACTIVE = new THREE.Color(0x1fb257);
      const DIM = new THREE.Color(0x0f5f2d);
      const BASE = new THREE.Color(0x168a42);

      let px = 0,
        py = 0,
        rx = 0,
        ry = 0;
      const onPointer = (e: PointerEvent) => {
        px = (e.clientX / vw) * 2 - 1;
        py = (e.clientY / vh) * 2 - 1;
      };
      const onResize = () => {
        vw = innerWidth;
        vh = innerHeight;
        size = 0;
        seenVersion = -1;
      };
      const ensureSize = (s: number) => {
        const need = 32 * Math.ceil((2 * reach * s + 8) / 32);
        if (need <= size) return;
        size = need;
        renderer.setSize(size, size, false);
        canvas.style.width = canvas.style.height = `${size}px`;
        Object.assign(camera, { left: -size / 2, right: size / 2, top: size / 2, bottom: -size / 2 });
        camera.updateProjectionMatrix();
      };
      let visible = true;
      const setVisible = (on: boolean) => {
        if (on === visible) return;
        visible = on;
        canvas.style.visibility = on ? "" : "hidden";
      };
      addEventListener("pointermove", onPointer, { passive: true });
      addEventListener("resize", onResize);
      onResize();

      let target: HTMLElement | null = null,
        last: HTMLElement | null = null,
        fromS = 0,
        t = 1,
        fixed = true,
        lastTransform = "";
      const pos = { x: vw / 2, y: vh / 2, s: 0 };
      const measure = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: Math.min(r.width, r.height) * +(el.dataset.size || 1) };
      };
      const fadeOf = (el: HTMLElement) => {
        let n: HTMLElement | null = el;
        while (n && n.dataset.fade === undefined) n = n.parentElement;
        return n ? +(n.dataset.fade as string) : 1;
      };

      const pick = () => {
        if (seenVersion !== clover.version) {
          anchors = [...document.querySelectorAll<HTMLElement>("[data-clover]")];
          seenVersion = clover.version;
          const maxS = Math.max(0, ...anchors.map((a) => measure(a).s));
          if (maxS) {
            size = 0;
            ensureSize(maxS);
          }
        }
        const menuAnchor = document.getElementById("menuAnchor");
        if (clover.menuOpen) return menuAnchor;
        if (clover.closing) return null;
        let best: HTMLElement | null = null,
          bestVis = 0;
        for (const a of anchors) {
          if (a === menuAnchor || !a.isConnected || fadeOf(a) < 0.5) continue;
          const r = a.getBoundingClientRect();
          if (!r.width) continue;
          const vis = Math.min(r.bottom, vh) - Math.max(r.top, 0);
          if (vis > 0.3 * Math.min(r.height, vh) && vis > bestVis) {
            bestVis = vis;
            best = a;
          }
        }
        return best;
      };

      const frame = (time: number, deltaMs: number) => {
        const dt = Math.min(0.05, deltaMs / 1000);
        const next = pick();
        if (next !== target) {
          if (next) fromS = 0;
          target = next;
          t = 0;
        }
        if (target) {
          const m = measure(target);
          t = Math.min(1, t + dt / 0.9);
          Object.assign(pos, m, { s: t < 1 ? fromS + (m.s - fromS) * (1 - Math.pow(1 - t, 4)) : m.s });
          last = target;
        } else {
          pos.s += -pos.s * (1 - Math.pow(0.002, dt));
          if (last?.isConnected) {
            const m = measure(last);
            pos.x = m.x;
            pos.y = m.y;
          }
        }

        const s = pos.s * clover.intro;
        if (!(s > 2 && pos.y + s > -50 && pos.y - s < vh + 50)) {
          setVisible(false);
          return;
        }
        ensureSize(s);
        const host = target || last;
        const isFixed =
          !!host &&
          (() => {
            if (host.closest("#menu")) return true;
            const pinned = host.closest<HTMLElement>(".pin-spacer > *");
            return !!pinned && pinned.style.position === "fixed";
          })();
        if (isFixed !== fixed) {
          fixed = isFixed;
          canvas.style.position = isFixed ? "fixed" : "absolute";
        }
        const ax = pos.x + (isFixed ? 0 : scrollX);
        const ay = pos.y + (isFixed ? 0 : scrollY);
        const cx = Math.round(ax - size / 2);
        const cy = Math.round(ay - size / 2);
        const tr = `translate3d(${cx}px,${cy}px,0)`;
        if (tr !== lastTransform) {
          lastTransform = tr;
          canvas.style.transform = tr;
        }
        root.position.set(ax - cx - size / 2, size / 2 - (ay - cy), 0);
        root.scale.setScalar(s);
        setVisible(true);

        const ease1 = 1 - Math.pow(0.02, dt);
        const ease2 = 1 - Math.pow(0.015, dt);
        rx += (0.32 * py - rx) * ease1;
        ry += (0.45 * px - ry) * ease1;
        const vel = getLenis()?.velocity || 0;
        tilt.rotation.x = rx + 0.06 * Math.sin(0.6 * time) + 0.004 * vel;
        tilt.rotation.y = ry + 0.1 * Math.sin(0.45 * time);

        const leafAttr = host?.dataset.leaf;
        const leaf: Leaf =
          leafAttr === undefined || leafAttr === ""
            ? -1
            : leafAttr === "ctl"
              ? clover.active
              : leafAttr === "menu"
                ? clover.menuLeaf
                : leafAttr === "hero"
                  ? clover.heroLeaf
                  : leafAttr === "all"
                    ? "all"
                    : +leafAttr;
        const noSpin = host?.dataset.spin === "0";
        let goal = 0;
        if (typeof leaf === "number" && leaf >= 0 && !noSpin) goal = 0.62 - sorted[leaf].ang;
        if (leaf !== "all" || noSpin) {
          let d = goal - spin.rotation.z;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          spin.rotation.z += d * ease2;
        } else spin.rotation.z += 0.25 * dt;

        sorted.forEach((l, i) => {
          const on = leaf === "all" || leaf === i;
          l.lift += ((on && leaf !== "all" ? 1 : leaf === "all" ? 0.35 : 0) - l.lift) * ease2;
          l.glow += (+on - l.glow) * ease2;
          l.h.position.set(80 * l.dir.x * l.lift, -(80 * l.dir.y) * l.lift, -150 * l.lift);
          l.mat.emissiveIntensity = 0.08 + 0.3 * l.glow;
          l.mat.color.copy(typeof leaf === "number" && leaf >= 0 && !on ? DIM : on && leaf !== "all" ? ACTIVE : BASE);
        });
        renderer.render(scene, camera);
      };

      gsap.ticker.add(frame);
      cleanup = () => {
        gsap.ticker.remove(frame);
        removeEventListener("pointermove", onPointer);
        removeEventListener("resize", onResize);
        geos.forEach((g) => g.dispose());
        leaves.forEach((l) => l.mat.dispose());
        pmrem.dispose();
        renderer.dispose();
      };
    };

    // Lazy-load three.js only once the page actually has a clover anchor (or the menu opens).
    let started = false;
    const check = () => {
      if (started) return;
      if (document.querySelector("[data-clover]:not(#menuAnchor)") || clover.menuOpen) {
        started = true;
        clearInterval(timer);
        init();
      }
    };
    const timer = window.setInterval(check, 400);
    check();
    return () => {
      disposed = true;
      clearInterval(timer);
      cleanup?.();
    };
  }, []);

  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}
