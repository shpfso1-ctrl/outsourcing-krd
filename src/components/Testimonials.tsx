import { REVIEWS } from "../lib/data";
import { useReveal } from "../lib/hooks";

function Quote({ index }: { index: number }) {
  const r = REVIEWS[index];
  const ref = useReveal<HTMLDivElement>();

  return (
    <figure
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${index * 0.12}s` }}
      className="relative bg-paper border-2 border-ink p-6 md:p-7 hs flex flex-col"
    >
      <svg viewBox="0 0 24 24" className="w-9 h-9 text-signal" fill="currentColor" aria-hidden="true">
        <path d="M4 5h7v7H7.5c0 2.2 1.2 3.4 3.5 3.7V19c-4.6-.4-7-3.2-7-8V5zm9.5 0h7v7H17c0 2.2 1.2 3.4 3.5 3.7V19c-4.6-.4-7-3.2-7-8V5z" />
      </svg>
      <blockquote className="mt-4 text-sm md:text-[15px] text-ink/75 leading-relaxed flex-1">
        {r.text}
      </blockquote>
      <figcaption className="mt-6 pt-5 border-t-2 border-dashed border-ink/15">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="font-display font-bold text-sm text-ink">{r.name}</span>
            <span className="block text-xs text-ink/50 mt-0.5">{r.role}</span>
          </div>
          <span className="font-mono text-[11px] text-moss border-2 border-moss/40 bg-moss2/10 px-2.5 py-1.5 whitespace-nowrap font-bold">
            {r.metric}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section id="reviews" className="relative bg-paper2 grid-light text-ink scroll-mt-20">
      <div className="hazard h-3" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div ref={headRef} data-reveal className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.22em] text-moss font-bold mb-4">
            /07 — ОТЗЫВЫ
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.7rem,4vw,3rem)] leading-[1.08] tracking-tight">
            Что говорят те, кто уже вывел смены на нас
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {REVIEWS.map((_, i) => (
            <Quote key={REVIEWS[i].name} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
