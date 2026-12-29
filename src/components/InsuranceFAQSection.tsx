
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "What types of insurance disputes do you handle?",
    answer: "We represent policyholders in disputes involving all types of insurance coverage, including homeowners, commercial property, business interruption, life, health, disability, auto, and liability insurance policies."
  },
  {
    question: "How long do I have to file a lawsuit against my insurance company in Texas?",
    answer: "It depends on the claim and the policy. A breach of contract claim generally carries a four-year period, but many policies shorten it, and Texas law does not allow a policy to set a period shorter than two years. Claims under Chapter 541 of the Insurance Code must generally be filed within two years of the unfair act or its discovery. Talk with an attorney promptly after a denial."
  },
  {
    question: "What is insurance 'bad faith' and how do I know if it applies to my case?",
    answer: "Insurance bad faith occurs when an insurer unreasonably denies, delays, or underpays a valid claim. Examples include failing to properly investigate, misrepresenting policy provisions, or making unreasonably low settlement offers. Our attorneys can review your claim to identify potential bad faith practices."
  },
  {
    question: "What damages can I recover in an insurance dispute case?",
    answer: "Depending on the facts, you may recover policy benefits owed, statutory interest, attorney's fees, and court costs. If the insurer knowingly violated Chapter 541 of the Insurance Code, the trier of fact may award up to three times actual damages."
  },
  {
    question: "Do I need to hire an attorney for my insurance claim dispute?",
    answer: "No. You can try to resolve the dispute directly with your insurer. An attorney can read the policy, identify deadlines, and evaluate whether the insurer's reasons hold up. No particular outcome is guaranteed."
  },
  {
    question: "How much does it cost to hire an insurance litigation attorney?",
    answer: "Our 15-minute telephone consultation costs $150. The consultation fee is credited toward your retainer if you hire the firm. After reviewing your matter, we will determine whether we can offer representation and discuss available fee arrangements. A consultation does not guarantee that we will accept your case. Representation requires a separate written agreement."
  },
  {
    question: "My claim was denied due to a policy exclusion. Can you still help me?",
    answer: "Yes. Insurance companies sometimes misinterpret exclusions or apply them incorrectly. We carefully analyze your policy language and the specific facts of your claim to identify potential coverage arguments despite apparent exclusions."
  },
  {
    question: "The insurance company is offering a settlement. Should I accept it?",
    answer: "Have an attorney review the offer, your policy, and the full extent of your damages before you sign. A settlement usually includes a release that ends the claim."
  },
  {
    question: "What is the Texas Prompt Payment of Claims Act?",
    answer: "This law (Chapter 542 of the Texas Insurance Code) requires insurers to acknowledge, investigate, and pay or deny claims within specific timeframes. If they fail to do so, they may owe statutory interest and attorney's fees in addition to the claim amount. The rate is 18% a year for most claims. For weather-related property claims under Chapter 542A, it is five percentage points above the judgment interest rate."
  },
  {
    question: "Can you help with an insurance claim that was denied several months ago?",
    answer: "Yes, if the time to file suit has not expired. Some claims expire in two years, and your policy may shorten the four-year period for a contract claim. Contact us as soon as possible so we can check your dates."
  }
];

const InsuranceFAQSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-law-purple mb-4">Frequently Asked Questions</h2>
          <div className="gold-underline mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about insurance litigation in Texas.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-left font-serif text-law-purple hover:text-law-gold py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pb-4 pt-2">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default InsuranceFAQSection;
