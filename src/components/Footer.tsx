import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { streetAddress } from "@/data/office";
import { practices } from "./PracticeDirectory";

const firm = [
  ["About us", "/about"], ["Attorneys and staff", "/our-team"], ["News and events", "/news-events"],
  ["Legal resources", "/resources"], ["Request a consultation", "/schedule"], ["Contact", "/contact"],
];

const legal = [
  ["Attorney advertising notice", "/attorney-advertising"], ["Privacy policy", "/privacy-policy"],
  ["Terms of service", "/terms-of-service"], ["Sitemap", "/sitemap"],
];

function XMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="wl-footer">
      <div className="wl-wrap">
        <div className="wl-footer-grid">
          <div>
            <Link to="/" aria-label="Woodlands Law home">
              <img src="/images/woodlands-law-stacked.svg" alt="Woodlands Law" width={2000} height={2200} loading="lazy" />
            </Link>
            <p>Civil litigation, estate planning and business planning for The Woodlands and greater Houston.</p>
            <div className="wl-social">
              <a aria-label="Facebook" href="https://www.facebook.com/woodlandslaw/"><Facebook aria-hidden="true" /></a>
              <a aria-label="X" href="https://x.com/woodlands_law/"><XMark /></a>
              <a aria-label="Instagram" href="https://www.instagram.com/woodlandslaw/"><Instagram aria-hidden="true" /></a>
              <a aria-label="LinkedIn" href="https://linkedin.com/company/woodlandslaw"><Linkedin aria-hidden="true" /></a>
            </div>
          </div>
          <nav aria-labelledby="footer-firm">
            <h2 id="footer-firm">The firm</h2>
            <ul>{firm.map(([name, path]) => <li key={path}><Link to={path}>{name}</Link></li>)}</ul>
          </nav>
          <nav aria-labelledby="footer-practice">
            <h2 id="footer-practice">Practice areas</h2>
            <ul>
              {practices.map(({ slug, name }) => <li key={slug}><Link to={`/practice-areas/${slug}`}>{name}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2>Office</h2>
            <address>
              <span>{streetAddress}<br />The Woodlands, TX 77380</span>
              <a href="tel:+18326260116">(832) 626-0116</a>
              <a href="mailto:admin@woodlands.law">admin@woodlands.law</a>
            </address>
          </div>
        </div>
        <div className="wl-footer-legal">
          <p>© {year} Woodlands Law. All rights reserved.</p>
          <ul>{legal.map(([name, path]) => <li key={path}><Link to={path}>{name}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
