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
  const tint = "rgba(66,50,66,.94)";
  return (
    <section
      className="relative bg-cover bg-center py-24 md:py-32"
      style={{
        backgroundImage: `linear-gradient(${tint}, ${tint}), url(${image})`,
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-white mb-3">{title}</h1>

          <h2 className="text-xl md:text-2xl text-white/80 mb-6">{subtitle}</h2>

          <div className="text-white/80 text-lg leading-relaxed mb-8 text-justify space-y-4">{description}</div>

          {onCtaClick ? (
            <button
              onClick={onCtaClick}
              className="btn-gold-metallic py-3 px-8 rounded inline-block"
              {...ctaButtonProps}
            >
              {ctaText}
            </button>
          ) : ctaLink ? (
            <Link
              to={ctaLink}
              className="btn-gold-metallic py-3 px-8 rounded inline-block"
            >
              {ctaText}
            </Link>
          ) : (
            <Link
              to="/schedule"
              className="btn-gold-metallic py-3 px-8 rounded inline-block"
            >
              {ctaText}
            </Link>
          )}
          <div className="mt-8 border-t border-white/30 pt-5 text-white/90 text-base">
            <p className="mb-2">Bring relevant contracts, claim letters, notices, and any court papers. Tell us about approaching deadlines when you contact the office.</p>
            <p><Link to="/our-team" className="underline underline-offset-4">Meet our attorneys</Link><span className="mx-3" aria-hidden="true">·</span><a href="tel:+18326260116" className="underline underline-offset-4">Call +1 (832) 626-0116</a></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreaHero;
