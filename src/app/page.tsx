import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/sites/fourleaf/HomeHero";
import { ServicesPin } from "@/components/sites/fourleaf/ServicesPin";
import { Faq } from "@/components/sites/fourleaf/Faq";
import { ROW_VIZ } from "@/components/sites/fourleaf/RowViz";

const STEPS: [string, string][] = [
  ["Audit", "We study your site, rankings, competitors and numbers. Free, and explained in plain language."],
  ["Strategy", "A clear plan: which channels, what budget, what to expect and by when."],
  [
    "Execution",
    "Our team runs it day to day: campaigns, content, shoots, pages and fixes, with weekly updates on WhatsApp.",
  ],
  ["Reporting", "One honest monthly report: what moved, what didn't, and what happens next."],
];

const ROWS: { href: string; a: string; b: string }[] = [
  { href: "/performance-marketing", a: "Performance", b: "marketing" },
  { href: "/local-seo", a: "Local", b: "& Google Business" },
  { href: "/social-media", a: "Social", b: "media & content creation" },
  { href: "/influencer-marketing", a: "Influencers", b: "& events" },
  { href: "/web-development", a: "Web", b: "development" },
  { href: "/branding", a: "Digital", b: "branding" },
];

const STATS: { to: string; suffix?: string; k: string; src: string }[] = [
  { to: "2,804", k: "WhatsApp enquiries from one restaurant's Meta ads", src: "Saladose · Meta Ads" },
  { to: "1,162", suffix: "%", k: "More chat clicks on a Google profile, year on year", src: "Saladose · Google Business Profile" },
  { to: "522", k: "Direction requests to one business in six months", src: "Glacier Infospace · Google Business Profile" },
  { to: "9", suffix: "+", k: "Brands grown since April 2024", src: "Across India" },
];

const TOOLS = [
  "Meta Ads Manager",
  "Google Ads",
  "Google Business Profile",
  "GA4",
  "Search Console",
  "Meta Business Suite",
  "Canva Pro",
  "Premiere Pro",
  "CapCut",
  "Next.js",
];

const FAQ: [string, string][] = [
  [
    "Who actually works on my account?",
    "A dedicated team of ad specialists, content creators, designers and developers, with one account manager as your single point of contact and the founder involved in every plan.",
  ],
  [
    "How much does it cost?",
    "Every business is different, so every plan is too. We start with a free audit and a short call, then recommend a scope that fits your goals and budget.",
  ],
  [
    "Do you lock me into a long contract?",
    "No. After the initial setup we work month to month. We'd rather keep you with results than with paperwork.",
  ],
  [
    "Which industries do you work with?",
    "Real estate, restaurants and hospitality, retail and fashion, food, healthcare, education, events, industrial and B2B, and finance. Clients so far range from Ahmedabad and across Gujarat to Jaipur.",
  ],
  [
    "How will I know it's working?",
    "Updates on WhatsApp, usually the same day you ask, and one clear monthly report with the numbers that matter: calls, chats, leads and direction requests.",
  ],
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <section id="statement" className="dark">
        <div className="wrap grid">
          <span className="mono" data-scramble="true">
            Why it works
          </span>
          <p data-words="true">
            Most agencies sell you one service and leave the rest to luck. Here, your ads, local search, content and
            website are planned together, by one team you can reach on WhatsApp.
          </p>
          <div className="sig">
            <span className="av">
              <Image alt="" src="/sites/fourleaf/images/founder.webp" width={46} height={46} />
            </span>
            <span>
              Tanay Panchal, Founder<span className="mono">Ahmedabad · since April 2024</span>
            </span>
          </div>
        </div>
      </section>

      <ServicesPin />

      <section className="sec" id="process">
        <div className="wrap">
          <div className="grid sec-head">
            <span className="mono" data-scramble="true">
              02 · How we work
            </span>
            <h2 className="d2" data-split="true">
              Four steps. <em className="s">Zero</em> guesswork.
            </h2>
          </div>
          <div className="steps">
            <span className="growline" />
            {STEPS.map(([title, body], i) => (
              <div className="step" key={title}>
                <span className="knot" />
                <span className="mono">Step 0{i + 1}</span>
                <h4 className="d4">{title}</h4>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="list" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid sec-head">
            <span className="mono" data-scramble="true">
              03 · Services
            </span>
            <h2 className="d2" data-split="true">
              Pick a <em className="s">leaf</em>.
            </h2>
          </div>
          <div className="rows" data-up-group="true">
            {ROWS.map((r, i) => (
              <Link className="row" href={r.href} key={r.href}>
                <span className="mono">0{i + 1}</span>
                <h3>
                  {r.a}{" "}
                  <span className="viz" aria-hidden="true">
                    {ROW_VIZ[i]}
                  </span>
                  <em className="s">{r.b}</em>
                </h3>
                <span className="go" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="sec dark">
        <div className="wrap">
          <div className="grid sec-head">
            <span className="mono" data-scramble="true">
              04 · Proof
            </span>
            <h2 className="d2" data-split="true">
              Results, <em className="s">not</em> promises.
            </h2>
          </div>
          <div className="stats" data-up-group="true">
            {STATS.map((s) => (
              <div className="stat" key={s.k}>
                <div className="v">
                  <span className="odo" data-to={s.to}>
                    {s.to}
                  </span>
                  {s.suffix && <em>{s.suffix}</em>}
                </div>
                <p className="k">{s.k}</p>
                <p className="src mono">{s.src}</p>
              </div>
            ))}
          </div>
          <div className="grid feature">
            <div className="ct mono">
              <span>Featured case</span>
              <span>01 / 04</span>
            </div>
            <Link className="frame tilt" data-cur="view" aria-label="View featured case study" href="/portfolio">
              <div className="bg" />
              <div className="fhead">
                2,804
                <br />
                WhatsApp <em className="s">chats</em>.
              </div>
              <div className="fshot">
                <Image
                  alt="Saladose Meta Ads Manager: 2,804 WhatsApp conversations from 6 ads"
                  src="/sites/fourleaf/images/work/saladose-meta.webp"
                  width={1272}
                  height={395}
                  sizes="(max-width: 760px) 90vw, 60vw"
                />
              </div>
            </Link>
            <div className="side mono">
              Meta Ads
              <br />+ Google Profile
              <br />
              <br />
              Since 2025
            </div>
            <div className="cb mono">
              <span>Saladose · Ahmedabad</span>
              <Link className="ulink" href="/portfolio">
                View all work →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="tools">
        <p className="mono" data-scramble="true">
          Platforms we work in every day
        </p>
        <div className="mq" aria-label={TOOLS.join(", ")}>
          {TOOLS.map((t) => (
            <span key={t}>
              {t}
              <i>✦</i>
            </span>
          ))}
        </div>
      </section>

      <section className="sec" id="faq" style={{ paddingTop: "clamp(40px,8vh,90px)" }}>
        <div className="wrap">
          <div className="grid sec-head">
            <span className="mono" data-scramble="true">
              05 · Questions
            </span>
            <h2 className="d2" data-split="true">
              Straight <em className="s">answers</em>.
            </h2>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>
    </>
  );
}
