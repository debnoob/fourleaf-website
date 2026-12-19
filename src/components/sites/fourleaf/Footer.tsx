import Link from "next/link";
import { SERVICES, SITE, WA_LINK } from "@/lib/fourleaf/site";
import { WhatsAppIcon } from "./CloverMark";

export function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="fcard dark">
          <span className="tab mono">Start here</span>
          <div className="glow" />
          <div className="top">
            <div>
              <h2 className="d1" data-split="true">
                Let&apos;s build something <em className="s">great</em>.
              </h2>
              <div className="ctas">
                <a className="pill green" href={WA_LINK} target="_blank" rel="noopener" data-magnetic="true" data-cur="cta">
                  <span className="arr">→</span>Chat on WhatsApp<span className="dot" />
                </a>
                <a className="pill" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                  <span className="dot" />
                </a>
              </div>
            </div>
          </div>
          <div className="fcols">
            <div>
              <span className="mono">Services</span>
              {SERVICES.map((s) => (
                <Link key={s.key} className="ulink" href={s.href}>
                  {s.name}
                </Link>
              ))}
            </div>
            <div>
              <span className="mono">Studio</span>
              <Link className="ulink" href="/about">
                About
              </Link>
              <Link className="ulink" href="/portfolio">
                Work
              </Link>
              <Link className="ulink" href="/blog">
                Insights
              </Link>
              <Link className="ulink" href="/contact">
                Contact
              </Link>
            </div>
            <div>
              <span className="mono">Talk</span>
              <a className="ulink" href={WA_LINK} target="_blank" rel="noopener">
                WhatsApp
              </a>
              <a className="ulink" href={`mailto:${SITE.email}`}>
                Email
              </a>
              <span>{SITE.phoneDisplay}</span>
            </div>
            <div>
              <span className="mono">Office</span>
              <span>{SITE.city}</span>
              <span>Working across India</span>
            </div>
          </div>
          <div className="fbase mono">
            <span className="fname">© {SITE.name}</span>
            <span>{SITE.tagline}</span>
          </div>
        </div>
      </footer>
      <a className="wa" href={WA_LINK} target="_blank" rel="noopener" data-cur="cta" aria-label="Chat on WhatsApp">
        <span className="pulse" />
        <WhatsAppIcon />
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
}
