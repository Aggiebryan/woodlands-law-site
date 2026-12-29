import { useEffect, useState } from "react";
import PracticeAreaHero from "@/components/PracticeAreaHero";
import PracticeAreaContent from "@/components/PracticeAreaContent";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import DTPAViolationList from "@/components/DTPAViolationList";
import DTPATestimonials from "@/components/DTPATestimonials";
import TexasDTPAInfo from "@/components/TexasDTPAInfo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import IntakeSchedulerDialog from "@/components/schedule/IntakeSchedulerDialog";

const DTPAPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleOpenForm = () => {
    setIsFormOpen(true);
  };

  const caseTypes = [
    {
      title: "False Advertising Claims",
      description: "Misrepresentations about product or service characteristics",
    },
    {
      title: "Misleading Business Practices",
      description: "Deceptive tactics that influence consumer decisions",
    },
    {
      title: "Unfair Competition",
      description: "Business practices that harm consumers and competitors",
    },
    {
      title: "DTPA Violations",
      description: "Actions prohibited under the statutory 'laundry list'",
    },
    {
      title: "Warranty Violations",
      description: "Breach of express or implied product/service warranties",
    },
    {
      title: "Consumer Protection",
      description: "General rights enforcement under Texas consumer laws",
    },
    {
      title: "Misrepresentation Cases",
      description: "False statements about goods, services, or transactions",
    },
    {
      title: "Statutory Damages Recovery",
      description: "Pursuing enhanced damages and attorney's fees where the statute allows them",
    },
  ];

  const whyChooseUs = [
    "We represent consumers misled in a sale, a service contract or a warranty",
    "We send the written pre-suit notice the DTPA generally requires before a lawsuit is filed",
    "A consumer who prevails under the DTPA can recover court costs and reasonable attorney’s fees",
    "We look for related claims under the Texas Insurance Code and other tie-in statutes",
    "We compare what the seller promised with what the paperwork says",
  ];

  const process = {
    title: "Our DTPA Case Process",
    steps: [
      "Initial Case Evaluation & Merit Assessment",
      "Evidence Collection & Documentation",
      "Pre-suit Demand Letter Preparation",
      "Strategic Negotiation with Opposing Parties",
      "Filing of Formal DTPA Claims if Necessary",
      "Litigation & Comprehensive Discovery",
      "Resolution through Settlement or Trial",
    ],
  };

  const faq = [
    {
      question: "What deceptive practices are covered under the Texas DTPA?",
      answer:
        "The Texas DTPA covers a wide range of deceptive practices, including false, misleading, or deceptive acts; unconscionable actions; breaches of warranty; insurance code violations; and certain tie-in statutes. Common examples include false advertising, bait-and-switch tactics, misrepresentations about products or services, and failing to disclose material information. The statute contains a 'laundry list' of specifically prohibited acts, but also includes broader provisions to address other deceptive practices.",
    },
    {
      question: "What damages can I recover in a DTPA case?",
      answer:
        "Under the DTPA, a prevailing consumer may recover economic damages (actual losses). If the defendant acted knowingly, the consumer may also recover mental anguish damages, and the trier of fact may award up to three times economic damages. If the defendant acted intentionally, the cap is three times economic and mental anguish damages combined. The statute further authorizes recovery of court costs and reasonable and necessary attorney’s fees for a prevailing consumer, and the court may grant injunctive relief to prevent or restrain the deceptive practice. See Tex. Bus. & Com. Code § 17.50.",
    },
    {
      question: "How long do I have to file a DTPA claim in Texas?",
      answer:
        "Two years from the date the deceptive act occurred, or two years from the date you discovered it or should have discovered it through reasonable diligence. A court may extend that period by 180 days if the defendant knowingly acted solely to induce you to delay filing. The DTPA also generally requires written notice to the defendant at least 60 days before filing suit. See Tex. Bus. & Com. Code §§ 17.505, 17.565.",
    },
    {
      question: "Can businesses sue under the Texas DTPA?",
      answer:
        "While the DTPA was primarily designed to protect individual consumers, certain businesses can qualify as 'consumers' under the statute if they meet specific criteria. A business can be a consumer if it sought or acquired goods or services by purchase or lease, has assets of less than $25 million, and is not owned or controlled by an entity with assets of $25 million or more. The DTPA also excludes certain large transactions. See Tex. Bus. & Com. Code §§ 17.45(4), 17.49(f)–(g).",
    },
    {
      question: "What is the pre-suit notice requirement for DTPA claims?",
      answer:
        "The DTPA requires that at least 60 days before filing a lawsuit, the consumer must provide written notice to the potential defendant. This notice must describe the specific complaint in reasonable detail and the amount of economic damages, damages for mental anguish, and expenses, including attorney's fees, being sought. The defendant then has an opportunity to settle by making a written settlement offer. A defendant who did not receive notice may ask the court to abate, or pause, the suit until 60 days after proper notice is served. Notice is excused when filing is necessary to beat the limitations deadline or when the claim is a counterclaim. See Tex. Bus. & Com. Code § 17.505.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Texas DTPA Lawyer | Deceptive Trade Practices Act Claims</title>
        <meta
          name="description"
          content="Deceived by a business? Our Texas attorneys represent consumers in DTPA claims over false, misleading, and deceptive business practices."
        />
        {/* Schema markup for attorney services */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "provider": { "@id": "https://woodlands.law/#firm" },
              "name": "Woodlands Law - DTPA",
              "description": "Texas Deceptive Trade Practices Act attorneys representing consumers and businesses in claims over deceptive business practices.",
              "areaServed": ["The Woodlands", "Houston", "Montgomery County", "Harris County", "Texas"],
              "serviceType": "Consumer Protection Law"
            }
          `}
        </script>
      </Helmet>

      <PracticeAreaHero
        title="Texas Deceptive Trade Practices Act Attorneys"
        subtitle="For consumers misled by a seller, a contractor or a warranty"
        description={
          <>
            <p>
              The Texas Deceptive Trade Practices–Consumer Protection Act allows consumers to recover damages for false,
              misleading, or deceptive business practices. The statute applies to a wide range of transactions,
              including insurance claims, construction services, automobile sales, and consumer purchases. A consumer who prevails recovers reasonable and necessary attorney’s fees, and knowing or intentional conduct can support enhanced damages.
            </p>
            <p>
              We represent consumers and qualifying businesses harmed by false or misleading business practices, and we defend businesses accused of them.
            </p>
          </>
        }
        image="/lawlibrary.webp"
        ctaText="Discuss Your DTPA Claim With Us"
        onCtaClick={handleOpenForm}
      />

      <PracticeAreaContent
        overview={
          <>
            <p>
              The Texas Deceptive Trade Practices–Consumer Protection Act (DTPA) is a consumer protection statute that
              allows qualifying consumers to recover damages for false, misleading, or deceptive business practices
              committed in the course of trade or commerce. The statute applies to a wide range of transactions,
              including consumer purchases, service contracts, insurance claims, construction projects, and automobile
              sales. A DTPA claim may arise from affirmative misrepresentations, misleading advertising, failures to
              disclose material information, breaches of warranty, or other deceptive conduct identified by Texas law.
            </p>

            <p>
              To bring a DTPA claim, a claimant must generally qualify as a “consumer” under the statute and show that a
              deceptive act was a producing cause of economic damages. A claim based on the statute’s list of deceptive acts also requires that the consumer relied on the act. Intent to deceive is generally not required to establish liability, although a defendant’s knowledge or intent may affect the damages available. A consumer who prevails recovers reasonable and necessary attorney’s fees, and knowing or intentional conduct can support enhanced damages.
            </p>

            <p>
              The DTPA also imposes specific procedural requirements, including mandatory pre-suit notice and strict
              limitations periods. Businesses accused of DTPA violations may raise statutory defenses, exemptions, or
              settlement offers that can limit or eliminate liability. Because DTPA claims are technical and
              fact-dependent, proper evaluation of eligibility, notice compliance, damages, and defenses is critical.
            </p>

            <p>
              The sections below provide Texas-specific answers to common questions about how the DTPA works, who can
              bring a claim, what conduct is prohibited, what damages may be recovered, and how these cases are
              prosecuted and defended under Texas law.
            </p>
          </>
        }
        whyChooseUs={whyChooseUs}
        caseTypes={caseTypes}
        process={process}
        faq={faq}
        afterOverview={
          <section className="mb-16">
            <div className="border border-gray-200 rounded-xl bg-gray-50 p-8 shadow-sm">
              <h2 className="text-3xl font-serif text-law-purple mb-4">Texas DTPA Resource Center</h2>
              <div className="gold-underline mb-6"></div>
              <p className="text-gray-600 max-w-4xl mb-10">
                The Texas DTPA contains detailed rules governing deceptive conduct, who qualifies as a consumer,
                available damages, deadlines, and defenses. The following resources provide Texas-specific answers to
                common DTPA questions.
              </p>

              {/* Clusters */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Cluster A: Deceptive conduct and misrepresentation types */}
                <div className="bg-white rounded-lg p-5 border border-gray-100">
                  <h3 className="text-xl font-serif text-law-purple mb-4 border-b border-law-gold pb-2">
                    Deceptive Conduct
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        to="/texas-dtpa/what-qualifies-as-deceptive"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        What qualifies as a deceptive act under the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/false-verbal-statements"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can false verbal statements support a Texas DTPA claim?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/intent-required"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Does a business have to intend to deceive to violate the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/misleading-advertising"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can misleading advertising violate the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/failure-to-disclose"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a business violate the Texas DTPA by failing to disclose material information?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/hidden-contract-terms"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can hidden contract terms support a Texas DTPA claim?
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Cluster B: Reliance, causation, and contract overlap */}
                <div className="bg-white rounded-lg p-5 border border-gray-100">
                  <h3 className="text-xl font-serif text-law-purple mb-4 border-b border-law-gold pb-2">
                    Contract &amp; Reliance
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        to="/texas-dtpa/breach-of-contract"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Is a breach of contract automatically a Texas DTPA violation?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/reliance-required"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Do I have to rely on the misrepresentation to bring a Texas DTPA claim?
                      </Link>
                    </li>

                    {/* ✅ NEW (3) */}
                    <li>
                      <Link
                        to="/texas-dtpa/merger-integration-clause"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a merger or integration clause defeat a Texas DTPA claim?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/as-is-clause"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Does an “as-is” clause waive DTPA liability in Texas?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/non-reliance-disclaimer"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Are non-reliance and disclaimer clauses enforceable against DTPA claims?
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Cluster C: Pricing, fees, and hidden terms */}
                <div className="bg-white rounded-lg p-5 border border-gray-100">
                  <h3 className="text-xl font-serif text-law-purple mb-4 border-b border-law-gold pb-2">
                    Pricing &amp; Fees
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        to="/texas-dtpa/undisclosed-fees"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Does charging excessive or undisclosed fees violate the Texas DTPA?
                      </Link>
                    </li>

                    {/* NOTE: This was duplicative across clusters (it already appears under Deceptive Conduct).
       I removed it from Pricing & Fees to avoid repetition and keep this cluster pricing-focused.
       If you want it retained here too, re-add it below. */}
                    {/*
    <li>
      <Link
        to="/texas-dtpa/hidden-contract-terms"
        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
      >
        Can hidden contract terms support a Texas DTPA claim?
      </Link>
    </li>
    */}

                    {/* ✅ NEW (3) */}
                    <li>
                      <Link
                        to="/texas-dtpa/hidden-fees"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        When do hidden fees violate the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/bait-and-switch"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Is bait-and-switch pricing illegal under the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/financing-terms-apr"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can misleading financing terms or APR disclosures trigger DTPA claims?
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Cluster D: Standing and who can sue */}
                <div className="bg-white rounded-lg p-5 border border-gray-100">
                  <h3 className="text-xl font-serif text-law-purple mb-4 border-b border-law-gold pb-2">Who Can Sue</h3>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        to="/texas-dtpa/who-is-a-consumer"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Who qualifies as a "consumer" under the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/can-a-business-sue"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a business bring a Texas DTPA claim?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/partial-business-use"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can an individual sue under the Texas DTPA if the purchase was partly for business use?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/homeowner-contractor"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a homeowner sue under the Texas DTPA for contractor or repair work?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/family-member-claim"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a family member sue under the Texas DTPA if the contract was in someone else’s name?
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Cluster E: Industry-specific applications */}
                <div className="bg-white rounded-lg p-5 border border-gray-100">
                  <h3 className="text-xl font-serif text-law-purple mb-4 border-b border-law-gold pb-2">
                    Industry Examples
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        to="/texas-dtpa/insurance-misrepresentations"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can insurance claim misrepresentations violate the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/contractor-poor-workmanship"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a contractor's poor workmanship support a Texas DTPA claim?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/car-dealer-misrepresentations"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a car dealer's misrepresentations violate the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/car-buyer-undisclosed-damage"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a car buyer sue under the Texas DTPA for undisclosed vehicle damage or history?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/overcharging-unperformed-work"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can service providers violate the Texas DTPA by overcharging or billing for unperformed work?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/free-trial-auto-renewal"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can misleading “free trial” or auto-renewal subscription terms violate the Texas DTPA?
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Cluster F: Deadlines, notice, damages, fees, and enhanced damages */}
                <div className="bg-white rounded-lg p-5 border border-gray-100">
                  <h3 className="text-xl font-serif text-law-purple mb-4 border-b border-law-gold pb-2">
                    Damages &amp; Deadlines
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        to="/texas-dtpa/statute-of-limitations"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        What is the statute of limitations for a Texas DTPA claim?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/pre-suit-notice"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Is pre-suit notice required before filing a Texas DTPA lawsuit?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/damages-available"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        What damages are available under the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/treble-damages"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        When can a consumer recover treble damages under the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/attorneys-fees"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can a prevailing consumer recover attorney's fees under the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/settlement-offer-effect"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        How does a settlement offer affect a Texas DTPA claim?
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Cluster G: Defenses, liability scope, and procedure */}
                <div className="lg:col-span-3 md:col-span-2 bg-white rounded-lg p-5 border border-gray-100">
                  <h3 className="text-xl font-serif text-law-purple mb-4 border-b border-law-gold pb-2">
                    Defenses &amp; Procedure
                  </h3>

                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <li>
                      <Link
                        to="/texas-dtpa/common-defenses"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        What are common defenses to a Texas DTPA claim?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/personal-liability"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can an individual be personally liable under the Texas DTPA?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/where-to-file"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Where can a Texas DTPA lawsuit be filed?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/class-actions"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        Can Texas DTPA claims be brought as a class action?
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/texas-dtpa/steps-before-filing"
                        className="text-gray-700 hover:text-law-purple hover:underline transition-colors"
                      >
                        What steps should a consumer take before filing a Texas DTPA claim?
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        }
      />

      <DTPAViolationList />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif text-law-purple mb-4">Industry-Specific DTPA Applications</h2>
          <div className="gold-underline mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Home Construction & Repairs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We handle cases involving construction defects, contractor fraud, material misrepresentations,
                  warranty breaches, and failure to perform services as promised in home building and renovation
                  projects.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Automobile Sales & Repairs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our DTPA practice covers odometer fraud, undisclosed accident damage, mechanical issues,
                  misrepresented vehicle history, unnecessary repairs, and warranty violations in vehicle transactions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Insurance Practices</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We pursue DTPA claims related to misrepresentation of policy terms, failure to disclose limitations,
                  unfair claim denials, and other deceptive practices in the insurance industry.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Retail & Online Shopping</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our firm handles bait-and-switch advertising, false product descriptions, undisclosed fees, misleading
                  pricing, and failure to honor advertised promotions in retail and e-commerce transactions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Financial Services</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We represent clients in cases involving hidden fees, misrepresented loan terms, deceptive debt
                  collection practices, and unauthorized charges by financial service providers.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Professional Services</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our DTPA practice covers misrepresentation of qualifications, failure to deliver promised services,
                  overbilling, and unauthorized work by various professionals and service providers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <TexasDTPAInfo />

      <section className="py-16 bg-law-gray-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif text-law-purple mb-4">DTPA Damages & Recovery</h2>
            <div className="gold-underline mx-auto"></div>
            <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
              What a consumer can recover depends on the proof of loss and on whether the violation was knowing or intentional. See Tex. Bus. & Com. Code § 17.50.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-law-gold">
              <div className="bg-law-purple p-4 text-center">
                <h3 className="text-white font-serif text-lg">Economic Damages</h3>
              </div>
              <div className="p-6">
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Out-of-pocket losses</li>
                  <li>Cost to repair/replace</li>
                  <li>Difference in value</li>
                  <li>Lost profits (business)</li>
                  <li>Actual financial harm</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-law-gold">
              <div className="bg-law-purple p-4 text-center">
                <h3 className="text-white font-serif text-lg">Multiple Damages</h3>
              </div>
              <div className="p-6">
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Up to 3x economic damages for knowing violations</li>
                  <li>Up to 3x economic and mental anguish damages for intentional violations</li>
                  <li>Discretionary, not automatic</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-law-gold">
              <div className="bg-law-purple p-4 text-center">
                <h3 className="text-white font-serif text-lg">Mental Anguish</h3>
              </div>
              <div className="p-6">
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Available for knowing or intentional violations</li>
                  <li>Compensates for emotional distress</li>
                  <li>Requires proof of more than ordinary worry or anger</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-law-gold">
              <div className="bg-law-purple p-4 text-center">
                <h3 className="text-white font-serif text-lg">Attorney's Fees</h3>
              </div>
              <div className="p-6">
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Available to prevailing consumers</li>
                  <li>Must be reasonable and necessary</li> <li>Can be limited by a rejected settlement offer</li> <li>A defendant can recover fees if the claim was groundless or brought in bad faith</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-law-purple py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif text-white mb-6">
            Have You Been a Victim of Deceptive Business Practices?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            We will review what you were told, what you signed and what you received, then explain your options in a consultation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button onClick={handleOpenForm} className="btn-gold-metallic py-3 px-8 rounded">
              Book a Comprehensive DTPA Claim Review
            </Button>
            <Link
              to="/practice-areas/deceptive-trade-practices-act/guide"
              className="bg-white hover:bg-gray-100 text-law-purple font-medium py-3 px-8 rounded transition-colors inline-block"
            >
              View Consumer Rights Guide
            </Link>
          </div>
        </div>
      </section>

      <IntakeSchedulerDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
      />
    </>
  );
};

export default DTPAPage;
