"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SERVICES, type Leaf } from "@/lib/fourleaf/site";
import { clover } from "@/lib/fourleaf/clover-state";
import { $$, fontsReady, onIntro } from "@/lib/fourleaf/motion";
import { setTheme } from "./MotionEngine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NAMES = SERVICES.map((s) => s.name);

/**
 * Hero: headline + "Fig. 01" panel holding the 3D clover. On desktop the section pins for
 * 120% of the viewport while the page turns dark, the headline lines slide apart, the panel
 * shrinks to centre and two marquees scrub across.
 */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = ref.current!;
      const panel = hero.querySelector<HTMLElement>(".panel")!;
      const lines = $$("h1 .lm>span", hero);
      gsap.set(lines, { yPercent: 115 });
      const offIntro = onIntro(() => {
        gsap.to(lines, { yPercent: 0, duration: 1.2, stagger: 0.11, ease: "expo.out" });
        gsap.from(panel, { scale: 0.94, opacity: 0, duration: 1.3, ease: "expo.out", delay: 0.1 });
      });
      const spot = (e: PointerEvent) => {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${e.clientX - r.left}px`);
        panel.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      panel.addEventListener("pointermove", spot);

      const mm = gsap.matchMedia();
      fontsReady().then(() =>
        mm.add("(min-width: 761px)", () => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "+=120%",
                scrub: 1,
                pin: true,
                invalidateOnRefresh: true,
                onUpdate: (st) => {
                  const dark = st.progress > 0.12;
                  hero.classList.toggle("is-dark", dark);
                  setTheme(dark ? "dark" : "light");
                },
              },
            })
            .to(hero, { backgroundColor: "#0F1A14", duration: 0.22, ease: "power2.in" }, 0)
            .to(
              panel,
              { backgroundColor: "#0F1A14", boxShadow: "inset 0 0 0 1px #24362C", duration: 0.22, ease: "power2.in" },
              0,
            )
            .to(lines[0], { xPercent: -38, duration: 1, ease: "none" }, 0)
            .to(lines[0], { opacity: 0, duration: 0.35, ease: "power1.in" }, 0.08)
            .to(lines[1], { xPercent: 32, duration: 1, ease: "none" }, 0)
            .to(hero.querySelector("h1"), { color: "#22382b", duration: 0.25 }, 0.02)
            .to(hero.querySelector("h1 em.s"), { color: "#1f5c37", duration: 0.4 }, 0.15)
            .to(
              panel,
              {
                x: () => innerWidth / 2 - (panel.parentElement!.offsetLeft + panel.offsetLeft + panel.offsetWidth / 2),
                y: () => 0.56 * innerHeight - (panel.offsetTop + panel.offsetHeight / 2),
                scale: () => Math.min(0.56, (0.46 * innerWidth) / panel.offsetWidth),
                borderRadius: 28,
                duration: 0.8,
                ease: "power2.inOut",
              },
              0.05,
            )
            .to(hero.querySelectorAll(".panel .hint, .p-cap, .legend"), { opacity: 0, duration: 0.15 }, 0.03)
            .add(() => {
              clover.heroLeaf = -1;
            }, 0.02)
            .to(hero.querySelectorAll(".hero-marq"), { opacity: 1, duration: 0.3, stagger: 0.06 }, 0.2)
            .fromTo(hero.querySelector(".hero-marq.m1 .track"), { xPercent: 0 }, { xPercent: -24, duration: 1, ease: "none" }, 0)
            .fromTo(hero.querySelector(".hero-marq.m2 .track"), { xPercent: -24 }, { xPercent: 0, duration: 1, ease: "none" }, 0);
        }),
      );
      return () => {
        offIntro();
        mm.revert();
        panel.removeEventListener("pointermove", spot);
        clover.heroLeaf = -1;
      };
    },
    { scope: ref },
  );

  const hover = (leaf: Leaf) => () => {
    clover.heroLeaf = leaf;
  };

  return (
    <section id="hero" ref={ref}>
      <div className="hero-marq m1" aria-hidden="true">
        <span className="track">
          {[...NAMES, ...NAMES].map((n, i) => (
            <span key={i}>
              {n}
              <i>✦</i>
            </span>
          ))}
        </span>
      </div>
      <div className="hero-marq m2" aria-hidden="true">
        <span className="track">
          found · chosen · remembered · grown · found · chosen · remembered · grown · found · chosen · remembered ·
          grown ·{" "}
        </span>
      </div>
      <div className="wrap">
        <h1 className="d1">
          <span className="lm">
            <span>Your digital</span>
          </span>
          <span className="lm">
            <span className="in2">
              <em className="s">growth</em> partner.
            </span>
          </span>
        </h1>
        <div className="panel">
          <div className="spot" />
          <span className="reg p-tl" />
          <span className="reg p-tr" />
          <span className="reg p-bl" />
          <span className="reg p-br" />
          <span className="hint mono">Scroll to explore ↓</span>
          <div className="p-cap">
            <span className="mono">Fig. 01 · The FourLeaf model</span>
            <p>Four leaves, one partner. Six services, planned together to grow your business.</p>
          </div>
          <div className="diagram">
            <div className="anchor" data-clover="true" data-leaf="hero" data-spin="0" data-size="1" />
          </div>
          <ul className="legend">
            {SERVICES.map((s) => (
              <li key={s.href} onPointerEnter={hover(s.leaf)} onPointerLeave={hover(-1)}>
                <Link href={s.href}>
                  <span>
                    <b>{s.n}</b>
                    {s.name}
                  </span>
                  <i>→</i>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
