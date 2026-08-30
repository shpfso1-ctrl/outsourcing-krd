import { CASES } from "../lib/data";
import { useReveal } from "../lib/hooks";

function CaseCard({ index }: { index: number }) {
  const c = CASES[index];
  const ref = useReveal<HTMLDivElement>();

  return (
    <article
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${index * 0.12}s` }}
      className="group border-2 border-ink3 bg-ink2 p-6 md:p-7 hover:border-signal transition-colors duration-300 flex flex-col"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.18em] text-signal border border-signal/40 px-2.5 py-1">
          {c.tag.toUpperCase()}
        </span>
        <span className="font-mono text-[10px] text-paper/35">КЕЙС /{index + 1}</span>
      </div>
      <h3 className="mt-5 font-display font-bold text-lg md:text-xl text-paper leading-snug">
        {c.title}
      </h3>
      <p className="mt-3 text-sm text-paper/60 leading-relaxed flex-1">{c.text}</p>
      <dl className="mt-6 grid grid-cols-3 gap-3 border-t-2 border-dashed border-ink3 pt-5">
        {c.metrics.map((m) => (
          <div key={m.label}>
            <dt className="sr-only">{m.label}</dt>
            <dd className="font-mono font-bold text-lg md:text-xl text-signal leading-none group-hover:-translate-y-0.5 transition-transform">
              {m.value}
            </dd>
            <dd className="mt-1.5 text-[10px] md:text-[11px] text-paper/45 leading-tight">{m.label}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function Cases() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section id="cases" className="relative bg-ink grid-dark scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div ref={headRef} data-reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-signal font-bold mb-4">
              /06 — КЕЙСЫ
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.7rem,4vw,3rem)] leading-[1.08] tracking-tight text-paper">
              Результаты, которые можно проверить
            </h2>
          </div>
          <p className="text-sm text-paper/55 md:max-w-xs leading-relaxed md:text-right">
            Цифры из договоров и отчётов клиентов — готовы показать контакты для рекомендаций.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {CASES.map((_, i) => (
            <CaseCard key={CASES[i].title} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
