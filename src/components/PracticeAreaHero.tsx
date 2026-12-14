import { Link } from "react-router-dom";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface PracticeAreaHeroProps {
  title: string;
  subtitle: string;
  description: ReactNode;
  image: string;
  ctaText: string;
  ctaLink?: string;
  onCtaClick?: () => void;
  ctaButtonProps?: ButtonHTMLAttributes<HTMLButtonElement>;
}

const PracticeAreaHero = ({
  title,
  subtitle,
  description,
  image,
  ctaText,
  ctaLink,
  onCtaClick,
  ctaButtonProps,
}: PracticeAreaHeroProps) => {
  const cta = "btn-gold-metallic inline-flex";
  return (
    <section
      className="wl-practice-hero relative bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(28,22,30,.94) 0%, rgba(28,22,30,.86) 50%, rgba(28,22,30,.55)), url(${image})`,
      }}
    >
      <div className="wl-wrap">
        <Link className="wl-label" to="/services">Practice areas</Link>
        <h1 className="text-white">{title}</h1>
        <h2>{subtitle}</h2>
        <div className="wl-hero-text">{description}</div>
        <div className="mt-10">
          {onCtaClick ? (
            <button type="button" onClick={onCtaClick} className={cta} {...ctaButtonProps}>{ctaText}</button>
          ) : (
            <Link to={ctaLink ?? "/schedule"} className={cta}>{ctaText}</Link>
          )}
        </div>
        <div className="wl-hero-meta">
          <p className="mb-2">Bring relevant contracts, claim letters, notices and any court papers. Tell us about approaching deadlines when you contact the office.</p>
          <p><Link to="/our-team">Meet our attorneys</Link><span className="mx-3" aria-hidden="true">·</span><a href="tel:+18326260116">Call (832) 626-0116</a></p>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreaHero;
