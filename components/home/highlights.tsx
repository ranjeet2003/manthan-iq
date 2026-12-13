import { platformHighlights } from "@/data/site";
import { Icon } from "@/components/shared/icon";

/** Platform highlights — a single ruled panel overlapping the hero's lower edge. */
export function Highlights() {
  return (
    <section aria-label="प्लेटफ़ॉर्म की विशेषताएँ" className="relative z-10 -mt-14 lg:-mt-20">
      <div className="container-page">
        <ul className="grid grid-cols-2 overflow-hidden rounded-panel border border-line bg-surface shadow-lift lg:grid-cols-4">
          {platformHighlights.map((item, i) => (
            <li
              key={item.label}
              className={[
                "flex flex-col gap-1 p-5 sm:p-7",
                i % 2 === 1 ? "border-l border-line" : "",
                i >= 2 ? "border-t border-line lg:border-t-0" : "",
                i === 2 ? "lg:border-l" : "",
              ].join(" ")}
            >
              <span className="mb-2 grid size-10 place-items-center rounded-full bg-saffron-50 text-saffron-700">
                <Icon name={item.icon} className="size-5" />
              </span>
              <span className="text-[1.35rem] leading-tight font-extrabold tracking-tight text-navy-900 sm:text-[1.6rem]">
                {item.value}
              </span>
              <span className="text-[0.9375rem] font-semibold text-navy-800">{item.label}</span>
              <span className="hidden text-[0.8125rem] leading-relaxed text-muted sm:block">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
