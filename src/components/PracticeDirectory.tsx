import { Link } from "react-router-dom";

export const practices = [
  { slug: "civil-litigation", name: "Contract & Business Disputes", label: "Civil Litigation", image: "contracts",
    description: "When a deal breaks down, we review the agreement, the work each side performed and the losses in dispute." },
  { slug: "insurance-litigation", name: "Insurance Claim Disputes", label: "Insurance Litigation", image: "insurance",
    description: "We represent policyholders when an insurer delays, denies or underpays a property claim." },
  { slug: "estate-planning", name: "Estate Planning", image: "estate",
    description: "We prepare wills, trusts and powers of attorney for Texas families." },
  { slug: "deceptive-trade-practices-act", name: "Consumer Protection", label: "Consumer Protection & DTPA",
    description: "We review disputes over purchases, warranties and services." },
  { slug: "personal-injury", name: "Personal Injury",
    description: "We represent people injured in crashes and other accidents." },
  { slug: "business-planning", name: "Business Planning",
    description: "We help owners form companies and put their agreements in writing." },
];

export function PracticeDirectory({ expanded = false }: { expanded?: boolean }) {
  return (
    <div className="wl-directory">
      <div className="wl-cases">
        {practices.slice(0, 3).map(({ slug, name, image, description }) => (
          <article key={slug}>
            <img src={`/2027/${image}.webp`} alt="" width="510" height="248" loading="lazy" />
            <h3>{name}</h3>
            <p>{description}</p>
            <Link className="wl-link" to={`/practice-areas/${slug}`} aria-label={`Learn more about ${name}`}>Learn more</Link>
          </article>
        ))}
      </div>
      <div className="wl-other" id="planning-counsel">
        {practices.slice(3).map(({ slug, name, description }) => (
          <Link key={slug} to={`/practice-areas/${slug}`}>
            <span>{name}<span aria-hidden="true">+</span></span>
            {expanded && <p>{description}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
