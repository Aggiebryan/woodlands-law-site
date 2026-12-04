import { Link } from "react-router-dom";
const Hero = () => (
  <section className="home-hero">
    <div className="container mx-auto px-4 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
      <div className="py-6 lg:py-12">
        <p className="eyebrow text-[#D6BA8F]">Woodlands Law · The Woodlands, Texas</p>
        <h1 className="text-4xl sm:text-5xl xl:text-6xl text-white mb-6">Civil litigation attorneys in The Woodlands</h1>
        <p className="text-lg sm:text-xl text-white/90 max-w-xl mb-7">We represent individuals and businesses in contract, insurance, consumer, and other civil disputes in Montgomery and Harris counties.</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/schedule" className="btn-gold-metallic px-6 py-3">Request a Consultation</Link>
          <a href="#practice-areas" className="home-secondary px-6 py-3">Explore Practice Areas</a>
        </div>
        <p className="text-sm text-white/80 mt-4">There is no charge to submit an inquiry. Consultation fees depend on the matter.</p>
        <a href="tel:+18326260116" className="inline-block mt-5 text-white underline underline-offset-4">Call +1 (832) 626-0116</a>
      </div>
      <div className="hero-attorneys grid grid-cols-2 gap-3 sm:gap-5" aria-label="Your attorneys">
        <Link to="/team/gwendolyn-rees" className="hero-portrait"><img src="/gwen600800flag.webp" alt="Gwendolyn A. Rees, managing attorney" width="600" height="800" /><span><strong>Gwendolyn A. Rees</strong><small>Managing Attorney</small></span></Link>
        <Link to="/team/bryan-holman" className="hero-portrait"><img src="/bryanflag600800.webp" alt="Bryan C. Holman, attorney" width="600" height="800" /><span><strong>Bryan C. Holman</strong><small>Attorney</small></span></Link>
      </div>
    </div>
  </section>
);
export default Hero;
