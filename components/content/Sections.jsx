import AskPanel from "../graphics/AskPanel";
import DotArt from "../graphics/DotArt";
import { shapeForTopic } from "../graphics/shapes";
import { cardGrid } from "../../lib/card-grid";
import RichText from "./RichText";

const cell = "px-5 py-4 align-top leading-relaxed";

export const sectionId = ({ id, h }) => id || h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const isWide = (section) => Boolean(section.cards || section.steps || section.table);

// Renders the `sections` array used by service, market and package pages. Each section picks
// only the blocks its topic needs, so pages do not all share one shape. Text sections that follow
// each other share a graphic of their topics on wide screens. The first one also has a button.
export default function Sections({ sections, ask }) {
  const groups = [];
  for (const section of sections) {
    const last = groups.at(-1);
    if (last && !isWide(section) && !isWide(last[0])) last.push(section);
    else groups.push([section]);
  }
  const firstText = groups.find(([section]) => !isWide(section));
  const used = new Set();

  return groups.map((group) => {
    if (isWide(group[0])) return <Section key={group[0].h} section={group[0]} />;
    // The drawing that stays should not repeat one already used on the page.
    const topics = [...new Set(group.map(({ h }) => shapeForTopic(h)))];
    const main = topics.find((shape) => !used.has(shape)) || topics[0];
    used.add(main);
    const shapes = [...topics.filter((shape) => shape !== main).slice(0, 2), main];
    return (
      <div key={group[0].h} className="grid gap-x-16 border-t border-white/10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="divide-y divide-white/10">
          {group.map((section) => (
            <Section key={section.h} section={section} plain />
          ))}
        </div>
        <div className={group === firstText ? "pb-14 lg:py-16" : "hidden py-14 lg:block"}>
          <div className="lg:sticky lg:top-32">
            {group === firstText ? (
              <AskPanel title="Not sure what this means for your project?" shapes={shapes} location="sections" {...ask} />
            ) : (
              <DotArt shapes={shapes} className="mx-auto aspect-square w-full max-w-64" />
            )}
          </div>
        </div>
      </div>
    );
  });
}

function Section({ section, plain = false }) {
  return (
    <section id={sectionId(section)} className={`scroll-mt-28 py-14 md:py-16 ${plain ? "" : "border-t border-white/10"}`}>
      <h2 className="max-w-3xl text-balance text-3xl font-bold leading-tight text-white md:text-4xl">{section.h}</h2>
      {section.p?.map((text) => (
        <p key={text} className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">
          <RichText text={text} />
        </p>
      ))}
      {section.cards ? <Cards items={section.cards} /> : null}
      {section.steps ? <Steps items={section.steps} /> : null}
      {section.list ? <Checklist items={section.list} /> : null}
      {section.table ? <Table {...section.table} /> : null}
      {section.after?.map((text) => (
        <p key={text} className="mt-6 max-w-3xl leading-relaxed text-neutral-400">
          <RichText text={text} />
        </p>
      ))}
    </section>
  );
}

function Cards({ items }) {
  const grid = cardGrid(items.length);
  return (
    <ul className={`mt-9 grid gap-5 ${grid.list}`}>
      {items.map(([title, text]) => (
        <li key={title} className={`rounded-2xl border border-white/10 bg-white/5 p-6 ${grid.item}`}>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="mt-3 leading-relaxed text-neutral-300">
            <RichText text={text} />
          </p>
        </li>
      ))}
    </ul>
  );
}

// Uneven counts use wider steps in the second row, so both rows fill the width.
const STEP_COLUMNS = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-6 lg:[&>li]:col-span-2 lg:[&>li:nth-child(n+4)]:col-span-3",
  7: "lg:grid-cols-12 lg:[&>li]:col-span-3 lg:[&>li:nth-child(n+5)]:col-span-4",
};

function Steps({ items }) {
  return (
    <ol className={`mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 ${STEP_COLUMNS[items.length] || "lg:grid-cols-3"}`}>
      {items.map(([title, text], index) => (
        <li key={title} className="flex gap-5 border-t border-white/20 pt-6 lg:block">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-black">
            {index + 1}
          </span>
          <div className="lg:mt-5">
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-2 leading-relaxed text-neutral-300">
              <RichText text={text} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Checklist({ items }) {
  return (
    <ul className="mt-8 grid max-w-5xl gap-x-10 gap-y-3 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-neutral-200">
          <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
          <span>
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Table({ caption, head, rows }) {
  return (
    <div className="mt-9 overflow-x-auto rounded-2xl border border-white/10" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-white/10 text-white">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className="px-5 py-4 font-semibold">
                {label || <span className="sr-only">Topic</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-white/10 text-neutral-300">
              {row.map((value, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className={`${cell} font-semibold text-white`}>
                    <RichText text={value} />
                  </th>
                ) : (
                  <td key={index} className={cell}>
                    <RichText text={value} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
