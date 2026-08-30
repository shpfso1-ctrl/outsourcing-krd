import { useEffect, useState } from "react";
import { NAV, PHONE_DISPLAY, PHONE_HREF } from "../lib/data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-ink/95 border-ink3 backdrop-blur-sm"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-3 group" aria-label="Смена Юг — на главную">
          <span className="grid grid-cols-2 gap-[3px] w-9 h-9 p-[5px] bg-paper group-hover:rotate-90 transition-transform duration-500">
            <span className="bg-signal" />
            <span className="bg-moss2" />
            <span className="bg-moss2" />
            <span className="bg-signal" />
          </span>
          <span className="font-display font-bold text-sm sm:text-base tracking-wide leading-none">
            СМЕНА
            <span className="text-signal">·ЮГ</span>
            <span className="block font-mono font-normal text-[10px] tracking-[0.22em] text-paper/50 mt-1">
              ПЕРСОНАЛ В АРЕНДУ
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Основная навигация">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-paper/70 hover:text-signal transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-signal after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PHONE_HREF}
            className="hidden md:flex items-center gap-2 font-mono text-sm text-paper/80 hover:text-signal transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 3h4l2 5-2.5 2a13 13 0 0 0 5.5 5.5L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
            </svg>
            {PHONE_DISPLAY}
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-block bg-signal text-ink font-display font-bold text-xs tracking-wide uppercase px-4 py-2.5 hs"
          >
            Заказать персонал
          </a>
          {/* Burger */}
          <button
            className="lg:hidden flex flex-col justify-center gap-[5px] w-11 h-11 border border-ink3 bg-ink2 items-center"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
          >
            <span className={`block w-5 h-[2px] bg-paper transition-transform ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-5 h-[2px] bg-signal transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-[2px] bg-paper transition-transform ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-16 bottom-0 bg-ink z-40 transition-all duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-6 gap-1" aria-label="Мобильная навигация">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-display text-2xl font-bold py-3 border-b border-ink3 text-paper hover:text-signal hover:pl-3 transition-all flex items-baseline gap-3"
            >
              <span className="font-mono text-xs text-signal/60">0{i + 1}</span>
              {item.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="mt-6 font-mono text-lg text-signal"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 bg-signal text-ink font-display font-bold text-center uppercase tracking-wide px-4 py-4"
          >
            Заказать персонал
          </a>
        </nav>
      </div>
    </header>
  );
}
