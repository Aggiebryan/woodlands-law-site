import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function PreSuitNoticePage() {
  return (
    <AnswerFirstDtpaPageTemplate
      metaTitle="Texas DTPA Pre-Suit Notice: The 60-Day Requirement Explained"
      metaDescription="Before filing a DTPA lawsuit in Texas, you must send a written 60-day pre-suit notice. Learn what the notice must include, when it is excused, and what happens if you skip it."
      title="Is pre-suit notice required before filing a Texas DTPA lawsuit?"
      directAnswer="Yes, with two exceptions. Before filing a DTPA suit for damages, the consumer must send written notice to the defendant at least 60 days before filing. The notice must describe the specific complaint in reasonable detail and state the amount of economic damages, mental anguish damages, and expenses, including attorney's fees. If the consumer files without notice, the defendant can have the suit abated, or paused, until the 60th day after notice is served. Notice is not required when filing is necessary to keep the limitations period from expiring or when the claim is a counterclaim."
      rule={[
        "Tex. Bus. & Com. Code § 17.505 requires 60-day written pre-suit notice.",
        "The notice must be sent at least 60 days before filing the lawsuit.",
        "The notice must describe the complaint and damages in reasonable detail.",
        "During the 60 days, the defendant may ask in writing to inspect the goods and may make a settlement offer.",
      ]}
      elements={[
        "Written notice must be provided to the defendant.",
        "The notice must be sent at least 60 days before filing suit.",
        "The notice must describe the specific complaint and damages sought.",
        "The consumer must allow the defendant to respond before filing.",
      ]}
      defenses={[
        "The consumer failed to provide the required 60-day pre-suit notice.",
        "The notice did not adequately describe the complaint or damages.",
        "The lawsuit was filed before the 60-day period expired.",
        "The defendant made a settlement offer that meets § 17.5052 and the consumer rejected it.",
      ]}
      deadlines={[
        "60-day notice must be sent before filing suit.",
        "The defendant has 60 days to respond with a settlement offer.",
        "Sending notice does not extend the two-year limitations period. If the deadline is close, § 17.505(b) allows suit without waiting out the 60 days.",
      ]}
      related={[
        { title: "What is the statute of limitations?", to: "/texas-dtpa/statute-of-limitations" },
        { title: "How does a settlement offer affect a claim?", to: "/texas-dtpa/settlement-offer-effect" },
        { title: "What steps should a consumer take before filing?", to: "/texas-dtpa/steps-before-filing" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "Can attorney's fees be recovered?", to: "/texas-dtpa/attorneys-fees" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
      ]}
    />
  );
}
