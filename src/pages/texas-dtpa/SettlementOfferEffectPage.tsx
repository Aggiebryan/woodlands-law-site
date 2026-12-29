import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function SettlementOfferEffectPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="How does a settlement offer affect a Texas DTPA claim?"
      directAnswer="Settlement offers have significant effects on Texas DTPA claims. If the consumer rejects an offer that meets § 17.5052 and the damages offered were the same as, substantially the same as, or more than the damages found at trial, the consumer cannot recover more than the lesser of the two amounts. Fees are then limited to those incurred before the offer was rejected."
      rule={[
        "Tex. Bus. & Com. Code § 17.5052 governs settlement offers and their effects.",
        "A defendant may make an offer within 60 days after receiving pre-suit notice. After suit, the window is 90 days from the original answer or, if a mediation is held under § 17.5051, 20 days after it ends.",
        "If the rejected offer matched or exceeded the damages found, recovery is capped. § 17.5052(g).",
        "The offer must separately state an amount for the consumer's damages and an amount for reasonable and necessary attorney's fees incurred to date. § 17.5052(d).",
      ]}
      elements={[
        "The defendant made an offer that states damages and attorney's fees separately.",
        "The offer was made within the required timeframe.",
        "The consumer rejected the offer.",
        "The damages found were the same as, substantially the same as, or less than the rejected offer.",
      ]}
      defenses={[
        "The consumer rejected a qualifying offer that matched or exceeded the damages found.",
        "The defendant could perform the offer and did not substantially misrepresent its cash value.",
        "The consumer's rejection of the offer limits their fee recovery.",
      ]}
      deadlines={[
        "Pre-suit offer: within 60 days after the defendant receives notice.",
        "The consumer has 30 days after the offer is made to accept both parts of it.",
        "An offer not accepted within 30 days is rejected by operation of the statute. § 17.5052(e).",
      ]}
      related={[
        { title: "Is pre-suit notice required?", to: "/texas-dtpa/pre-suit-notice" },
        { title: "Can attorney's fees be recovered?", to: "/texas-dtpa/attorneys-fees" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "What steps should a consumer take before filing?", to: "/texas-dtpa/steps-before-filing" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
        { title: "When can a consumer recover treble damages?", to: "/texas-dtpa/treble-damages" },
      ]}
    />
  );
}
