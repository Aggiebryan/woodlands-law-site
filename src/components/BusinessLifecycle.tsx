
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const BusinessLifecycle = () => {
  const stages = [
    {
      title: "Formation Phase",
      description: "Laying the proper legal foundation for your new business.",
      services: [
        "Entity selection and formation",
        "Initial governance documents",
        "Founder agreements",
        "Intellectual property protection",
        "Initial contracts and policies"
      ]
    },
    {
      title: "Growth Phase",
      description: "Putting agreements in place as you hire, sign, and expand.",
      services: [
        "Employment agreements and policies",
        "Contract review and negotiation",
        "Regulatory compliance",
        "Commercial leases",
        "Capital raising guidance"
      ]
    },
    {
      title: "Maturity Phase",
      description: "Reviewing contracts and governance in an established company.",
      services: [
        "Risk management strategies",
        "Contract portfolio review",
        "Corporate restructuring",
        "Dispute prevention mechanisms",
        "Governance refinement"
      ]
    },
    {
      title: "Transition Phase",
      description: "Preparing for ownership changes or business sale.",
      services: [
        "Succession planning",
        "Buy-sell agreements",
        "Business valuation coordination",
        "Exit strategy development",
        "Transaction preparation"
      ]
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-law-purple mb-4">
            Business Lifecycle Legal Support
          </h2>
          <div className="gold-underline mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
            A company's legal needs change as it grows. This is the work we do at each stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-t-2 border-law-gold h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-serif text-law-purple mb-2">{stage.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{stage.description}</p>
                <div className="mt-auto">
                  <h4 className="text-sm font-medium text-law-purple mb-2">Key Services:</h4>
                  <ul className="text-sm space-y-1">
                    {stage.services.map((service, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-law-gold mr-2">•</span>
                        <span className="text-gray-600">{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BusinessLifecycle;
