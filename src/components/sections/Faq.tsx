"use client";

import { useState } from "react";
import { faqs } from "@/data/fixture";

export function Faq() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <section className="sec alt" id="faq" aria-labelledby="qh">
      <div className="wrap faqg">
        <div className="rv"><h2 className="t" id="qh">Questions, <span className="acc">answered.</span></h2></div>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <div className="qa" key={q}>
              <h3 style={{ margin: 0 }}>
                <button type="button" id={`q${i}`} aria-expanded={open.has(i)} aria-controls={`a${i}`} onClick={() => toggle(i)}>
                  {q}
                  <span className="pm" aria-hidden="true" />
                </button>
              </h3>
              <div className="ans" id={`a${i}`} role="region" aria-labelledby={`q${i}`}>
                <div><p>{a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
