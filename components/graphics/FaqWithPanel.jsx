import FaqAccordion from "../FaqAccordion";
import AskPanel from "./AskPanel";

export default function FaqWithPanel({ location, ...accordion }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
      <FaqAccordion {...accordion} />
      <AskPanel location={location} className="lg:sticky lg:top-32 lg:self-start" />
    </div>
  );
}
