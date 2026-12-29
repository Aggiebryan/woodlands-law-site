import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { checklists } from "@/data/checklists";
import { guides } from "@/data/guides";

const collections = [
  ["Texas Civil Law Time Limits", "/legal-tools/texas-civil-time-limits"],
  ["Insurance Terms Glossary", "/insurance-glossary"],
  ["Texas Trusts", "/trusts"],
  ["Articles & Events", "/news-events"],
];

export default function ResourcesPage() {
  const [filter, setFilter] = useState("");
  const words = filter.toLowerCase().trim().split(/\s+/);
  const matches = guides.filter(({ title, path }) => words.every(word => (title + " " + path).toLowerCase().includes(word)));

  return (
    <div className="wl-resources">
      <Helmet>
        <title>Texas Legal Resources | Woodlands Law</title>
        <meta name="description" content="Explore Texas consumer protection questions, civil deadlines, insurance terms and trust planning resources." />
        <link rel="canonical" href="https://woodlands.law/resources/" />
      </Helmet>
      <div className="wl-wrap wl-panel">
        <p className="wl-label">Woodlands Law</p>
        <h1>Legal Resources</h1>
        <nav aria-label="Resource collections" className="wl-collections">
          {checklists.map(({ path, title }) => <Link key={path} to={path}>{title}</Link>)}
          {collections.map(([name, path]) => <Link key={path} to={path}>{name}</Link>)}
        </nav>
      </div>
      <section id="consumer-guides" className="wl-panel">
        <div className="wl-wrap">
          <p className="wl-label">Texas Deceptive Trade Practices Act</p>
          <h2>Consumer Protection Guides</h2>
          <div className="wl-search">
            <label htmlFor="guide-search">Search the guides</label>
            <input id="guide-search" type="search" value={filter} onChange={e => setFilter(e.target.value)}
              placeholder="Try “contractor” or “fees”" />
            <span role="status">{matches.length} of {guides.length} guides</span>
          </div>
          {matches.length === 0 && <p>No matching guides. <button className="underline" onClick={() => setFilter("")}>Show all guides</button></p>}
          <ul className="wl-guides">
            {matches.map(({ path, title }) => <li key={path}><Link to={path}>{title}</Link></li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
