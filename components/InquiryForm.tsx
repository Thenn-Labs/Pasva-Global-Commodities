"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/Icons";

export interface FormProduct {
  id: number;
  name: string;
  line: string | null;
}

type Status = "idle" | "sending" | "confirmed" | "sent" | "error";
type FieldName = "full_name" | "email" | "message";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-[#8f2a1f]">
      {message}
    </p>
  );
}

const field =
  "w-full rounded-xl border border-line aria-[invalid=true]:border-[#c0392b] bg-white px-4 py-3 text-[16px] text-forest placeholder:text-moss/70 transition-[border-color,box-shadow] duration-200 hover:border-forest/30 focus:border-forest focus:shadow-[0_0_0_3px_rgb(236_140_60/0.35)] focus:outline-none";
const label = "mb-1.5 block text-sm font-semibold text-forest";

export function InquiryForm({
  products,
  defaultProductId = "",
  variant = "full",
}: {
  products: FormProduct[];
  defaultProductId?: string;
  variant?: "compact" | "full";
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [productId, setProductId] = useState(defaultProductId);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({});
  const compact = variant === "compact";

  // Group products under their product line for the select.
  const groups = products.reduce<Record<string, FormProduct[]>>((acc, p) => {
    const key = p.line ?? "Other";
    (acc[key] ??= []).push(p);
    return acc;
  }, {});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const errors: Partial<Record<FieldName, string>> = {};
    if (!String(data.get("full_name") ?? "").trim()) errors.full_name = "Enter your name.";
    const emailValue = String(data.get("email") ?? "").trim();
    if (!emailValue) errors.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(emailValue)) errors.email = "Enter a valid email, for example name@company.com.";
    if (!String(data.get("message") ?? "").trim()) errors.message = "Tell us the quantity and delivery location.";
    setFieldErrors(errors);
    const firstInvalid = (["full_name", "email", "message"] as FieldName[]).find((f) => errors[f]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    setError(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: data.get("full_name"),
          email: data.get("email"),
          phone: data.get("phone"),
          company_name: data.get("company_name"),
          product_id: data.get("product_id") || null,
          subject: compact ? "Quote request from home page" : data.get("subject"),
          message: data.get("message"),
          hp_check: data.get("hp_check"),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(body.error || "The request was not sent. Check the fields and try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setProductId("");
      // The button confirms first, then the form gives way to the next step.
      setStatus("confirmed");
      window.setTimeout(() => setStatus("sent"), 1100);
    } catch {
      setError("The request was not sent because the connection failed. Try again, or call us.");
      setStatus("error");
    }
  }

  const announcement =
    status === "sending"
      ? "Sending your quote request."
      : status === "confirmed" || status === "sent"
        ? "Quote request sent. We will reply by phone or email."
        : "";

  return (
    <div>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
      {status === "sent" ? renderSent() : renderForm()}
    </div>
  );

  function renderSent() {
    return (
      <div className="settle flex flex-col items-start gap-4 py-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-saffron text-forest">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-forest">Quote request sent</h3>
        <p className="max-w-[40ch] text-moss">
          We will reply by phone or email with price and availability.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="press mt-1 inline-flex min-h-11 items-center rounded-full border border-forest/20 px-5 font-semibold text-forest hover:border-forest"
        >
          Send another request
        </button>
      </div>
    );
  }

  function renderForm() {
  const sending = status === "sending";
  const confirmed = status === "confirmed";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      onInput={(e) => {
        const name = (e.target as HTMLInputElement).name as FieldName;
        if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
      }}
      className={compact ? "space-y-4" : "space-y-5"}
    >
      {/* Honeypot: hidden from people, filled by bots. Its name and label must not
          look like anything browser autofill knows (website, url, company…), or
          mobile browsers fill it and real requests get dropped as spam. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${variant}-hp`}>Leave this empty</label>
        <input id={`${variant}-hp`} name="hp_check" type="text" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="" defaultValue="" />
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${variant}-name`} className={label}>
            Your name
          </label>
          <input id={`${variant}-name`} name="full_name" type="text" required maxLength={120} autoComplete="name" aria-invalid={fieldErrors.full_name ? true : undefined} aria-describedby={fieldErrors.full_name ? `${variant}-full_name-error` : undefined} className={field} />
          <FieldError id={`${variant}-full_name-error`} message={fieldErrors.full_name} />
        </div>
        <div>
          <label htmlFor={`${variant}-email`} className={label}>
            Email
          </label>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            spellCheck={false}
            aria-invalid={fieldErrors.email ? true : undefined} aria-describedby={fieldErrors.email ? `${variant}-email-error` : undefined} className={field}
          />
          <FieldError id={`${variant}-email-error`} message={fieldErrors.email} />
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "grid-cols-2" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${variant}-phone`} className={label}>
            Phone <span className="font-normal text-moss">(optional)</span>
          </label>
          <input
            id={`${variant}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={30}
            autoComplete="tel"
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${variant}-product`} className={label}>
            Product
          </label>
          <select
            id={`${variant}-product`}
            name="product_id"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23243020%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_0.9rem_center] bg-no-repeat pr-10`}
          >
            <option value="">Not sure yet</option>
            {Object.entries(groups).map(([line, items]) => (
              <optgroup key={line} label={line}>
                {items.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${variant}-company`} className={label}>
              Company <span className="font-normal text-moss">(optional)</span>
            </label>
            <input id={`${variant}-company`} name="company_name" type="text" maxLength={160} autoComplete="organization" className={field} />
          </div>
          <div>
            <label htmlFor={`${variant}-subject`} className={label}>
              Subject <span className="font-normal text-moss">(optional)</span>
            </label>
            <input id={`${variant}-subject`} name="subject" type="text" maxLength={160} className={field} />
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`${variant}-message`} className={label}>
          Quantity and delivery location
        </label>
        <textarea
          id={`${variant}-message`}
          name="message"
          required
          maxLength={2000}
          rows={compact ? 2 : 5}
          placeholder="For example: 10 tonnes toor dal, 50 kg bags, delivered to Ahmedabad…"
          aria-invalid={fieldErrors.message ? true : undefined} aria-describedby={fieldErrors.message ? `${variant}-message-error` : undefined} className={`${field} resize-y`}
        />
        <FieldError id={`${variant}-message-error`} message={fieldErrors.message} />
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-[#fbeceb] px-4 py-3 text-[15px] text-[#8f2a1f]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending || confirmed}
        aria-busy={sending}
        className={`press inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[16px] font-semibold transition-[background-color,color] duration-300 disabled:cursor-progress ${
          confirmed ? "bg-forest text-white" : "bg-saffron text-forest hover:bg-saffron-hover disabled:opacity-80"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out)" }}
      >
        {sending && (
          <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-forest/30 border-t-forest" />
        )}
        {confirmed && (
          <span aria-hidden="true" className="settle flex h-5 w-5 items-center justify-center rounded-full bg-saffron text-forest">
            <CheckIcon className="h-3.5 w-3.5" />
          </span>
        )}
        {sending ? "Sending request…" : confirmed ? "Quote request sent" : "Request a quote"}
      </button>
      {compact && (
        <p className="text-center text-sm text-moss">No prices are published. We quote every request.</p>
      )}
    </form>
  );
}
}
