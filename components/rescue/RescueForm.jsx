"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { COUNTRIES } from "../../data/form-options";
import {
  HELP_TYPES, PROBLEMS, PROJECT_TYPES, RESCUE_TIMELINES, TOOLS, TOOL_GROUPS, labelOf, problemsFor, readExplainLink,
} from "../../data/rescue/options";
import { track, trackLead } from "../../lib/analytics";
import { assess, joinWords } from "../../lib/rescue/assessment";
import { booking, callLabel } from "../../lib/rescue/booking";
import { SECRET_MESSAGE, containsSecret } from "../../lib/rescue/secrets";
import BookingCalendar from "./BookingCalendar";
import ScreenshotPicker from "./ScreenshotPicker";
import { Choices, ErrorText, Honeypot, Input, Select, TextArea, primaryButton, secondaryButton } from "./fields";
import { sendEnquiry } from "./submit";

const STEPS = [
  { title: "What are you working on?", hint: "Choose the closest match." },
  { title: "Which tools did you use?", hint: "Choose as many as you like. If you don't know, that's fine." },
  { title: "What is going wrong?", hint: "Tick anything that fits, then tell us in your own words." },
  { title: "How would you like us to help?", hint: "Choose one. You can change your mind later." },
  { title: "Where can we reach you?", hint: "We use these details to reply to you." },
  { title: "Check your details", hint: "Change anything you like before you send it." },
];
const LAST = STEPS.length;
const FIELD_STEP = { projectType: 1, tools: 2, problems: 3, description: 3, website: 3, timeline: 3, screenshots: 3, help: 4, name: 5, email: 5, country: 5, phone: 5, company: 5, preferredTime: 6 };

const EMPTY = {
  projectType: "", tools: [], problems: [], description: "", website: "", timeline: "", help: "",
  name: "", email: "", country: "", phone: "", company: "", preferredTime: "", website_hp: "",
};

// Catches the common gaps before moving on. The server checks everything again.
function check(step, form) {
  const errors = {};
  if (step === 1 && !form.projectType) errors.projectType = "Choose what you are working on.";
  if (step === 3) {
    if (form.description.trim().length < 15) errors.description = "Please add a little more detail, such as what you expected and what happened.";
    else if (containsSecret(form.description)) errors.description = SECRET_MESSAGE;
  }
  if (step === 4 && !form.help) errors.help = "Choose how you would like us to help.";
  if (step === 5) {
    if (form.name.trim().length < 2) errors.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
    if (!form.country) errors.country = "Select your country.";
  }
  return errors;
}

// Answers live in memory only. Nothing typed here is written to browser storage or the URL.
export default function RescueForm({ initial = {}, uploads = false }) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [files, setFiles] = useState([]);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState("");
  const [sent, setSent] = useState(null);

  const boxRef = useRef(null);
  const headingRef = useRef(null);
  const openedAt = useRef(0);
  const progress = useRef({ started: false, finished: false, step: 1 });
  const moved = useRef(false);
  const busy = useRef(false); // Set at once, so a fast double click cannot send twice.

  const set = (values) => setForm((current) => ({ ...current, ...values }));
  const categories = {
    project_category: form.projectType,
    tool_category: [...new Set(form.tools.map((id) => TOOLS.find((tool) => tool.id === id).group))].join(","),
    problem_category: form.problems.join(","),
    requested_help: form.help,
  };

  const markStart = useCallback(() => {
    if (progress.current.started) return;
    progress.current.started = true;
    track("problem_form_started");
  }, []);

  const show = useCallback((next) => {
    moved.current = true;
    progress.current.step = next;
    setErrors({});
    setProblem("");
    setStep(next);
  }, []);

  // Moving forward adds a history entry, so the browser's Back button returns to the last step.
  const forward = useCallback((next) => {
    window.history.pushState({ ...window.history.state, rescueStep: next, rescueFrom: progress.current.step }, "");
    show(next);
  }, [show]);

  function back() {
    if (window.history.state?.rescueStep === step && window.history.state.rescueFrom === step - 1) window.history.back();
    else show(step - 1);
  }

  useEffect(() => {
    openedAt.current = performance.now();

    function onPopState({ state }) {
      const target = state?.rescueStep || 1;
      if (!progress.current.finished && target !== progress.current.step) show(target);
    }

    // Reached by leaving the page, closing the tab or following a link elsewhere on the site.
    function onLeave() {
      const { started, finished, step: at } = progress.current;
      if (!started || finished) return;
      progress.current.finished = true;
      track("problem_form_abandoned", { form_step: at });
    }

    function open(choice) {
      setForm((current) => {
        const projectType = choice.project || current.projectType;
        const allowed = problemsFor(projectType).map((item) => item.id);
        const problems = [...new Set([...current.problems, choice.problem])].filter((id) => allowed.includes(id));
        const tools = [...new Set([...current.tools, choice.tool])].filter(Boolean);
        return { ...current, projectType, problems, tools };
      });
      if (choice.project && progress.current.step === 1) show(2);
      boxRef.current?.scrollIntoView({ block: "start" });
      headingRef.current?.focus({ preventScroll: true });
    }

    // Buttons elsewhere on the page link to #explain with answers to fill in.
    function onClick(event) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target.closest?.('a[href*="#explain"]');
      if (!link || link.target || link.pathname !== window.location.pathname) return;
      const choice = readExplainLink(link.hash);
      if (!choice) return;
      event.preventDefault();
      open(choice);
    }

    const arrived = readExplainLink(window.location.hash);
    if (arrived) open(arrived);

    window.addEventListener("popstate", onPopState);
    window.addEventListener("pagehide", onLeave);
    document.addEventListener("click", onClick, true);
    return () => {
      onLeave();
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pagehide", onLeave);
      document.removeEventListener("click", onClick, true);
    };
  }, [show]);

  useEffect(() => {
    if (!moved.current && !sent) return;
    headingRef.current?.focus({ preventScroll: true });
    const top = boxRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight / 2) boxRef.current.scrollIntoView({ block: "start" });
  }, [step, sent]);

  function fail(message, found = {}) {
    const first = Object.keys(found)[0];
    const target = FIELD_STEP[first];
    if (target && target !== step) show(target);
    setErrors(found);
    setProblem(message);
    if (first) requestAnimationFrame(() => boxRef.current?.querySelector(`[name="${first}"]`)?.focus());
  }

  function onNext(event) {
    event.preventDefault();
    markStart();
    const found = check(step, form);
    if (Object.keys(found).length) return fail("", found);
    track("problem_form_step_completed", { form_step: step, ...categories });
    forward(step + 1);
  }

  async function submit(wantsCall) {
    if (busy.current) return;
    busy.current = true;
    setSending(wantsCall ? "call" : "problem");
    setProblem("");
    setErrors({});
    const result = await sendEnquiry({ ...form, mode: "problem", wantsCall }, { openedAt: openedAt.current, screenshots: files });
    busy.current = false;
    setSending("");
    if (!result.ok) return fail(result.message, result.errors);

    progress.current.finished = true;
    if (!result.data.duplicate) {
      const method = !wantsCall ? "problem_form" : booking ? "calendar" : "callback";
      track("problem_form_submitted", { ...categories, enquiry_method: method });
      if (method === "callback") track("callback_requested", { enquiry_method: method });
      trackLead("project_rescue", "AI Project Rescue", { ...categories, enquiry_method: method });
    }
    setSent({ ...result.data, wantsCall });
  }

  function toggle(key, id) {
    const adding = !form[key].includes(id);
    set({ [key]: adding ? [...form[key], id] : form[key].filter((item) => item !== id) });
    if (adding && key === "tools") track("ai_tool_selected", { tool_category: TOOLS.find((tool) => tool.id === id).group });
    if (adding && key === "problems") track("problem_category_selected", { problem_category: id, project_category: form.projectType });
  }

  function chooseProject(id) {
    const allowed = problemsFor(id).map((item) => item.id);
    set({ projectType: id, problems: form.problems.filter((item) => allowed.includes(item)) });
    track("project_category_selected", { project_category: id });
  }

  const onChange = ({ target }) => set({ [target.name]: target.value });
  const field = (name) => ({ name, prefix: "rescue", value: form[name], error: errors[name], onChange });
  const problems = useMemo(() => problemsFor(form.projectType), [form.projectType]);

  if (sent) return <Received sent={sent} email={form.email} boxRef={boxRef} headingRef={headingRef} />;

  const { title, hint } = STEPS[step - 1];
  return (
    <form
      ref={boxRef}
      onSubmit={step === LAST ? (event) => event.preventDefault() : onNext}
      onChange={markStart}
      noValidate
      aria-label="Explain your problem"
      className="relative scroll-mt-28 rounded-3xl border border-white/15 bg-neutral-950 p-5 sm:p-9"
    >
      <Progress step={step} />
      <fieldset className="mt-7 min-w-0">
        <legend className="contents">
          <span ref={headingRef} tabIndex={-1} className="block text-2xl font-bold text-white outline-none md:text-3xl">
            {title}
          </span>
        </legend>
        <p className="mt-2 text-gray-300">
          {hint}
          {step > 1 && step < LAST ? (
            <>
              {" "}
              You chose: <span className="font-semibold text-white">{labelOf(PROJECT_TYPES, form.projectType)}</span>.
            </>
          ) : null}
        </p>

        <div className="mt-7">
          {step === 1 ? (
            <>
              <Choices type="radio" name="projectType" options={PROJECT_TYPES} selected={form.projectType} onSelect={chooseProject} error={errors.projectType} />
              <ErrorText id="rescue-projectType-error">{errors.projectType}</ErrorText>
            </>
          ) : null}

          {step === 2 ? (
            <div className="space-y-7">
              {TOOL_GROUPS.map((group) => (
                <div key={group.id} role="group" aria-labelledby={`rescue-tools-${group.id}`}>
                  <p id={`rescue-tools-${group.id}`} className="mb-3 font-semibold text-white">{group.label}</p>
                  <Choices
                    type="checkbox"
                    name="tools"
                    options={group.tools.map(([id, label]) => ({ id, label }))}
                    selected={form.tools}
                    onSelect={(id) => toggle("tools", id)}
                    columns="grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                  />
                </div>
              ))}
            </div>
          ) : null}

          {step === 3 ? (
            <>
              <Choices type="checkbox" name="problems" options={problems} selected={form.problems} onSelect={(id) => toggle("problems", id)} />
              <TextArea
                label="Explain what happened in your own words."
                hint="Please don't share passwords, API keys, payment information or confidential customer data."
                required
                rows={6}
                maxLength={5000}
                className="mt-8"
                placeholder="I created a website using an AI tool. The design is ready, but when someone submits the contact form, I don't receive an email. I also need help connecting my domain."
                {...field("description")}
              />
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Input label="Public link to your project" inputMode="url" autoComplete="url" placeholder="example.com" {...field("website")} />
                <Select label="When would you like this sorted?" options={RESCUE_TIMELINES} {...field("timeline")} />
              </div>
              {uploads ? (
                <ScreenshotPicker
                  files={files}
                  onChange={setFiles}
                  error={errors.screenshots}
                  onError={(message) => setErrors((current) => ({ ...current, screenshots: message }))}
                />
              ) : null}
            </>
          ) : null}

          {step === 4 ? (
            <>
              <Choices type="radio" name="help" options={HELP_TYPES} selected={form.help} onSelect={(help) => set({ help })} error={errors.help} columns="md:grid-cols-2" />
              <ErrorText id="rescue-help-error">{errors.help}</ErrorText>
            </>
          ) : null}

          {step === 5 ? (
            <div className="grid gap-6 md:grid-cols-2">
              <Input label="Name" required autoComplete="name" {...field("name")} />
              <Input label="Email" type="email" required autoComplete="email" {...field("email")} />
              <Select label="Country" required options={COUNTRIES} autoComplete="country-name" {...field("country")} />
              <Input label="Phone or WhatsApp" type="tel" autoComplete="tel" {...field("phone")} />
              <Input label="Company" autoComplete="organization" {...field("company")} />
            </div>
          ) : null}

          {step === LAST ? <Review form={form} files={files} onEdit={forward} /> : null}
        </div>
      </fieldset>

      <Honeypot value={form.website_hp} onChange={onChange} />

      {step === LAST ? (
        <>
          {booking ? null : (
            <Input
              label="If you want a call, which days and times suit you?"
              hint="Use your local time."
              placeholder="For example: weekdays after 5 pm"
              className="mt-7"
              {...field("preferredTime")}
            />
          )}
          <p className="mt-7 text-sm leading-relaxed text-gray-300">
            We use these details to answer your enquiry. See our{" "}
            <Link href="/privacy-policy" target="_blank" className="text-white underline underline-offset-4 hover:text-primary">
              Privacy Policy
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
            .
          </p>
        </>
      ) : null}

      <div aria-live="polite">
        {problem ? (
          <p role="alert" className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 font-medium text-red-200">
            {problem}
          </p>
        ) : null}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        {step > 1 ? (
          <button type="button" onClick={back} disabled={Boolean(sending)} className={`${secondaryButton} sm:mr-auto`}>
            Back
          </button>
        ) : null}
        {step < LAST ? (
          <button type="submit" className={primaryButton}>
            {step === LAST - 1 ? "Review My Details" : "Continue"}
          </button>
        ) : (
          <>
            <button type="button" onClick={() => submit(true)} disabled={Boolean(sending)} className={secondaryButton}>
              {sending === "call" ? "Sending..." : `Send and ${callLabel}`}
            </button>
            <button type="button" onClick={() => submit(false)} disabled={Boolean(sending)} className={primaryButton}>
              {sending === "problem" ? "Sending..." : "Submit My Problem"}
            </button>
          </>
        )}
      </div>
    </form>
  );
}

function Progress({ step }) {
  return (
    <div>
      <p className="text-sm font-semibold text-gray-300">
        Step {step} of {LAST}
      </p>
      <div aria-hidden="true" className="mt-3 flex gap-1.5">
        {STEPS.map(({ title }, index) => (
          <span key={title} className={`h-1.5 flex-1 rounded-full ${index < step ? "bg-primary" : "bg-white/15"}`} />
        ))}
      </div>
    </div>
  );
}

function Review({ form, files, onEdit }) {
  const result = assess(form);
  const rows = [
    ["Project", labelOf(PROJECT_TYPES, form.projectType), 1],
    ["Tools", joinWords(form.tools.map((id) => labelOf(TOOLS, id))) || "Not given", 2],
    ["Problem", joinWords(form.problems.map((id) => PROBLEMS[id].label)), 3],
    ["In your words", form.description, 3],
    ["Project link", form.website, 3],
    ["Timeframe", form.timeline, 3],
    ["Screenshots", files.length ? `${files.length} added` : "", 3],
    ["Help wanted", labelOf(HELP_TYPES, form.help), 4],
    ["Contact", [form.name, form.email, form.phone, form.company, form.country].filter(Boolean).join(", "), 5],
  ].filter(([, value]) => value);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <dl className="divide-y divide-white/10 border-y border-white/10">
        {rows.map(([label, value, target], index) => (
          <div key={label} className="grid grid-cols-[1fr_auto] gap-x-4 py-4">
            <dt className="text-sm text-gray-300">{label}</dt>
            <dd className="col-start-1 mt-1 whitespace-pre-line text-white [overflow-wrap:anywhere]">{value}</dd>
            {rows[index - 1]?.[2] !== target ? (
              <dd className="col-start-2 row-span-2 row-start-1">
                <button
                  type="button"
                  onClick={() => onEdit(target)}
                  className="min-h-11 cursor-pointer px-2 text-sm font-semibold text-white underline decoration-primary underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                >
                  Change<span className="sr-only"> {label.toLowerCase()}</span>
                </button>
              </dd>
            ) : null}
          </div>
        ))}
      </dl>

      <section aria-labelledby="rescue-assessment" className="self-start rounded-2xl border border-dashed border-white/30 p-6">
        <h3 id="rescue-assessment" className="text-lg font-bold text-white">Preliminary suggestion</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-300">
          Based only on your answers. We have not seen your code or website yet, so a specialist will confirm it.
        </p>
        <dl className="mt-5 space-y-4">
          {[
            ["Your project", result.project],
            ["Reported issue", result.issue],
            ["Suggested service", <Link key="service" href={result.path} target="_blank" className="underline decoration-primary underline-offset-4 hover:text-primary">{result.service}<span className="sr-only"> (opens in a new tab)</span></Link>],
            ["Recommended specialist", result.specialist],
            ["Suggested next step", result.nextStep],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-gray-300">{label}</dt>
              <dd className="font-semibold text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

function Received({ sent, email, boxRef, headingRef }) {
  const calling = sent.wantsCall && booking;
  return (
    <div ref={boxRef} className="scroll-mt-28 rounded-3xl border border-secondary/50 bg-neutral-950 p-5 sm:p-9">
      <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-white outline-none md:text-3xl">
        We&apos;ve received your project details
      </h3>
      <p className="mt-4 text-lg text-gray-200">
        Your reference number is <strong className="whitespace-nowrap text-white">{sent.reference}</strong>.
      </p>
      <p className="mt-3 max-w-2xl leading-relaxed text-gray-300">
        Our team will read what you sent and reply to <span className="text-white [overflow-wrap:anywhere]">{email}</span> about the next step.
        {sent.wantsCall && !booking ? " No call is booked yet. We will contact you to agree a time." : ""}
      </p>
      {sent.screenshotsMissing ? (
        <p role="alert" className="mt-5 rounded-xl border border-amber-300/40 bg-amber-300/10 px-4 py-3 text-amber-100">
          Your details arrived, but the screenshots did not. You can send them when we reply.
        </p>
      ) : null}
      {booking ? (
        <div className="mt-8 border-t border-white/10 pt-7">
          <h4 className="mb-3 text-xl font-bold text-white">{calling ? "Choose a time for your call" : "Prefer to talk it through?"}</h4>
          <BookingCalendar reference={sent.reference} location="form_confirmation" />
        </div>
      ) : null}
    </div>
  );
}
