import { ArrowRight } from "lucide-react";
import { BEHANCE_URL } from "@/data/fixture";

export function GetStarted() {
  return (
    <section className="wrap" id="get-started" aria-labelledby="ch" style={{ paddingTop: "clamp(96px,12vw,160px)" }}>
      <div className="cta rv">
        <h2 className="t" id="ch">Your next decision deserves better numbers.</h2>
        <p>Bring your accounts into the light and see your runway in one view, today.</p>
        <div className="ctas">
          <button className="btn btn-p" type="button" data-open>
            Get started <ArrowRight strokeWidth={1.6} />
          </button>
          <a className="btn btn-g" href={BEHANCE_URL}>See the case study</a>
        </div>
      </div>
    </section>
  );
}
