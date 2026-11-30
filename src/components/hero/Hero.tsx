import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="wrap hero" id="top" aria-labelledby="h1">
      <div className="copy">
        <span className="badge glass">
          <i />
          Concept project · fictional data
        </span>
        <h1 id="h1">
          <span className="l">
            <span>See where your</span>
          </span>{" "}
          <span className="l">
            <span style={{ "--rd": ".12s" } as React.CSSProperties}>
              money <span className="acc">moves.</span>
            </span>
          </span>
        </h1>
        <p className="lede rv" style={{ "--rd": ".35s" } as React.CSSProperties}>
          FINTRIXITY turns your accounts, cards and invoices into one live view of cash, burn and runway, so you can make the next
          decision before month-end.
        </p>
        <div className="ctas rv" style={{ "--rd": ".5s" } as React.CSSProperties}>
          <a className="btn btn-p" href="#get-started">
            Get started <ArrowRight strokeWidth={1.6} />
          </a>
          <a className="btn btn-g" href="#dashboard">
            Explore the dashboard
          </a>
        </div>
      </div>
      <div className="core" id="core" aria-hidden="true" />
    </section>
  );
}
