
import React from "react";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const InsuranceResourcesSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-law-purple mb-4">Insurance Claim Resources</h2>
          <div className="gold-underline mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
            Plain definitions of the terms you will see in your policy and the insurer's letters.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-law-purple p-6 flex justify-center">
              <Shield className="h-12 w-12 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-serif text-law-purple mb-3">Insurance Terms Glossary</h3>
              <p className="text-gray-600 mb-6">
                Our glossary defines common terms that affect your coverage.
              </p>
              <Button className="w-full btn-gold-metallic" asChild>
                <Link to="/insurance-glossary">View Insurance Glossary</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceResourcesSection;
