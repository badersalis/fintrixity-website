import { Plug, ScanLine, Split } from "lucide-react";

const steps = [
  { Icon: Plug, title: "Connect", text: "Link banks, cards and billing tools with read-only access. Nothing moves without you.", when: "Right now" },
  { Icon: ScanLine, title: "Understand", text: "Spend is categorised, and burn and runway are calculated for you, in every currency you hold.", when: "In about 5 minutes" },
  { Icon: Split, title: "Decide", text: "Model a hire or a cut and watch runway move before you commit to it.", when: "Every Monday" },
];

export function HowItWorks() {
  return (
    <section className="sec alt" aria-labelledby="hh">
      <div className="wrap">
        <div className="sh rv">
          <h2 className="t" id="hh">From scattered accounts to one clear view.</h2>
          <p>Setup takes minutes, and the first insight lands the same day.</p>
        </div>
        <div className="steps">
          {steps.map(({ Icon, ...s }, i) => (
            <div key={s.title} className="step rv" style={{ "--rd": `${i * 0.08}s` } as React.CSSProperties}>
              <span className="si"><Icon strokeWidth={1.6} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="when">{s.when}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
