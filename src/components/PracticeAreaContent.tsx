import ConsultationFees from "@/components/schedule/ConsultationFees";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface CaseType {
  title: string;
  description?: string;
}

interface PracticeAreaContentProps {
  overview: React.ReactNode;
  whyChooseUs: string[];
  caseTypes: CaseType[];
  process?: { title: string; steps: string[] };
  faq?: { question: string; answer: string }[];
  afterOverview?: React.ReactNode;
}

const PracticeAreaContent = ({
  overview,
  whyChooseUs,
  caseTypes,
  process,
  faq,
  afterOverview
}: PracticeAreaContentProps) => {
  return (
    <div className="wl-practice">
      <div className="wl-wrap">
        <ConsultationFees />

        <section className="wl-overview" aria-labelledby="overview-heading">
          <h2 id="overview-heading">Overview</h2>
          <div>{overview}</div>
        </section>

        {afterOverview}

        <section aria-labelledby="cases-heading">
          <h2 id="cases-heading">Cases we handle</h2>
          <ul className="wl-ruled">
            {caseTypes.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                {description && <p>{description}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how-heading">
          <h2 id="how-heading">How we handle these cases</h2>
          <ul className="wl-points">
            {whyChooseUs.map(point => <li key={point}>{point}</li>)}
          </ul>
        </section>

        {process && (
          <section aria-labelledby="process-heading">
            <h2 id="process-heading">{process.title}</h2>
            <ol className="wl-steps">
              {process.steps.map(step => <li key={step}>{step}</li>)}
            </ol>
          </section>
        )}

        {faq && faq.length > 0 && (
          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently asked questions</h2>
            <div className="wl-faq">
              {faq.map(({ question, answer }) => (
                <div key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="wl-practice-cta" aria-labelledby="practice-cta-heading">
          <div>
            <h2 id="practice-cta-heading">Talk with an attorney about your matter</h2>
            <p>Tell us what happened and bring the documents you have. We will tell you what we see and what your options could cost.</p>
          </div>
          <Link to="/schedule" className="wl-button">Request a consultation<ArrowRight aria-hidden="true" /></Link>
        </section>
      </div>
    </div>
  );
};

export default PracticeAreaContent;
