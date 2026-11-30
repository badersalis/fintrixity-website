import {
  ArrowLeftRight, Bell, ChartNoAxesColumn, Flame, Hourglass, Landmark, LayoutGrid, PiggyBank, Search, Settings, TrendingUp, Wallet,
} from "lucide-react";
import { accounts, cashHistory, categories, goals, inflow, investments, transactions } from "@/data/fixture";
import { kpis, spendTotal } from "@/lib/finance";
import { currencySymbol, kpiValue, shortK, signedMonths, signedPercent, usd } from "@/lib/format";
import { Mark } from "@/components/ui/Logo";
import { CashFlowChart } from "./CashFlowChart";
import { Sparkline } from "./Sparkline";

const ic = { strokeWidth: 1.6 };

export function DashboardPreview() {
  const k = kpis();
  const cards = [
    { Icon: Landmark, label: "Cash balance", value: k.cash, kind: "usd" as const, delta: signedPercent(k.cashDelta), good: k.cashDelta >= 0, spark: [...cashHistory, k.cash / 1e6], sub: "All accounts, in USD", hot: true },
    { Icon: Flame, label: "Net burn", value: k.burn, kind: "usd" as const, delta: signedPercent(k.burnDelta), good: k.burnDelta <= 0, spark: k.net, sub: "November" },
    { Icon: Hourglass, label: "Runway", value: k.runway, kind: "months" as const, delta: signedMonths(k.runwayDelta), good: k.runwayDelta >= 0, spark: k.net.map((v) => 1 / v), sub: "At current burn" },
    { Icon: TrendingUp, label: "Net revenue (MRR)", value: k.mrr, kind: "usd" as const, delta: signedPercent(k.mrrDelta), good: k.mrrDelta >= 0, spark: inflow, sub: "Recurring, November" },
  ];
  const spend = spendTotal();
  const maxShare = Math.max(...categories.map((c) => c.share));

  return (
    <section className="wrap dash-sec" id="dashboard" aria-label="Dashboard preview">
      <p className="dash-cap">
        <span className="demo">Interactive preview · sample workspace</span>
        <span>Hover the chart · switch the period</span>
      </p>
      <div className="frame" id="frame">
        <div className="edge" aria-hidden="true" />
        <div className="app">
          <aside className="rail" aria-hidden="true">
            <span className="logo"><Mark /></span>
            <span className="ic on"><LayoutGrid {...ic} /></span>
            <span className="ic"><ChartNoAxesColumn {...ic} /></span>
            <span className="ic"><ArrowLeftRight {...ic} /></span>
            <span className="ic"><Wallet {...ic} /></span>
            <span className="ic"><PiggyBank {...ic} /></span>
            <span className="ic"><TrendingUp {...ic} /></span>
            <span className="ic" style={{ marginTop: "auto" }}><Settings {...ic} /></span>
          </aside>
          <div className="main" id="dmain">
            <div className="top">
              <h2>Overview<small>Northbeam Labs · November 2026</small></h2>
              <div className="search" aria-hidden="true"><Search {...ic} />Search<kbd>⌘K</kbd></div>
              <span className="ib" aria-hidden="true"><Bell {...ic} /></span>
              <span className="av" aria-hidden="true">MO</span>
            </div>

            <div className="kpis" role="region" aria-label="Key figures" tabIndex={0}>
              {cards.map(({ Icon, ...c }) => (
                <div key={c.label} className={`card kpi${c.hot ? " hot" : ""}`}>
                  <div className="lab"><Icon {...ic} />{c.label}</div>
                  <div className="val num" data-v={c.value} data-f={c.kind}>{kpiValue(c.value, c.kind)}</div>
                  <div className="row">
                    <div>
                      <span className={`delta ${c.good ? "up" : "dn"}`}>{c.delta}</span>
                      <div className="sub" style={{ marginTop: 6 }}>{c.sub}</div>
                    </div>
                    <Sparkline data={c.spark} color={c.hot ? "#FF5A1F" : "#8B8B94"} />
                  </div>
                </div>
              ))}
            </div>

            <div className="r2">
              <CashFlowChart />
              <div className="card">
                <div className="ch"><h3>Spend by category</h3><span className="meta">Nov · <span className="num">{usd(spend)}</span></span></div>
                <div className="bars">
                  {categories.map((c, i) => (
                    <div key={c.name} className="bar-r">
                      <span>{c.name}</span>
                      <span className="v num">{usd(Math.round((spend * c.share) / 100))}</span>
                      <span className="t"><i style={{ "--w": `${(c.share / maxShare) * 100}%`, "--c": c.color, "--d": `${i * 0.05}s` } as React.CSSProperties} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="r3">
              <div className="card txc">
                <div className="ch"><h3>Recent transactions</h3><span className="meta">Last 7 days</span></div>
                <ul className="tx">
                  {transactions.map((t) => (
                    <li key={t.name}>
                      <span className="mk" aria-hidden="true">{t.mark}</span>
                      <span><span className="nm">{t.name}</span><span className="cat">{t.category} · {t.date}</span></span>
                      <span className={`st${t.status === "Pending" ? " p" : t.status === "Failed" ? " f" : ""}`}>{t.status}</span>
                      <span className={`am num${t.amount > 0 ? " pos" : ""}`}>{t.amount > 0 ? "+" : ""}{usd(t.amount)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <div className="ch"><h3>Accounts</h3><span className="meta">Converted to USD</span></div>
                <div className="acc-l">
                  {accounts.map((a) => (
                    <div key={a.currency}><span>{a.currency} · {a.name}</span><span className="num">{currencySymbol[a.currency]}{a.balance.toLocaleString("en-US")}</span></div>
                  ))}
                </div>
                <div className="ch" style={{ margin: "4px 0 0" }}><h3>Savings goals</h3></div>
                {goals.map((g, i) => (
                  <div key={g.name} className="goal">
                    <div className="gt"><span>{g.name}</span><span className="num">{shortK(g.saved / 1000)} / {shortK(g.target / 1000)}</span></div>
                    <div className="bar-r">
                      <span className="t"><i style={{ "--w": `${(g.saved / g.target) * 100}%`, "--d": `${0.2 + i * 0.1}s`, background: i ? "var(--amber)" : "var(--grad-ember)" } as React.CSSProperties} /></span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="ch"><h3>Investments</h3><span className="meta">Idle cash</span></div>
                <p className="inv-tot num">{usd(investments.total)}</p>
                <div className="alloc" aria-hidden="true">
                  {investments.holdings.map((h) => <i key={h.name} style={{ width: `${h.share}%`, background: h.color }} />)}
                </div>
                <div className="hold">
                  {investments.holdings.map((h) => (
                    <div key={h.name}><span><b style={{ background: h.color }} />{h.name}</span><span className="num">{h.share}% · {usd((investments.total * h.share) / 100)}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
