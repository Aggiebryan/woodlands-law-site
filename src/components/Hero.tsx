import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { streetAddress } from "@/data/office";

export default function Hero() {
  return (
    <section className="wl-hero" aria-labelledby="firm">
      <img className="wl-photo" src="/2027/waterway-twilight.webp" alt="" width="1920" height="1080" fetchPriority="high" />
      <div className="wl-wrap">
        <div className="wl-hero-copy">
          <p className="wl-place">Woodlands Law, The Woodlands, Texas</p>
          <h1 id="firm">Rooted in justice</h1>
          <p className="wl-lede">
            We represent people and businesses across Texas when an insurer denies a claim, a seller misleads, or
            someone’s carelessness causes an injury. We also write estate plans and form businesses.
          </p>
          <div className="wl-actions">
            <Link className="wl-button" to="/schedule">Request a consultation<ArrowRight aria-hidden="true" /></Link>
            <a className="wl-call" href="tel:+18326260116"><Phone aria-hidden="true" />(832) 626-0116</a>
          </div>
        </div>
      </div>
      <div className="wl-hero-foot">
        <div className="wl-wrap">
          <a href="#practice-areas">Six practice areas, listed below</a>
          <span>{streetAddress}, The Woodlands, TX 77380</span>
        </div>
      </div>
    </section>
  );
}
