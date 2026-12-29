
import { useEffect, useState } from "react";
import PracticeAreaHero from "@/components/PracticeAreaHero";
import PracticeAreaContent from "@/components/PracticeAreaContent";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import EstatePlanningComparison from "@/components/EstatePlanningComparison";
import CallToAction from "@/components/CallToAction";
import EstatePlanningLifeStages from "@/components/EstatePlanningLifeStages";
import IntakeSchedulerDialog from "@/components/schedule/IntakeSchedulerDialog";

const EstatePlanningPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleOpenForm = () => {
    setIsFormOpen(true);
  };

  const caseTypes = [
    { 
      title: "Wills and Trusts",
      description: "Documents that decide who receives your property and when."
    },
    { 
      title: "Healthcare Directives",
      description: "Medical powers of attorney and directives that put your healthcare wishes in writing."
    },
    { 
      title: "Probate Administration",
      description: "Representation for executors, administrators, and heirs in Texas probate."
    },
    { 
      title: "Special Needs Planning",
      description: "Trusts that provide for a loved one with a disability while preserving eligibility for government benefits."
    },
    { 
      title: "Powers of Attorney",
      description: "Documents that name who handles your finances if you cannot."
    },
    { 
      title: "Asset Protection Strategies",
      description: "Planning that uses Texas exemptions, business entities, and trusts to reduce exposure to creditors."
    },
    { 
      title: "Estate Tax Planning",
      description: "Planning for estates large enough to face federal estate or gift tax."
    },
    { 
      title: "Legacy Planning",
      description: "Plans for passing family property, heirlooms, and charitable gifts to the next generation."
    }
  ];

  const whyChooseUs = [
    "Wills, trusts, powers of attorney and directives prepared under Texas law",
    "Plans written in plain language you can explain to your family",
    "We revisit your plan when a marriage, a new child or a move changes it",
    "We work with your financial advisor or CPA when you ask us to",
  ];

  const process = {
    title: "Our Estate Planning Process",
    steps: [
      "Initial Consultation & Goal Identification",
      "Review of Your Family and Property",
      "Personalized Plan Design & Strategy Development",
      "Document Preparation & Detailed Review",
      "Formal Execution & Proper Funding",
      "Regular Review & Updates as Needed"
    ]
  };

  const faq = [
    {
      question: "Do I need an estate plan if I don't have significant wealth?",
      answer: "Yes, estate planning is important regardless of wealth level. Even modest estates benefit from proper planning to ensure assets are distributed according to your wishes, guardians are named for minor children, and healthcare directives are in place. Without a plan, state law determines what happens to your assets and potentially your minor children. Estate planning also addresses critical non-financial matters such as healthcare decisions and guardianship of minor children."
    },
    {
      question: "What's the difference between a will and a trust?",
      answer: "A will is a document that specifies how your assets should be distributed after death and goes through probate court. A trust is a legal arrangement where a trustee holds and manages assets for beneficiaries, can take effect during your lifetime, and typically avoids probate. Trusts offer more privacy and control but require more extensive setup and maintenance. Many estate plans use both."
    },
    {
      question: "How often should I update my estate plan?",
      answer: "We recommend reviewing your estate plan every 3-5 years or whenever you experience significant life events such as marriage, divorce, birth of children, major asset acquisition/sale, business changes, or relocation to another state. Tax law changes may also necessitate updates to your plan."
    },
    {
      question: "What happens if I die without an estate plan in Texas?",
      answer: "Dying without an estate plan in Texas means your assets will be distributed according to the state's intestacy laws, which may not reflect your wishes. The probate process can become more complex and expensive, and the court will decide guardianship of minor children. Probate filings are generally public, and you lose the chance to plan for taxes or to protect an inheritance with a trust."
    },
    {
      question: "How do I ensure my estate plan works for a blended family?",
      answer: "Blended families require special consideration in estate planning. Strategies may include carefully structured trusts that provide for your current spouse while ensuring children from previous relationships ultimately receive their intended inheritance. Clear documentation of non-probate assets (like life insurance and retirement accounts) is essential, as these pass outside your will. We recommend specific provisions addressing family heirlooms and personal property to prevent disputes."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Estate Planning Lawyer in The Woodlands, TX | Wills & Trusts</title>
        <meta name="description" content="Our Texas estate planning attorneys draft wills, trusts, powers of attorney, and healthcare directives for Texas families." />
      </Helmet>
      <PracticeAreaHero
        title="Estate planning attorneys in The Woodlands"
        subtitle="Wills, trusts and powers of attorney for Texas families"
        description="An estate plan decides who receives what you own and who makes decisions if you cannot. We prepare wills, trusts, powers of attorney and directives that say what you mean, in documents your family can follow."
        image="/images/d2d3dd5c-4df2-4af8-8fd5-95612381080d.png"
        ctaText="Request an estate planning consultation"
        onCtaClick={handleOpenForm}
      />
      
      <PracticeAreaContent
        overview="Woodlands Law prepares estate plans for Texas families. We ask about your family, your finances, and your goals, then draft the documents that carry them out. Some clients need a simple will. Others need trusts for a business, a blended family, or a loved one with special needs. We explain each document before you sign it."
        whyChooseUs={whyChooseUs}
        caseTypes={caseTypes}
        process={process}
        faq={faq}
      />

      <EstatePlanningComparison />
      
      <EstatePlanningLifeStages />
      
      <CallToAction 
        title="Ready to Plan for Your Family?"
        description="Request a consultation with one of our estate planning attorneys to start your plan."
        primaryButtonText="Schedule Your Estate Planning Consultation"
        primaryButtonLink="#"
        primaryButtonOnClick={handleOpenForm}
        secondaryButtonText="View Estate Planning Guide"
        secondaryButtonLink="/resources/estate-planning-guide"
      />

      <IntakeSchedulerDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
      />
    </>
  );
};

export default EstatePlanningPage;
