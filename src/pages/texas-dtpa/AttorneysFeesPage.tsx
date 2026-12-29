import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function AttorneysFeesPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Can a prevailing consumer recover attorney's fees under the Texas DTPA?"
      directAnswer="Yes. Under the Texas DTPA, a prevailing consumer is entitled to recover reasonable and necessary attorney's fees. This fee-shifting provision is one of the DTPA's most important features, as it allows consumers to pursue claims that might otherwise be too expensive to litigate. However, if the consumer rejects a settlement offer that meets § 17.5052 and the damages found are the same, substantially the same, or less, fees are limited to those incurred before the offer was rejected."
      rule={[
        "Tex. Bus. & Com. Code § 17.50(d) mandates attorney's fees for prevailing consumers.",
        "Fees must be 'reasonable and necessary' based on the work performed.",
        "Rejecting a qualifying settlement offer can limit fees to those incurred before the rejected offer. § 17.5052(h).",
        "The court must award a defendant fees and costs if it finds the claim was groundless in fact or law, brought in bad faith, or brought for harassment. § 17.50(c).",
      ]}
      elements={[
        "The consumer prevails on at least one DTPA claim.",
        "The attorney's fees claimed are reasonable and necessary.",
        "The work performed was related to the DTPA claim.",
        "If a qualifying settlement offer was rejected, the damages found exceed it.",
      ]}
      defenses={[
        "The consumer did not prevail on any DTPA claim.",
        "The fees claimed are unreasonable or unnecessary.",
        "The consumer rejected a qualifying settlement offer.",
        "The claim was groundless, entitling the defendant to fees.",
      ]}
      damages={[
        "Reasonable and necessary attorney's fees for prevailing consumers.",
        "Fees may be limited if a qualifying settlement offer was rejected.",
        "Appellate attorney's fees may also be recoverable.",
        "Court costs are also awarded to a prevailing consumer.",
      ]}
      related={[
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "When can a consumer recover treble damages?", to: "/texas-dtpa/treble-damages" },
        { title: "How does a settlement offer affect a claim?", to: "/texas-dtpa/settlement-offer-effect" },
        { title: "Is pre-suit notice required?", to: "/texas-dtpa/pre-suit-notice" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
        { title: "What steps should a consumer take before filing?", to: "/texas-dtpa/steps-before-filing" },
      ]}
    />
  );
}
