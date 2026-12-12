import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import ContactPanel from "@/components/ContactPanel";
import { PracticeDirectory } from "@/components/PracticeDirectory";

const attorneys = [
  { name: "Bryan C. Holman", role: "Attorney", image: "/bryanflag600800.webp", path: "/team/bryan-holman",
    bio: "Bryan spent nearly 14 years adjusting insurance claims before practicing law. He represents clients in insurance, consumer and business disputes." },
  { name: "Gwendolyn A. Rees", role: "Managing Attorney", image: "/gwen600800flag.webp", path: "/team/gwendolyn-rees",
    bio: "Gwen represents clients in civil litigation and transactions. She previously served as staff attorney and Master/Referee in the 359th District Court in Montgomery County." },
];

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
      <section id="attorneys" className="wl-panel" aria-labelledby="attorney-heading">
        <div className="wl-wrap">
          <p className="wl-label">Attorneys</p>
          <h2 id="attorney-heading">The People Behind Your Case</h2>
          <div className="wl-profiles">
            {attorneys.map(({ name, role, image, path, bio }) => (
              <article key={path}>
                <img loading="lazy" src={image} width="600" height="800" alt={name} />
                <div>
                  <p className="wl-role">{role}</p>
                  <h3>{name}</h3>
                  <p>{bio}</p>
                  <Link className="wl-link" aria-label={`View bio of ${name}`} to={path}>View bio</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactPanel />
    </>
  );
}
