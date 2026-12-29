
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const TexasDTPAInfo = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-serif text-law-purple mb-4">
          Understanding the Texas DTPA
        </h2>
        <div className="gold-underline mb-8"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-serif text-law-purple">
                  Texas DTPA Statutory Framework
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  <p className="mb-4">
                    The Texas Deceptive Trade Practices-Consumer Protection Act is codified in Texas Business & Commerce Code § 17.41-17.63. Key aspects include:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Broad protection for consumers against false, misleading, and deceptive business practices</li>
                    <li>The "laundry list" of specifically prohibited acts in Section 17.46(b)</li>
                    <li>Private right of action for consumers</li>
                    <li>Remedies that include attorney's fees and, for knowing or intentional violations, enhanced damages</li>
                    <li>Specific pre-suit notice requirements</li>
                    <li>Defenses and exemptions for certain businesses and transactions</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-serif text-law-purple">
                  Who Qualifies as a "Consumer"
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  <p className="mb-4">
                    Under the DTPA, a "consumer" is defined as:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>An individual, partnership, corporation, the State of Texas, or a subdivision or agency of the state</li>
                    <li>Who seeks or acquires goods or services by purchase or lease</li>
                    <li>Businesses can qualify if they have assets under $25 million and are not owned or controlled by an entity with assets of $25 million or more</li>
                    <li>The goods or services must form the basis of the complaint</li>
                    <li>No privity of contract is required with the defendant</li>
                  </ul>
                  <p className="mt-4">
                    Our attorneys can help determine if you qualify as a consumer under the DTPA for your specific situation.
                  </p>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-serif text-law-purple">
                  The DTPA Pre-Suit Notice Requirement
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  <p className="mb-4">
                    Before filing a DTPA lawsuit, consumers must:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide written notice to the defendant at least 60 days before filing suit</li>
                    <li>Include specific details about the complaint</li>
                    <li>Specify the amount of economic damages, mental anguish damages, and expenses, including attorney's fees, sought</li>
                    <li>Give the defendant an opportunity to settle with a written offer</li>
                  </ul>
                  <p className="mt-4">
                    There are exceptions to this requirement in certain situations, such as when the statute of limitations would expire or when counterclaims are filed.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          
          <div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-serif text-law-purple">
                  DTPA Tie-In Statutes
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  <p className="mb-4">
                    Several Texas laws "tie in" to the DTPA, meaning violations of these statutes can be pursued as DTPA claims with its enhanced remedies:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Texas Insurance Code (particularly Chapters 541 and 542)</li>
                    <li>Texas Property Code (landlord-tenant and timeshare provisions)</li>
                    <li>Texas Finance Code (certain credit and lending practices)</li>
                    <li>Texas Health & Safety Code (certain healthcare provisions)</li>
                    <li>Texas Occupations Code (regulations for various professions)</li>
                  </ul>
                  <p className="mt-4">
                    Each tie-in statute sets its own requirements.
                  </p>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-lg font-serif text-law-purple">
                  Key Texas Supreme Court Decisions
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  <p className="mb-4">
                    Several important Texas Supreme Court decisions have shaped DTPA law:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong><em>Cruz v. Andrews Restoration, Inc.</em>, 364 S.W.3d 817, 823–26 (Tex. 2012)</strong>. Restoration requires prevailing-consumer status and an accounting for benefits received.</li>
                    <li><strong><em>PPG Indus., Inc. v. JMB/Hous. Ctrs. Partners Ltd. P’ship</em>, 146 S.W.3d 79, 82 (Tex. 2004)</strong>. DTPA claims are not assignable.</li>
                    <li><strong><em>Amstadt v. U.S. Brass Corp.</em>, 919 S.W.2d 644, 649–50 (Tex. 1996)</strong>. The challenged conduct must connect to the consumer transaction; the decision does not grant categorical immunity to upstream manufacturers.</li>
                    <li><strong><em>Tony Gullo Motors I, L.P. v. Chapa</em>, 212 S.W.3d 299, 313–14 (Tex. 2006)</strong>. Fees attributable solely to claims for which fees are unavailable must be segregated; discrete services advancing both recoverable and unrecoverable claims need not be.</li>
                    <li><strong><em>Doe v. Boys Clubs of Greater Dall., Inc.</em>, 907 S.W.2d 472, 481–82 (Tex. 1995)</strong>. Applied producing cause and rejected the DTPA claim because the alleged misrepresentations did not cause the injuries.</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-6">
                <AccordionTrigger className="text-lg font-serif text-law-purple">
                  DTPA vs. Common Law Fraud
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  <p className="mb-4">
                    Key distinctions between DTPA claims and common law fraud:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Some DTPA misrepresentation claims do not require intent; particular provisions and enhanced remedies have additional mental-state requirements.</li>
                    <li>A consumer who prevails under the DTPA must be awarded reasonable and necessary attorney's fees</li>
                    <li>DTPA has specific statutory elements rather than common law elements</li>
                    <li>DTPA claims have a shorter statute of limitations (2 years vs. 4 years for fraud)</li>
                    <li>DTPA has the pre-suit notice requirement not found in fraud claims</li>
                    <li>DTPA has specific statutory exemptions and defenses different from fraud</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
        
        <div className="mt-10 text-center">
          <a
            href="/practice-areas/deceptive-trade-practices-act/guide"
            className="inline-flex items-center text-law-purple hover:text-law-purple-light"
          >
            <span className="underline underline-offset-4">View Our DTPA Guide</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TexasDTPAInfo;
