"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { LogoMark, WhatsAppIcon } from "./CloverMark";
import { MENU, NAV, SERVICES, SITE, WA_LINK, type Leaf } from "@/lib/fourleaf/site";
import { clover } from "@/lib/fourleaf/clover-state";
import { $$, canHover, getLenis, magnetic } from "@/lib/fourleaf/motion";

export function Header() {
  const pathname = usePathname();
  const current =
    pathname === "/"
      ? "home"
      : SERVICES.some((s) => s.href === pathname)
        ? "services"
        : (NAV.find((n) => n.href !== "/" && pathname.startsWith(n.href))?.key ??
          (pathname.startsWith("/contact") ? "contact" : ""));

  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const hdr = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const cta = useRef<HTMLAnchorElement>(null);

  // Collapse on scroll + invert colours over dark sections.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = hdr.current;
      if (!el) return;
      el.classList.toggle("collapsed", scrollY > (pathname === "/" ? 60 : 120));
      const body = document.body;
      let dark =
        body.classList.contains("menu-open") ||
        (body.dataset.theme !== undefined && body.classList.contains("theme-dark"));
      if (!dark)
        for (const s of $$(".dark,.is-dark")) {
          const r = s.getBoundingClientRect();
          if (r.top <= 44 && r.bottom >= 44) {
            dark = true;
            break;
          }
        }
      el.classList.toggle("on-dark", dark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    const t = setTimeout(update, 60);
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [pathname, open]);

  const close = useCallback((instant = false) => {
    const el = menu.current;
    if (!el || !document.body.classList.contains("menu-open")) return;
    setOpen(false);
    clover.menuOpen = false;
    clover.closing = true;
    tl.current?.kill();
    tl.current = gsap
      .timeline({
        onComplete: () => {
          document.body.classList.remove("menu-open");
          gsap.set(el, { visibility: "hidden" });
          clover.closing = false;
        },
      })
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: instant ? 0.01 : 0.7, ease: "power4.inOut" });
    getLenis()?.start();
  }, []);

  const openMenu = useCallback(() => {
    const el = menu.current;
    if (!el) return;
    setOpen(true);
    document.body.classList.add("menu-open");
    clover.menuOpen = true;
    getLenis()?.stop();
    tl.current?.kill();
    tl.current = gsap
      .timeline()
      .set(el, { visibility: "visible" })
      .fromTo(
        el,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "power4.inOut" },
      )
      .fromTo(
        $$("nav .lm>span", el),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" },
        "-=.35",
      )
      .fromTo($$(".m-bottom", el), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, "-=.6");
  }, []);

  useEffect(() => {
    close(true);
  }, [pathname, close]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (!cta.current || !canHover()) return;
    return magnetic(cta.current);
  }, []);

  const hoverLeaf = (leaf: Leaf) => () => {
    clover.menuLeaf = leaf;
  };

  return (
    <>
      <header className="hdr" ref={hdr}>
        <Link className="brand" href="/" aria-label="FourLeaf home">
          <span className="ic">
            <LogoMark />
          </span>
          <span className="wm">FourLeaf</span>
        </Link>
        <nav className="links" aria-label="Main">
          {NAV.map((n) =>
            n.key === "services" ? (
              <div className="dd" key={n.key}>
                <Link href={n.href} className={current === n.key ? "cur" : ""} aria-haspopup="true">
                  <span>{n.label}</span>
                  <span aria-hidden="true">{n.label}</span>
                  <i className="car" aria-hidden="true" />
                </Link>
                <div className="ddm">
                  {SERVICES.map((s) => (
                    <Link href={s.href} key={s.key}>
                      <span>{s.name}</span>
                      <span className="mono">{s.n}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={n.key} href={n.href} className={current === n.key ? "cur" : ""}>
                <span>{n.label}</span>
                <span aria-hidden="true">{n.label}</span>
              </Link>
            ),
          )}
        </nav>
        <div className="hdr-right">
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => (open ? close() : openMenu())}
          >
            <span>Menu</span>
            <span className="burger">
              <i />
              <i />
            </span>
          </button>
          <Link ref={cta} className="pill solid sm" href="/contact" data-cur="cta">
            <span className="arr">→</span>Let&apos;s talk<span className="dot" />
          </Link>
        </div>
      </header>

      <div id="menu" ref={menu} aria-hidden={!open}>
        <div className="m-mark">
          <div className="anchor" id="menuAnchor" data-clover="true" data-leaf="menu" data-size="1" />
        </div>
        <nav aria-label="Menu">
          {MENU.map((m, i) => (
            <div key={m.key}>
              <div className="mrow">
                <Link href={m.href} className={current === m.key ? "cur" : ""} onPointerEnter={hoverLeaf(m.leaf)}>
                  <span className="lm">
                    <span>
                      <span className="n">0{i + 1}</span> <span className="t">{m.label}</span>
                    </span>
                  </span>
                </Link>
                {m.key === "services" && (
                  <button
                    className={`exp${subOpen ? " open" : ""}`}
                    aria-expanded={subOpen}
                    aria-label="Show all services"
                    onClick={() => setSubOpen(!subOpen)}
                  >
                    <i />
                  </button>
                )}
              </div>
              {m.key === "services" && (
                <div className={`msub${subOpen ? " open" : ""}`}>
                  <div>
                    {SERVICES.map((s) => (
                      <Link key={s.key} href={s.href} onPointerEnter={hoverLeaf(s.leaf)}>
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="m-bottom">
          <div className="info">
            <span className="mono">Office</span>
            {SITE.city} · Working across India
          </div>
          <div className="pills">
            <a className="pill green" href={WA_LINK} target="_blank" rel="noopener" data-cur="cta">
              <WhatsAppIcon size={18} /> WhatsApp<span className="dot" />
            </a>
            <a className="pill" href={`mailto:${SITE.email}`}>
              {SITE.email}
              <span className="dot" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
