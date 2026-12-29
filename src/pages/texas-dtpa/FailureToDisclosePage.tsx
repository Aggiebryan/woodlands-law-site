import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function FailureToDisclosePage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Can a business violate the Texas DTPA by failing to disclose material information?"
      directAnswer="Yes, if the business knew the information at the time of the transaction and withheld it to induce the consumer to buy. The consumer must also show that the consumer would not have entered the transaction had the information been disclosed. Common examples include known defects, prior damage, and hidden fees."
      rule={[
        "Tex. Bus. & Com. Code § 17.46(b)(24) prohibits failing to disclose information known at the time of the transaction.",
        "The seller must have known the information and withheld it to induce the consumer to enter the transaction.",
        "Non-disclosure is actionable when the consumer would not have entered the transaction if they had known.",
        "A seller is not liable under this provision for failing to disclose what it did not know.",
      ]}
      elements={[
        "The defendant knew material information at the time of the transaction.",
        "The defendant failed to disclose that information to the consumer.",
        "The non-disclosure was intended to induce the consumer to enter the transaction.",
        "The consumer suffered actual damages as a result.",
      ]}
      defenses={[
        "The information was disclosed or readily available to the consumer.",
        "The information was not material to the transaction.",
        "The defendant did not know the information at the time of the transaction.",
        "The consumer would have entered the transaction regardless of disclosure.",
      ]}
      related={[
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "Can hidden contract terms support a claim?", to: "/texas-dtpa/hidden-contract-terms" },
        { title: "Does charging undisclosed fees violate the DTPA?", to: "/texas-dtpa/undisclosed-fees" },
        { title: "Can a contractor's poor workmanship support a claim?", to: "/texas-dtpa/contractor-poor-workmanship" },
        { title: "Can car dealer misrepresentations violate the DTPA?", to: "/texas-dtpa/car-dealer-misrepresentations" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
      ]}
    />
  );
}
