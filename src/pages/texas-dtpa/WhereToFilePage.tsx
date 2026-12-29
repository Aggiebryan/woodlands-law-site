import AnswerFirstDtpaPageTemplate from "@/components/dtpa/AnswerFirstDtpaPageTemplate";

export default function WhereToFilePage() {
  return (
    <AnswerFirstDtpaPageTemplate
      title="Where can a Texas DTPA lawsuit be filed?"
      directAnswer="A Texas DTPA lawsuit can be filed in a Texas district court or county court at law with jurisdiction over the amount in controversy. Venue is generally proper in the county where all or a substantial part of the events giving rise to the claim occurred, where an individual defendant resided when the claim accrued, or where a business defendant has its principal office in Texas. The DTPA also permits suit in a county where the defendant or its authorized agent solicited the transaction. Justice courts may have jurisdiction for smaller claims."
      rule={[
        "District courts have general jurisdiction and hear DTPA claims above their minimum amount in controversy.",
        "County courts at law may have jurisdiction depending on the amount in controversy.",
        "Justice courts may have jurisdiction for claims within their monetary limits.",
        "Venue is governed by Tex. Bus. & Com. Code § 17.56 and Chapter 15 of the Texas Civil Practice and Remedies Code.",
      ]}
      elements={[
        "The court must have subject matter jurisdiction over the claim.",
        "The amount in controversy determines which court level is appropriate.",
        "Venue must be proper under Texas venue statutes.",
        "The defendant must be subject to personal jurisdiction in Texas.",
      ]}
      defenses={[
        "The court lacks subject matter jurisdiction.",
        "Venue is improper in the chosen county.",
        "The defendant is not subject to personal jurisdiction in Texas.",
        "An enforceable forum-selection or arbitration clause requires the dispute to be heard elsewhere.",
      ]}
      related={[
        { title: "What is the statute of limitations?", to: "/texas-dtpa/statute-of-limitations" },
        { title: "Is pre-suit notice required?", to: "/texas-dtpa/pre-suit-notice" },
        { title: "What steps should a consumer take before filing?", to: "/texas-dtpa/steps-before-filing" },
        { title: "Can DTPA claims be brought as a class action?", to: "/texas-dtpa/class-actions" },
        { title: "What damages are available?", to: "/texas-dtpa/damages-available" },
        { title: "What are common defenses?", to: "/texas-dtpa/common-defenses" },
      ]}
    />
  );
}
