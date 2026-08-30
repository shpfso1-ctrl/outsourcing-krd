import { useReveal, useCountUp, fmt } from "../lib/hooks";
import { Icon } from "./Icons";

const STAFF_CONS = [
  "Зарплата + НДФЛ и страховые взносы ~43%",
  "Поиск и подбор: 1–2 месяца, стоимость вакансии",
  "Оформление, кадровый учёт, отчётность",
  "Оплачиваемые отпуска и больничные",
  "Простои, прогулы и текучесть до 40% в год",
  "Штрафы и проверки трудовой инспекции",
];

const OUTSOURCE_PROS = [
  "Фиксированная ставка — платите за отработанные часы",
  "Персонал выходит за 24 часа из готовой базы",
  "Все налоги, взносы и документы — на нашей стороне",
  "Невыход сотрудника — замена в течение 3 часов",
  "Масштабируете бригаду под сезон без увольнений",
  "Бригадир, табели и контроль качества — включены",
];

function CostBar() {
  const ref = useReveal<HTMLDivElement>();
  const { ref: numRef, value } = useCountUp(30);

  return (
    <div ref={ref} data-reveal className="mt-12 border-2 border-ink bg-ink text-paper p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <h3 className="font-display font-bold text-lg md:text-xl">
          Реальная стоимость сотрудника при 45 000 ₽ «на руки»
        </h3>
        <p className="font-mono text-sm text-paper/60">
          экономия до{" "}
          <span className="text-signal font-bold text-2xl">
            −<span ref={numRef}>{fmt(value)}</span>%
          </span>{" "}
          на ФОТ
        </p>
      </div>

      <div className="mt-7 space-y-5">
        <div>
          <div className="flex justify-between font-mono text-xs text-paper/60 mb-2">
            <span>Собственный штат</span>
            <span>≈ 78 000 ₽/мес + HR-риски</span>
          </div>
          <div className="h-5 bg-ink3 border border-ink3">
            <div className="h-full w-full bg-rust/90" />
          </div>
        </div>
        <div>
          <div className="flex justify-between font-mono text-xs text-paper/60 mb-2">
            <span>Аутсорсинг «Смена Юг»</span>
            <span>фикс. ставка, всё включено</span>
          </div>
          <div className="h-5 bg-ink3 border border-ink3">
            <div className="h-full bg-signal" style={{ width: "68%" }} />
          </div>
        </div>
      </div>
      <p className="mt-5 text-[11px] text-paper/40 leading-relaxed max-w-2xl">
        * Расчёт для сотрудника на производстве: gross-зарплата с НДФЛ, взносы 30,2%,
        отпускные, средние потери на текучесть и простой. Ставка аутсорсинга — 320 ₽/час × 11 ч × 22 смены.
      </p>
    </div>
  );
}

export function Compare() {
  const headRef = useReveal<HTMLDivElement>();
  const colA = useReveal<HTMLDivElement>();
  const colB = useReveal<HTMLDivElement>();

  return (
    <section className="relative bg-paper2 grid-light text-ink scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div ref={headRef} data-reveal className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.22em] text-moss font-bold mb-4">
            /05 — СРАВНЕНИЕ
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.7rem,4vw,3rem)] leading-[1.08] tracking-tight">
            Свой штат или аутсорсинг?
          </h2>
          <p className="mt-4 text-ink/65 leading-relaxed">
            Штатный сотрудник — это не только зарплата. Посчитаем полную стоимость владения.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div ref={colA} data-reveal className="border-2 border-ink/20 bg-paper p-6 md:p-8">
            <h3 className="font-display font-bold text-lg flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center bg-rust/15 text-rust border-2 border-rust/40">
                <Icon name="cross" className="w-4 h-4" />
              </span>
              Сотрудники в штате
            </h3>
            <ul className="mt-6 space-y-3.5">
              {STAFF_CONS.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-ink/65 leading-relaxed">
                  <Icon name="cross" className="w-4 h-4 text-rust/70 shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div ref={colB} data-reveal style={{ transitionDelay: "0.12s" }} className="border-2 border-ink bg-moss text-paper p-6 md:p-8 hs">
            <h3 className="font-display font-bold text-lg flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center bg-signal text-ink">
                <Icon name="check" className="w-4 h-4" />
              </span>
              Аутсорсинг «Смена Юг»
            </h3>
            <ul className="mt-6 space-y-3.5">
              {OUTSOURCE_PROS.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-paper/85 leading-relaxed">
                  <Icon name="check" className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <CostBar />
      </div>
    </section>
  );
}
