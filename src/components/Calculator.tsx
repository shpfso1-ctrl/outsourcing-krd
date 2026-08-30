import { useMemo, useState } from "react";
import { useReveal, fmt } from "../lib/hooks";
import { Icon } from "./Icons";

const RATES = [
  { id: "loaders", label: "Грузчики / разнорабочие", rate: 260 },
  { id: "agro", label: "Сельхозперсонал (АПК)", rate: 270 },
  { id: "cleaning", label: "Клининг / HoReCa", rate: 280 },
  { id: "retail", label: "Ритейл / мерчандайзинг", rate: 300 },
  { id: "warehouse", label: "Склад / комплектовка", rate: 320 },
  { id: "production", label: "Производство", rate: 340 },
];

const HOURS = [8, 11, 12];

// Нагрузка на работодателя в штате: НДФЛ (gross-up) + взносы ~30% + HR/простой ≈ ×1,43
const STAFF_FACTOR = 1.43;

export function Calculator() {
  const [workers, setWorkers] = useState(10);
  const [rateId, setRateId] = useState("warehouse");
  const [hours, setHours] = useState(11);
  const [shifts, setShifts] = useState(22);
  const leftRef = useReveal<HTMLDivElement>();
  const rightRef = useReveal<HTMLDivElement>();

  const rate = RATES.find((r) => r.id === rateId)?.rate ?? 300;

  const calc = useMemo(() => {
    const perShift = rate * hours;
    const perMonth = perShift * workers * shifts;
    const staffCost = Math.round(perMonth * STAFF_FACTOR);
    const saving = staffCost - perMonth;
    const savingPct = Math.round((saving / staffCost) * 100);
    return { perShift, perMonth, staffCost, saving, savingPct };
  }, [rate, hours, workers, shifts]);

  return (
    <section id="calculator" className="relative bg-ink2 grid-dark scroll-mt-20 overflow-hidden">
      <div className="absolute -bottom-40 -left-40 w-[480px] h-[480px] rounded-full bg-moss2/10 blur-[120px] pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div ref={leftRef} data-reveal className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.22em] text-signal font-bold mb-4">
            /04 — КАЛЬКУЛЯТОР
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.7rem,4vw,3rem)] leading-[1.08] tracking-tight text-paper">
            Сколько стоит ваш персонал в месяц
          </h2>
          <p className="mt-4 text-paper/65 max-w-xl leading-relaxed">
            Двигайте ползунки — цифра обновляется сразу. Точную смету с учётом
            объекта и графика подготовим за 30 минут после заявки.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-start">
          {/* Controls */}
          <div ref={rightRef} data-reveal className="border-2 border-ink3 bg-ink p-6 md:p-8 space-y-9">
            {/* workers */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label htmlFor="workers" className="font-display font-semibold text-sm text-paper">
                  Сколько сотрудников нужно
                </label>
                <span className="font-mono font-bold text-2xl text-signal tabular-nums">
                  {workers} <span className="text-xs text-paper/50 font-normal">чел.</span>
                </span>
              </div>
              <input
                id="workers"
                type="range"
                min={1}
                max={60}
                value={workers}
                onChange={(e) => setWorkers(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between font-mono text-[10px] text-paper/35 mt-1.5">
                <span>1</span>
                <span>30</span>
                <span>60</span>
              </div>
            </div>

            {/* specialty */}
            <div>
              <span className="block font-display font-semibold text-sm text-paper mb-3">
                Специальность
              </span>
              <div className="grid sm:grid-cols-2 gap-2">
                {RATES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRateId(r.id)}
                    className={`flex items-center justify-between px-3.5 py-3 border-2 text-left text-xs font-medium transition-all ${
                      rateId === r.id
                        ? "border-signal bg-signal/10 text-signal"
                        : "border-ink3 text-paper/60 hover:border-paper/40 hover:text-paper"
                    }`}
                  >
                    {r.label}
                    <span className="font-mono text-[11px] whitespace-nowrap ml-2">{r.rate} ₽/ч</span>
                  </button>
                ))}
              </div>
            </div>

            {/* hours */}
            <div>
              <span className="block font-display font-semibold text-sm text-paper mb-3">
                Длительность смены
              </span>
              <div className="grid grid-cols-3 gap-2">
                {HOURS.map((h) => (
                  <button
                    key={h}
                    onClick={() => setHours(h)}
                    className={`py-3 border-2 font-mono text-sm transition-all ${
                      hours === h
                        ? "border-signal bg-signal text-ink font-bold"
                        : "border-ink3 text-paper/60 hover:border-paper/40 hover:text-paper"
                    }`}
                  >
                    {h} ч
                  </button>
                ))}
              </div>
            </div>

            {/* shifts per month */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label htmlFor="shifts" className="font-display font-semibold text-sm text-paper">
                  Смен в месяц на сотрудника
                </label>
                <span className="font-mono font-bold text-2xl text-signal tabular-nums">
                  {shifts} <span className="text-xs text-paper/50 font-normal">дней</span>
                </span>
              </div>
              <input
                id="shifts"
                type="range"
                min={10}
                max={26}
                value={shifts}
                onChange={(e) => setShifts(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between font-mono text-[10px] text-paper/35 mt-1.5">
                <span>10</span>
                <span>18</span>
                <span>26</span>
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="lg:sticky lg:top-28">
            <div className="border-2 border-signal bg-ink hs-light">
              <div className="px-6 py-4 border-b-2 border-signal/30 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-paper/60">
                  ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ
                </span>
                <Icon name="bolt" className="w-4 h-4 text-signal" />
              </div>
              <div className="p-6 md:p-7 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-paper/60">Смена одного сотрудника</span>
                  <span className="font-mono text-lg text-paper tabular-nums">{fmt(calc.perShift)} ₽</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-dashed border-paper/15 pb-4">
                  <span className="text-sm text-paper/60">Ставка</span>
                  <span className="font-mono text-lg text-paper tabular-nums">{rate} ₽/час</span>
                </div>

                <div>
                  <span className="text-sm text-paper/60">Аутсорсинг в месяц</span>
                  <div className="font-mono font-bold text-[clamp(1.8rem,3.4vw,2.6rem)] text-signal leading-tight tabular-nums">
                    {fmt(calc.perMonth)} ₽
                  </div>
                </div>

                <div className="bg-moss2/10 border border-moss2/40 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-paper/60">
                      Те же люди в штате (с налогами и взносами)
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-4">
                    <span className="font-mono text-lg text-paper/70 line-through decoration-rust/80 decoration-2 tabular-nums">
                      {fmt(calc.staffCost)} ₽
                    </span>
                    <span className="font-display font-bold text-sm text-moss2 bg-moss2/15 border border-moss2/50 px-2 py-1 whitespace-nowrap">
                      −{calc.savingPct}% расходов
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-paper/45 leading-relaxed">
                    Экономия ≈ <b className="text-moss2 font-semibold">{fmt(calc.saving)} ₽/мес</b> — без учёта
                    затрат на подбор, HR и простои.
                  </p>
                </div>

                <a
                  href="#contact"
                  className="block w-full bg-signal text-ink font-display font-bold text-sm uppercase tracking-wide text-center px-5 py-4 hs mt-2"
                >
                  Получить точную смету
                </a>
                <p className="text-[11px] text-paper/40 leading-relaxed pt-1">
                  Расчёт ориентировочный: итоговая ставка зависит от объекта, графика
                  и объёма. Фиксируем её в договоре на весь срок.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
