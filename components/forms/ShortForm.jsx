"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { company } from "../../data/company";
import { track } from "../../lib/analytics";
import { Honeypot, Input, Select, TextArea, primaryButton } from "../rescue/fields";
import { readStoredUtm } from "../seo/UtmCapture";

const controls = { textarea: TextArea, select: Select };

// A form described by a list of fields. The server repeats every check.
// `fields` items: { name, label, as: "textarea" | "select", wide, ...props for the field }
export default function ShortForm({ id, action, formType, fields, agree, button, success }) {
  const [form, setForm] = useState({ ...Object.fromEntries(fields.map(({ name }) => [name, ""])), agree: false, website_hp: "" });
  const [errors, setErrors] = useState({});
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const busy = useRef(false); // Set at once, so a fast double click cannot send twice.
  const formRef = useRef(null);
  const sentRef = useRef(null);

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const onChange = ({ target }) =>
    setForm((current) => ({ ...current, [target.name]: target.type === "checkbox" ? target.checked : target.value }));

  function fail(message, found = {}) {
    setErrors(found);
    setProblem(message);
    const first = Object.keys(found)[0];
    if (first) formRef.current?.elements[first]?.focus();
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setSending(true);
    setProblem("");
    setErrors({});
    try {
      const response = await fetch(action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...readStoredUtm() }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) return fail(data.message || `We could not send your details. Please try again, or email ${company.email}.`, data.errors);
      if (!data.duplicate) track("contact_submission", { form_type: formType });
      setSent(true);
    } catch {
      fail(`We could not send your details. Check your connection, or email ${company.email}.`);
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="rounded-3xl border border-secondary/50 bg-secondary/10 p-6 outline-none sm:p-9">
        <h3 className="text-2xl font-bold text-white">{success[0]}</h3>
        <p className="mt-4 text-lg leading-relaxed text-neutral-200">{success[1]}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label={button} className="relative rounded-3xl border border-white/15 bg-white/5 p-5 sm:p-9">
      <div className="grid gap-6 md:grid-cols-2">
        {fields.map(({ as, wide, ...field }) => {
          const Control = controls[as] || Input;
          return <Control key={field.name} {...field} prefix={id} value={form[field.name]} error={errors[field.name]} onChange={onChange} className={wide ? "md:col-span-2" : ""} />;
        })}
      </div>
      <Honeypot value={form.website_hp} onChange={onChange} />
      <label className="mt-6 flex cursor-pointer items-start gap-3 leading-relaxed text-neutral-200">
        <input
          type="checkbox"
          name="agree"
          checked={form.agree}
          onChange={onChange}
          required
          aria-invalid={errors.agree ? true : undefined}
          aria-describedby={errors.agree ? `${id}-agree-error` : undefined}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-primary"
        />
        {agree}
      </label>
      {errors.agree ? <p id={`${id}-agree-error`} className="mt-2 text-sm font-medium text-red-300">{errors.agree}</p> : null}
      <div aria-live="polite">
        {problem ? <p role="alert" className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 font-medium text-red-200">{problem}</p> : null}
      </div>
      <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center">
        <button type="submit" disabled={sending} className={`${primaryButton} shrink-0`}>{sending ? "Sending..." : button}</button>
        <p className="text-sm leading-relaxed text-neutral-300">
          How we handle your details: <Link href="/privacy-policy" className="text-white underline underline-offset-4 hover:text-primary">Privacy Policy</Link>.
        </p>
      </div>
    </form>
  );
}
