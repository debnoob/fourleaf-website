"use client";

import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div className={`qa${open === i ? " open" : ""}`} key={q}>
          <button
            aria-expanded={open === i}
            onClick={() => {
              setOpen(open === i ? -1 : i);
              setTimeout(() => ScrollTrigger.refresh(), 650);
            }}
          >
            <span>{q}</span>
            <span className="pm" />
          </button>
          <div className="ans">
            <div>
              <p>{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
