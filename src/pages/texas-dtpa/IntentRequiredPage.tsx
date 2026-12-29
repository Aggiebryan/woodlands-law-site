import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function IntentRequiredPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Does a business have to intend to deceive to violate the Texas DTPA?"
      directAnswer="No. The Texas DTPA does not require proof of intent to deceive for basic liability. A consumer need only prove that a false, misleading, or deceptive act occurred and was a producing cause of damages. However, proving that the defendant acted 'knowingly' or 'intentionally' allows the consumer to seek enhanced damages of up to three times the amounts set by § 17.50(b)(1). A few provisions carry their own mental-state requirement. A claim for failure to disclose, for example, requires that the defendant knew the information and intended to induce the transaction."
      rule={[
        "Most DTPA violations do not require proof of intent, knowledge, or negligence. Some listed acts, such as § 17.46(b)(9), (13), and (24), do include a knowledge or intent element.",
        "Outside those provisions, a consumer must prove the act was deceptive and caused damages, not that the defendant meant to deceive.",
        "Tex. Bus. & Com. Code § 17.50(b) allows enhanced damages only when conduct is knowing or intentional.",
        "'Knowingly' means actual awareness of the falsity, deception, or unfairness. 'Intentionally' adds the specific intent that the consumer act in detrimental reliance or ignorance. § 17.45(9), (13).",
      ]}
      elements={[
        "The claimant is a consumer under the DTPA.",
        "A false, misleading, or deceptive act occurred.",
        "The act was a producing cause of actual damages.",
        "For enhanced damages: the defendant acted knowingly or intentionally.",
      ]}
      defenses={[
        "The representation was accurate or not misleading.",
        "The defendant had no knowledge of any falsity (limits damages, not liability).",
        "The claim falls under a statutory exemption.",
        "The consumer did not give pre-suit notice (grounds for abatement, not dismissal).",
      ]}
      damages={[
        "Economic damages are available without proof of intent.",
        "Knowing conduct allows mental anguish damages and up to three times economic damages.",
        "Intentional conduct allows up to three times economic and mental anguish damages.",
        "Attorney's fees are available to prevailing consumers.",
      ]}
      related={[
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "When can a consumer recover treble damages?", to: "/texas-dtpa/treble-damages" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "Can attorney's fees be recovered?", to: "/texas-dtpa/attorneys-fees" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
        { title: "Is pre-suit notice required?", to: "/texas-dtpa/pre-suit-notice" },
      ]}
    />
  );
}
