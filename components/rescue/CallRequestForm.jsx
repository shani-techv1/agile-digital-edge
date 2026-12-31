"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COUNTRIES } from "../../data/form-options";
import { track, trackLead } from "../../lib/analytics";
import { SECRET_MESSAGE, containsSecret } from "../../lib/rescue/secrets";
import { Honeypot, Input, Select, TextArea, primaryButton } from "./fields";
import { sendEnquiry } from "./submit";

const EMPTY = { name: "", email: "", phone: "", country: "", preferredTime: "", description: "", website_hp: "" };

export default function CallRequestForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);
  const openedAt = useRef(0);
  const busy = useRef(false); // Set at once, so a fast double click cannot send twice.
  const formRef = useRef(null);
  const sentRef = useRef(null);

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);
  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const onChange = ({ target }) => setForm((current) => ({ ...current, [target.name]: target.value }));

  function fail(message, found = {}) {
    setErrors(found);
    setProblem(message);
    const first = Object.keys(found)[0];
    if (first) formRef.current?.elements[first]?.focus();
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (busy.current) return;
    if (containsSecret(form.description)) return fail("Check the highlighted fields.", { description: SECRET_MESSAGE });
    busy.current = true;
    setSending(true);
    setProblem("");
    setErrors({});
    const result = await sendEnquiry({ ...form, mode: "call" }, { openedAt: openedAt.current });
    busy.current = false;
    setSending(false);
    if (!result.ok) return fail(result.message, result.errors);
    if (!result.data.duplicate) {
      track("callback_requested", { enquiry_method: "callback" });
      trackLead("project_rescue", "AI Project Rescue", { enquiry_method: "callback" });
    }
    setSent(result.data);
  }

  if (sent) {
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="rounded-3xl border border-secondary/50 bg-secondary/10 p-6 outline-none sm:p-9">
        <h3 className="text-2xl font-bold text-white">Your call request has been received</h3>
        <p className="mt-4 leading-relaxed text-gray-200">
          Your reference number is <strong className="whitespace-nowrap text-white">{sent.reference}</strong>. No time is booked yet. We will contact you
          by email or phone to agree one.
        </p>
      </div>
    );
  }

  const field = (name) => ({ name, prefix: "call", value: form[name], error: errors[name], onChange });

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label="Request a call"
      className="relative rounded-3xl border border-white/15 bg-white/5 p-5 sm:p-9"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Input label="Name" required autoComplete="name" {...field("name")} />
        <Input label="Email" type="email" required autoComplete="email" {...field("email")} />
        <Input label="Phone or WhatsApp" type="tel" autoComplete="tel" {...field("phone")} />
        <Select label="Country" options={COUNTRIES} autoComplete="country-name" {...field("country")} />
      </div>
      <TextArea
        label="What would you like to talk about?"
        hint="A line or two is enough. Please don't include passwords, API keys or customer data."
        required
        rows={4}
        className="mt-6"
        {...field("description")}
      />
      <Input
        label="Days and times that suit you"
        hint="Use your local time. We will see your time zone."
        placeholder="For example: weekdays after 5 pm"
        className="mt-6"
        {...field("preferredTime")}
      />
      <Honeypot value={form.website_hp} onChange={onChange} />
      <p className="mt-6 text-sm leading-relaxed text-gray-300">
        We use these details to answer your request. See our{" "}
        <Link href="/privacy-policy" className="text-white underline underline-offset-4 hover:text-primary">
          Privacy Policy
        </Link>
        .
      </p>
      <div aria-live="polite">
        {problem ? (
          <p role="alert" className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 font-medium text-red-200">
            {problem}
          </p>
        ) : null}
      </div>
      <button type="submit" disabled={sending} className={`${primaryButton} mt-7 w-full sm:w-auto`}>
        {sending ? "Sending..." : "Request a Call"}
      </button>
    </form>
  );
}
