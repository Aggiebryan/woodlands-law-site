import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function CanABusinessSuePage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Can a business bring a Texas DTPA claim?"
      directAnswer="Yes, but with limitations. A business can qualify as a 'consumer' under the Texas DTPA if it sought or acquired goods or services by purchase or lease and the goods or services form the basis of the complaint. However, a business with assets of $25 million or more, or one owned or controlled by an entity with assets of $25 million or more, is not a consumer under the statute. The DTPA also exempts transactions over $500,000 and some written contracts over $100,000."
      rule={[
        "Tex. Bus. & Com. Code § 17.45(4) includes corporations and partnerships in the definition of 'consumer.'",
        "The same definition excludes a business consumer with assets of $25 million or more, or one owned or controlled by such an entity. Claims arising from transactions over $500,000 are exempt under § 17.49(g), unless they involve the consumer's residence.",
        "The business must have sought goods or services, not just engaged in a commercial transaction.",
        "Business-to-business transactions may still be covered if the goods/services form the basis of the complaint.",
      ]}
      elements={[
        "The business sought or acquired goods or services by purchase or lease.",
        "The goods or services form the basis of the DTPA complaint.",
        "The business is within the $25 million asset limit, including its owners and controlling entities. Texas courts generally treat the limit as a defense the defendant must raise.",
        "A deceptive act was a producing cause of actual damages.",
      ]}
      defenses={[
        "The business, or an entity that owns or controls it, has assets of $25 million or more.",
        "The transaction was purely for investment or financial purposes, not goods or services.",
        "The transaction exceeded $500,000, or it was a written contract over $100,000 negotiated with the consumer's own lawyer. § 17.49(f)–(g).",
        "The business signed a waiver that meets every requirement of § 17.42.",
      ]}
      related={[
        { title: "Who qualifies as a consumer?", to: "/texas-dtpa/who-is-a-consumer" },
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "Is breach of contract a DTPA violation?", to: "/texas-dtpa/breach-of-contract" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
        { title: "Can attorney's fees be recovered?", to: "/texas-dtpa/attorneys-fees" },
      ]}
    />
  );
}
