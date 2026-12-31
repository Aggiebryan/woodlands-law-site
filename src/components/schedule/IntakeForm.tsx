import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, Shield } from "lucide-react";
import ConsultationFees from "@/components/schedule/ConsultationFees";
import CurrentClientForm from "@/components/schedule/CurrentClientForm";
import { IntakeField, toOptions } from "@/components/schedule/intakeFields";
import {
  amountRanges, companyLabels, incidentDateLabels, matterQuestions, matterTypes,
} from "@/components/schedule/intakeQuestions";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";

const WEBHOOK_URL = "https://n8n.twlf.app/webhook/intake-web";

// Every rule is in one check, because zod skips cross-field checks while any single field still fails.
const formSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string(),
  email: z.string(),
  preferredContact: z.string(),
  language: z.string(),
  referralSource: z.string(),
  matterType: z.string(),
  county: z.string(),
  opposingParties: z.string(),
  otherPeople: z.string(),
  incidentDate: z.string(),
  companyName: z.string(),
  hasDeadline: z.string(),
  deadlineDate: z.string(),
  hasLawyer: z.string(),
  lawyerName: z.string(),
  amount: z.string(),
  summaryOfIssue: z.string(),
  details: z.record(z.string()),
}).superRefine((v, ctx) => {
  const need = (ok: unknown, path: string[], message: string) => {
    if (!ok) ctx.addIssue({ code: z.ZodIssueCode.custom, path, message });
  };
  need(v.firstName.trim(), ["firstName"], "Please enter your first name.");
  need(v.lastName.trim(), ["lastName"], "Please enter your last name.");
  need(v.phone.length >= 10, ["phone"], "Please enter a 10-digit phone number.");
  need(z.string().email().safeParse(v.email).success, ["email"], "Please enter a valid email.");
  need(v.matterType, ["matterType"], "Please choose a matter type.");
  need(v.county, ["county"], "Please choose a county.");
  need(v.opposingParties.trim(), ["opposingParties"], "Please enter a name, “None,” or “I don't know.”");
  need(v.otherPeople.trim(), ["otherPeople"], "Please enter a name or “None.”");
  need(v.hasDeadline, ["hasDeadline"], "Please choose Yes or No.");
  need(v.hasDeadline !== "Yes" || v.deadlineDate, ["deadlineDate"], "Please enter the date.");
  need(v.hasLawyer, ["hasLawyer"], "Please choose Yes or No.");
  need(v.hasLawyer !== "Yes" || v.lawyerName.trim(), ["lawyerName"], "Please enter the lawyer's name.");
  need(!incidentDateLabels[v.matterType] || v.incidentDate, ["incidentDate"], "Please enter the date. Your best estimate is fine.");
  need(!companyLabels[v.matterType] || v.companyName.trim(), ["companyName"], "Please enter the name.");
  need(v.amount, ["amount"], "Please choose a range or “Not sure.”");
  need(v.summaryOfIssue.trim().length >= 10, ["summaryOfIssue"], "Please describe your matter.");
  for (const q of matterQuestions[v.matterType] || []) {
    need(q.optional || v.details[q.key]?.trim(), ["details", q.key], q.options ? "Please choose one." : "Please answer this question.");
  }
});

export type IntakeValues = z.infer<typeof formSchema>;

// The answers that have no field of their own in Clio, labeled and in order.
const extraAnswers = (v: IntakeValues): [string, string][] => [
  ["Other people involved", v.otherPeople],
  ["Court date, deadline or papers served", v.hasDeadline === "Yes" ? v.deadlineDate : "No"],
  ["Another lawyer now or before", v.hasLawyer === "Yes" ? v.lawyerName : "No"],
  ["Amount at stake", v.amount],
  ...(matterQuestions[v.matterType] || [])
    .filter((q) => v.details[q.key]?.trim())
    .map((q): [string, string] => [q.label.replace("?", ""), v.details[q.key]]),
];

// Answers typed for one matter type are dropped if the visitor switches to another.
const incidentDateFor = (v: IntakeValues) => (incidentDateLabels[v.matterType] ? v.incidentDate : "");
const companyFor = (v: IntakeValues) => (companyLabels[v.matterType] ? v.companyName : "");

const urgencyFor = (v: IntakeValues) => {
  if (v.hasDeadline !== "Yes") return "normal";
  const days = (new Date(`${v.deadlineDate}T23:59:59`).getTime() - Date.now()) / 86400000;
  return days >= 0 && days <= 8 ? "urgent" : "high";
};

const stepFields: Record<number, (keyof IntakeValues)[]> = {
  1: ["firstName", "lastName", "phone", "email"],
  2: ["matterType", "county", "opposingParties", "otherPeople", "hasDeadline", "deadlineDate", "hasLawyer", "lawyerName"],
  3: ["incidentDate", "companyName", "details", "amount", "summaryOfIssue"],
};
const steps = ["You", "Matter", "Details", "Review"];

interface IntakeFormProps {
  onSubmitSuccess: (data: IntakeValues) => void;
}

const NewClientForm = ({ onSubmitSuccess, onBack }: IntakeFormProps & { onBack: () => void }) => {
  const [step, setStep] = useState(1);
  const form = useForm<IntakeValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "", lastName: "", phone: "", email: "", preferredContact: "phone", language: "English",
      referralSource: "", matterType: "", county: "", opposingParties: "", otherPeople: "", incidentDate: "",
      companyName: "", hasDeadline: "", deadlineDate: "", hasLawyer: "", lawyerName: "", amount: "",
      summaryOfIssue: "",
      details: Object.fromEntries(Object.values(matterQuestions).flat().map((q) => [q.key, ""])),
    },
  });
  const { control } = form;
  const { isSubmitting } = form.formState;
  const [matterType, hasDeadline, hasLawyer] = form.watch(["matterType", "hasDeadline", "hasLawyer"]);

  const next = async () => {
    if (!(await form.trigger(stepFields[step], { shouldFocus: true }))) return;
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      const payload = {
        source_platform: "website_react_intake",
        first_name: data.firstName.trim(),
        last_name: data.lastName.trim(),
        phone: data.phone,
        email: data.email,
        preferred_contact_method: data.preferredContact,
        language_preference: data.language,
        referral_source: data.referralSource,
        matter_type: data.matterType,
        county: data.county,
        incident_date: incidentDateFor(data),
        company_name: companyFor(data),
        opposing_parties: data.opposingParties,
        summary_of_issue: [data.summaryOfIssue.trim(), "", ...extraAnswers(data).map(([k, a]) => `${k}: ${a}`)].join("\n"),
        damages_description: "",
        urgency_level: urgencyFor(data),
        submittedAt: new Date().toISOString(),
      };

      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Server error");
      // Also add the intake to Clio Grow. The firm already has it by email, so a failure here never stops the visitor.
      fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => undefined);
      // Track form submission in GTM/GA4
      const w = window as Window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "form_submission", form_name: "intake_form", matter_type: data.matterType });
      onSubmitSuccess(data);
    } catch {
      toast({
        title: "Your form was not sent",
        description: "Please call +1 (832) 626-0116.",
        variant: "destructive",
      });
    }
  });

  const v = form.getValues();
  const review: [string, string][] = [
    ["Name", `${v.firstName} ${v.lastName}`],
    ["Phone", v.phone],
    ["Email", v.email],
    ["Contact by", v.preferredContact],
    ["Matter type", matterTypes[v.matterType]],
    ["County", v.county],
    ["Other side", v.opposingParties],
    [incidentDateLabels[v.matterType], incidentDateFor(v)],
    [companyLabels[v.matterType], companyFor(v)],
    ...extraAnswers(v),
    ["What happened", v.summaryOfIssue],
  ];

  return (
    <>
      <ol className="flex items-center justify-center mb-4 px-1" aria-label="Form steps">
        {steps.map((label, i) => {
          const num = i + 1;
          return (
            <li key={label} aria-current={step === num ? "step" : undefined} className="flex items-center">
              {i > 0 && <div className="w-2 sm:w-10 h-px bg-muted-foreground/20 mx-1 sm:mx-3" />}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium border-[1.5px] ${
                  step === num
                    ? "border-law-gold bg-law-gold text-white"
                    : step > num
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-muted-foreground/30 text-muted-foreground bg-background"
                }`}
              >
                {step > num ? <Check className="w-3.5 h-3.5" /> : num}
              </div>
              <span className={`ml-1 sm:ml-2.5 text-sm font-medium ${step === num ? "text-foreground" : "text-muted-foreground"}`}>
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      <Form {...form}>
        <form onSubmit={onSubmit} noValidate className="bg-background border border-border rounded p-5 md:p-8 mb-8">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-[22px] text-foreground mb-1">Contact Information</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">How we reach you about your request.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <IntakeField control={control} name="firstName" label="First Name" autoComplete="given-name" />
                <IntakeField control={control} name="lastName" label="Last Name" autoComplete="family-name" />
                <IntakeField control={control} name="phone" label="Phone Number" kind="tel" />
                <IntakeField control={control} name="email" label="Email Address" kind="email" autoComplete="email" />
              </div>
              <IntakeField control={control} name="preferredContact" label="Best Way to Reach You" kind="choice"
                options={[{ value: "phone", label: "Phone" }, { value: "email", label: "Email" }, { value: "text", label: "Text" }]} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <IntakeField control={control} name="language" label="Language" kind="select"
                  options={[{ value: "English", label: "English" }, { value: "Spanish", label: "Spanish / Español" }, { value: "Other", label: "Other" }]} />
                <IntakeField control={control} name="referralSource" label="How Did You Hear About Us?" kind="select" optional
                  options={[
                    { value: "google", label: "Google Search" },
                    { value: "referral_attorney", label: "Attorney Referral" },
                    { value: "referral_client", label: "Client Referral" },
                    { value: "facebook", label: "Facebook" },
                    { value: "instagram", label: "Instagram" },
                    { value: "website", label: "Website / Blog" },
                    { value: "other", label: "Other" },
                  ]} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-[22px] text-foreground mb-1">Your Matter</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We check these names for conflicts of interest before we speak with you.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <IntakeField control={control} name="matterType" label="Type of Matter" kind="select"
                  options={Object.entries(matterTypes).map(([value, label]) => ({ value, label }))} />
                <IntakeField control={control} name="county" label="County" kind="select"
                  options={[
                    { value: "Montgomery", label: "Montgomery County" },
                    { value: "Harris", label: "Harris County" },
                    { value: "Fort Bend", label: "Fort Bend County" },
                    { value: "Walker", label: "Walker County" },
                    { value: "Other", label: "Other Texas County" },
                    { value: "Federal", label: "Federal / Southern District of Texas" },
                    { value: "Outside Texas", label: "Outside Texas" },
                  ]} />
              </div>
              <IntakeField control={control} name="opposingParties" label="Everyone on the Other Side"
                hint="Full names of people and businesses. Enter “None” or “I don't know” if that is the case." />
              <IntakeField control={control} name="otherPeople" label="Anyone Else Involved"
                hint="A spouse, co-owner, or insurance company, for example. Enter “None” if there is no one." />
              <IntakeField control={control} name="hasDeadline" label="Do You Have a Court Date or Deadline, or Have You Been Served With Papers?"
                kind="choice" options={toOptions(["Yes", "No"])} />
              {hasDeadline === "Yes" && (
                <IntakeField control={control} name="deadlineDate" label="Date" kind="date" className="md:w-1/2"
                  hint="The court date or deadline. If you know only when you were served, enter that." />
              )}
              <IntakeField control={control} name="hasLawyer" label="Has Another Lawyer Worked on This, Now or Before?"
                kind="choice" options={toOptions(["Yes", "No"])} />
              {hasLawyer === "Yes" && <IntakeField control={control} name="lawyerName" label="Lawyer's Name" className="md:w-1/2" />}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-serif text-[22px] text-foreground">{matterTypes[matterType]} Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {incidentDateLabels[matterType] && (
                  <IntakeField control={control} name="incidentDate" label={incidentDateLabels[matterType]} kind="date" hint="Your best estimate is fine." />
                )}
                {companyLabels[matterType] && <IntakeField control={control} name="companyName" label={companyLabels[matterType]} />}
                {(matterQuestions[matterType] || []).map((q) => (
                  <IntakeField key={q.key} control={control} name={`details.${q.key}`} label={q.label} hint={q.hint} optional={q.optional}
                    kind={q.options ? "choice" : q.type || "text"} options={toOptions(q.options || [])} />
                ))}
                <IntakeField control={control} name="amount" label="Amount at Stake" kind="select" options={toOptions(amountRanges)} />
              </div>
              <IntakeField control={control} name="summaryOfIssue" label="What Happened, and What Do You Want Done?" kind="textarea" />
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="font-serif text-[22px] text-foreground mb-1">Review &amp; Submit</h2>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">Check your answers before you submit.</p>
              <div className="bg-law-gold/5 border border-law-gold/25 border-l-[3px] border-l-law-gold rounded-sm p-4 mb-7 text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
                <Shield className="w-4 h-4 text-law-gold mt-0.5 flex-shrink-0" />
                <p>
                  <strong className="text-foreground font-medium">Confidentiality Notice.</strong> The information you
                  submit is protected by attorney-client privilege to the extent permitted by Texas law. Submission
                  does not create an attorney-client relationship, but all information will be treated as
                  confidential.
                </p>
              </div>
              <dl className="text-sm">
                {review.filter(([label, value]) => label && value).map(([label, value]) => (
                  <div key={label} className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-x-4 py-2 border-b border-border">
                    <dt className="text-muted-foreground font-medium">{label}</dt>
                    <dd className="text-foreground break-words whitespace-pre-line">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="flex justify-between mt-9 pt-7 border-t border-border">
            <Button type="button" variant="outline" onClick={() => (step === 1 ? onBack() : setStep(step - 1))}>← Back</Button>
            {step < 4 ? (
              <Button key="next" type="button" className="btn-gold-metallic px-8" onClick={next}>Continue →</Button>
            ) : (
              <Button key="submit" type="submit" disabled={isSubmitting} className="btn-gold-metallic px-8">
                {isSubmitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting…</> : "Submit and Choose a Time"}
              </Button>
            )}
          </div>
        </form>
      </Form>
      <ConsultationFees />
    </>
  );
};

const IntakeForm = ({ onSubmitSuccess }: IntakeFormProps) => {
  const [visitor, setVisitor] = useState<"new" | "client" | null>(null);

  return (
    <div className="max-w-3xl mx-auto">
      {visitor === null && (
        <>
          <div className="bg-background border border-border rounded p-5 md:p-8 mb-8">
            <h2 className="font-serif text-[22px] text-foreground mb-5">Are you a current client of the firm?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {([
                ["new", "No, I need a lawyer", "Tell us about your matter and choose a consultation time."],
                ["client", "Yes, I am a client", "Ask a question or get an update on your matter."],
              ] as const).map(([value, title, text]) => (
                <button key={value} type="button" onClick={() => setVisitor(value)}
                  className="flex flex-col items-start text-left border border-border rounded p-5 hover:border-law-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-law-gold">
                  <span className="block font-semibold text-law-purple mb-1">{title}</span>
                  <span className="block text-sm text-muted-foreground">{text}</span>
                </button>
              ))}
            </div>
          </div>
          <ConsultationFees />
        </>
      )}
      {visitor === "new" && <NewClientForm onSubmitSuccess={onSubmitSuccess} onBack={() => setVisitor(null)} />}
      {visitor === "client" && <CurrentClientForm onBack={() => setVisitor(null)} />}
    </div>
  );
};

export default IntakeForm;
