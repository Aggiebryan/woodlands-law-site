import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { IntakeField, toOptions } from "@/components/schedule/intakeFields";

// Kept apart from the new-client webhook so a client's question never becomes a lead or a new contact.
// DRAFT: this address has no workflow behind it yet. Build and publish one in n8n before this form goes live.
const CLIENT_WEBHOOK_URL = "https://n8n.twlf.app/webhook/client-question";

const formSchema = z.object({
  name: z.string().trim().min(1, "Please enter your full name."),
  phone: z.string().min(10, "Please enter a 10-digit phone number."),
  matter: z.string().trim().min(1, "Please tell us which matter this is about."),
  question: z.string().trim().min(1, "Please enter your question."),
  bestTime: z.string().min(1, "Please choose a time."),
});

const CurrentClientForm = ({ onBack }: { onBack: () => void }) => {
  const [sent, setSent] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "", matter: "", question: "", bestTime: "" },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      const res = await fetch(CLIENT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_platform: "website_current_client",
          name: data.name,
          phone: data.phone,
          matter: data.matter,
          question: data.question,
          best_time_to_call: data.bestTime,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error("Server error");
      setSent(true);
    } catch {
      toast({
        title: "Your question was not sent",
        description: "Please call +1 (832) 626-0116.",
        variant: "destructive",
      });
    }
  });

  if (sent) {
    return (
      <div role="status" className="bg-background border border-border rounded p-8 text-center">
        <Check className="w-8 h-8 text-green-600 mx-auto mb-4" aria-hidden="true" />
        <h2 className="font-serif text-2xl text-foreground mb-2">Question Received</h2>
        <p className="text-sm text-muted-foreground">
          Your question has been sent to our office. You do not need to book an appointment.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} noValidate className="bg-background border border-border rounded p-5 md:p-8">
        <h2 className="font-serif text-[22px] text-foreground mb-1">Ask About Your Matter</h2>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
          This goes to our office, and there is no form to repeat or appointment to book. If you have a court date or
          deadline this week, call <a href="tel:+18326260116" className="font-semibold text-law-purple underline">+1 (832) 626-0116</a>.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <IntakeField control={form.control} name="name" label="Full Name" autoComplete="name" />
          <IntakeField control={form.control} name="phone" label="Phone Number" kind="tel" />
        </div>
        <IntakeField control={form.control} name="matter" label="Which Matter Is This About?" className="mb-5"
          hint="The matter number, the other side's name, or a few words." />
        <IntakeField control={form.control} name="question" label="Your Question" kind="textarea" className="mb-5" />
        <IntakeField control={form.control} name="bestTime" label="Best Time to Call" kind="choice" options={toOptions(["Morning", "Afternoon", "Any time"])} />
        <div className="flex justify-between mt-9 pt-7 border-t border-border">
          <Button type="button" variant="outline" onClick={onBack}>← Back</Button>
          <Button type="submit" disabled={isSubmitting} className="btn-gold-metallic px-8">
            {isSubmitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending…</> : "Send Question"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default CurrentClientForm;
