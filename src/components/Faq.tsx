import { useState } from "react";
import { FAQ } from "../lib/data";
import { useReveal } from "../lib/hooks";
import { Icon } from "./Icons";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const headRef = useReveal<HTMLDivElement>();
  const listRef = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="relative bg-ink grid-dark scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-[0.8fr_1.4fr] gap-10 lg:gap-16">
          <div className="lg:sticky lg:top-28 self-start">
            <div ref={headRef} data-reveal>
              <p className="font-mono text-xs tracking-[0.22em] text-signal font-bold mb-4">
                /08 — FAQ
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1.1] tracking-tight text-paper">
                Вопросы, которые задают до подписания договора
              </h2>
              <p className="mt-5 text-paper/60 leading-relaxed">
                Не нашли ответа? Позвоните — менеджер разберёт вашу ситуацию
                за 10 минут и сразу посчитает ставку.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 bg-signal text-ink font-display font-bold text-xs uppercase tracking-wide px-5 py-3.5 hs-light"
              >
                Задать свой вопрос
                <Icon name="arrow" className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div ref={listRef} data-reveal className="border-t-2 border-ink3">
            {FAQ.map((item, i) => {
              const open = openIdx === i;
              return (
                <div key={item.q} className="border-b-2 border-ink3">
                  <button
                    className="w-full flex items-start justify-between gap-5 text-left py-5 group"
                    onClick={() => setOpenIdx(open ? -1 : i)}
                    aria-expanded={open}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`font-mono text-xs shrink-0 ${open ? "text-signal" : "text-paper/35"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display font-semibold text-sm md:text-base leading-snug transition-colors ${
                          open ? "text-signal" : "text-paper group-hover:text-signal"
                        }`}
                      >
                        {item.q}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 border-2 flex items-center justify-center transition-all duration-300 ${
                        open
                          ? "bg-signal border-signal text-ink rotate-45"
                          : "border-paper/25 text-paper/60 group-hover:border-signal group-hover:text-signal"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square">
                        <path d="M12 4v16M4 12h16" />
                      </svg>
                    </span>
                  </button>
                  <div className={`acc-body ${open ? "open" : ""}`}>
                    <div>
                      <p className="pb-6 pl-9 pr-4 text-sm md:text-[15px] text-paper/60 leading-relaxed max-w-3xl">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
