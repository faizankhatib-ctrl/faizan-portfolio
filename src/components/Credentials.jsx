import { publications, certifications } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Credentials() {
  const note = `${publications.length} paper · ${certifications.length} certifications`;

  return (
    <section id="credentials" className="border-b border-line px-6 py-20 md:px-16 md:py-28">
      <SectionHeading num="06" title="Research & Certs" note={note} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-wider text-accent">
            Peer-Reviewed Publication
          </p>
          <div className="space-y-5">
            {publications.map((pub, i) => (
              <Reveal
                key={pub.title}
                delay={i * 80}
                as="article"
                className="rounded-xl border border-line bg-paper-2/50 p-6 transition-colors hover:border-accent/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {pub.date}
                  </span>
                  {pub.url ? (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-accent/40 bg-accent-soft px-3 py-1 font-mono text-xs text-accent-ink transition-colors hover:bg-accent hover:text-paper"
                    >
                      Read paper ↗
                    </a>
                  ) : null}
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-ink">
                  {pub.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-accent">{pub.journal}</p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
                  {pub.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="text-ink-muted" aria-hidden="true">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-wider text-accent">
            Certifications &amp; Training
          </p>
          <div className="border-t border-line">
            {certifications.map((cert, i) => (
              <Reveal
                key={cert.title}
                delay={80 + i * 80}
                as="div"
                className="group flex items-start justify-between gap-4 border-b border-line py-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-semibold tracking-tight text-ink transition-colors group-hover:text-accent md:text-lg">
                      {cert.title}
                    </h3>
                    {cert.badge ? (
                      <span className="rounded border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-ink">
                        {cert.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-ink-soft">{cert.issuer}</p>
                </div>
                <span className="flex-none font-mono text-xs text-ink-muted">{cert.period}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
