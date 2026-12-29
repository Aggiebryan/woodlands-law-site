import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function CommonDefensesPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="What are common defenses to a Texas DTPA claim?"
      directAnswer="Defendants in Texas DTPA cases have several potential defenses, including that the claimant is not a 'consumer,' that no deceptive act occurred, that the claim is time-barred, that pre-suit notice was missing, that a qualifying settlement offer was rejected, or that a statutory exemption applies. The exemptions cover many claims based on professional advice and certain large transactions."
      rule={[
        "The claimant must qualify as a 'consumer' under § 17.45(4).",
        "Claims based on professional advice, judgment, or opinion are exempt under § 17.49(c). The exemption does not cover express misrepresentations of material fact, certain failures to disclose, or unconscionable conduct that cannot be characterized as advice.",
        "The two-year statute of limitations bars untimely claims.",
        "Failure to give 60-day pre-suit notice entitles the defendant to abatement. § 17.505(c)–(e).",
        "Rejection of a settlement offer that meets § 17.5052 can limit damages and fees.",
      ]}
      elements={[
        "Standing defense: the claimant is not a consumer under the DTPA.",
        "No violation: the conduct was not false, misleading, or deceptive.",
        "Causation defense: the alleged conduct did not cause the claimed damages.",
        "Procedural defenses: the statute of limitations, or abatement for lack of notice.",
      ]}
      defenses={[
        "The claimant does not qualify as a consumer under the DTPA.",
        "The conduct was not deceptive or was mere puffery.",
        "The claim is barred by the statute of limitations.",
        "The claimant failed to provide proper pre-suit notice.",
        "A professional or transactional exemption applies.",
        "A rejected settlement offer limits recovery.",
        "The claimant's own conduct caused their damages.",
      ]}
      related={[
        { title: "Who qualifies as a consumer?", to: "/texas-dtpa/who-is-a-consumer" },
        { title: "What is the statute of limitations?", to: "/texas-dtpa/statute-of-limitations" },
        { title: "Is pre-suit notice required?", to: "/texas-dtpa/pre-suit-notice" },
        { title: "How does a settlement offer affect a claim?", to: "/texas-dtpa/settlement-offer-effect" },
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "Can an individual be personally liable?", to: "/texas-dtpa/personal-liability" },
      ]}
    />
  );
}
