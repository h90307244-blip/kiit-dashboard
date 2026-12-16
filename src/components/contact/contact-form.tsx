"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Send,
} from "lucide-react";

import { buttonStyles } from "@/components/ui/button";
import {
  contactFormSchema,
  toFieldErrors,
  type ContactFormValues,
} from "@/lib/validation/contact";
import { INQUIRY_TYPE_LABELS, INQUIRY_TYPE_VALUES } from "@/lib/types";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";
type ValidatedField = "name" | "email" | "message";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  inquiryType: "internship",
  message: "",
  website: "",
};

interface ContactApiResponse {
  ok: boolean;
  data?: { id: string; receivedAt: string };
  error?: { message?: string; fields?: Record<string, string> };
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [receipt, setReceipt] = useState<{ id: string; receivedAt: string } | null>(null);

  const isSubmitting = status === "submitting";

  function updateField<K extends keyof ContactFormValues>(
    key: K,
    value: ContactFormValues[K],
  ) {
    setValues((previous) => ({ ...previous, [key]: value }));

    if (fieldErrors[key]) {
      setFieldErrors((previous) => {
        const next = { ...previous };
        delete next[key];
        return next;
      });
    }

    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  }

  function validateOnBlur(field: ValidatedField) {
    const result = contactFormSchema.shape[field].safeParse(values[field]);

    setFieldErrors((previous) => {
      const next = { ...previous };
      if (result.success) {
        delete next[field];
      } else {
        next[field] = result.error.issues[0]?.message ?? "This field is invalid.";
      }
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const parsed = contactFormSchema.safeParse(values);

    if (!parsed.success) {
      setFieldErrors(toFieldErrors(parsed.error));
      setStatus("error");
      setServerMessage("Please fix the highlighted fields and try again.");
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus({ preventScroll: false });
      });
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    setFieldErrors({});

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(parsed.data),
        signal: controller.signal,
      });

      let payload: ContactApiResponse | null = null;
      try {
        payload = (await response.json()) as ContactApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setServerMessage(
          payload?.error?.message ??
            `The message could not be sent (HTTP ${response.status}).`,
        );
        if (payload?.error?.fields) {
          setFieldErrors(payload.error.fields);
        }
        return;
      }

      setReceipt(payload.data ?? null);
      setStatus("success");
      setValues(initialValues);
      setFieldErrors({});
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof DOMException && error.name === "AbortError"
          ? "The request timed out. Please check your connection and try again."
          : "Could not reach the server. Please try again, or email me directly.",
      );
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === "success") {
    return (
      <div
        className="bento flex min-h-[420px] flex-col items-center justify-center overflow-hidden p-8 text-center"
        role="status"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/30 bg-accent-soft text-accent">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-fg">
          Message received.
        </h3>
        <p className="mt-2 max-w-sm text-[13px] leading-6 text-muted">
          Thanks for reaching out — it landed safely in the inbox. I usually reply within
          48 hours.
        </p>
        {receipt ? (
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
            Reference · {receipt.id.slice(-8).toUpperCase()}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setReceipt(null);
          }}
          className={buttonStyles({
            variant: "secondary",
            size: "sm",
            className: "mt-6",
          })}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="bento overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-line p-5 sm:p-6">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            Secure channel
          </p>
          <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.02em] text-fg">
            Start a conversation
          </h3>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-accent-bright">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Open
        </span>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="p-5 sm:p-6"
        aria-busy={isSubmitting}
      >
        {status === "error" && serverMessage ? (
          <div
            role="alert"
            className="mb-5 flex gap-2.5 rounded-lg border border-danger/25 bg-danger/[0.07] p-3 text-[12px] leading-5 text-danger"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverMessage}</span>
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-dim"
            >
              Name
              <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              onBlur={() => validateOnBlur("name")}
              aria-invalid={fieldErrors.name ? true : undefined}
              aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
              className="field-input"
              placeholder="Your name"
            />
            {fieldErrors.name ? (
              <p id="contact-name-error" className="mt-1.5 text-[11px] text-danger">
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-dim"
            >
              Email
              <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              onBlur={() => validateOnBlur("email")}
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
              className="field-input"
              placeholder="you@company.com"
            />
            {fieldErrors.email ? (
              <p id="contact-email-error" className="mt-1.5 text-[11px] text-danger">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="contact-inquiry"
            className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.12em] text-dim"
          >
            Inquiry type
          </label>
          <div className="relative">
            <select
              id="contact-inquiry"
              name="inquiryType"
              value={values.inquiryType}
              onChange={(event) =>
                updateField("inquiryType", event.target.value as ContactFormValues["inquiryType"])
              }
              className="field-input appearance-none pr-10"
            >
              {INQUIRY_TYPE_VALUES.map((value) => (
                <option key={value} value={value} className="bg-obsidian text-fg">
                  {INQUIRY_TYPE_LABELS[value]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dim"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="contact-message"
            className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-dim"
          >
            Message
            <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            onBlur={() => validateOnBlur("message")}
            aria-invalid={fieldErrors.message ? true : undefined}
            aria-describedby={
              fieldErrors.message ? "contact-message-error contact-message-count" : "contact-message-count"
            }
            className="field-input resize-y"
            placeholder="What are you building, and where could I help? Include a timeline if you have one."
          />
          <div className="mt-1.5 flex items-center justify-between gap-3">
            {fieldErrors.message ? (
              <p id="contact-message-error" className="text-[11px] text-danger">
                {fieldErrors.message}
              </p>
            ) : (
              <span className="text-[11px] text-dim">Minimum 20 characters.</span>
            )}
            <span
              id="contact-message-count"
              className={cn(
                "shrink-0 font-mono text-[9px] tabular-nums tracking-[0.08em]",
                values.message.length > 2_000 ? "text-danger" : "text-dim",
              )}
            >
              {values.message.length} / 2000
            </span>
          </div>
        </div>

        <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website ?? ""}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-dim">
            Validation, rate limiting and storage run server-side.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonStyles({ size: "md", className: "w-full sm:w-auto" })}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Send message
                <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
