import { Link } from "react-router-dom";

export const attorneys = [
  {
    name: "Gwendolyn A. Rees", role: "Managing Attorney", image: "/2027/gwendolyn-rees-portrait.webp", path: "/team/gwendolyn-rees",
    bio: "Gwen represents clients in civil litigation and transactions. She previously served as staff attorney and Master/Referee in the 359th District Court in Montgomery County.",
  },
  {
    name: "Bryan C. Holman", role: "Attorney", image: "/2027/bryan-holman-portrait.webp", path: "/team/bryan-holman",
    bio: "Bryan spent nearly 14 years adjusting insurance claims before practicing law. He represents clients in insurance, consumer and business disputes.",
  },
  {
    name: "Bonny M. Creed", role: "Attorney", image: "/2027/bonny-creed-portrait.webp", path: "/team/bonny-creed",
    bio: "Bonny is an Army combat veteran and former Killeen police officer. She represents clients in personal injury, DTPA and estate matters.",
  },
];

export default function AttorneyGrid({ home = false }: { home?: boolean }) {
  return (
    <section className="wl-panel" id="attorneys" aria-labelledby="attorney-heading">
      <div className="wl-wrap">
        {home && <p className="wl-label">Attorneys</p>}
        <div className="wl-section-heading">
          <h2 id="attorney-heading">{home ? "Your Legal Team" : "Attorneys"}</h2>
          {home && <Link className="wl-link" to="/our-team">All attorneys &amp; staff</Link>}
        </div>
        <div id="attorney-list" className="wl-profiles">
          {attorneys.map(({ name, role, image, path, bio }) => (
            <article key={path}>
              <img loading="lazy" src={image} width="600" height="800" alt={name} />
              <div>
                <p className="wl-role">{role}</p>
                <h3>{name}</h3>
                {!home && <p>{bio}</p>}
                <Link className="wl-link" aria-label={`View profile of ${name}`} to={path}>View profile</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
