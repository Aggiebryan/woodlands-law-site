import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function RelianceRequiredPage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Do I have to rely on the misrepresentation to bring a Texas DTPA claim?"
      directAnswer="For a claim based on the statute's list of deceptive acts, yes. Section 17.50(a)(1)(B) requires that the consumer relied on the act to the consumer's detriment, and the act must also be a producing cause of the damages. That reliance requirement does not appear in the provisions covering breach of warranty, unconscionable conduct, or Insurance Code violations, although producing cause still applies."
      rule={[
        "Tex. Bus. & Com. Code § 17.50(a)(1)(B) requires detrimental reliance for claims based on the § 17.46(b) laundry list.",
        "Every DTPA claim also requires that the violation be a producing cause of economic damages or mental anguish damages.",
        "Producing cause means a substantial factor that brings about the injury and without which the injury would not have occurred.",
        "Section 17.50(a)(2) through (4) (warranty, unconscionability, Insurance Code) does not contain the reliance requirement. The underlying warranty or insurance law may impose its own.",
      ]}
      elements={[
        "The defendant made a false or misleading representation.",
        "The consumer relied on the representation to the consumer's detriment.",
        "The representation was a producing cause (substantial factor) of the consumer's damages.",
        "The consumer suffered actual economic damages.",
      ]}
      defenses={[
        "The consumer did not rely on or was not aware of the representation.",
        "The consumer's damages were caused by independent factors.",
        "The consumer would have made the same decision regardless of the representation.",
        "The consumer's own conduct was the sole cause of their damages.",
      ]}
      related={[
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "Can false verbal statements support a claim?", to: "/texas-dtpa/false-verbal-statements" },
        { title: "Is breach of contract a DTPA violation?", to: "/texas-dtpa/breach-of-contract" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
        { title: "Does intent to deceive matter?", to: "/texas-dtpa/intent-required" },
      ]}
    />
  );
}
