// Questions asked only for the chosen matter type. Answers are sent with the summary, so every system that already
// receives an intake (Clio note, task, staff email, Clio Grow lead) shows them without a change on its side.
export interface Question {
  key: string;
  label: string;
  hint?: string;
  options?: string[];
  type?: "date";
  optional?: boolean;
}

const YES_NO = ["Yes", "No"];
const YES_NO_UNSURE = ["Yes", "No", "Not sure"];

export const matterTypes: Record<string, string> = {
  dtpa: "DTPA / Consumer Protection",
  insurance: "Insurance Dispute",
  personal_injury: "Personal Injury",
  estate_planning: "Estate Planning",
  probate: "Probate",
  business_litigation: "Business Litigation",
  other: "Other",
};

// The incident date is required for these because time limits run from it.
export const incidentDateLabels: Record<string, string> = {
  dtpa: "Date of Purchase or Work",
  insurance: "Date of Loss",
  personal_injury: "Date of Injury",
};

// Asked for these types and sent as the business involved.
export const companyLabels: Record<string, string> = {
  insurance: "Insurance Company",
  business_litigation: "Legal Name of Your Business",
};

export const matterQuestions: Record<string, Question[]> = {
  dtpa: [
    { key: "purchase", label: "What Did You Buy or Hire Them to Do?" },
    { key: "price", label: "Price or Contract Amount" },
    { key: "arbitration", label: "Does the Contract Mention Arbitration?", options: YES_NO_UNSURE },
    { key: "notice", label: "Have You Sent Them a Written Complaint or Demand?", options: YES_NO },
  ],
  insurance: [
    { key: "claim_number", label: "Claim Number", hint: "Enter “Not sure” if you do not have it." },
    { key: "claim_status", label: "Where Does the Claim Stand?", options: ["Denied", "Underpaid", "No decision yet"] },
    { key: "amount_paid", label: "Amount Paid So Far", hint: "Enter 0 if nothing has been paid." },
  ],
  personal_injury: [
    { key: "injury", label: "What Injuries Did You Have?" },
    { key: "treatment", label: "Have You Seen a Doctor?", options: ["Yes, still treating", "Yes, finished", "No"] },
    { key: "insurers", label: "Insurance Companies Involved", hint: "Yours and theirs. Enter “Not sure” if you do not know." },
    { key: "police_report", label: "Was a Police or Incident Report Made?", options: YES_NO_UNSURE },
  ],
  probate: [
    { key: "decedent", label: "Full Name of the Person Who Died" },
    { key: "date_of_death", label: "Date of Death", type: "date" },
    { key: "residence_county", label: "County Where They Lived" },
    { key: "will", label: "Is There a Will?", options: YES_NO_UNSURE },
    { key: "real_property", label: "Did They Own Real Estate?", options: YES_NO_UNSURE },
    { key: "heirs", label: "Names of Spouse, Children, or Other Heirs" },
  ],
  estate_planning: [
    { key: "marital_status", label: "Marital Status", options: ["Single", "Married", "Divorced", "Widowed"] },
    { key: "minor_children", label: "Do You Have Children Under 18?", options: YES_NO },
    { key: "real_property", label: "Do You Own Real Estate?", options: YES_NO },
    { key: "existing_documents", label: "Do You Already Have a Will or Trust?", options: YES_NO },
  ],
  business_litigation: [
    { key: "contract", label: "Is There a Written Contract?", options: YES_NO_UNSURE },
    { key: "suit_filed", label: "Has a Lawsuit Been Filed?", options: YES_NO_UNSURE },
    { key: "cause_number", label: "Cause Number, If There Is a Lawsuit", optional: true },
  ],
  other: [],
};

export const amountRanges = ["Under $20,000", "$20,000 to $100,000", "$100,000 to $250,000", "Over $250,000", "Not sure"];
