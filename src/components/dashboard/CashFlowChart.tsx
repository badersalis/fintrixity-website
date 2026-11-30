"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { forecast, inflow, months, outflow } from "@/data/fixture";
import { usd } from "@/lib/format";

const PERIODS = [3, 6, 12] as const;
type Period = (typeof PERIODS)[number];

/** Cash-flow chart drawn at real pixel size, with hover tooltip and a working period switch (US-2.6b). */
export function CashFlowChart() {
  const [period, setPeriod] = useState<Period>(12);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Re-run the draw-in when the period changes.
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    const card = box.current?.closest(".card");
    if (!card) return;
    card.classList.remove("in", "done");
    const id = requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add("in")));
    return () => cancelAnimationFrame(id);
  }, [period]);

  const n = period;
  const inf = inflow.slice(-n), out = outflow.slice(-n), ms = months.slice(-n);
  const net = Math.round((inf.reduce((a, b) => a + b, 0) - out.reduce((a, b) => a + b, 0)) * 1000);
  const summary = `Cash flow over the last ${n} months: inflow rose from ${usd(inf[0] * 1000)} to ${usd(inf[n - 1] * 1000)} a month while outflow stayed near ${usd(Math.round(out[n - 1]))}k. The forecast range for the next 3 months shows inflow reaching about ${usd(forecast.inflow[2] * 1000)}.`;

  const { w: W, h: H } = size;
  let chart: React.ReactNode = null;
  let X = (i: number) => i, Y = (v: number) => v;
  if (W > 0) {
    const all = [...inf, ...out, ...forecast.outflow.map((v, i) => v + forecast.spread[i]), ...forecast.inflow.map((v, i) => v + forecast.spread[i])];
    const mx = Math.ceil(Math.max(...all) / 50) * 50;
    const ml = W < 520 ? 34 : 44, mr = 8, mt = 10, mb = 24, tot = n + 3;
    X = (i: number) => ml + (i / (tot - 1)) * (W - ml - mr);
    Y = (v: number) => mt + (1 - v / mx) * (H - mt - mb);
    const path = (a: number[], off = 0) => a.map((v, i) => `${i ? "L" : "M"}${X(i + off).toFixed(1)},${Y(v).toFixed(1)}`).join("");
    const area = `${path(inf)}L${X(n - 1).toFixed(1)},${Y(0)}L${X(0)},${Y(0)}Z`;
    const fI = [inf[n - 1], ...forecast.inflow], sp = [0, ...forecast.spread], fO = [out[n - 1], ...forecast.outflow];
    const band =
      fI.map((v, i) => `${i ? "L" : "M"}${X(n - 1 + i).toFixed(1)},${Y(v + sp[i]).toFixed(1)}`).join("") +
      fI.map((v, i) => [X(n - 1 + i), Y(v - sp[i])] as const).reverse().map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join("") + "Z";
    const labels = [...ms, ...forecast.months];
    chart = (
      <>
        <defs>
          <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FF5A1F" stopOpacity=".35" />
            <stop offset="1" stopColor="#FF5A1F" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, mx / 2, mx].map((t) => (
          <g key={t}>
            <line x1={ml} x2={W - mr} y1={Y(t)} y2={Y(t)} stroke="rgba(255,255,255,.06)" />
            <text x={ml - 8} y={Y(t) + 4} textAnchor="end">{t ? `$${t}k` : "0"}</text>
          </g>
        ))}
        <rect x={X(n - 1)} y={mt} width={X(tot - 1) - X(n - 1)} height={H - mt - mb} fill="rgba(255,179,71,.04)" />
        <path d={area} fill="url(#ga)" className="band-f" style={{ transitionDelay: ".4s" }} />
        <path className="draw" pathLength={1} d={path(out)} fill="none" stroke="#6B6B75" strokeWidth={2} />
        <path className="draw" pathLength={1} d={path(inf)} fill="none" stroke="#FF5A1F" strokeWidth={2.5} strokeLinejoin="round" />
        <path className="band-f" d={band} fill="#FFB347" fillOpacity=".16" />
        <path className="band-f" d={path(fI, n - 1)} fill="none" stroke="#FFB347" strokeWidth={2} strokeDasharray="4 5" />
        <path className="band-f" d={path(fO, n - 1)} fill="none" stroke="#6B6B75" strokeWidth={2} strokeDasharray="4 5" />
        {labels.map((m, i) =>
          W < 520 && i % 2 && i !== tot - 1 ? null : (
            <text key={`${m}${i}`} x={X(i)} y={H - 6} textAnchor="middle" fill={i >= n ? "#FFB347" : undefined}>{m}</text>
          ),
        )}
        {hover !== null && (
          <>
            <line x1={X(hover)} x2={X(hover)} y1={mt} y2={H - mb} stroke="rgba(255,255,255,.25)" />
            <circle cx={X(hover)} cy={Y(inf[hover])} r={5} fill="#0E0E11" stroke="#FF5A1F" strokeWidth={2.5} />
          </>
        )}
      </>
    );
  }

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!W) return;
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
    const i = Math.round((x - X(0)) / (X(1) - X(0)));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };

  return (
    <div className="card">
      <div className="ch">
        <h3>Cash flow</h3>
        <span className="meta">Net {usd(net)} · {n}M</span>
        <div className="seg" role="group" aria-label="Chart period">
          {PERIODS.map((p) => (
            <button key={p} type="button" aria-pressed={p === period} onClick={() => { setHover(null); setPeriod(p); }}>
              {p}M
            </button>
          ))}
        </div>
      </div>
      <div className="legend">
        <span><i style={{ background: "var(--ember)" }} />Inflow</span>
        <span><i style={{ background: "#6B6B75" }} />Outflow</span>
        <span><i style={{ background: "var(--amber)", opacity: 0.6 }} />Forecast range</span>
      </div>
      <div className="fig" ref={box} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        <svg role="img" aria-label={summary} key={period}>{chart}</svg>
        {hover !== null && W > 0 && (
          <div className="tip" style={{ left: X(hover), top: Y(inf[hover]), opacity: 1 }}>
            <span style={{ color: "var(--subtle)" }}>{ms[hover]} {hover === n - 1 || ms[hover] !== "Dec" ? 2026 : 2025}</span>
            <b>In {usd(inf[hover] * 1000)}</b>
            <span style={{ color: "var(--muted)" }}>Out {usd(out[hover] * 1000)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
