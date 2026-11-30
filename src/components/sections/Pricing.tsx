"use client";

import { Check } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { plans } from "@/data/fixture";
import { yearlyMonthlyPrice } from "@/lib/finance";

/** Re-keyed on change so the new figure rolls in (CSS keyframes; disabled under reduced motion). */
function Price({ value, animate }: { value: number; animate: boolean }) {
  return <span className={`num${animate ? " rollin" : ""}`}>${value}</span>;
}

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [changed, setChanged] = useState(false);
  const choose = (y: boolean) => { setChanged(true); setYearly(y); };
  const thumb = useRef<HTMLSpanElement>(null);
  const mLabel = useRef<HTMLLabelElement>(null);
  const yLabel = useRef<HTMLLabelElement>(null);

  const place = useCallback(() => {
    const lab = (yearly ? yLabel : mLabel).current, th = thumb.current;
    if (!lab || !th) return;
    th.style.width = `${lab.offsetWidth}px`;
    th.style.transform = `translateX(${lab.offsetLeft - 4}px)`;
  }, [yearly]);
  useLayoutEffect(place, [place]);
  useEffect(() => {
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  return (
    <section className="sec" id="pricing" aria-labelledby="ph">
      <div className="wrap">
        <div className="sh rv">
          <h2 className="t" id="ph">Simple plans that <span className="acc">grow with you.</span></h2>
          <p>Start free. Upgrade when you need forecasting, more seats or more currencies.</p>
        </div>
        <div className="ptoggle rv" role="radiogroup" aria-label="Billing period">
          <span className="th" ref={thumb} aria-hidden="true" />
          <input type="radio" name="bill" id="b-m" value="m" checked={!yearly} onChange={() => choose(false)} />
          <label htmlFor="b-m" ref={mLabel}>Monthly</label>
          <input type="radio" name="bill" id="b-y" value="y" checked={yearly} onChange={() => choose(true)} />
          <label htmlFor="b-y" ref={yLabel}>Yearly <span className="save">−20%</span></label>
        </div>
        <div className="plans">
          {plans.map((p, i) => {
            const price = yearly ? yearlyMonthlyPrice(p) : p.monthly;
            return (
              <div key={p.name} className={`plan rv${p.popular ? " f" : ""}`} style={{ "--rd": `${i * 0.08}s` } as React.CSSProperties} data-plan={p.name}>
                <div className="pn">{p.name}{p.popular && <span className="pop">Most popular</span>}</div>
                <p className="pd">{p.blurb}</p>
                <div className="price"><Price key={price} value={price} animate={changed} /><small>/ month</small></div>
                <div className="bill">{!p.monthly ? "Free forever" : yearly ? `$${price * 12} billed yearly` : "Billed monthly"}</div>
                <ul>{p.features.map((f) => <li key={f}><Check strokeWidth={1.6} />{f}</li>)}</ul>
                <button className={`btn ${p.popular ? "btn-p" : "btn-g"}`} type="button" data-open>{p.cta}</button>
              </div>
            );
          })}
        </div>
        <p className="pnote"><span>Fictional pricing for a concept project. Prices in USD.</span><span>Several entities? A custom plan would fit.</span></p>
      </div>
    </section>
  );
}
