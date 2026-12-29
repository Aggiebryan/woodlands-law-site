import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import type { checklists } from "@/data/checklists";

export default function ChecklistPage({ guide }: { guide: (typeof checklists)[number] }) {
  return (
    <article className="wl-wrap wl-panel wl-checklist">
      <Helmet>
        <title>{guide.title} | Woodlands Law</title>
        <meta name="description" content={guide.summary} />
      </Helmet>
      <Link className="wl-label" to={guide.parent}>{guide.label}</Link>
      <h1>{guide.title}</h1>
      <p className="wl-intro">{guide.summary}</p>
      <ul>
        {guide.items.map(([topic, detail]) => (
          <li key={topic}>
            <label>
              <input type="checkbox" />
              <span><strong>{topic}</strong>{detail}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-6 items-center">
        <button className="wl-cta" onClick={() => window.print()}>Print or save as PDF</button>
        <Link className="wl-link" to="/resources">All resources</Link>
      </div>
      <p className="mt-8 text-sm">Woodlands Law · (832) 626-0116 · woodlands.law</p>
    </article>
  );
}
