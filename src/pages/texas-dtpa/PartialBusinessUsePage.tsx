import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function PartialBusinessUsePage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Can an individual sue under the Texas DTPA if the purchase was partly for business use?"
      directAnswer="Yes. The DTPA does not require that goods or services be bought for personal, family, or household use. Its definition of consumer covers individuals and businesses, and it separately defines a 'business consumer' as one who buys for commercial or business use. A purchase made partly or entirely for business can qualify unless the buyer has assets of $25 million or more or the transaction falls within an exemption."
      rule={[
        "Tex. Bus. & Com. Code § 17.45(4) defines 'consumer' as one who seeks or acquires goods or services by purchase or lease.",
        "Section 17.45(10) defines 'business consumer' to include an individual who buys goods or services for commercial or business use.",
        "The definition contains no personal, family, or household purpose requirement.",
        "Transactions over $500,000 are exempt unless they involve the consumer's residence. § 17.49(g). Some written contracts over $100,000 are also exempt. § 17.49(f).",
      ]}
      elements={[
        "The claimant sought or acquired goods or services by purchase or lease.",
        "A deceptive act, breach of warranty, or unconscionable action was a producing cause of damages.",
        "The goods or services form the basis of the DTPA complaint.",
        "For a claim based on a listed deceptive act, the buyer relied on it.",
      ]}
      defenses={[
        "The buyer, or an entity that owns or controls it, has assets of $25 million or more.",
        "The total consideration exceeded $500,000 and did not involve the buyer's residence.",
        "A written contract over $100,000 was negotiated with the buyer's own lawyer and did not involve the buyer's residence.",
        "The goods or services do not form the basis of the complaint.",
      ]}
      related={[
        { title: "Who qualifies as a consumer?", to: "/texas-dtpa/who-is-a-consumer" },
        { title: "Can a business bring a DTPA claim?", to: "/texas-dtpa/can-a-business-sue" },
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "Can a homeowner sue for contractor work?", to: "/texas-dtpa/homeowner-contractor" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
      ]}
    />
  );
}
