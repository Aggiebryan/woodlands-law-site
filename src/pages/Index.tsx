import { Helmet } from "react-helmet-async";
import AttorneyCarousel from "@/components/AttorneyCarousel";
import Hero from "@/components/Hero";
import ContactPanel from "@/components/ContactPanel";
import { PracticeDirectory } from "@/components/PracticeDirectory";

export default function Index() {
  return (
    <>
      <Helmet><title>Civil Litigation Attorneys in The Woodlands | Woodlands Law</title><meta name="description" content="Woodlands Law represents individuals and businesses in contract, insurance, consumer, and personal injury disputes in Montgomery and Harris counties. Request a consultation." /><link rel="canonical" href="https://woodlands.law/" /></Helmet>
      <Hero />
      <section id="practice-areas" className="wl-panel" aria-labelledby="practice-heading">
        <div id="practice" className="wl-wrap">
          <p className="wl-label">Practice Areas</p>
          <h2 id="practice-heading">How We Can Help</h2>
          <p className="wl-intro">We represent individuals, families and businesses in civil disputes and help them plan for the future.</p>
          <PracticeDirectory />
        </div>
      </section>
      <AttorneyCarousel home />
      <ContactPanel />
    </>
  );
}
