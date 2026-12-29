import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function TrebleDamagesPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      metaTitle="Treble Damages Under the Texas DTPA | When Can You Recover 3x?"
      metaDescription="The Texas DTPA allows up to three times economic damages for knowing violations and more for intentional ones. Learn when enhanced damages apply."
      title="When can a consumer recover treble damages under the Texas DTPA?"
      directAnswer="When the violation was committed knowingly or intentionally. For a knowing violation, the trier of fact may award up to three times economic damages, and the consumer may also recover mental anguish damages. For an intentional violation, the trier of fact may award up to three times both economic and mental anguish damages. Enhancement is discretionary, not automatic."
      rule={[
        "Tex. Bus. & Com. Code § 17.50(b)(1) allows enhanced damages for knowing and intentional conduct.",
        "'Knowingly' means actual awareness of the falsity, deception, or unfairness of the act. Awareness may be inferred from objective manifestations. § 17.45(9).",
        "'Intentionally' means actual awareness plus the specific intent that the consumer act in detrimental reliance on the falsity or deception, or in detrimental ignorance of the unfairness. § 17.45(13).",
        "The burden is on the consumer to prove the defendant's mental state.",
      ]}
      elements={[
        "The defendant committed a DTPA violation.",
        "The violation caused actual economic damages.",
        "For up to three times economic damages: the defendant acted knowingly.",
        "For up to three times economic and mental anguish damages: the defendant acted intentionally.",
      ]}
      defenses={[
        "The defendant did not act knowingly or intentionally.",
        "The defendant was not actually aware of the falsity, deception, or unfairness.",
        "A rejected settlement offer that meets § 17.5052 can limit the consumer's recovery.",
        "The enhanced damages claim is not supported by evidence of mental state.",
      ]}
      damages={[
        "Knowing conduct: up to three times economic damages, plus mental anguish damages found by the trier of fact.",
        "Intentional conduct: up to three times economic and mental anguish damages.",
        "Mental anguish damages are multiplied only when the violation was intentional.",
        "A prevailing consumer recovers reasonable and necessary attorney's fees whether or not damages are enhanced.",
      ]}
      related={[
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "Does intent matter for DTPA liability?", to: "/texas-dtpa/intent-required" },
        { title: "Can attorney's fees be recovered?", to: "/texas-dtpa/attorneys-fees" },
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "How does a settlement offer affect a claim?", to: "/texas-dtpa/settlement-offer-effect" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
      ]}
    />
  );
}
