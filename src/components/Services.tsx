import { SERVICES } from "../lib/data";
import { useReveal } from "../lib/hooks";
import { Icon } from "./Icons";

function ServiceCard({ index }: { index: number }) {
  const s = SERVICES[index];
  const ref = useReveal<HTMLDivElement>();
  const isSignal = s.accent === "signal";

  return (
    <div
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
      className={`group relative bg-paper border-2 border-ink p-6 md:p-7 hs ${s.wide ? "md:col-span-2" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`flex items-center justify-center w-12 h-12 border-2 border-ink ${
            isSignal ? "bg-signal text-ink" : "bg-moss2 text-paper"
          } group-hover:rotate-[-6deg] transition-transform duration-300`}
        >
          <Icon name={s.icon} className="w-6 h-6" />
        </span>
        <span className="font-mono text-[10px] tracking-[0.2em] text-ink/40">
          /{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-5 font-display font-bold text-lg md:text-xl leading-snug text-ink">
        {s.title}
      </h3>
      <p className={`mt-3 text-sm leading-relaxed text-ink/70 ${s.wide ? "md:max-w-2xl" : ""}`}>{s.desc}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {s.roles.map((r) => (
          <span
            key={r}
            className="font-mono text-[11px] px-2.5 py-1 border border-ink/25 text-ink/70 group-hover:border-ink/50 transition-colors"
          >
            {r}
          </span>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t-2 border-dashed border-ink/20 flex items-end justify-between">
        <div>
          <span className="font-mono font-bold text-2xl md:text-3xl text-ink">{s.price}</span>
          <span className="font-mono text-xs text-ink/50 ml-2">{s.unit}</span>
        </div>
        <a
          href="#contact"
          className="flex items-center gap-2 font-display font-bold text-xs uppercase tracking-wide text-ink group-hover:text-moss transition-colors"
        >
          Заказать
          <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}

export function Services() {
  const headRef = useReveal<HTMLDivElement>();
  const noteRef = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="relative bg-paper2 grid-light text-ink scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div ref={headRef} data-reveal className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.22em] text-moss font-bold mb-4">
            /01 — УСЛУГИ АУТСТАФФИНГА
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.7rem,4vw,3rem)] leading-[1.08] tracking-tight">
            Какой персонал мы
            <span className="relative inline-block mx-3">
              предоставляем
              <span className="absolute left-0 -bottom-1 h-[6px] w-full bg-signal -z-10" />
            </span>
            в Краснодаре
          </h2>
          <p className="mt-5 text-base md:text-lg text-ink/70 leading-relaxed">
            Шесть направлений аутсорсинга линейного персонала. Ставка фиксирована в договоре —
            в неё уже включены зарплата, НДФЛ, страховые взносы и работа бригадира.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((_, i) => (
            <ServiceCard key={SERVICES[i].id} index={i} />
          ))}
        </div>

        <div
          ref={noteRef}
          data-reveal
          className="mt-8 border-2 border-ink bg-ink text-paper p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-8 justify-between"
        >
          <div className="flex items-center gap-5">
            <span className="hidden md:flex w-12 h-12 bg-signal text-ink items-center justify-center border-2 border-paper/20 shrink-0">
              <Icon name="doc" className="w-6 h-6" />
            </span>
            <p className="text-sm md:text-base text-paper/80 leading-relaxed">
              <b className="text-paper font-semibold">Также работаем по схеме аутстаффинга</b> — выводим ваших сотрудников
              за штат: кадровый учёт, налоги и проверки берём на себя, управление остаётся у вас.
            </p>
          </div>
          <a
            href="#faq"
            className="shrink-0 inline-flex items-center gap-3 bg-signal text-ink font-display font-bold text-xs uppercase tracking-wide px-5 py-3.5 hs-light"
          >
            В чём разница
            <Icon name="arrow" className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
