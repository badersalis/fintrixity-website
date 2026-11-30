import { CircleAlert, Flame, Hourglass } from "lucide-react";
import { investments } from "@/data/fixture";

const css = (o: Record<string, string>) => o as React.CSSProperties;
const bars = [42, 55, 48, 63, 58, 72, 66, 81, 77, 90, 86, 100];

function ForecastViz() {
  const W = 400, H = 130;
  const a = [30, 38, 34, 46, 52, 49, 60, 66], o = [70, 68, 72, 69, 71, 70, 72, 71], f = [72, 80, 88];
  const X = (i: number) => (i / (a.length + f.length - 1)) * W;
  const Y = (v: number) => H - 8 - (v / 100) * (H - 16);
  const line = (s: number[], off = 0) => s.map((v, i) => `${X(i + off).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  const last = a[a.length - 1];
  const up = [last, ...f.map((v, i) => v + 6 + i * 4)], lo = [last, ...f.map((v, i) => v - 6 - i * 4)];
  const band = [...up.map((v, i) => `${X(a.length - 1 + i)},${Y(v)}`), ...lo.map((v, i) => `${X(a.length - 1 + i)},${Y(v)}`).reverse()].join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <polygon className="band-f" points={band} fill="#FFB347" fillOpacity=".14" />
      <polyline className="draw" pathLength={1} points={line(o)} fill="none" stroke="#5A5A63" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      <polyline className="draw" pathLength={1} points={line(a)} fill="none" stroke="#FF5A1F" strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
      <polyline className="band-f" points={line([last, ...f], a.length - 1)} fill="none" stroke="#FFB347" strokeWidth={2} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Features() {
  const maxShare = Math.max(...investments.holdings.map((h) => h.share));
  return (
    <section className="sec" id="features" aria-labelledby="fh">
      <div className="wrap">
        <div className="sh rv">
          <h2 className="t" id="fh">Every number, finally <span className="acc">in one place.</span></h2>
          <p>Analytics, cash flow, savings and investments read from the same live ledger, so the story your numbers tell is always the same one.</p>
        </div>
        <div className="bento">
          <article className="tile w rv">
            <div className="viz"><div className="vb" aria-hidden="true">{bars.map((h, i) => <i key={i} className={i < 9 ? "m" : ""} style={css({ "--h": `${h}%`, "--d": `${i * 0.04}s` })} />)}</div></div>
            <h3>Real-time analytics</h3>
            <p>Revenue, spend and margins update as transactions clear. No exports, no stale spreadsheets.</p>
          </article>
          <article className="tile w rv" style={css({ "--rd": ".08s" })}>
            <div className="viz"><ForecastViz /></div>
            <h3>Cash-flow monitoring</h3>
            <p>Track inflow against outflow and see a three-month forecast range before the month closes.</p>
          </article>
          <article className="tile rv">
            <div className="viz ringv">
              <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
                <defs><linearGradient id="gr"><stop offset="0" stopColor="#FF5A1F" /><stop offset="1" stopColor="#FFB347" /></linearGradient></defs>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#1F1F25" strokeWidth="10" />
                <circle className="arc" pathLength={1} style={css({ "--o": ".25" })} cx="60" cy="60" r="50" fill="none" stroke="url(#gr)" strokeWidth="10" strokeLinecap="round" />
                <circle className="arc" pathLength={1} style={css({ "--o": ".37" })} cx="60" cy="60" r="34" fill="none" stroke="#FFB347" strokeOpacity=".75" strokeWidth="8" strokeLinecap="round" />
              </svg>
              <dl><dt>Tax reserve</dt><dd>75%</dd><dt>Hiring fund</dt><dd>63%</dd></dl>
            </div>
            <h3>Savings insights</h3>
            <p>Set reserves for tax or hiring and watch them fill as cash comes in.</p>
          </article>
          <article className="tile rv" style={css({ "--rd": ".08s" })}>
            <div className="viz">
              <div style={{ display: "grid", gap: 14, height: "100%", alignContent: "center" }}>
                {investments.holdings.map((h, i) => (
                  <div key={h.name} className="bar-r">
                    <span>{h.name}</span><span className="v num">{h.share}%</span>
                    <span className="t" style={{ height: 10 }}><i style={css({ "--w": `${(h.share / maxShare) * 100}%`, "--c": h.color, "--d": `${i * 0.1}s` })} /></span>
                  </div>
                ))}
              </div>
            </div>
            <h3>Investment insights</h3>
            <p>See where idle cash sits and how it is allocated, in plain numbers.</p>
          </article>
          <article className="tile rv" style={css({ "--rd": ".16s" })}>
            <div className="viz chips">
              <div className="chip" style={css({ "--d": ".1s" })}><Flame strokeWidth={1.6} style={{ color: "var(--ember)" }} />Burn up 12% this week<span>2m</span></div>
              <div className="chip" style={css({ "--d": ".25s" })}><CircleAlert strokeWidth={1.6} style={{ color: "var(--neg)" }} />Payment to Quillstack failed<span>1h</span></div>
              <div className="chip" style={css({ "--d": ".4s" })}><Hourglass strokeWidth={1.6} style={{ color: "var(--amber)" }} />Runway below 15 months<span>1d</span></div>
            </div>
            <h3>Smart alerts</h3>
            <p>A nudge when burn spikes, a payment fails or runway drops below your floor.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
