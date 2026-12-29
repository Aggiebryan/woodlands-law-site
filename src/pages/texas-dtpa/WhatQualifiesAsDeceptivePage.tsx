import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function WhatQualifiesAsDeceptivePage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="What qualifies as a deceptive act under the Texas DTPA?"
      directAnswer="The Texas DTPA lists the specific acts a consumer can sue over in § 17.46(b), known as the 'laundry list,' including misrepresentations about a product's characteristics, origin, sponsorship, or approval, as well as bait-and-switch tactics and failures to disclose known defects. For most of these acts, a consumer does not need to prove the defendant intended to deceive. The consumer must prove the act was deceptive, that the consumer relied on it, and that it caused damages."
      rule={[
        "Tex. Bus. & Com. Code § 17.46(b) lists over 30 specific deceptive acts and practices.",
        "Deceptive acts include false representations about goods or services, misleading price comparisons, and failure to disclose information.",
        "A consumer's private claim is limited to the listed acts. § 17.46(d). Separate claims exist for breach of warranty, unconscionable conduct, and Insurance Code violations. § 17.50(a).",
        "A representation is deceptive if it has the capacity to deceive an ordinary consumer.",
      ]}
      elements={[
        "The claimant is a 'consumer' under the DTPA.",
        "The defendant committed a false, misleading, or deceptive act or practice.",
        "The consumer relied on the act, and it was a producing cause of actual damages.",
      ]}
      defenses={[
        "The statement was mere puffery or opinion, not a factual representation.",
        "The consumer was not actually deceived or did not rely on the representation.",
        "The defendant qualifies for a statutory exemption (e.g., media, professional services).",
        "The claim is barred by the statute of limitations.",
      ]}
      related={[
        { title: "Can false verbal statements support a DTPA claim?", to: "/texas-dtpa/false-verbal-statements" },
        { title: "Does a business have to intend to deceive?", to: "/texas-dtpa/intent-required" },
        { title: "Can misleading advertising violate the DTPA?", to: "/texas-dtpa/misleading-advertising" },
        { title: "Can failure to disclose violate the DTPA?", to: "/texas-dtpa/failure-to-disclose" },
        { title: "Who qualifies as a consumer?", to: "/texas-dtpa/who-is-a-consumer" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
      ]}
    />
  );
}
