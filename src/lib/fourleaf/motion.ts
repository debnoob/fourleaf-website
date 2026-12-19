import { gsap } from "gsap";
import type Lenis from "lenis";

export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];

let lenis: Lenis | null = null;
export const getLenis = () => lenis;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};

export const prefersReduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canHover = () => matchMedia("(hover: hover)").matches;
export const isPhone = () => matchMedia("(max-width: 760px)").matches;
export const fontsReady = (): Promise<void> =>
  typeof document !== "undefined" && document.fonts
    ? document.fonts.ready.then(() => undefined)
    : Promise.resolve();

/* ---------- intro gate: callbacks fire once the loader / curtain has cleared ---------- */
let introDone = false;
const introQueue = new Set<() => void>();
export const markIntro = () => {
  introDone = true;
  introQueue.forEach((fn) => fn());
  introQueue.clear();
};
export const resetIntro = () => {
  introDone = false;
};
export const onIntro = (fn: () => void) => {
  if (introDone) {
    fn();
    return () => {};
  }
  introQueue.add(fn);
  return () => {
    introQueue.delete(fn);
  };
};

/* ---------- text effects ---------- */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function scramble(el: HTMLElement) {
  const text = el.textContent || "";
  const o = { p: 0 };
  return gsap.to(o, {
    p: 1,
    duration: 0.9,
    ease: "power2.out",
    onUpdate() {
      const n = Math.floor(o.p * text.length);
      el.textContent =
        text.slice(0, n) +
        text.slice(n).replace(/[^\s—/·&]/g, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]);
    },
    onComplete() {
      el.textContent = text;
    },
  });
}

/** Wrap each visual line of `el` in `.lm > span` masks; returns the inner spans. */
export function splitLines(el: HTMLElement): HTMLElement[] {
  if (el.classList.contains("is-split")) return $$(".lm>span", el);
  const nodes = [...el.childNodes];
  el.innerHTML = "";
  let pendingSpace = false;
  const push = (w: HTMLElement) => {
    w.className = "wd";
    if (pendingSpace) w.dataset.sp = "1";
    pendingSpace = false;
    el.appendChild(w);
  };
  nodes.forEach((node) => {
    if (node.nodeType === 3) {
      (node.textContent || "").split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          pendingSpace = true;
          el.appendChild(document.createTextNode(" "));
        } else {
          const s = document.createElement("span");
          s.textContent = part;
          push(s);
        }
      });
    } else if (node.nodeName === "BR") {
      el.appendChild(document.createElement("br"));
    } else {
      const s = document.createElement("span");
      s.appendChild(node);
      push(s);
    }
  });
  el.classList.add("is-split");

  const lines: HTMLElement[][] = [];
  let top: number | null = null;
  $$(".wd", el).forEach((w) => {
    if (top === null || w.offsetTop - top > 6) {
      lines.push([]);
      top = w.offsetTop;
    }
    lines[lines.length - 1].push(w);
  });
  el.innerHTML = "";
  lines.forEach((line) => {
    const mask = document.createElement("span");
    mask.className = "lm";
    const inner = document.createElement("span");
    line.forEach((w, i) => {
      if (i > 0 && w.dataset.sp) inner.appendChild(document.createTextNode(" "));
      inner.appendChild(w);
    });
    mask.appendChild(inner);
    el.appendChild(mask);
  });
  return $$(".lm>span", el);
}

/** Wrap each word in `.w` spans (for scroll-scrubbed word reveals). */
export function words(el: HTMLElement) {
  const text = (el.textContent || "").trim();
  el.textContent = "";
  text.split(/\s+/).forEach((w, i) => {
    if (i) el.appendChild(document.createTextNode(" "));
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = w;
    el.appendChild(s);
  });
  return $$(".w", el);
}

/** Build rolling digit reels inside `.odo[data-to]`; returns a function that plays them. */
export function odometer(el: HTMLElement) {
  const target = String(el.dataset.to);
  el.textContent = "";
  const reels = [...target].map((ch) => {
    const d = document.createElement("span");
    d.className = "d";
    el.appendChild(d);
    if (/\d/.test(ch)) {
      const ghost = document.createElement("i");
      ghost.textContent = ch;
      const reel = document.createElement("span");
      reel.className = "reel";
      reel.dataset.n = ch;
      for (let k = 0; k < 2; k++)
        for (let n = 0; n <= 9; n++) {
          const s = document.createElement("span");
          s.textContent = String(n);
          reel.appendChild(s);
        }
      d.classList.add("n");
      d.append(ghost, reel);
      return reel;
    }
    const s = document.createElement("span");
    s.textContent = ch;
    d.appendChild(s);
    return d;
  });
  return () =>
    reels.forEach((r, i) => {
      if (!r.dataset.n) return;
      gsap.fromTo(
        r,
        { yPercent: 0 },
        {
          yPercent: -(100 * ((10 + +r.dataset.n) / 20)),
          duration: 1.8 + 0.25 * i,
          ease: "expo.out",
          delay: 0.1 * i,
        },
      );
    });
}

/** Magnetic hover (elastic follow of the pointer). Returns cleanup. */
export function magnetic(el: HTMLElement) {
  const qx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.45)" });
  const qy = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.45)" });
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    qx((e.clientX - r.left - r.width / 2) * 0.28);
    qy((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => {
    qx(0);
    qy(0);
  };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
  };
}
