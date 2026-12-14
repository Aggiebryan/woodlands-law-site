import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import AttorneyGrid from "@/components/AttorneyGrid";
import Hero from "@/components/Hero";
import ContactPanel from "@/components/ContactPanel";
import { PracticeDirectory } from "@/components/PracticeDirectory";
import { description } from "@/components/StructuredData";

const articles = [
  {
    topic: "Civil Litigation", title: "Can a Chat With AI Be Discovered in a Lawsuit?",
    slug: "ai-and-attorney-client-privilege-is-your-chat-history-discoverable",
    summary: "What a federal court considered when a defendant claimed his AI conversations were privileged.",
  },
  {
    topic: "Estate Planning", title: "When Should You Revisit Your Estate Plan?",
    slug: "estate-planning-protecting-what-matters-most-when-life-changes",
    summary: "A marriage, a new child or a move can change who you want to provide for and who should act on your behalf.",
  },
  {
    topic: "Consumer Protection", title: "What Did the Seller Promise Your Warranty Would Cover?",
    slug: "understanding-warranty-misrepresentations-know-your-rights-as-a-consumer",
    summary: "How to compare a sales pitch with the coverage and exclusions in a written warranty.",
  },
];

const consultationTopics = [
  {
    title: "Insurance claims",
    text: "Bring the policy, the insurer’s letters, photographs of the damage and any repair estimates. If you received a payment, include the insurer’s breakdown.",
    path: "/practice-areas/insurance-litigation", link: "Insurance claim disputes",
  },
  {
    title: "Consumer and contract disputes",
    text: "Gather the agreement, receipts, advertisements and messages about the work or purchase. Note what each party promised and what each delivered.",
    path: "/practice-areas/deceptive-trade-practices-act/guide", link: "Consumer rights checklist",
  },
  {
    title: "Personal injury",
    text: "Bring the incident report, photographs and any letters from insurers. List the medical providers you have seen and any time you missed from work.",
    path: "/practice-areas/personal-injury", link: "Personal injury claims",
  },
  {
    title: "Estate planning",
    text: "Bring any existing wills, trusts or powers of attorney. List the people you want to provide for and those you trust to make decisions for you.",
    path: "/resources/estate-planning-guide", link: "Estate planning checklist",
  },
  {
    title: "Starting a business",
    text: "List the owners, what each will contribute and who will make decisions. Bring any draft agreements, leases or financing proposals.",
    path: "/resources/business-formation-guide", link: "Business formation checklist",
  },
];

export default function Index() {
  return (
    <>
      <Helmet>
        <title>Civil Litigation Attorneys in The Woodlands, TX | Woodlands Law</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://woodlands.law/" />
      </Helmet>
      <Hero />
      <section id="practice-areas" className="wl-panel" aria-labelledby="practice-heading">
        <div id="practice" className="wl-wrap">
          <p className="wl-label">Practice areas</p>
          <div className="wl-head">
            <h2 id="practice-heading">How we can help</h2>
            <p className="wl-intro">Our attorneys in The Woodlands represent individuals, families and businesses in civil disputes throughout Texas. We also help clients form businesses and plan their estates.</p>
          </div>
          <PracticeDirectory />
        </div>
      </section>
      <AttorneyGrid home />
      <section className="wl-approach" aria-labelledby="approach-heading">
        <img src="/2027/woodlands.webp" width="782" height="914" alt="" loading="lazy" />
        <div>
          <p className="wl-label">Our approach</p>
          <h2 id="approach-heading">How we evaluate a dispute</h2>
          <blockquote>What happened, and what would resolve it for you?</blockquote>
          <p>Those are the first questions we ask. Then we look at the records that tell the story.</p>
          <p>For a homeowner facing a denied insurance claim, we compare the insurer’s explanation with the policy, damage photographs and repair estimates. For a business owner trying to collect an unpaid invoice, we look at the contract, changes to the work and proof of delivery.</p>
          <p>We discuss what the evidence supports, where the gaps are and what each option could cost.</p>
          <Link to="/about" className="wl-link">About Woodlands Law</Link>
        </div>
      </section>
      <section className="wl-panel wl-reading" aria-labelledby="reading-heading">
        <div className="wl-wrap">
          <p className="wl-label">From the firm</p>
          <div className="wl-section-heading">
            <h2 id="reading-heading">Legal insights</h2>
            <Link className="wl-link" to="/news-events">All articles and events</Link>
          </div>
          <div className="wl-articles">
            {articles.map(({ topic, title, slug, summary }) => (
              <article key={slug}>
                <p className="wl-role">{topic}</p>
                <h3><Link to={`/wp/${slug}`}>{title}<ArrowUpRight aria-hidden="true" /></Link></h3>
                <p>{summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wl-panel wl-prepare" aria-labelledby="prepare-heading">
        <div className="wl-wrap">
          <div>
            <p className="wl-label">Your first meeting</p>
            <h2 id="prepare-heading">What to bring to a consultation</h2>
            <p>Start with a short timeline and the questions you want answered. If you have a court date or a deadline in a letter, mention it when you call.</p>
            <Link className="wl-link" to="/resources">Explore legal resources</Link>
          </div>
          <div>
            {consultationTopics.map(({ title, text, path, link }) => (
              <details key={path}>
                <summary>{title}<Plus aria-hidden="true" /></summary>
                <p>{text}</p>
                <Link className="wl-link" to={path}>{link}</Link>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ContactPanel />
    </>
  );
}
