import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const practices = [
  {
    slug: "deceptive-trade-practices-act",
    name: "Consumer protection",
    label: "Consumer Protection & DTPA",
    image: "/blog-media/85d8e086ca8d2af3bfc8.webp",
    position: "center 88%",
    description: "We help consumers challenge misleading sales claims and broken warranties.",
  },
  {
    slug: "insurance-litigation",
    name: "Insurance claim disputes",
    label: "Insurance Litigation",
    image: "/2027/insurance.webp",
    description: "We represent policyholders when an insurer delays, denies or underpays a property claim.",
  },
  {
    slug: "personal-injury",
    name: "Personal injury",
    image: "/blog-media/3eb95fd571a31d7b6556.webp",
    description: "We represent people injured in car crashes and other accidents.",
  },
  {
    slug: "civil-litigation",
    name: "Contract and business disputes",
    label: "Civil Litigation",
    image: "/2027/contracts.webp",
    description: "We handle disputes over unpaid invoices, unfinished work and broken agreements.",
  },
  {
    slug: "estate-planning",
    name: "Estate planning",
    image: "/2027/estate.webp",
    description: "We prepare wills, trusts and powers of attorney for Texas families.",
  },
  {
    slug: "business-planning",
    name: "Business planning",
    image: "/blog-media/dad7f43e5caac05a0368.webp",
    description: "We form companies and draft agreements that define each owner’s rights and duties.",
  },
];

export function PracticeDirectory() {
  return (
    <ol className="wl-index">
      {practices.map(({ slug, name, description }) => (
        <li key={slug}>
          <Link
            id={slug === "estate-planning" ? "planning-counsel" : undefined}
            to={`/practice-areas/${slug}`}
            aria-describedby={`practice-${slug}`}
          >
            <h3>{name}</h3>
            <p id={`practice-${slug}`}>{description}</p>
            <ArrowRight aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
