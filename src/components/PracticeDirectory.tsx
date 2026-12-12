import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const practices = [
  {
    slug: "deceptive-trade-practices-act",
    name: "Consumer Protection",
    label: "Consumer Protection & DTPA",
    image: "/blog-media/85d8e086ca8d2af3bfc8.webp",
    position: "center 88%",
    description: "We help consumers challenge misleading sales claims and broken warranties.",
  },
  {
    slug: "insurance-litigation",
    name: "Insurance Claim Disputes",
    label: "Insurance Litigation",
    image: "/2027/insurance.webp",
    description: "We represent policyholders when an insurer delays, denies or underpays a property claim.",
  },
  {
    slug: "personal-injury",
    name: "Personal Injury",
    image: "/blog-media/3eb95fd571a31d7b6556.webp",
    description: "We represent people injured in car crashes and other accidents.",
  },
  {
    slug: "civil-litigation",
    name: "Contract & Business Disputes",
    label: "Civil Litigation",
    image: "/2027/contracts.webp",
    description: "We handle disputes over unpaid invoices, unfinished work and broken agreements.",
  },
  {
    slug: "estate-planning",
    name: "Estate Planning",
    image: "/2027/estate.webp",
    description: "We prepare wills, trusts and powers of attorney for Texas families.",
  },
  {
    slug: "business-planning",
    name: "Business Planning",
    image: "/blog-media/dad7f43e5caac05a0368.webp",
    description: "We form companies and draft agreements that define each owner’s rights and duties.",
  },
];

export function PracticeDirectory() {
  return (
    <div className="wl-cases">
      {practices.map(({ slug, name, image, position, description }) => (
        <Link
          key={slug}
          id={slug === "estate-planning" ? "planning-counsel" : undefined}
          to={`/practice-areas/${slug}`}
          aria-label={`Learn more about ${name}`}
          aria-describedby={`practice-${slug}`}
        >
          <img src={image} style={{ objectPosition: position }} alt="" width="510" height="248" loading="lazy" />
          <h3>{name}<ArrowRight size={19} aria-hidden="true" /></h3>
          <p>
            <span id={`practice-${slug}`}>{description}</span>
            <span className="wl-case-more">Learn More</span>
          </p>
        </Link>
      ))}
    </div>
  );
}
