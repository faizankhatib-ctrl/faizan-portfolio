import { experiences } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line px-6 py-20 md:px-16 md:py-28">
      <SectionHeading
        num="02"
        title="Experience"
        note={`${experiences.length} internships · Aug 2025 – Dec 2026`}
      />

      <div className="border-t border-line">
        {experiences.map((item, i) => (
          <Reveal
            key={item.tag}
            delay={80 + i * 90}
            as="div"
            className="group relative grid grid-cols-1 gap-x-6 gap-y-3 border-b border-line py-6 md:grid-cols-[2.5rem_1fr_auto] md:items-baseline md:py-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-6 w-[3px] bg-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:-left-16"
            />
            <span className="hidden font-mono text-sm text-ink-muted md:inline">{item.tag}</span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-mono text-sm text-ink-muted md:hidden">{item.tag}</span>
                <h3 className="font-display text-lg font-semibold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent md:text-xl">
                  {item.role}
                </h3>
                <span className="text-ink-muted">at</span>
                <span className="font-display text-base font-semibold text-accent md:text-lg">
                  {item.company}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  · {item.period}
                </span>
              </div>

              <ul className="mt-2.5 flex max-w-2xl flex-col gap-1 text-sm leading-relaxed text-ink-soft md:text-base">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="text-ink-muted" aria-hidden="true">—</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="flex flex-wrap gap-2 md:justify-end">
              {item.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-line px-2.5 py-1 font-mono text-[11px] text-ink-soft transition-colors duration-200 group-hover:border-accent/40"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
