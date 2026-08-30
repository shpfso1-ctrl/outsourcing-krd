import { NAV, PHONE_DISPLAY, PHONE_HREF, EMAIL, TG } from "../lib/data";

export function Footer() {
  return (
    <footer className="bg-ink border-t-4 border-signal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-[1.2fr_1fr_1fr] gap-10">
          {/* brand */}
          <div>
            <a href="#top" className="flex items-center gap-3 w-fit">
              <span className="grid grid-cols-2 gap-[3px] w-9 h-9 p-[5px] bg-paper">
                <span className="bg-signal" />
                <span className="bg-moss2" />
                <span className="bg-moss2" />
                <span className="bg-signal" />
              </span>
              <span className="font-display font-bold text-base tracking-wide text-paper">
                СМЕНА<span className="text-signal">·ЮГ</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-paper/50 leading-relaxed max-w-sm">
              Аутсорсинг и аутстаффинг персонала в Краснодаре с 2019 года.
              Собственная база 1 800+ сотрудников, бригадиры на объектах,
              официальный договор и закрывающие документы.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={TG}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-ink3 px-4 py-2.5 font-mono text-xs text-paper/60 hover:border-signal hover:text-signal transition-colors"
              >
                Telegram
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                  <path d="M7 17L17 7M17 7H9M17 7v8" />
                </svg>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 border border-ink3 px-4 py-2.5 font-mono text-xs text-paper/60 hover:border-signal hover:text-signal transition-colors"
              >
                E-mail
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                  <path d="M7 17L17 7M17 7H9M17 7v8" />
                </svg>
              </a>
            </div>
          </div>

          {/* nav */}
          <nav aria-label="Навигация по сайту">
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-paper/40 mb-4">РАЗДЕЛЫ</h3>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-sm text-paper/65 hover:text-signal transition-colors">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-sm text-paper/65 hover:text-signal transition-colors">
                  Контакты и заявка
                </a>
              </li>
            </ul>
          </nav>

          {/* contacts */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-paper/40 mb-4">КОНТАКТЫ</h3>
            <address className="not-italic space-y-3 text-sm">
              <a href={PHONE_HREF} className="block font-mono text-lg text-signal hover:text-signal2 transition-colors">
                {PHONE_DISPLAY}
              </a>
              <p className="text-paper/60 leading-relaxed">
                г. Краснодар, ул. Красная, 176,
                <br />
                офис 412, 4 этаж
              </p>
              <p className="text-paper/45 font-mono text-xs">
                Ежедневно 08:00–22:00
                <br />
                Вывод персонала — круглосуточно
              </p>
              <a href={`mailto:${EMAIL}`} className="block text-paper/60 hover:text-signal transition-colors">
                {EMAIL}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink3 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <p className="font-mono text-[11px] text-paper/35 leading-relaxed">
            © 2019–2026 ООО «Смена Юг» · ИНН 2311284507 · ОГРН 1192375041268
            <br className="md:hidden" />
            <span className="md:mx-2">·</span> Аутсорсинг и предоставление персонала в Краснодаре
          </p>
          <p className="font-mono text-[11px] text-paper/35">
            Цены на сайте не являются публичной офертой (ст. 437 ГК РФ)
          </p>
        </div>
      </div>
    </footer>
  );
}
