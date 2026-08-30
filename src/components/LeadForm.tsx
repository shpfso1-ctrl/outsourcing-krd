import { useState, type FormEvent } from "react";
import { PHONE_DISPLAY, PHONE_HREF, TG, EMAIL } from "../lib/data";
import { useReveal } from "../lib/hooks";
import { Icon } from "./Icons";

const PERSONNEL_OPTIONS = [
  "Грузчики / разнорабочие",
  "Комплектовщики / склад",
  "Мерчандайзеры / ритейл",
  "Рабочие на производство",
  "Сезонный персонал (АПК)",
  "Клининг / HoReCa",
  "Другое",
];

export function LeadForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; agree?: string }>({});
  const leftRef = useReveal<HTMLDivElement>();
  const rightRef = useReveal<HTMLDivElement>();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const agree = fd.get("agree");
    const next: typeof errors = {};
    if (name.length < 2) next.name = "Укажите имя";
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Укажите корректный телефон";
    if (!agree) next.agree = "Нужно согласие на обработку данных";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
    }
  };

  return (
    <section id="contact" className="relative bg-signal text-ink scroll-mt-20 overflow-hidden">
      {/* big background word */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 left-0 font-display font-extrabold text-[22vw] leading-none text-ink/6 whitespace-nowrap"
      >
        СМЕНА
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Left pitch */}
          <div ref={leftRef} data-reveal>
            <p className="font-mono text-xs tracking-[0.22em] text-ink/60 font-bold mb-4">
              /09 — ЗАЯВКА
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,4.4vw,3.4rem)] leading-[1.05] tracking-tight">
              Нужен персонал уже завтра?
            </h2>
            <p className="mt-5 text-ink/75 max-w-lg text-base md:text-lg leading-relaxed">
              Оставьте заявку — за 30 минут вернёмся со сметой и графиком вывода.
              Если персонал нужен «ещё вчера» — звоните напрямую.
            </p>

            <div className="mt-9 space-y-4">
              {[
                { icon: "clock", text: "Перезваниваем в течение 30 минут в рабочее время (08:00–22:00)" },
                { icon: "ruble", text: "Смета бесплатно: ставка фиксируется в договоре и не меняется" },
                { icon: "shield", text: "Работаем по договору: закрывающие документы, НДС/УСН, ЭДО" },
              ].map((b) => (
                <div key={b.text} className="flex items-start gap-4">
                  <span className="w-10 h-10 shrink-0 bg-ink text-signal flex items-center justify-center">
                    <Icon name={b.icon} className="w-5 h-5" />
                  </span>
                  <p className="text-sm md:text-[15px] text-ink/80 leading-relaxed pt-2">{b.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-3 bg-ink text-paper font-display font-bold text-sm px-6 py-4 hs hover:text-signal transition-colors"
              >
                <Icon name="phone" className="w-4 h-4" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={TG}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border-2 border-ink font-display font-bold text-sm px-6 py-[14px] hover:bg-ink hover:text-signal transition-colors"
              >
                Написать в Telegram
                <Icon name="arrow" className="w-4 h-4 -rotate-45" />
              </a>
            </div>
          </div>

          {/* Form */}
          <div ref={rightRef} data-reveal style={{ transitionDelay: "0.15s" }}>
            <div className="bg-ink text-paper border-4 border-ink p-6 md:p-8 hs">
              {sent ? (
                <div className="py-8 text-center">
                  <span className="inline-flex w-16 h-16 bg-moss2 text-paper items-center justify-center mx-auto">
                    <Icon name="check" className="w-8 h-8" />
                  </span>
                  <h3 className="mt-6 font-display font-bold text-xl md:text-2xl">
                    Заявка принята!
                  </h3>
                  <p className="mt-3 text-sm text-paper/60 leading-relaxed max-w-sm mx-auto">
                    Менеджер свяжется с вами в течение 30 минут в рабочее время.
                    Срочно? Звоните:{" "}
                    <a href={PHONE_HREF} className="text-signal font-mono hover:underline">
                      {PHONE_DISPLAY}
                    </a>
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-7 font-mono text-xs text-paper/50 border border-ink3 px-4 py-2.5 hover:text-signal hover:border-signal transition-colors"
                  >
                    ← Отправить ещё одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <h3 className="font-display font-bold text-lg md:text-xl">
                    Заказать персонал
                  </h3>
                  <p className="mt-2 text-xs text-paper/50 font-mono">
                    Ответим за 30 минут · без спама
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label htmlFor="f-name" className="block font-mono text-[11px] tracking-[0.15em] text-paper/50 mb-2">
                        ВАШЕ ИМЯ *
                      </label>
                      <input
                        id="f-name"
                        name="name"
                        type="text"
                        placeholder="Как к вам обращаться"
                        className={`w-full bg-ink2 border-2 px-4 py-3.5 text-sm text-paper placeholder:text-paper/30 outline-none transition-colors focus:border-signal ${
                          errors.name ? "border-rust" : "border-ink3"
                        }`}
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-rust font-mono">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="f-phone" className="block font-mono text-[11px] tracking-[0.15em] text-paper/50 mb-2">
                        ТЕЛЕФОН *
                      </label>
                      <input
                        id="f-phone"
                        name="phone"
                        type="tel"
                        placeholder="+7 (___) ___-__-__"
                        className={`w-full bg-ink2 border-2 px-4 py-3.5 text-sm text-paper placeholder:text-paper/30 outline-none transition-colors focus:border-signal ${
                          errors.phone ? "border-rust" : "border-ink3"
                        }`}
                      />
                      {errors.phone && <p className="mt-1.5 text-xs text-rust font-mono">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="f-type" className="block font-mono text-[11px] tracking-[0.15em] text-paper/50 mb-2">
                        КАКОЙ ПЕРСОНАЛ НУЖЕН
                      </label>
                      <select
                        id="f-type"
                        name="type"
                        className="w-full bg-ink2 border-2 border-ink3 px-4 py-3.5 text-sm text-paper outline-none focus:border-signal transition-colors"
                      >
                        {PERSONNEL_OPTIONS.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="f-msg" className="block font-mono text-[11px] tracking-[0.15em] text-paper/50 mb-2">
                        КОММЕНТАРИЙ
                      </label>
                      <textarea
                        id="f-msg"
                        name="message"
                        rows={3}
                        placeholder="Например: 12 комплектовщиков на РЦ, график 2/2, с 1 числа"
                        className="w-full bg-ink2 border-2 border-ink3 px-4 py-3.5 text-sm text-paper placeholder:text-paper/30 outline-none focus:border-signal transition-colors resize-none"
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input type="checkbox" name="agree" className="mt-0.5 w-4 h-4 accent-[#ffc42e]" />
                        <span className="text-[11px] text-paper/45 leading-relaxed group-hover:text-paper/60 transition-colors">
                          Согласен на обработку персональных данных. Используем контакт
                          только для ответа на заявку.
                        </span>
                      </label>
                      {errors.agree && <p className="mt-1.5 text-xs text-rust font-mono">{errors.agree}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-signal text-ink font-display font-bold text-sm uppercase tracking-wide px-5 py-4 hs-light hover:bg-signal2 transition-colors"
                    >
                      Получить расчёт за 30 минут
                    </button>
                  </div>
                </form>
              )}
            </div>
            <p className="mt-4 text-center font-mono text-[11px] text-ink/60">
              или на почту:{" "}
              <a href={`mailto:${EMAIL}`} className="underline underline-offset-2 hover:text-ink font-bold">
                {EMAIL}
              </a>
            </p>
          </div>
        </div>

        {/* Local SEO block */}
        <div className="mt-16 border-t-2 border-ink/15 pt-8">
          <h3 className="font-display font-bold text-base md:text-lg">
            Аутсорсинг персонала в Краснодаре и по всему краю
          </h3>
          <p className="mt-3 text-sm text-ink/70 leading-relaxed max-w-4xl">
            Агентство «Смена Юг» предоставляет персонал в аренду во всех округах Краснодара —
            Центральный, Западный, Карасунский и Прикубанский, а также в микрорайонах ЮМР, ФМР, ГМР,
            СМР, на Пашковском, в станице Елизаветинской и посёлках вдоль Ростовского шоссе.
            Выезжаем на объекты по Краснодарскому краю: Динская, Армавир, Кропоткин, Усть-Лабинск,
            Горячий Ключ, Апшеронск. Работаем с розничными сетями, распределительными центрами,
            пищевыми и промышленными производствами, агрохолдингами и застройщиками — от разовых
            заявок на 4 часа до постоянных контрактов на сотни сотрудников.
          </p>
        </div>
      </div>
    </section>
  );
}
