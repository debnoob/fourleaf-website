"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SERVICES } from "@/lib/fourleaf/site";
import { clover } from "@/lib/fourleaf/clover-state";
import { $$, fontsReady, getLenis, splitLines } from "@/lib/fourleaf/motion";
import { Accent } from "./Accent";
import { HubMini } from "./HubMini";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const COUNT = SERVICES.length;

/** Pinned services scene: scroll steps through six services, rotating the 3D clover's active leaf. */
export function ServicesPin() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = ref.current!;
      const items = $$(".svc-item", section);
      const rail = $$<HTMLButtonElement>(".rail button", section);
      const strips = $$(".svc-num .strip", section);
      const mm = gsap.matchMedia();

      fontsReady().then(() => {
        items.forEach((it) => splitLines(it.querySelector("h3")!));
        mm.add("(min-width: 1px)", () => {
          const phone = innerWidth <= 760;
          let current = -1;
          const show = (idx: number) => {
            if (idx === current) return;
            current = idx;
            clover.active = SERVICES[idx].leaf;
            const num = String(idx + 1).padStart(2, "0");
            strips.forEach((s, i) => {
              s.style.transform = `translateY(-${+num[i]}em)`;
            });
            items.forEach((it, i) => {
              if (i === idx) return;
              it.classList.remove("on");
              gsap.to(it, { opacity: 0, y: -24, duration: 0.3, ease: "power2.in", overwrite: true });
            });
            const it = items[idx];
            it.classList.add("on");
            gsap.fromTo(it, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", delay: 0.12, overwrite: true });
            gsap.fromTo(
              $$(".lm>span", it),
              { yPercent: 110 },
              { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "expo.out", delay: 0.12 },
            );
            gsap.fromTo(
              $$("li", it),
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: "expo.out", delay: 0.3 },
            );
            rail.forEach((b, i) => b.classList.toggle("on", i === idx));
          };

          const st = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: () => "+=" + innerHeight * (phone ? 0.68 : 0.84) * COUNT,
            pin: section.querySelector(".stage"),
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress * COUNT;
              show(Math.min(COUNT - 1, Math.floor(p)));
              rail.forEach((b, i) => gsap.set(b.querySelector(".fill"), { scaleX: Math.max(0, Math.min(1, p - i)) }));
            },
          });
          show(0);

          const offs = rail.map((b, i) => {
            const go = () => getLenis()?.scrollTo(st.start + (st.end - st.start) * ((i + 0.5) / COUNT));
            b.addEventListener("click", go);
            return () => b.removeEventListener("click", go);
          });
          return () => {
            offs.forEach((f) => f());
            items.forEach((it) => {
              it.classList.remove("on");
              gsap.set(it, { clearProps: "all" });
            });
          };
        });
        ScrollTrigger.refresh();
      });
      return () => {
        mm.revert();
        clover.active = -1;
      };
    },
    { scope: ref },
  );

  return (
    <section id="svc" className="dark" ref={ref}>
      <div className="stage">
        <div className="svc-vis">
          <div className="orbit" />
          <div className="anchor" data-clover="true" data-leaf="ctl" data-size="0.92" />
          <span className="tag mono">
            <i />
            Active leaf
          </span>
        </div>
        <div className="svc-txt">
          <div className="svc-kick">
            <span className="svc-num" aria-hidden="true">
              {[0, 1].map((c) => (
                <span className="col" key={c}>
                  <span className="strip">
                    {DIGITS.map((d) => (
                      <i key={d}>{d}</i>
                    ))}
                  </span>
                </span>
              ))}
            </span>
            <span className="mono">/ {String(COUNT).padStart(2, "0")} · One leaf for every way you grow</span>
          </div>
          <div className="svc-stack">
            {SERVICES.map((s, i) => (
              <div className="svc-item" key={s.key}>
                <HubMini index={i} n={s.n} />
                <h3 className="d2">
                  <Accent text={s.pinTitle} />
                </h3>
                <p className="body">{s.pinBody}</p>
                <ul>
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link className="pill" href={s.href}>
                  Explore {s.short}
                  <span className="dot" />
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="rail mono">
          {SERVICES.map((s) => (
            <button key={s.key} aria-label={`Show ${s.name}`}>
              <span className="fill" />
              {s.n} {s.short}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
