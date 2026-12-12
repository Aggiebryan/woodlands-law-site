
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ServicesPageHeader from "../components/ServicesPageHeader";
import { PracticeDirectory } from "@/components/PracticeDirectory";
import ServicesDetails from "../components/ServicesDetails";
import ServicesCTA from "../components/ServicesCTA";

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceDetails = [
    {
      title: "Insurance Litigation",
      description: "When insurance companies deny, delay, or underpay legitimate claims, our litigation team steps in to fight for the coverage you're entitled to receive.",
      items: [
        "First-party insurance disputes",
        "Bad faith claims",
        "Coverage analysis",
        "Claim denials",
        "Property damage claims",
        "Business interruption claims",
        "Health insurance disputes",
        "Negotiation and litigation"
      ]
    },
    {
      title: "Personal Injury",
      description: "Our personal injury attorneys help accident victims recover compensation for injuries caused by negligence or wrongful acts.",
      items: [
        "Auto accidents",
        "Workplace injuries",
        "Premises liability",
        "Product liability",
        "Wrongful death claims",
        "Catastrophic injuries",
        "Medical expenses recovery",
        "Pain and suffering compensation"
      ]
    },
    {
      title: "Civil Litigation",
      description: "We represent clients in a wide range of civil disputes, bringing strategic, results-focused advocacy to complex legal challenges.",
      items: [
        "Contract disputes",
        "Business torts",
        "Partnership disputes",
        "Real estate litigation",
        "Construction disputes",
        "Employment litigation",
        "Commercial disputes",
        "Alternative dispute resolution"
      ]
    },
    {
      title: "Deceptive Trade Practices Act",
      description: "We help consumers and businesses fight back against deceptive, misleading, and fraudulent business practices.",
      items: [
        "False advertising claims",
        "Warranty violations",
        "Misleading business practices",
        "Consumer protection",
        "Unfair competition",
        "Misrepresentation cases",
        "DTPA violations",
        "Statutory damages recovery"
      ]
    },
    {
      title: "Business Planning",
      description: "Our attorneys provide strategic legal guidance for businesses at every stage, from formation to succession planning.",
      items: [
        "Entity formation and selection",
        "Contract drafting and review",
        "Business succession planning",
        "Buy-sell agreements",
        "Risk management strategies",
        "Corporate governance",
        "Business acquisitions",
        "Regulatory compliance"
      ]
    },
    {
      title: "Estate Planning",
      description: "We create comprehensive estate plans that protect your assets, minimize taxes, and ensure your wishes are honored.",
      items: [
        "Wills and trusts",
        "Powers of attorney",
        "Healthcare directives",
        "Asset protection strategies",
        "Probate administration",
        "Estate tax planning",
        "Special needs planning",
        "Legacy planning"
      ]
    }
  ];

  return (
    <div className="pt-20">
      <Helmet>
        <title>Legal Services in The Woodlands, TX</title>
        <meta name="description" content="Woodlands Law offers civil litigation, insurance disputes, personal injury, DTPA, business planning, and estate planning services throughout Texas." />
      </Helmet>
      {/* Page Header */}
      <ServicesPageHeader 
        title="Practice Areas"
        description="We represent individuals and businesses in civil disputes and advise Texas families and business owners on planning decisions."
      />

      {/* Services Overview */}
      <div className="wl-wrap"><PracticeDirectory expanded /></div>

      {/* Service Details */}
      <ServicesDetails serviceDetails={serviceDetails} />

      {/* Call to Action */}
      <ServicesCTA 
        title="Ready to Discuss Your Legal Needs?"
        description="Request a consultation with one of our experienced attorneys to discuss your specific legal needs and how we can help protect your interests."
        buttonText="Request a Consultation"
        buttonLink="/schedule"
      />
    </div>
  );
};

export default ServicesPage;
