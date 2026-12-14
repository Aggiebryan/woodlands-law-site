import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { practices } from "./PracticeDirectory";

const groups = [
  { title: "The Firm", links: [
    ["Home", "/"], ["About Us", "/about"], ["Attorneys & Staff", "/our-team"],
    ["News & Events", "/news-events"], ["Contact", "/contact"], ["Request a Consultation", "/schedule"],
  ] },
  { title: "Practice Areas", links: practices.map(area => [area.label ?? area.name, "/practice-areas/" + area.slug]) },
  { title: "Resources", links: [
    ["All Resources", "/resources"], ["Consumer Protection Guides", "/resources#consumer-guides"],
    ["Texas Civil Law Time Limits", "/legal-tools/texas-civil-time-limits"],
    ["Insurance Glossary", "/insurance-glossary"], ["Trusts", "/trusts"], ["Events", "/events"],
  ] },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const track = () => setScrolled(window.scrollY > 45);
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);

  useEffect(() => {
    setOpen(false);
    const frame = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) target.scrollIntoView();
      else if (!hash) window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <header ref={header} className={`wl-header ${pathname === "/" && !scrolled && !open ? "wl-clear" : ""}`}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => { if (open && e.key === "Escape") { setOpen(false); toggle.current?.focus(); } }}>
      <a className="wl-skip" href="#main-content">Skip to content</a>
      <Link to="/" className="wl-mark" aria-label="Woodlands Law home" onClick={() => { setOpen(false); window.scrollTo(0, 0); }}>
        <img src="/2027/woodlands-law-metallic.webp" width="1200" height="300" alt="Woodlands Law" />
      </Link>
      <nav aria-label="Primary" className="wl-nav">
        <NavLink to="/services">Practice areas</NavLink>
        <NavLink to="/our-team">Attorneys</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <Link className="wl-nav-cta" to="/schedule">Request a consultation</Link>
        <button type="button" ref={toggle} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          aria-controls="wl-menu" onClick={() => setOpen(!open)}>
          <span>{open ? "Close" : "Menu"}</span>{open ? <X /> : <Menu />}
        </button>
      </nav>
      <nav id="wl-menu" hidden={!open} aria-label="All pages">
        <div className="wl-wrap">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([name, path]) => <Link key={path} to={path} onClick={() => setOpen(false)}>{name}</Link>)}
            </div>
          ))}
        </div>
      </nav>
    </header>
  );
}
