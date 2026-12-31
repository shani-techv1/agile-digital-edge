"use client";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const TONES = {
  emerald: { open: "border-emerald-400/50 bg-emerald-400/[0.06]", icon: "text-emerald-300" },
  primary: { open: "border-primary bg-primary/10 shadow-lg shadow-primary/5", icon: "text-primary" },
  cyan: { open: "border-cyan-500/50 bg-[#050505] shadow-[0_0_30px_rgba(34,211,238,0.15)]", icon: "text-cyan-400" },
};

// Every answer is always rendered, so it is present in the initial HTML even while collapsed.
export default function FaqAccordion({ faqs, tone = "primary", defaultOpen = -1 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const baseId = useId();
  const styles = TONES[tone];

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-question-${index}`;
        const panelId = `${baseId}-answer-${index}`;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? styles.open : "border-white/10 bg-white/[0.02] hover:border-white/20"}`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full py-5 px-6 flex justify-between items-center gap-4 text-left font-bold text-white text-base md:text-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                {faq.question}
                <ChevronDown
                  aria-hidden="true"
                  className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? `rotate-180 ${styles.icon}` : "text-gray-400"}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 pt-1 text-sm md:text-base text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
