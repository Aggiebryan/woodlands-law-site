
import { useEffect, useState } from "react";
import PracticeAreaHero from "@/components/PracticeAreaHero";
import PracticeAreaContent from "@/components/PracticeAreaContent";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import BusinessEntityComparison from "@/components/BusinessEntityComparison";
import CallToAction from "@/components/CallToAction";
import BusinessLifecycle from "@/components/BusinessLifecycle";
import IntakeSchedulerDialog from "@/components/schedule/IntakeSchedulerDialog";

const BusinessPlanningPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleOpenForm = () => {
    setIsFormOpen(true);
  };

  const caseTypes = [
    { 
      title: "Entity Formation and Selection",
      description: "Choosing and forming the right type of entity for your business."
    },
    { 
      title: "Business Succession Planning",
      description: "Plans for transferring ownership and control."
    },
    { 
      title: "Risk Management Strategies",
      description: "Finding and reducing legal exposure before it becomes a claim."
    },
    { 
      title: "Business Acquisitions",
      description: "Due diligence and transaction guidance for purchasing existing businesses or assets."
    },
    { 
      title: "Contract Drafting and Review",
      description: "Agreements that say who does what, when, and for how much."
    },
    { 
      title: "Buy-Sell Agreements",
      description: "Structured plans for ownership changes due to death, disability, retirement, or owner disputes."
    },
    { 
      title: "Corporate Governance",
      description: "Development of bylaws, operating agreements, and policies that establish clear authority and procedures."
    },
    { 
      title: "Regulatory Compliance",
      description: "Guidance on the regulations that apply to your industry."
    }
  ];

  const whyChooseUs = [
    "Formation documents, company agreements and agreements between owners",
    "Each owner’s rights and duties put in writing before a dispute arises",
    "Planning from a firm that also litigates business disputes",
    "We review agreements again when owners join, leave or sell",
    "We work with your CPA, financial advisor and insurance agent when you ask us to",
  ];

  const process = {
    title: "Our Business Planning Process",
    steps: [
      "Initial Consultation",
      "Review of Risks and Goals",
      "Legal Structure & Protection Recommendations",
      "Documentation Preparation & Review",
      "Implementation & Filing with Proper Authorities",
      "Ongoing Legal Support & Compliance Monitoring"
    ]
  };

  const faq = [
    {
      question: "What business entity structure is best for my company?",
      answer: "The right structure depends on liability concerns, tax considerations, management preferences, and growth plans. Common options include LLCs, corporations (C-corps and S-corps), partnerships, and sole proprietorships. Our attorneys analyze your specific situation including ownership plans, liability exposure, tax implications, and capital needs before recommending a structure."
    },
    {
      question: "When should I start planning for business succession?",
      answer: "Business succession planning should begin as early as possible - ideally several years before any anticipated ownership transition. Early planning allows time to identify and train successors, implement tax-efficient transfer strategies, and ensure a smooth transition that preserves business value and relationships. For family businesses, succession planning is particularly important to address potential conflicts and ensure fair treatment while maintaining operational continuity."
    },
    {
      question: "What key contracts should every business have?",
      answer: "Essential contracts vary by industry, but most businesses benefit from having: clear operating agreements or bylaws, employment agreements, client/customer contracts, vendor agreements, confidentiality/non-disclosure agreements, and if applicable, commercial leases and intellectual property assignments. We help identify and develop the specific contracts your business needs and draft them to fit how you operate."
    },
    {
      question: "How can I protect my personal assets from business liabilities?",
      answer: "Multiple strategies can help separate personal and business assets, including: forming the appropriate business entity (like an LLC or corporation), maintaining proper business formalities, securing adequate business insurance coverage, using carefully drafted contracts with limitation of liability provisions, and potentially creating additional asset protection trusts. The right combination depends on your specific situation, industry risks, and personal asset portfolio."
    },
    {
      question: "What should I consider when buying or selling a business?",
      answer: "Key considerations include proper valuation, deal structure (asset vs. stock sale), tax implications, due diligence on operations/financials/legal issues, treatment of existing employees, handling of accounts receivable/payable, assignability of contracts and leases, non-compete provisions, and transition planning. Our attorneys represent buyers and sellers from the letter of intent through closing."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Business Planning Attorney in The Woodlands, TX</title>
        <meta name="description" content="Our business attorneys help Texas entrepreneurs and owners with entity formation, contract drafting, risk management, succession planning, and business acquisitions." />
      </Helmet>
      <PracticeAreaHero
        title="Business planning attorneys in The Woodlands"
        subtitle="Formation and owner agreements for Texas businesses"
        description="Many disputes between business owners start with something nobody wrote down. We form companies and draft the agreements that set out who owns what, who decides and what happens when an owner leaves."
        image="/houston-texas-usa.webp"
        ctaText="Request a business planning consultation"
        onCtaClick={handleOpenForm}
      />
      
      <PracticeAreaContent
        overview="Woodlands Law works with Texas businesses at every stage, from startups to established companies preparing for succession. We learn how your business operates, who owns it, and where you want it to go. Then we draft the formation documents, contracts, and owner agreements that fit."
        whyChooseUs={whyChooseUs}
        caseTypes={caseTypes}
        process={process}
        faq={faq}
      />

      <BusinessEntityComparison />
      
      <BusinessLifecycle />
      
      <CallToAction 
        title="Ready to Put Your Business Agreements in Writing?"
        description="Request a consultation with our business planning attorneys to find legal problems before they cost you money."
        primaryButtonText="Schedule a Business Strategy Session"
        primaryButtonOnClick={handleOpenForm}
        secondaryButtonText="View Business Formation Guide"
        secondaryButtonLink="/resources/business-formation-guide"
      />

      <IntakeSchedulerDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
      />
    </>
  );
};

export default BusinessPlanningPage;
