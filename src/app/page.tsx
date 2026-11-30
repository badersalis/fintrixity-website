import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { CoreLoader } from "@/components/hero/CoreLoader";
import { DashboardPreview } from "@/components/dashboard/DashboardPreview";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { GetStarted } from "@/components/sections/GetStarted";
import { ConceptDialog } from "@/components/sections/ConceptDialog";
import { RevealController } from "@/components/RevealController";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <div className="stage" id="stage">
          <div className="poster" aria-hidden="true" />
          <CoreLoader />
          <div className="grid-bg" aria-hidden="true" />
          <Hero />
          <DashboardPreview />
        </div>
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <GetStarted />
      </main>
      <Footer />
      <ConceptDialog />
      <RevealController />
    </>
  );
}
