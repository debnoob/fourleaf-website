"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { CloverMark } from "./CloverMark";
import { clover } from "@/lib/fourleaf/clover-state";
import { $$, canHover, getLenis, markIntro, prefersReduced, resetIntro } from "@/lib/fourleaf/motion";

function toast(msg: string) {
  const t = document.createElement("div");
  t.className = "toast";
  t.setAttribute("role", "status");
  t.textContent = msg;
  document.body.appendChild(t);
  t.getBoundingClientRect();
  t.classList.add("show");
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 800);
  }, 3500);
}

/**
 * First visit (per session): counting loader where the four leaves pop in, then the panel lifts away.
 * Later loads and internal navigations: a green curtain that covers, then reveals the page.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const navigating = useRef(false);
  const firstRender = useRef(true);

  const ready = () => {
    document.body.classList.add("ready");
    if (!clover.intro) gsap.to(clover, { intro: 1, duration: 1.6, ease: "expo.out" });
    markIntro();
  };

  const reveal = (reduced = prefersReduced()) => {
    gsap
      .timeline()
      .to("#curtain .lf", {
        scale: 0,
        rotate: 40,
        duration: reduced ? 0.01 : 0.35,
        stagger: 0.05,
        ease: "power3.in",
        transformOrigin: "50% 50%",
      })
      .to("#curtain .mono", { opacity: 0, duration: 0.2 }, 0)
      .to("#curtain", { yPercent: -112, rotate: -4, duration: reduced ? 0.01 : 0.95, ease: "power4.inOut" }, "-=.1");
    gsap.delayedCall(reduced ? 0 : 0.6, ready);
  };

  // Initial load.
  useEffect(() => {
    const reduced = prefersReduced();
    const seen = sessionStorage.getItem("fl_seen");
    sessionStorage.setItem("fl_seen", "1");
    if (seen || reduced) {
      reveal(reduced);
      return;
    }
    const loader = document.getElementById("loader")!;
    loader.style.display = "block";
    gsap.set("#curtain", { yPercent: -112 });
    const count = { v: 0 };
    const leaves = $$("#loader .lf");
    gsap.set(leaves, { scale: 0, rotate: -30, transformOrigin: "50% 50%" });
    gsap
      .timeline()
      .to(count, {
        v: 100,
        duration: 1.6,
        ease: "power2.inOut",
        onUpdate: () => {
          document.getElementById("lc")!.textContent = String(Math.round(count.v)).padStart(3, "0");
        },
      })
      .to(leaves, { scale: 1, rotate: 0, duration: 0.6, stagger: 0.36, ease: "back.out(2)" }, 0.1)
      .to("#loader .clv", { rotate: 45, scale: 1.15, duration: 0.6, ease: "power3.inOut" }, "+=.05")
      .to(loader, { yPercent: -108, rotate: -3, duration: 1.1, ease: "power4.inOut" }, "+=.05")
      .add(ready, "-=.55")
      .set(loader, { display: "none" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // After a route change: jump to top and lift the curtain.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    if (navigating.current) {
      navigating.current = false;
      reveal();
    } else markIntro();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Intercept internal link clicks to play the curtain before navigating.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (
        !a ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        a.target === "_blank" ||
        a.hasAttribute("download")
      )
        return;
      if (a.protocol === "mailto:") {
        if (canHover()) {
          const addr = decodeURIComponent(a.href.slice(7).split("?")[0]);
          const p = navigator.clipboard?.writeText(addr);
          if (p)
            p.then(
              () => toast(`Email address copied: ${addr}`),
              () => toast(`Email us at ${addr}`),
            );
          else toast(`Email us at ${addr}`);
        }
        return;
      }
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search))
        return;
      e.preventDefault();
      const dest = url.pathname + url.search + url.hash;
      navigating.current = true;
      resetIntro();
      router.prefetch(dest);
      const reduced = prefersReduced();
      gsap
        .timeline({ onComplete: () => router.push(dest, { scroll: false }) })
        .set("#curtain .lf", { scale: 0, rotate: -40, transformOrigin: "50% 50%" })
        .set("#curtain .mono", { opacity: 0 })
        .fromTo(
          "#curtain",
          { yPercent: 112, rotate: 4 },
          { yPercent: 0, rotate: 0, duration: reduced ? 0.01 : 0.75, ease: "power4.inOut" },
        )
        .to(
          "#curtain .lf",
          { scale: 1, rotate: 0, duration: reduced ? 0.01 : 0.45, stagger: 0.07, ease: "back.out(2.2)" },
          "-=.15",
        )
        .to("#curtain .mono", { opacity: 1, duration: 0.3 }, "-=.3");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <>
      <div id="loader" aria-hidden="true">
        <CloverMark outline />
        <div className="count" id="lc">
          000
        </div>
        <div className="word mono">FourLeaf Web Solutions</div>
      </div>
      <div id="curtain" aria-hidden="true">
        <CloverMark />
        <span className="mono">FourLeaf</span>
      </div>
    </>
  );
}
