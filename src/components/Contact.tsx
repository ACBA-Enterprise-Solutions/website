import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { COMPANY, INQUIRY_TYPES, type InquiryType } from "@/data/siteData";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactProps {
  prefill: {
    message: string;
    inquiryType: InquiryType;
    version: number;
  } | null;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const NEXT_STEPS = [
  "We review your inquiry and current business workflow.",
  "We schedule a focused consultation call to align on goals.",
  "You receive a clear technical scope, milestones, and timeline.",
];

export function Contact({ prefill }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    company: "",
    inquiryType: "Not sure yet",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefill) {
      setValues((prev) => ({
        ...prev,
        inquiryType: prefill.inquiryType,
        message: prefill.message,
      }));
      setErrors((prev) => ({ ...prev, message: undefined }));
      setSubmitted(false);
    }
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        "Please share a short overview of your project (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues({
      name: "",
      email: "",
      company: "",
      inquiryType: "Not sure yet",
      message: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[${values.inquiryType}] Consultation Request — ${values.company || values.name}`,
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company || "N/A"}\nSolution Needed: ${values.inquiryType}\n\nProject Details:\n${values.message}`,
  )}`;

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Contact Us
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Ready to Build Your Next Business System?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Tell us about the software or internal workflow you need to build.
              We respond promptly with practical next steps.
            </p>

            <div className="mt-8 space-y-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Direct Corporate Email
                </div>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-2 inline-flex items-center gap-2 break-all text-sm font-semibold text-slate-900 transition-colors hover:text-blue-600"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-600" strokeWidth={1.75} />
                  <span>{COMPANY.email}</span>
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Consultation Process
                </div>
                <ol className="mt-3 space-y-3">
                  {NEXT_STEPS.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-semibold text-blue-600">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="rounded-xl border-slate-200 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                {submitted ? (
                  <div className="space-y-5 py-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        Consultation request prepared
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        Thank you,{" "}
                        <span className="font-semibold text-slate-900">{values.name}</span>.
                        Open your email application below to send your{" "}
                        <span className="font-semibold text-slate-900">
                          {values.inquiryType}
                        </span>{" "}
                        inquiry directly to{" "}
                        <span className="font-semibold text-slate-900">{COMPANY.name}</span>.
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                      <Button asChild className="w-full sm:w-auto">
                        <a href={mailtoHref}>
                          <Mail className="h-4 w-4" strokeWidth={1.75} />
                          Open in Email Client
                        </a>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="w-full sm:w-auto"
                      >
                        Send Another Inquiry
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-slate-900"
                        >
                          Full Name <span className="text-blue-600">*</span>
                        </label>
                        <Input
                          id="contact-name"
                          name="name"
                          placeholder="Alex Rivera"
                          value={values.name}
                          aria-invalid={Boolean(errors.name)}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                        />
                        {errors.name && (
                          <p className="text-xs text-destructive">{errors.name}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-slate-900"
                        >
                          Work Email <span className="text-blue-600">*</span>
                        </label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="alex@company.com"
                          value={values.email}
                          aria-invalid={Boolean(errors.email)}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                        />
                        {errors.email && (
                          <p className="text-xs text-destructive">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Company Name
                      </label>
                      <Input
                        id="contact-company"
                        name="company"
                        placeholder="Your organization (optional)"
                        value={values.company}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, company: e.target.value }))
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <span className="block text-sm font-medium text-slate-900">
                        Solution Needed
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {INQUIRY_TYPES.map((type) => {
                          const selected = values.inquiryType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() =>
                                setValues((prev) => ({ ...prev, inquiryType: type }))
                              }
                              className={cn(
                                "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                selected
                                  ? "border-blue-600 bg-blue-600 text-white"
                                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                              )}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Project Details <span className="text-blue-600">*</span>
                      </label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        placeholder="Describe your operational goals, target users, and the workflows you want to improve..."
                        value={values.message}
                        aria-invalid={Boolean(errors.message)}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                      />
                      {errors.message && (
                        <p className="text-xs text-destructive">{errors.message}</p>
                      )}
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        Submit Inquiry
                        <Send className="h-4 w-4" strokeWidth={1.75} />
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
