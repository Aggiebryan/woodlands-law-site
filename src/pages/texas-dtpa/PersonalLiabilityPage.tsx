import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function PersonalLiabilityPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Can an individual be personally liable under the Texas DTPA?"
      directAnswer="Yes. The Texas Supreme Court has held that an agent may be personally liable for misrepresentations the agent makes, even when acting within the scope of employment. Miller v. Keyser, 90 S.W.3d 712 (Tex. 2002). The corporate form does not shield individuals from liability for their own DTPA violations."
      rule={[
        "The DTPA allows suit against \"any person\" whose deceptive act was a producing cause of damages. § 17.50(a)(1).",
        "Corporate officers and employees may be personally liable for their own deceptive conduct.",
        "Personal participation in the violation is required for individual liability.",
        "The corporate veil does not protect individuals from their own tortious acts.",
      ]}
      elements={[
        "The individual personally made the misrepresentation or committed the deceptive act.",
        "The conduct constitutes a DTPA violation.",
        "The claimant is a consumer under the DTPA.",
        "The individual's conduct was a producing cause of damages.",
      ]}
      defenses={[
        "The individual did not personally participate in the alleged conduct.",
        "The consumer did not rely on anything the individual said or did.",
        "The individual did not act knowingly. This limits enhanced damages but does not by itself defeat liability.",
        "The alleged conduct does not constitute a DTPA violation.",
      ]}
      related={[
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "Does intent matter for DTPA liability?", to: "/texas-dtpa/intent-required" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
        { title: "Can a business bring a DTPA claim?", to: "/texas-dtpa/can-a-business-sue" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "Where can a DTPA lawsuit be filed?", to: "/texas-dtpa/where-to-file" },
      ]}
    />
  );
}
