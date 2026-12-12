import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

const attorneys = [
  {
    name: "Gwendolyn A. Rees", role: "Managing Attorney", image: "/gwen600800flag.webp", path: "/team/gwendolyn-rees",
    teamBio: "Gwendolyn A. Rees is a native Houstonian and a graduate of Baylor Law School with decades of experience in civil litigation, transactions, probate, and personal injury.",
    bio: "Gwen represents clients in civil litigation and transactions. She previously served as staff attorney and Master/Referee in the 359th District Court in Montgomery County.",
  },
  {
    name: "Bryan C. Holman", role: "Attorney", image: "/bryanflag600800.webp", path: "/team/bryan-holman",
    teamBio: "Bryan Holman brings extensive experience as a former insurance adjuster and entrepreneur, offering unique insights into insurance claims, business law, and litigation.",
    bio: "Bryan spent nearly 14 years adjusting insurance claims before practicing law. He represents clients in insurance, consumer and business disputes.",
  },
  {
    name: "Bonny Creed", role: "Attorney", image: "/2027/bonny-creed.webp", path: "/team/bonny-creed",
    bio: "Bonny is an attorney with Woodlands Law in The Woodlands, Texas.",
  },
];

export default function AttorneyCarousel({ home = false }: { home?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [{ first, last }, setRange] = useState({ first: 1, last: 2 });

  useEffect(() => {
    const el = track.current!;
    const update = () => {
      const bounds = el.getBoundingClientRect();
      const visible = Array.from(el.children).filter(child => {
        const rect = child.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        return center >= bounds.left && center < bounds.right;
      });
      if (!visible.length) return;
      const first = Array.from(el.children).indexOf(visible[0]) + 1;
      const last = first + visible.length - 1;
      setRange(old => old.first === first && old.last === last ? old : { first, last });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: number) => {
    const el = track.current!;
    const next = el.children[first - 1 + direction];
    if (next) el.scrollBy({ left: next.getBoundingClientRect().left - el.getBoundingClientRect().left });
  };

  return (
    <section className="wl-panel" id="attorneys" aria-labelledby="attorney-heading" aria-roledescription="carousel">
      <div className="wl-wrap">
        <div className="wl-attorney-header">
          <div>
            {home && <p className="wl-label">Attorneys</p>}
            <h2 id="attorney-heading">{home ? "The People Behind Your Case" : "Attorneys"}</h2>
          </div>
          <div className="wl-attorney-controls">
            <span aria-live="polite" aria-atomic="true">
              {first === last ? first : `${first}–${last}`} of {attorneys.length}
            </span>
            <button type="button" aria-label="Previous attorney" aria-controls="attorney-list" disabled={first === 1} onClick={() => move(-1)}>
              <ArrowLeft size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next attorney" aria-controls="attorney-list" disabled={last === attorneys.length} onClick={() => move(1)}>
              <ArrowRight size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div ref={track} id="attorney-list" className="wl-profiles wl-attorney-track"
          role="group" aria-label="Attorney profiles" tabIndex={0}
          onKeyDown={event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const direction = event.key === "ArrowLeft" ? -1 : 1;
            if (event.target instanceof HTMLAnchorElement) {
              const links = Array.from(event.currentTarget.querySelectorAll("a"));
              links[links.indexOf(event.target) + direction]?.focus();
            } else move(direction);
          }}>
          {attorneys.map(({ name, role, image, path, bio, teamBio }) => (
            <article key={path}>
              <img loading="lazy" src={image} width="600" height="800" alt={name} />
              <div>
                <p className="wl-role">{role}</p>
                <h3>{name}</h3>
                <p>{home ? bio : teamBio ?? bio}</p>
                <Link className="wl-link" aria-label={`View profile of ${name}`} to={path}>View profile</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
