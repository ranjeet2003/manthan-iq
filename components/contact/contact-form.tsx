"use client";

import { useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleAlert, CircleCheck, LoaderCircle, RotateCcw, Send } from "lucide-react";
import { toast } from "sonner";
import { submitContactForm, IntegrationError, type ContactPayload } from "@/lib/integrations";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";

export const contactSubjects = [
  "कोर्स की जानकारी",
  "टेस्ट सीरीज़",
  "नामांकन व भुगतान",
  "तकनीकी सहायता",
  "अध्ययन सामग्री",
  "अन्य",
] as const;

type Field = keyof ContactPayload;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

interface Option {
  slug: string;
  title: string;
}

interface ContactFormProps {
  courses: Option[];
  testSeries: Option[];
  syncUrl?: boolean;
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[6-9]\d{9}$/;

function validate(values: ContactPayload): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।";
  if (!emailRe.test(values.email.trim())) errors.email = "कृपया मान्य ईमेल पता लिखें, जैसे name@example.com";
  const digits = values.phone.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
  if (!phoneRe.test(digits)) errors.phone = "कृपया 10 अंकों का मान्य मोबाइल नंबर लिखें (6–9 से शुरू)।";
  if (!values.subject) errors.subject = "कृपया विषय चुनें।";
  if (values.message.trim().length < 20) errors.message = "संदेश कम से कम 20 अक्षरों का होना चाहिए।";
  return errors;
}

/** Reads ?course= / ?test-series= to prefill; must be inside <Suspense> when syncUrl. */
export function ContactForm({ courses, testSeries, syncUrl = false }: ContactFormProps) {
  return syncUrl ? (
    <PrefilledForm courses={courses} testSeries={testSeries} />
  ) : (
    <FormView initial={emptyValues()} />
  );
}

function emptyValues(): ContactPayload {
  return { name: "", email: "", phone: "", subject: "", message: "" };
}

function PrefilledForm({ courses, testSeries }: Omit<ContactFormProps, "syncUrl">) {
  const params = useSearchParams();
  const course = courses.find((c) => c.slug === params.get("course"));
  const series = testSeries.find((s) => s.slug === params.get("test-series"));
  const initial = emptyValues();
  if (course) {
    initial.subject = "कोर्स की जानकारी";
    initial.message = `नमस्ते, मुझे “${course.title}” के बारे में अधिक जानकारी चाहिए — बैच की तिथि, शुल्क और नामांकन प्रक्रिया।`;
  } else if (series) {
    initial.subject = "टेस्ट सीरीज़";
    initial.message = `नमस्ते, मुझे “${series.title}” के बारे में अधिक जानकारी चाहिए।`;
  }
  return <FormView key={params.toString()} initial={initial} />;
}

function FormView({ initial }: { initial: ContactPayload }) {
  const uid = useId();
  const [values, setValues] = useState<ContactPayload>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const set = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };

  const blur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, subject: true, message: true });
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      document.getElementById(`${uid}-${firstInvalid}`)?.focus();
      toast.error("कृपया फ़ॉर्म की त्रुटियाँ ठीक करें");
      return;
    }
    setStatus("submitting");
    try {
      const result = await submitContactForm(values);
      setServerMessage(result.message);
      setStatus("success");
      toast.success("संदेश सत्यापित", { description: "डेमो मोड — कोई डेटा भेजा नहीं गया।" });
    } catch (err) {
      setServerMessage(
        err instanceof IntegrationError ? err.message : "कुछ गड़बड़ हो गई। कृपया थोड़ी देर बाद दोबारा प्रयास करें।",
      );
      setStatus("error");
      toast.error("संदेश नहीं भेजा जा सका");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-panel border border-line bg-surface px-6 py-14 text-center" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-success-soft text-success">
          <CircleCheck className="size-7" aria-hidden="true" />
        </span>
        <p className="mt-5 font-display text-2xl font-bold text-navy-900">धन्यवाद, {values.name.split(" ")[0]}!</p>
        <p className="mt-2 max-w-md leading-[1.8] text-muted">{serverMessage}</p>
        <p className="mt-1 text-sm text-faint">बैकएंड जुड़ने के बाद हमारी टीम आपसे संपर्क करेगी।</p>
        <Button
          variant="outline"
          className="mt-7"
          onClick={() => {
            setValues(emptyValues());
            setTouched({});
            setErrors({});
            setStatus("idle");
          }}
        >
          <RotateCcw aria-hidden="true" />
          नया संदेश लिखें
        </Button>
      </div>
    );
  }

  const fieldError = (field: Field) => (touched[field] ? errors[field] : undefined);
  const describe = (field: Field) => (fieldError(field) ? `${uid}-${field}-error` : undefined);

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-panel border border-line bg-surface p-6 sm:p-8">
      <p className="font-display text-xl font-bold text-navy-900">हमें संदेश भेजें</p>
      <p className="mt-1 text-sm text-muted">
        <span className="text-danger">*</span> चिह्नित सभी फ़ील्ड आवश्यक हैं।
      </p>

      {status === "error" && (
        <div role="alert" className="mt-5 flex gap-3 rounded-btn border border-danger/25 bg-danger-soft p-4 text-sm text-danger">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">संदेश नहीं भेजा जा सका</p>
            <p className="mt-0.5">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <FieldWrap id={`${uid}-name`} label="पूरा नाम" error={fieldError("name")}>
          <Input
            id={`${uid}-name`}
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={!!fieldError("name")}
            aria-describedby={describe("name")}
            placeholder="जैसे: राहुल वर्मा"
          />
        </FieldWrap>
        <FieldWrap id={`${uid}-phone`} label="मोबाइल नंबर" error={fieldError("phone")}>
          <Input
            id={`${uid}-phone`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={() => blur("phone")}
            aria-invalid={!!fieldError("phone")}
            aria-describedby={describe("phone")}
            placeholder="10 अंकों का मोबाइल नंबर"
          />
        </FieldWrap>
        <FieldWrap id={`${uid}-email`} label="ईमेल" error={fieldError("email")}>
          <Input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={!!fieldError("email")}
            aria-describedby={describe("email")}
            placeholder="name@example.com"
          />
        </FieldWrap>
        <FieldWrap id={`${uid}-subject`} label="विषय" error={fieldError("subject")}>
          <NativeSelect
            id={`${uid}-subject`}
            value={values.subject}
            onChange={(e) => set("subject", e.target.value)}
            onBlur={() => blur("subject")}
            aria-invalid={!!fieldError("subject")}
            aria-describedby={describe("subject")}
            className={cn(!values.subject && "text-faint")}
          >
            <option value="" disabled>
              विषय चुनें
            </option>
            {contactSubjects.map((s) => (
              <option key={s} value={s} className="text-ink">
                {s}
              </option>
            ))}
          </NativeSelect>
        </FieldWrap>
        <FieldWrap id={`${uid}-message`} label="संदेश" error={fieldError("message")} className="sm:col-span-2">
          <Textarea
            id={`${uid}-message`}
            rows={5}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={!!fieldError("message")}
            aria-describedby={describe("message")}
            placeholder="अपना प्रश्न या ज़रूरत विस्तार से लिखें…"
            maxLength={1000}
          />
          <p className="mt-1.5 text-right text-xs text-faint tabular">{values.message.length}/1000</p>
        </FieldWrap>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-faint">
          डेमो मोड: यह फ़ॉर्म अभी किसी सर्वर से जुड़ा नहीं है। सबमिट करने पर आपकी जानकारी कहीं संग्रहीत नहीं होती।
        </p>
        <Button type="submit" size="lg" disabled={status === "submitting"} className="shrink-0">
          {status === "submitting" ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              भेजा जा रहा है…
            </>
          ) : (
            <>
              <Send aria-hidden="true" />
              संदेश भेजें
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function FieldWrap({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id}>
        {label} <span className="text-danger">*</span>
      </Label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger">
          <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
