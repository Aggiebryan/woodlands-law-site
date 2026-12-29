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
import { Link } from "react-router-dom";

const showCaseResults = false;

const InsuranceLitigationPage = () => {
  const [showIntakeDialog, setShowIntakeDialog] = useState(false);
  const [showClaimReviewForm, setShowClaimReviewForm] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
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
        "Insurance bad faith occurs when an insurance company unreasonably denies, delays, or underpays a valid claim. This can include failing to properly investigate claims, misrepresenting policy provisions, or making unreasonably low settlement offers. If proven, a bad faith claim can support damages in addition to the policy benefits.",
    },
    {
      question: "How long does an insurance company have to settle a claim in Texas?",
      answer:
        "Chapter 542 of the Texas Insurance Code sets several deadlines. An insurer must acknowledge the claim, begin its investigation, and request the items it needs by the 15th day after it receives notice. It must accept or reject the claim in writing by the 15th business day after it receives those items. If it explains in writing why it needs more time, it must decide by the 45th day after that notice. After it notifies you that it will pay, it has five business days to do so. Different deadlines apply to surplus lines insurers, suspected arson, and some disasters. See Tex. Ins. Code §§ 542.055–.059.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Insurance Litigation Lawyer in The Woodlands, TX</title>
        <meta
          name="description"
          content="Insurance company denied or underpaid your claim? Our Texas insurance litigation attorneys represent policyholders under Insurance Code Chapters 541 & 542. Call today."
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
        overview="Woodlands Law represents policyholders in disputes with insurance companies throughout Texas. We help clients pursue what they are owed under their policies when an insurer denies, delays or underpays a covered claim. We read the policy, the denial letter, and the claim file, and we test the insurer’s reasons against all three."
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
          <h2 className="text-3xl font-serif text-white mb-6">Ready to Dispute Your Insurance Claim Denial?</h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Our Texas insurance litigation attorneys can review your policy, the denial letter, and your deadlines.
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
        calendar="insurance"
      />
      {/* Insurance Claim Review Form */}
      <InsuranceClaimReviewForm open={showClaimReviewForm} onOpenChange={setShowClaimReviewForm} />
    </>
  );
};

export default InsuranceLitigationPage;
