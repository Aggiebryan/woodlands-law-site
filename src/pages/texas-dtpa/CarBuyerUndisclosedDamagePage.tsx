import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function CarBuyerUndisclosedDamagePage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Can a car buyer sue under the Texas DTPA for undisclosed vehicle damage or history?"
      directAnswer="Yes, if the seller knew about the problem and withheld it to induce the sale. A buyer may have a DTPA claim when a dealer conceals known accident damage, flood damage, salvage title status, or an odometer rollback, or misrepresents the vehicle's condition. The buyer must show that the buyer would not have gone through with the purchase had the information been disclosed."
      rule={[
        "Tex. Bus. & Com. Code § 17.46(b)(24) prohibits failing to disclose information known at the time of the transaction if the failure was intended to induce a transaction the consumer would not have entered had the information been disclosed.",
        "A seller who did not know of the defect is not liable for failing to disclose it.",
        "Affirmative misrepresentations about vehicle condition violate § 17.46(b)(5) and (7).",
        "Odometer fraud is separately actionable under federal and state law.",
      ]}
      elements={[
        "The buyer purchased or leased a vehicle from the seller.",
        "The seller knew of material damage, defects, or history issues.",
        "The seller failed to disclose or affirmatively misrepresented the vehicle's condition.",
        "The buyer relied on the seller's representations or non-disclosures.",
        "The buyer suffered damages as a result.",
      ]}
      defenses={[
        "The seller had no knowledge of the undisclosed damage or defect.",
        "The buyer was informed of the vehicle's history or condition before purchase.",
        "The buyer purchased the vehicle 'as-is' with proper disclosure (though 'as-is' has limits).",
        "The buyer failed to conduct reasonable inspection or relied on their own investigation.",
        "The alleged defect was not material to the transaction.",
      ]}
      related={[
        { title: "Can car dealers violate the DTPA?", to: "/texas-dtpa/car-dealer-misrepresentations" },
        { title: "Is failure to disclose a DTPA violation?", to: "/texas-dtpa/failure-to-disclose" },
        { title: "Does an 'as-is' clause waive DTPA liability?", to: "/texas-dtpa/as-is-clause" },
        { title: "What qualifies as a deceptive act?", to: "/texas-dtpa/what-qualifies-as-deceptive" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "What is the statute of limitations?", to: "/texas-dtpa/statute-of-limitations" },
      ]}
    />
  );
}
