import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function StatuteOfLimitationsPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      metaTitle="Texas DTPA Statute of Limitations: How Long Do You Have to Sue?"
      metaDescription="The Texas DTPA has a 2-year statute of limitations that runs from the act or its discovery. Learn how the discovery rule works and when the clock starts ticking on your claim."
      title="What is the statute of limitations for a Texas DTPA claim?"
      directAnswer="The statute of limitations for most Texas DTPA claims is two years. The period runs from the date the deceptive act occurred, or from the date the consumer discovered it or should have discovered it through reasonable diligence. This 'discovery rule' can extend the time to file, but consumers should act promptly once they become aware of potential claims."
      rule={[
        "Tex. Bus. & Com. Code § 17.565 sets a two-year statute of limitations.",
        "A claim is timely if filed within two years after the act occurred or within two years after it was, or should have been, discovered.",
        "The discovery rule applies: the clock starts when the consumer knew or should have known of the violation.",
        "The period may be extended by 180 days if the defendant knowingly engaged in conduct solely calculated to induce the consumer to delay filing.",
      ]}
      elements={[
        "The claim was filed within two years of the deceptive act or its discovery.",
        "Discovery means actual knowledge or constructive knowledge through reasonable diligence.",
        "The consumer must prove when they discovered or should have discovered the violation.",
      ]}
      defenses={[
        "The claim was filed more than two years after the consumer discovered or should have discovered the violation.",
        "The consumer had constructive knowledge earlier than claimed.",
        "No facts support the 180-day statutory extension.",
      ]}
      deadlines={[
        "Two-year statute of limitations from the deceptive act or its discovery.",
        "60-day pre-suit notice is required unless filing is necessary to beat the limitations deadline.",
        "Failure to file within limitations bars the claim entirely.",
      ]}
      related={[
        { title: "Is pre-suit notice required?", to: "/texas-dtpa/pre-suit-notice" },
        { title: "What steps should a consumer take before filing?", to: "/texas-dtpa/steps-before-filing" },
        { title: "Where can a DTPA lawsuit be filed?", to: "/texas-dtpa/where-to-file" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
        { title: "How does a settlement offer affect a claim?", to: "/texas-dtpa/settlement-offer-effect" },
      ]}
    />
  );
}
