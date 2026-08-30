import { useEffect, useState } from "react";
import { BOARD_ROWS, TICKER } from "../lib/data";
import { useCountUp, usePrefersReducedMotion, useReveal, useScramble, fmt } from "../lib/hooks";

const CYCLE = BOARD_ROWS.length * 2 + 6;

function ShiftBoard() {
  const reduced = usePrefersReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reduced) {
      setStage(CYCLE);
      return;
    }
    const iv = window.setInterval(() => {
      setStage((s) => (s + 1) % CYCLE);
    }, 950);
    return () => window.clearInterval(iv);
  }, [reduced]);

  const foundCount = reduced
    ? BOARD_ROWS.length
    : BOARD_ROWS.filter((_, i) => stage >= BOARD_ROWS.length + 1 + i).length;
  const visibleCount = reduced
    ? BOARD_ROWS.length
    : BOARD_ROWS.filter((_, i) => stage >= i + 1).length;

  return (
    <div className="relative border-2 border-ink3 bg-ink2 overflow-hidden">
      <div className="scanline" />
      {/* board header */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b-2 border-ink3 bg-ink3/40">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-moss2 pulse-dot" />
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.18em] text-paper/80">
            ТАБЛО СМЕН · КРАСНОДАР
          </span>
        </div>
        <span className="font-mono text-[10px] sm:text-xs text-signal border border-signal/40 px-2 py-0.5">
          LIVE
        </span>
      </div>

      {/* column labels */}
      <div className="hidden sm:grid grid-cols-[52px_1fr_1fr_92px_86px] gap-2 px-5 py-2 font-mono text-[10px] tracking-[0.14em] text-paper/40 border-b border-ink3">
        <span>ВРЕМЯ</span>
        <span>СПЕЦИАЛЬНОСТЬ</span>
        <span>ОБЪЕКТ</span>
        <span className="text-right">СТАВКА</span>
        <span className="text-right">СТАТУС</span>
      </div>

      <div>
        {BOARD_ROWS.map((row, i) => {
          const visible = reduced || stage >= i + 1;
          const found = reduced || stage >= BOARD_ROWS.length + 1 + i;
          if (!visible) return <div key={row.time + row.role} className="h-[58px] md:h-[49px]" />;
          return (
            <div
              key={row.time + row.role}
              className="row-in grid grid-cols-[52px_1fr_88px] md:grid-cols-[52px_1fr_1fr_96px_92px] items-center gap-x-2 px-4 sm:px-5 py-2.5 border-b border-ink3/60 hover:bg-ink3/30 transition-colors"
            >
              <span className="font-mono text-sm text-signal col-start-1 md:col-[1]">{row.time}</span>
              <span className="font-semibold text-sm text-paper col-start-2 md:col-[2] truncate">{row.role}</span>
              <span className="col-start-3 md:col-[5] text-right">
                {found ? (
                  <span className="stamp-in inline-block font-mono text-[10px] tracking-wider text-ink bg-moss2 px-1.5 py-0.5 font-bold">
                    НАЙДЕН
                  </span>
                ) : (
                  <span className="inline-block font-mono text-[10px] tracking-wider text-signal/80">
                    ПОИСК<span className="blink">_</span>
                  </span>
                )}
              </span>
              <span className="col-start-2 md:col-[3] text-xs text-paper/50 font-mono truncate">{row.object}</span>
              <span className="col-start-3 md:col-[4] text-right font-mono text-xs md:text-sm text-paper/90">{row.rate}</span>
            </div>
          );
        })}
      </div>

      {/* board footer */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-ink3/40 border-t-2 border-ink3">
        <span className="font-mono text-xs text-paper/60">
          Закрыто смен: <span className="text-signal font-bold">{foundCount}/{BOARD_ROWS.length}</span>
        </span>
        <span className="font-mono text-[10px] tracking-widest text-paper/40">ОБНОВЛЕНО ТОЛЬКО ЧТО</span>
      </div>
    </div>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: v } = useCountUp(value);
  return (
    <div className="flex flex-col">
      <span className="font-mono font-bold text-3xl md:text-4xl text-signal leading-none">
        <span ref={ref}>{fmt(v)}</span>
        {suffix}
      </span>
      <span className="mt-2 text-xs text-paper/55 leading-snug">{label}</span>
    </div>
  );
}

export function Hero() {
  const scramble = useScramble("АУТСТАФФИНГ // АУТСОРСИНГ // КРАСНОДАР", 300);
  const boardRef = useReveal<HTMLDivElement>();

  return (
    <section id="top" className="relative bg-ink grid-dark overflow-hidden">
      {/* ambient glow */}
      <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-moss2/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 -left-48 w-[420px] h-[420px] rounded-full bg-signal/8 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-28 md:pt-36 pb-14 md:pb-20">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-start">
          {/* Left: statement */}
          <div>
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-signal mb-6 min-h-[1.2em]">
              {scramble}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2rem,5.4vw,4.1rem)] leading-[1.04] tracking-tight text-paper">
              <span className="mask-line">
                <span style={{ animationDelay: "0.15s" }}>Персонал выйдет</span>
              </span>
              <span className="mask-line">
                <span style={{ animationDelay: "0.3s" }}>в смену —</span>
              </span>
              <span className="mask-line">
                <span style={{ animationDelay: "0.45s" }} className="text-signal">
                  уже завтра<span className="text-paper">.</span>
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-paper/70 leading-relaxed">
              Аутсорсинг персонала в Краснодаре для склада, ритейла, производства
              и АПК. Грузчики, комплектовщики, мерчандайзеры и линейные рабочие —
              с оформлением, налогами и управлением <b className="text-paper font-semibold">на нашей стороне</b>.
              Вы платите только за отработанные часы.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#calculator"
                className="inline-flex items-center gap-3 bg-signal text-ink font-display font-bold text-sm uppercase tracking-wide px-6 py-4 hs-light"
              >
                Рассчитать стоимость
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square">
                  <path d="M3 12h17M14 5.5L20.5 12 14 18.5" />
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-3 border-2 border-paper/25 text-paper font-display font-semibold text-sm uppercase tracking-wide px-6 py-[14px] hover:border-signal hover:text-signal transition-colors"
              >
                Наши услуги
              </a>
            </div>

            {/* trust markers */}
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {["Договор и закрывающие документы", "Замена сотрудника за 3 часа", "Бригадир на объекте"].map((t) => (
                <span key={t} className="flex items-center gap-2 text-xs md:text-sm text-paper/60">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-moss2 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                    <path d="M4 12.5l5.5 5.5L20 6.5" />
                  </svg>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: shift board */}
          <div ref={boardRef} data-reveal style={{ transitionDelay: "0.25s" }}>
            <ShiftBoard />
          </div>
        </div>

        {/* counters strip */}
        <div className="mt-14 md:mt-20 border-t-2 border-ink3 pt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <Stat value={6} label="лет закрываем смены на Юге России" />
          <Stat value={1800} suffix="+" label="проверенных сотрудников в собственной базе" />
          <Stat value={340} suffix="+" label="компаний-клиентов в Краснодарском крае" />
          <Stat value={96} suffix="%" label="заявок закрываем точно в срок" />
        </div>
      </div>

      {/* ticker */}
      <div className="relative bg-signal text-ink border-y-4 border-ink">
        <div className="marquee py-3" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <span key={dup} className="flex items-center">
                {TICKER.map((t) => (
                  <span key={t + dup} className="flex items-center font-display font-bold text-sm uppercase tracking-wider">
                    <span className="px-6">{t}</span>
                    <span className="w-2.5 h-2.5 bg-ink inline-block rotate-45" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
