"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { readStoredUtm } from "../seo/UtmCapture";
import { company } from "../../data/company";
import { BUDGETS, CONTACT_SERVICES, COUNTRIES, SERVICE_BY_SLUG, TIMELINES } from "../../data/form-options";
import { track, trackLead } from "../../lib/analytics";

const EMPTY_FORM = {
  name: "",
  email: "",
  company: "",
  website: "",
  country: "",
  phone: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
  website_hp: "",
};

const PLAN_SERVICES = { Web: "Web Development", SEO: "SEO", PPC: "PPC Marketing", SMO: "Social Media Marketing" };
const PLAN_TIERS = ["Essential", "Advanced", "Professional", "Enterprise"];

// Reads /contact#service=cms-migration, and older /contact?plan= and ?topic= links.
function readPrefill() {
  const query = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.slice(1));
  const plan = hash.get("plan") || query.get("plan") || "";
  const [family, tier] = plan.split(" ");
  if (PLAN_SERVICES[family] && PLAN_TIERS.includes(tier)) {
    return {
      service: PLAN_SERVICES[family],
      message: `Hi, I am interested in the ${plan} package. Please contact me with more information.`,
    };
  }
  const service = SERVICE_BY_SLUG[hash.get("service") || query.get("topic") || ""];
  return service ? { service } : null;
}

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const started = useRef(false);
  const formRef = useRef(null);

  useEffect(() => {
    const apply = () => {
      const prefill = readPrefill();
      if (prefill) setForm((current) => ({ ...current, ...prefill }));
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  function markStart() {
    if (started.current) return;
    started.current = true;
    track("contact_form_start", { form_type: "contact" });
  }

  function onChange({ target }) {
    const { name, value, type, checked } = target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  function fail(message, fieldErrors = {}) {
    setErrors(fieldErrors);
    setStatus({ type: "error", message });
    // Field names only. The values people typed never leave the form.
    track("contact_form_error", { form_type: "contact", error_fields: Object.keys(fieldErrors).join(",") || "request" });
    const first = Object.keys(fieldErrors)[0];
    if (first) formRef.current?.elements[first]?.focus();
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setStatus(null);
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...readStoredUtm() }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        track("contact_submission", { form_name: "contact" });
        trackLead("contact", form.service);
        setForm(EMPTY_FORM);
        started.current = false;
        setStatus({ type: "success", message: "Thank you. Your message has been sent, and we will reply by email." });
      } else {
        fail(data.message || "We could not send your message. Please try again.", data.errors);
      }
    } catch {
      fail(`We could not send your message. Check your connection, or email ${company.email}.`);
    } finally {
      setSending(false);
    }
  }

  const field = (name) => ({ name, value: form[name], error: errors[name], onChange });

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocusCapture={markStart}
      noValidate
      aria-label="Project enquiry"
      className="relative rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 md:p-12"
    >
      <p className="mb-6 text-sm text-gray-300">Fields marked with * are required.</p>
      <div className="grid gap-6 md:grid-cols-2">
        <Input label="Full name" required autoComplete="name" {...field("name")} />
        <Input label="Business email" type="email" required autoComplete="email" {...field("email")} />
        <Input label="Company" autoComplete="organization" {...field("company")} />
        <Input label="Website" inputMode="url" autoComplete="url" placeholder="example.com" {...field("website")} />
        <Select label="Country" options={COUNTRIES} {...field("country")} />
        <Input label="Phone" type="tel" autoComplete="tel" {...field("phone")} />
        <Select label="Service" options={CONTACT_SERVICES} {...field("service")} />
        <Select label="Budget (USD)" options={BUDGETS} {...field("budget")} />
        <Select label="Timeline" options={TIMELINES} {...field("timeline")} />
      </div>
      <Field label="Project description" name="message" required error={errors.message} className="mt-6">
        {(props) => (
          <textarea
            {...props}
            value={form.message}
            onChange={onChange}
            rows={5}
            placeholder="What do you need, what exists today, and is there a deadline?"
          />
        )}
      </Field>

      <div className="mt-6 flex items-start gap-3">
        <input
          type="checkbox"
          id="contact-consent"
          name="consent"
          checked={form.consent}
          onChange={onChange}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer"
        />
        <label htmlFor="contact-consent" className="text-sm leading-relaxed text-gray-300">
          Optional: I agree to receive SMS messages from Agile Digital Edge about this conversation. Reply STOP to opt out or
          HELP for assistance. Message and data rates may apply. Message frequency varies.
        </label>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-300">
        We use these details to answer your enquiry. See our{" "}
        <Link href="/privacy-policy" className="text-white underline underline-offset-4 hover:text-primary">
          Privacy Policy
        </Link>
        .
      </p>

      <label className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        Leave this field empty
        <input name="website_hp" value={form.website_hp} onChange={onChange} tabIndex={-1} autoComplete="off" />
      </label>

      <div aria-live="polite">
        {status ? (
          <p
            role={status.type === "error" ? "alert" : undefined}
            className={`mt-6 rounded-xl border px-4 py-3 font-medium ${status.type === "success" ? "border-green-400/40 bg-green-400/10 text-green-200" : "border-red-400/40 bg-red-400/10 text-red-200"}`}
          >
            {status.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={sending}
        className="mt-8 w-full rounded-full bg-blue-600 px-10 py-4 font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {sending ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}

const control =
  "w-full rounded-xl border bg-white px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary";

function Field({ label, name, required, error, className = "", children }) {
  const id = `contact-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-medium text-white">
        {label}
        {required ? " *" : ""}
      </label>
      {children({
        id,
        name,
        required,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
        className: `${control} ${error ? "border-red-400" : "border-transparent"}`,
      })}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Input({ label, name, required, error, ...rest }) {
  return (
    <Field label={label} name={name} required={required} error={error}>
      {(props) => <input type="text" {...props} {...rest} />}
    </Field>
  );
}

function Select({ label, name, error, options, ...rest }) {
  return (
    <Field label={label} name={name} error={error}>
      {(props) => (
        <select {...props} {...rest}>
          <option value="">Select (optional)</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
    </Field>
  );
}
