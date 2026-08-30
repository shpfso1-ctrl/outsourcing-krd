import { INDUSTRIES } from "../lib/data";
import { useReveal } from "../lib/hooks";

function IndustryRow({ index }: { index: number }) {
  const ind = INDUSTRIES[index];
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal
      className="group relative border-b border-ink3 py-7 md:py-8 pl-4 md:pl-6 hover:bg-ink2/70 transition-colors duration-300"
    >
      <span className="absolute left-0 top-0 h-full w-[3px] bg-signal scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />
      <div className="flex items-baseline gap-4 md:gap-6">
        <span className="font-mono text-xs text-signal/70 shrink-0">{ind.num}</span>
        <h3 className="font-display font-bold text-lg md:text-2xl text-paper group-hover:text-signal transition-colors">
          {ind.title}
        </h3>
      </div>
      <p className="mt-3 ml-8 md:ml-12 text-sm md:text-base text-paper/60 leading-relaxed max-w-2xl">
        {ind.text}
      </p>
      <div className="mt-4 ml-8 md:ml-12 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="font-mono text-[11px] tracking-wide text-paper/45">{ind.roles}</span>
      </div>
      <div className="mt-4 ml-8 md:ml-12 flex items-baseline gap-3">
        <span className="font-mono font-bold text-2xl md:text-3xl text-signal">{ind.metric}</span>
        <span className="text-xs text-paper/50">{ind.metricLabel}</span>
      </div>
    </div>
  );
}

export function Industries() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section id="industries" className="relative bg-ink grid-dark scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-[0.9fr_1.4fr] gap-10 lg:gap-16">
          {/* sticky intro */}
          <div className="lg:sticky lg:top-28 self-start">
            <div ref={headRef} data-reveal>
              <p className="font-mono text-xs tracking-[0.22em] text-signal font-bold mb-4">
                /02 — ОТРАСЛИ
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1.1] tracking-tight text-paper">
                Знаем специфику каждой отрасли Кубани
              </h2>
              <p className="mt-5 text-paper/65 leading-relaxed">
                Краснодар — логистический и агропромышленный центр Юга. Мы годами
                закрываем смены для ритейла, распределительных центров, пищевых
                комбинатов и тепличных хозяйств — поэтому персонал приходит
                уже понимающим, что от него ждут.
              </p>
              <div className="mt-8 border-2 border-ink3 bg-ink2 p-5">
                <p className="font-mono text-xs text-paper/50 leading-relaxed">
                  <span className="text-signal font-bold">ФАКТ:</span> в Краснодаре находится
                  штаб-квартира крупнейшего ритейлера страны — до 40% наших заявок
                  приходят из розницы и смежной логистики.
                </p>
              </div>
              <a
                href="#calculator"
                className="mt-8 inline-flex items-center gap-3 border-2 border-signal text-signal font-display font-bold text-xs uppercase tracking-wide px-5 py-3.5 hover:bg-signal hover:text-ink transition-colors"
              >
                Подобрать под мою отрасль
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square">
                  <path d="M12 4v16M5 13l7 7 7-7" />
                </svg>
              </a>
            </div>
          </div>

          {/* rows */}
          <div className="border-t border-ink3">
            {INDUSTRIES.map((ind, i) => (
              <IndustryRow key={ind.id} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
