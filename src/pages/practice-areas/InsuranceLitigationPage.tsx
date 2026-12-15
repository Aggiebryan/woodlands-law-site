import { useEffect, useState } from "react";
import PracticeAreaHero from "@/components/PracticeAreaHero";
import PracticeAreaContent from "@/components/PracticeAreaContent";
import InsuranceClaimProcess from "@/components/InsuranceClaimProcess";
import SettlementComparisons from "@/components/SettlementComparisons";

import TexasInsuranceInfo from "@/components/TexasInsuranceInfo";
import InsuranceFAQSection from "@/components/InsuranceFAQSection";
import InsuranceResourcesSection from "@/components/InsuranceResourcesSection";
import { Helmet } from "react-helmet-async";
import IntakeSchedulerDialog from "@/components/schedule/IntakeSchedulerDialog";
import InsuranceClaimReviewForm from "@/components/insurance/InsuranceClaimReviewForm";
import { getCalApi } from "@calcom/embed-react";
import { Link } from "react-router-dom";

const showCaseResults = false;

const InsuranceLitigationPage = () => {
  const [showIntakeDialog, setShowIntakeDialog] = useState(false);
  const [showClaimReviewForm, setShowClaimReviewForm] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "insurance-claim" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  const caseTypes = [
    {
      title: "First-Party Insurance Disputes",
      description: "Claims against your own insurance company for coverage denials or underpayments",
    },
    {
      title: "Coverage Analysis",
      description: "Detailed review of policy language to identify potential coverage arguments",
    },
    {
      title: "Property Damage Claims",
      description: "Representation for hurricane, fire, water, and other property damage claim disputes",
    },
    {
      title: "Health Insurance Disputes",
      description: "Challenging denied medical claims and pursuing coverage for necessary treatment",
    },
    {
      title: "Bad Faith Claims",
      description: "Legal action when insurers unreasonably deny, delay, or underpay valid claims",
    },
    {
      title: "Business Interruption Claims",
      description: "Recovering lost income when operations are disrupted by covered events",
    },
    {
      title: "Negotiation and Litigation",
      description: "Representation from the first demand letter through trial when needed",
    },
  ];

  const whyChooseUs = [
    "Bryan Holman adjusted insurance claims for nearly 14 years before he practiced law",
    "We read the policy, the denial letter and the insurer’s estimate side by side",
    "Claims under Chapters 541 and 542 of the Texas Insurance Code",
    "We prepare each claim as though it may be tried",
    "Your strategy is built around your policy, your property and your deadlines",
  ];

  const process = {
    title: "Our Insurance Litigation Process",
    steps: [
      "Policy Review & Case Evaluation",
      "Claim Documentation",
      "Strategic Demand Preparation",
      "Settlement Negotiations",
      "Litigation if Necessary",
      "Resolution & Recovery",
    ],
  };

  const faq = [
    {
      question: "My insurance claim was denied. What should I do?",
      answer:
        "If your claim has been denied, it's important to request a written explanation for the denial, review your policy carefully, and gather supporting documentation. Our attorneys can review your case, identify potential legal grounds for challenging the denial, and help you pursue all available remedies.",
    },
    {
      question: "What is insurance bad faith?",
      answer:
        "Insurance bad faith occurs when an insurance company unreasonably denies, delays, or underpays a valid claim. This can include failing to properly investigate claims, misrepresenting policy provisions, or making unreasonably low settlement offers. If proven, bad faith claims can result in additional damages beyond the policy limits.",
    },
    {
      question: "How long does an insurance company have to settle a claim in Texas?",
      answer:
        "Under Texas law, an insurer must acknowledge receipt of a claim within 15 business days, commence its investigation within that same 15-business-day period, and accept or reject the claim within 45 business days, unless a statutory extension applies. These deadlines are measured in business days as defined by the Texas Department of Insurance, not calendar days. An insurer’s failure to comply with these statutory timeframes may constitute a violation of the Texas Insurance Code.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Insurance Litigation Lawyer in The Woodlands, TX</title>
        <meta
          name="description"
          content="Insurance company denied or underpaid your claim? Our Texas insurance litigation attorneys fight for policyholders under Insurance Code Chapters 541 & 542. Call today."
        />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "provider": { "@id": "https://woodlands.law/#firm" },
              "name": "Woodlands Law - Insurance Litigation",
              "description": "Texas insurance litigation attorneys representing policyholders in disputes with insurance companies in The Woodlands and Houston area.",
              "areaServed": ["The Woodlands", "Houston", "Montgomery County", "Harris County", "Texas"],
              "serviceType": "Insurance Litigation"
            }
          `}
        </script>
      </Helmet>

      <PracticeAreaHero
        title="Texas Insurance Litigation Attorneys"
        subtitle="For policyholders whose claims were denied, delayed or underpaid"
        description="An insurer’s denial letter is not the last word. We compare the insurer’s explanation with your policy, your photographs and your repair estimates, then tell you what the record supports and what it would take to pursue it."
        image="/out-2.webp"
        ctaText="Request a claim review"
        onCtaClick={() => setShowIntakeDialog(true)}
      />

      <PracticeAreaContent
        overview="Woodlands Law represents policyholders in disputes with insurance companies throughout Texas. We help clients pursue what they are owed under their policies when an insurer wrongfully denies, delays or underpays a claim. We understand the complex language of insurance policies and the tactics insurers use to minimize payments, and we use this knowledge to advocate effectively for our clients."
        whyChooseUs={whyChooseUs}
        caseTypes={caseTypes}
        process={process}
        faq={faq}
      />

      <InsuranceClaimProcess />

      {showCaseResults && <SettlementComparisons />}

      {/* Client results removed pending verification. */}

      <TexasInsuranceInfo />

      <InsuranceFAQSection />

      <InsuranceResourcesSection />

      <section className="bg-law-purple py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif text-white mb-6">Ready to Fight Your Insurance Claim Denial?</h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Don't let insurance companies deny you the coverage you paid for. Our experienced Texas insurance litigation
            attorneys are ready to review your case.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setShowIntakeDialog(true)}
              className="btn-gold-metallic py-3 px-8 rounded inline-block"
            >
              Request an Insurance Claim Consultation
            </button>
            <a
              href="tel:+18326260116"
              className="bg-white hover:bg-gray-100 text-law-purple font-medium py-3 px-8 rounded transition-colors inline-block"
            >
              Call (832) 626-0116
            </a>
          </div>
        </div>
      </section>

      <IntakeSchedulerDialog
        open={showIntakeDialog}
        onOpenChange={setShowIntakeDialog}
        calLink="team/the-woodlands-law-firm/insurance-claim"
        calNamespace="insurance-claim"
      />
      {/* Insurance Claim Review Form */}
      <InsuranceClaimReviewForm open={showClaimReviewForm} onOpenChange={setShowClaimReviewForm} />
    </>
  );
};

export default InsuranceLitigationPage;
