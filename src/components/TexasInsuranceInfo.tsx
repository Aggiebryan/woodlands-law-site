import React from "react";
import { Gavel, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const TexasInsuranceInfo = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-law-purple mb-4">Texas Insurance Law</h2>
          <div className="gold-underline mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
            These are some of the Texas statutes and decisions that protect
            policyholders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-law-gold">
            <h3 className="text-2xl font-serif text-law-purple mb-4">Texas Insurance Code</h3>
            <p className="text-gray-700 mb-4">
              Chapters 541 and 542 of the Texas Insurance Code address unfair claim practices and delayed payments. Depending on the facts, they allow recovery of:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
              <li>The amount owed on the claim</li>
              <li>Interest on delayed claims, at 18% a year for most claims and a lower rate for weather-related property claims under Chapter 542A</li>
              <li>Attorney's fees and court costs</li>
              <li>Up to three times actual damages for knowing violations of Chapter 541</li>
            </ul>
            <p className="text-gray-700">
              Which remedies apply depends on your policy, the type of claim, and the evidence.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-law-gold">
            <h3 className="text-2xl font-serif text-law-purple mb-4">Texas Supreme Court Decisions</h3>
            <p className="text-gray-700 mb-4">
              We stay current with evolving case law that affects insurance claims in Texas, including:
            </p>
            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center">
                  <Gavel className="h-5 w-5 text-law-gold mr-3" />
                  <h4 className="font-medium text-law-purple"><em>USAA Tex. Lloyds Co. v. Menchaca</em>, 545 S.W.3d 479, 489–500 (Tex. 2018)</h4>
                </div>
                <p className="text-gray-700 mt-2">
                  A statutory violation alone does not create coverage. Recovery generally requires a right to policy benefits or an injury independent of that right. The opinion explains the entitled-to-benefits, benefits-lost, and independent-injury rules; without benefits or an independent injury, the insured cannot recover damages for the violation.
                </p>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center">
                  <Gavel className="h-5 w-5 text-law-gold mr-3" />
                  <h4 className="font-medium text-law-purple"><em>Barbara Techs. Corp. v. State Farm Lloyds</em>, 589 S.W.3d 806, 819–23 (Tex. 2019)</h4>
                </div>
                <p className="text-gray-700 mt-2">
                  Payment of an appraisal award neither establishes policy liability by itself nor automatically forecloses prompt-payment damages. The insured must establish the statutory requirements for recovery.
                </p>
              </div>
              <div>
                <div className="flex items-center">
                  <Gavel className="h-5 w-5 text-law-gold mr-3" />
                  <h4 className="font-medium text-law-purple"><em>Ortiz v. State Farm Lloyds</em>, 589 S.W.3d 127, 132–35 (Tex. 2019)</h4>
                </div>
                <p className="text-gray-700 mt-2">
                  Payment barred the contract claim and bad-faith claims insofar as the only actual damages sought were unpaid benefits. The prompt-payment claim could proceed; an independent injury requires separate proof.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-law-gold mr-3" />
                <Link
                  to="/insurance-glossary"
                  className="font-medium text-law-purple hover:text-law-gold transition-colors"
                >
                  View our Insurance Terms Glossary
                </Link>
              </div>
              <p className="text-gray-700 mt-2">
                Our glossary explains
                common insurance terms in plain language.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TexasInsuranceInfo;
