import { BEHANCE_URL } from "@/data/fixture";
import { Brand } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <Brand style={{ margin: 0 }} />
          <nav aria-label="Footer">
            <a href="#dashboard">Product</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
        <div className="disc">
          <span>FINTRIXITY is a fictional concept. All companies, figures and prices are demo data. No real financial services.</span>
          <span>
            Designed &amp; built by <a href={BEHANCE_URL}>bader.salis</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
