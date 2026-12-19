"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { refreshCloverAnchors } from "@/lib/fourleaf/clover-state";
import {
  $,
  $$,
  canHover,
  fontsReady,
  getLenis,
  isPhone,
  magnetic,
  odometer,
  onIntro,
  prefersReduced,
  scramble,
  splitLines,
  words,
} from "@/lib/fourleaf/motion";

gsap.registerPlugin(ScrollTrigger);

const scoped = (sel: string) =>
  ["main", "footer.foot"].map((root) => `${root} ${sel}`).join(",");

/** Switch the page tone (light/dark) — fades the #tone overlay. */
export function setTheme(theme: "light" | "dark", animate = true) {
  const body = document.body;
  if (body.dataset.theme === theme) return;
  body.dataset.theme = theme;
  body.classList.toggle("theme-dark", theme === "dark");
  if (animate)
    gsap.to("#tone", { opacity: theme === "dark" ? 1 : 0, duration: 0.8, ease: "power2.out", overwrite: "auto" });
}

const SECTIONS: [string, string][] = [
  ["hero", "Intro"],
  ["statement", "Why us"],
  ["svc", "Services"],
  ["process", "Process"],
  ["list", "Leaves"],
  ["proof", "Proof"],
  ["faq", "Questions"],
];

/** Page flow: light/dark tone crossfades, section fades, ghost numerals and the side "stem" nav. */
function pageFlow(pathname: string) {
  const sections = $$("main > section, footer.foot");
  const tone = (el: Element) => (el.classList.contains("dark") ? "dark" : "light");
  const undo: (() => void)[] = [];

  if (isPhone()) {
    sections.forEach((el, i) => {
      if (el.id === "hero" || el.tagName === "FOOTER") return;
      el.classList.add("mflow");
      const prev = sections[i - 1];
      if (prev && tone(prev) !== tone(el)) el.classList.add("seam");
      undo.push(() => el.classList.remove("mflow", "seam"));
    });
    return () => undo.forEach((f) => f());
  }

  document.body.dataset.theme = "light";
  const line = (i: number) => (i === 1 && sections[0]?.id !== "hero" ? 30 : 55);

  sections.forEach((el, i) => {
    if (el.id === "hero") return;
    const t = tone(el);
    el.classList.add("flow");
    undo.push(() => el.classList.remove("flow"));
    ScrollTrigger.create({
      trigger: el,
      start: `top ${line(i)}%`,
      end: `bottom ${sections[i + 1] ? line(i + 1) : 55}%`,
      onToggle: (st) => st.isActive && setTheme(t, false),
    });
    const next = sections[i + 1];
    if (next && tone(next) !== t) {
      const l = line(i + 1);
      gsap.fromTo(
        "#tone",
        { opacity: t === "dark" ? 1 : 0 },
        {
          opacity: t !== "dark" ? 1 : 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: next, start: `top ${l + 25}%`, end: `top ${l - 15}%`, scrub: true },
        },
      );
      const inner =
        el.querySelector<HTMLElement>(":scope > .stage") || el.querySelector<HTMLElement>(":scope > .wrap") || el;
      inner.dataset.fade = "1";
      gsap.fromTo(
        inner,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: next,
            start: i === 0 ? "top 44%" : "top 68%",
            end: i === 0 ? "top 26%" : "top 50%",
            scrub: true,
            onUpdate: (st) => {
              inner.dataset.fade = String(1 - st.progress);
            },
          },
        },
      );
      undo.push(() => {
        delete inner.dataset.fade;
      });
    }
  });

  // Big parallax numerals behind numbered section heads ("02 · How we work" → 02).
  $$(".sec-head").forEach((head) => {
    const m = ($(".mono", head)?.textContent || "").match(/^(\d\d)/);
    if (!m) return;
    const ghost = document.createElement("span");
    ghost.className = "ghost";
    ghost.textContent = m[1];
    ghost.setAttribute("aria-hidden", "true");
    head.appendChild(ghost);
    gsap.fromTo(
      ghost,
      { yPercent: 25 },
      {
        yPercent: -25,
        ease: "none",
        scrollTrigger: { trigger: head, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
    undo.push(() => ghost.remove());
  });

  if (pathname === "/") {
    const items = SECTIONS.filter(([id]) => document.getElementById(id));
    const nav = document.createElement("nav");
    nav.className = "stem";
    nav.setAttribute("aria-label", "Page sections");
    nav.innerHTML =
      '<span class="track"></span><span class="fill"></span>' +
      items.map(([id, label]) => `<a href="#${id}" data-id="${id}"><span>${label}</span></a>`).join("");
    document.body.appendChild(nav);
    const links = $$<HTMLAnchorElement>("a", nav);
    links.forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(a.dataset.id!)!;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(target, { duration: 1.6 });
        else target.scrollIntoView({ behavior: "smooth" });
      }),
    );
    items.forEach(([id], i) =>
      ScrollTrigger.create({
        trigger: "#" + id,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (st) => {
          if (st.isActive) links.forEach((a, j) => a.classList.toggle("on", j === i));
        },
      }),
    );
    gsap.to($(".fill", nav), {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true },
    });
    const off = onIntro(() => setTimeout(() => nav.classList.add("show"), 900));
    undo.push(() => {
      off();
      nav.remove();
    });
  }

  return () => undo.forEach((f) => f());
}

export function MotionEngine() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let ctx: gsap.Context | undefined;
    const undo: (() => void)[] = [];

    fontsReady().then(() => {
      if (cancelled) return;
      const reduced = prefersReduced();
      ctx = gsap.context(() => {
        // Line-mask reveals.
        $$(scoped("[data-split]")).forEach((el) => {
          const lines = splitLines(el);
          if (el.dataset.split === "intro") {
            gsap.set(lines, { yPercent: 115 });
            undo.push(
              onIntro(() =>
                gsap.to(lines, { yPercent: 0, duration: 1.15, stagger: 0.1, ease: "expo.out", delay: 0.05 }),
              ),
            );
            return;
          }
          gsap.fromTo(
            lines,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 1.1,
              stagger: 0.09,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%" },
            },
          );
        });

        $$(scoped("[data-up]")).forEach((el) =>
          gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }),
        );
        $$(scoped("[data-up-group]")).forEach((el) =>
          gsap.from(el.children, {
            y: 34,
            opacity: 0,
            duration: 0.95,
            stagger: 0.07,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }),
        );
        $$(scoped("[data-scramble]")).forEach((el) =>
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () => {
              if (!reduced) scramble(el);
            },
          }),
        );
        $$(scoped("[data-words]")).forEach((el) => {
          const ws = el.querySelector(".w") ? $$(".w", el) : words(el);
          gsap.to(ws, {
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 80%", end: "center 52%", scrub: true },
          });
        });
        $$(scoped(".odo")).forEach((el) => {
          const play = odometer(el);
          ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
        });
        $$(scoped(".cbar i")).forEach((el) =>
          gsap.from(el, { scaleX: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } }),
        );

        // Infinite marquees that speed up with scroll velocity.
        $$(scoped(".mq")).forEach((el) => {
          if (!el.dataset.doubled) {
            el.append(...[...el.children].map((c) => c.cloneNode(true)));
            el.dataset.doubled = "1";
          }
          const tween = gsap.to(el, {
            xPercent: -50,
            duration: 38,
            ease: "none",
            repeat: -1,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              toggleActions: "resume pause resume pause",
            },
          });
          const boost = () => {
            if (!tween.paused()) tween.timeScale(1 + Math.min(0.08 * Math.abs(getLenis()?.velocity || 0), 4));
          };
          gsap.ticker.add(boost);
          undo.push(() => gsap.ticker.remove(boost));
        });

        if (canHover()) {
          $$(scoped(".tilt")).forEach((el) => {
            const rx = gsap.quickTo(el, "rotationX", { duration: 0.8, ease: "power3.out" });
            const ry = gsap.quickTo(el, "rotationY", { duration: 0.8, ease: "power3.out" });
            gsap.set(el, { transformPerspective: 1200 });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              ry(((e.clientX - r.left) / r.width - 0.5) * 7);
              rx(-(6 * ((e.clientY - r.top) / r.height - 0.5)));
            };
            const leave = () => {
              rx(0);
              ry(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            undo.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });
          $$(scoped("[data-magnetic]")).forEach((el) => undo.push(magnetic(el)));
        }

        // "How we work": growing stem line + popping knots.
        const steps = $(".steps");
        if (steps) {
          const phone = isPhone();
          gsap.to(".growline", {
            [phone ? "scaleY" : "scaleX"]: 1,
            ease: "none",
            scrollTrigger: { trigger: steps, start: "top 75%", end: "bottom 55%", scrub: true },
          });
          $$(".step").forEach((step) =>
            gsap.to($(".knot", step), {
              scale: 1,
              duration: 0.5,
              ease: "back.out(3)",
              scrollTrigger: { trigger: step, start: "top 72%", toggleActions: "play none none reverse" },
            }),
          );
          gsap.from(".step > *:not(.knot)", {
            y: 24,
            opacity: 0,
            duration: 0.9,
            stagger: 0.04,
            ease: "expo.out",
            scrollTrigger: { trigger: steps, start: "top 80%" },
          });
        }

        undo.push(pageFlow(pathname));
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      refreshCloverAnchors();
    });

    return () => {
      cancelled = true;
      undo.forEach((f) => f());
      ctx?.revert();
      const body = document.body;
      delete body.dataset.theme;
      body.classList.remove("theme-dark");
      gsap.set("#tone", { opacity: 0 });
    };
  }, [pathname]);

  return null;
}
