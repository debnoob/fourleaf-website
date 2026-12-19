"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Lagging ring cursor; takes the `data-cur` value of the hovered element as its class. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ring = ref.current;
    if (!ring || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = -100,
      y = -100,
      tx = -100,
      ty = -100;
    ring.style.transform = "translate(-100px,-100px)";
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target as Element;
      const hit = target.closest<HTMLElement>("[data-cur]");
      ring.className = hit ? hit.dataset.cur || "" : "";
      ring.textContent = hit?.dataset.cur === "view" ? "VIEW" : "";
      if (!hit && target.closest(".dark,.is-dark,#menu,.board")) ring.classList.add("on-dark");
    };
    const hide = () => ring.classList.add("hide");
    const tick = () => {
      if (Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05) return;
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      ring.style.transform = `translate(${x}px,${y}px)`;
    };
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    gsap.ticker.add(tick);
    return () => {
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      gsap.ticker.remove(tick);
    };
  }, []);
  return <div id="ring" ref={ref} aria-hidden="true" />;
}
