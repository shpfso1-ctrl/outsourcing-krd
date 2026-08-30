import { STEPS } from "../lib/data";
import { useReveal } from "../lib/hooks";

function Step({ index }: { index: number }) {
  const s = STEPS[index];
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${index * 0.12}s` }}
      className="group relative pt-8 md:pt-10"
    >
      {/* timeline dot */}
      <div className="absolute top-0 left-0 right-0 hidden md:block h-[2px] bg-ink/15" />
      <span className="absolute -top-[7px] left-0 hidden md:block w-4 h-4 bg-signal border-2 border-ink group-hover:rotate-45 transition-transform duration-300" />

      <div className="flex items-baseline gap-4">
        <span className="font-display font-extrabold text-5xl md:text-6xl text-ink/12 group-hover:text-moss2/30 transition-colors leading-none">
          {s.num}
        </span>
        <span className="font-mono text-[11px] tracking-wider text-moss bg-moss2/12 border border-moss2/30 px-2 py-1 whitespace-nowrap">
          {s.time}
        </span>
      </div>
      <h3 className="mt-4 font-display font-bold text-lg text-ink leading-snug">{s.title}</h3>
      <p className="mt-3 text-sm text-ink/65 leading-relaxed">{s.text}</p>
    </div>
  );
}

export function Process() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section id="process" className="relative bg-paper text-ink scroll-mt-20">
      <div className="hazard h-3" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div ref={headRef} data-reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-moss font-bold mb-4">
              /03 — КАК МЫ РАБОТАЕМ
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.7rem,4vw,3rem)] leading-[1.08] tracking-tight">
              От заявки до смены — <span className="text-moss">24 часа</span>
            </h2>
          </div>
          <p className="text-sm text-ink/60 md:max-w-xs leading-relaxed md:text-right">
            Прозрачный процесс без «менеджер вам перезвонит».
            Каждый этап — с конкретным сроком.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {STEPS.map((_, i) => (
            <Step key={STEPS[i].num} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
