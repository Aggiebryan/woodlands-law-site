import type { ReactNode } from "react";
import { type Control, type FieldPath, type FieldValues, useFormContext } from "react-hook-form";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Option = { value: string; label: string };

interface IntakeFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: ReactNode;
  kind?: "text" | "email" | "tel" | "date" | "textarea" | "select" | "choice";
  options?: Option[];
  placeholder?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  autoComplete?: string;
}

export const toOptions = (values: string[]): Option[] => values.map((value) => ({ value, label: value }));

export function IntakeField<T extends FieldValues>({
  control, name, label, kind = "text", options = [], placeholder, hint, optional, className, autoComplete,
}: IntakeFieldProps<T>) {
  const { clearErrors } = useFormContext<T>();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { onChange, ...rest }, fieldState }) => {
        // Moving between steps checks the fields without submitting, so an answer has to clear its own error.
        const field = { ...rest, onChange: (value: unknown) => { onChange(value); if (fieldState.error) clearErrors(name); } };
        return (
        <FormItem className={className}>
          <FormLabel className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
            {label} {optional ? <span className="normal-case tracking-normal">(optional)</span> : <span className="text-law-gold">*</span>}
          </FormLabel>
          {kind === "select" ? (
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
          ) : (
            <FormControl>
              {kind === "choice" ? (
                <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-wrap gap-2 mt-1">
                  {options.map((o) => (
                    <label
                      key={o.value}
                      className={`inline-flex items-center px-4 py-2 border rounded-sm text-sm font-medium cursor-pointer transition-all focus-within:ring-2 focus-within:ring-law-gold focus-within:ring-offset-2 ${
                        field.value === o.value
                          ? "border-law-gold text-law-purple bg-law-gold/10"
                          : "border-border text-muted-foreground hover:border-foreground/30"
                      }`}
                    >
                      <RadioGroupItem value={o.value} className="sr-only" />
                      {o.label}
                    </label>
                  ))}
                </RadioGroup>
              ) : kind === "textarea" ? (
                <Textarea className="min-h-[110px]" placeholder={placeholder} {...field} />
              ) : kind === "tel" ? (
                <PhoneInput value={field.value} onChange={field.onChange} autoComplete="tel" />
              ) : (
                <Input type={kind} placeholder={placeholder} autoComplete={autoComplete} {...field} />
              )}
            </FormControl>
          )}
          {hint && <FormDescription className="text-sm">{hint}</FormDescription>}
          <FormMessage />
        </FormItem>
        );
      }}
    />
  );
}
