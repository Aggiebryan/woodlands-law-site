
import { useEffect } from "react";
import ConsultationFees from "@/components/schedule/ConsultationFees";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check } from "lucide-react";

interface ServiceInfo {
  id: string;
  title: string;
  description: string;
  detailedDescription: string | JSX.Element;
  icon: string;
  items: string[];
  faq?: { question: string; answer: string }[];
}

const ServiceDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services: Record<string, ServiceInfo> = {
    "insurance-litigation": {
      id: "insurance-litigation",
      title: "Insurance Litigation",
      description: "Representation for policyholders in insurance claim disputes and bad faith litigation.",
      icon: "⚖️",
      detailedDescription: (
        <>
          <p className="mb-4">
            When insurance companies deny, delay, or underpay legitimate claims, our attorneys represent policyholders in pursuing the benefits their policies provide. Insurers often rely on exclusions and complex policy language. We compare the insurer's explanation with the policy, the evidence, and Texas law.
          </p>
          <p className="mb-4">
            We represent policyholders in disputes involving property damage, business interruption, liability coverage, life insurance, disability claims, and more. We build each claim on the policy language and the evidence of loss.
          </p>
          <p className="mb-4">
            Bad faith insurance practices occur when insurers unreasonably deny claims, fail to properly investigate, delay payment, or engage in other tactics designed to avoid their contractual obligations. Texas law provides specific remedies for policyholders who have been subjected to bad faith practices. Depending on the facts, recovery may include policy benefits, statutory interest, attorney's fees, and additional damages.
          </p>
        </>
      ),
      items: [
        "First-party insurance disputes",
        "Bad faith claims",
        "Coverage analysis",
        "Claim denials",
        "Property damage claims",
        "Business interruption claims",
        "Health insurance disputes",
        "Negotiation and litigation"
      ],
      faq: [
        {
          question: "How do I know if my insurance company is acting in bad faith?",
          answer: "Signs of bad faith include unreasonable delays, refusal to investigate claims properly, denials without valid explanation, offering settlements far below claim value, or misrepresenting policy provisions."
        },
        {
          question: "How long do I have to file an insurance dispute in Texas?",
          answer: "It depends on the claim and the policy. A breach of contract claim generally carries a four-year period, but many policies shorten it, and Texas law does not allow a policy to set a period shorter than two years. Claims under Chapter 541 of the Insurance Code must generally be filed within two years of the unfair act or its discovery. See Tex. Civ. Prac. & Rem. Code § 16.070; Tex. Ins. Code § 541.162."
        },
        {
          question: "Can I recover attorney's fees in an insurance dispute?",
          answer: "Often, yes. Texas law allows attorney's fees for some successful contract and Insurance Code claims. In weather-related property claims under Chapter 542A, the amount can be reduced or barred depending on the pre-suit notice and the judgment."
        }
      ]
    },
    "personal-injury": {
      id: "personal-injury",
      title: "Personal Injury",
      description: "Representation for people injured by someone else's negligence.",
      icon: "🏥",
      detailedDescription: (
        <>
          <p className="mb-4">
            Personal injuries can have devastating financial, physical, and emotional consequences. When those injuries are caused by someone else's negligence, Texas law allows you to seek compensation. We represent accident victims in claims for medical expenses, lost wages, and pain and suffering.
          </p>
          <p className="mb-4">
            We handle a wide range of personal injury matters, from automobile accidents and workplace injuries to premises liability and product defects. We investigate the facts, consult experts when a case calls for them, and negotiate from the evidence.
          </p>
          <p className="mb-4">
            While many personal injury cases settle out of court, we prepare every case as if it will go to trial. If a fair settlement can't be reached, we can present your case to a judge and jury. No particular result is guaranteed.
          </p>
        </>
      ),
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
    // Additional service entries for other practice areas
    "civil-litigation": {
      id: "civil-litigation",
      title: "Civil Litigation",
      description: "Strategic representation in business disputes, contract issues, and civil claims.",
      icon: "📜",
      detailedDescription: (
        <>
          <p className="mb-4">
            Civil litigation encompasses a wide range of disputes between parties seeking monetary damages or specific performance rather than criminal sanctions. Our litigation team represents clients in state and federal courts, as well as in alternative dispute resolution forums like mediation and arbitration.
          </p>
          <p className="mb-4">
            We handle both plaintiff and defense work across numerous civil litigation matters, including contract disputes, business torts, partnership disagreements, real estate conflicts, construction disputes, and employment issues. We look for the most practical way to resolve each dispute.
          </p>
          <p className="mb-4">
            While we are always prepared to take your case to trial, we recognize that litigation can be expensive, time-consuming, and unpredictable. We work with each client to develop a litigation strategy that aligns with their specific goals and circumstances, whether that means trying the case, negotiating an early settlement, or using mediation or arbitration.
          </p>
        </>
      ),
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
    "deceptive-trade-practices-act": {
      id: "deceptive-trade-practices-act",
      title: "Deceptive Trade Practices Act",
      description: "Representation in claims over false, misleading, and deceptive business practices.",
      icon: "🔍",
      detailedDescription: (
        <>
          <p className="mb-4">
            The Texas Deceptive Trade Practices Act (DTPA) gives consumers a civil claim for false, misleading, or deceptive business practices. This consumer protection law covers a wide range of misconduct, including false advertising, warranty violations, and insurance misrepresentations.
          </p>
          <p className="mb-4">
            Our attorneys represent both consumers and businesses in DTPA claims. A consumer who prevails may recover economic damages and attorney's fees. If the violation was committed knowingly, the consumer may also recover mental anguish damages and up to three times economic damages. If it was intentional, mental anguish damages may be multiplied as well.
          </p>
          <p className="mb-4">
            We also counsel businesses on DTPA compliance and defend companies against unfounded DTPA claims. Whether you're a consumer who has been wronged or a business facing a DTPA claim, we can review the facts and explain your options.
          </p>
        </>
      ),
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
    "business-planning": {
      id: "business-planning",
      title: "Business Planning",
      description: "Legal work for business formation, contracts, and succession.",
      icon: "🏢",
      detailedDescription: (
        <>
          <p className="mb-4">
            Business planning puts ownership, control, and exit terms in writing before a dispute arises. We work with entrepreneurs, established businesses, and family companies.
          </p>
          <p className="mb-4">
            For new businesses, we provide guidance on entity selection, formation documents, operating agreements, and regulatory compliance. We help established businesses with contract drafting and review, employment matters, risk management strategies, and protection of intellectual property.
          </p>
          <p className="mb-4">
            A succession plan covers what happens when an owner retires, becomes ill, or dies. We draft plans that address ownership transfers, management transitions, liquidity, taxes, and the disputes that can arise among successors.
          </p>
        </>
      ),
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
    "estate-planning": {
      id: "estate-planning",
      title: "Estate Planning",
      description: "Wills, trusts, powers of attorney, and directives for Texas families.",
      icon: "📝",
      detailedDescription: (
        <>
          <p className="mb-4">
            An estate plan decides who receives what you own and who makes decisions if you cannot. We ask about your family, your property, and your goals before we draft anything.
          </p>
          <p className="mb-4">
            We help clients develop estate plans that include wills, trusts, powers of attorney, and healthcare directives, so that your wishes are in writing if you become incapacitated or die. We can also help with planning for estate and gift taxes.
          </p>
          <p className="mb-4">
            For clients with complex estates, business interests, or special family situations, the plan may also include business succession terms, special needs trusts, asset protection, or charitable gifts.
          </p>
        </>
      ),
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
  };
  
  const service = services[id as string];

  if (!service) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-serif text-law-purple mb-4">Service Not Found</h1>
          <p className="mb-6">The service you are looking for does not exist.</p>
          <Link 
            to="/services" 
            className="bg-law-purple hover:bg-law-purple-light text-white font-medium py-3 px-8 rounded transition-colors inline-block"
          >
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <Helmet>
        <title>{service.title} Attorney in The Woodlands, TX | Woodlands Law</title>
        <meta name="description" content={`${service.description} Woodlands Law serves clients in Montgomery County and Harris County, Texas.`} />
        <meta property="og:title" content={`${service.title} | Woodlands Law`} />
        <meta property="og:description" content={service.description} />
        <link rel="canonical" href={`https://woodlands.law/service/${id}`} />
      </Helmet>
      {/* Page Header */}
      <div className="relative bg-law-purple py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <span className="inline-block text-4xl mb-4">{service.icon}</span>
            <h1 className="text-4xl md:text-5xl text-white font-serif font-semibold mb-2">
              {service.title}
            </h1>
            <div className="gold-underline mx-auto"></div>
            <p className="text-white/80 max-w-2xl mx-auto mt-6">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif text-law-purple mb-6">Overview</h2>
            <div className="prose max-w-none text-gray-600 mb-12">
              {service.detailedDescription}
            </div>
            
            <h2 className="text-3xl font-serif text-law-purple mb-6">Our Services Include</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-12">
              {service.items.map((item, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            
            {service.faq && (
              <>
                <h2 className="text-3xl font-serif text-law-purple mb-6">Frequently Asked Questions</h2>
                <div className="space-y-6 mb-12">
                  {service.faq.map((item, index) => (
                    <div key={index}>
                      <h3 className="text-xl font-serif text-law-purple mb-2">{item.question}</h3>
                      <p className="text-gray-600">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
            
            {/* CTA Form */}
            <div className="bg-law-gray-light p-8 rounded-lg shadow-sm mt-12">
              <h2 className="text-2xl font-serif text-law-purple mb-4 text-center">
                Discuss Your {service.title} Needs
              </h2>
              <p className="text-center text-gray-600 mb-6">
                Complete the form below to request a consultation with our attorneys.
              </p>
              
              <ConsultationFees />
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-law-purple"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-law-purple"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-law-purple"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-law-purple"
                  />
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">Your Situation</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-law-purple"
                  ></textarea>
                </div>
                
                <div className="md:col-span-2 text-center">
                  <button 
                    type="submit"
                    className="btn-gold-metallic py-3 px-8 rounded inline-block"
                  >
                    Request Consultation
                  </button>
                </div>
              </form>
            </div>
            
            <div className="mt-12 text-center">
              <Link 
                to="/services" 
                className="border border-law-purple text-law-purple hover:bg-law-purple hover:text-white font-medium py-3 px-8 rounded transition-colors inline-block"
              >
                Back to All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
