"use client";
import { useRef, useState } from "react";
import LeadForm from "./LeadForm";
import { BRANCHES, HOURS, INSTAGRAM, PHONE, money, wa } from "@/lib/config";
import { CATS, Cat, Service } from "@/lib/services";

const FAQ = [
  ["Больно ли делать лазерную эпиляцию?", "Обычно ощущается тепло и лёгкое покалывание. Чувствительность зависит от зоны; мастер подбирает параметры под вас."],
  ["Сколько нужно сеансов?", "LPG обычно делают курсом 8–12 сеансов, 1–2 раза в неделю. SMAS — чаще одна процедура, повтор примерно через 6–12 месяцев. Точный план определяет специалист."],
  ["Какие есть противопоказания?", "Беременность и лактация, онкологические заболевания, острые инфекции и воспаления или повреждения кожи в зоне работы. Для отдельных процедур есть дополнительные ограничения: кардиостимулятор, тромбоз, свежий загар и другие. Сообщите специалисту о здоровье и лекарствах до процедуры."],
];
const NOMINALS = [10000, 15000, 25000, 50000];

export default function Site({ altegio, services }: { altegio: string; services: Service[] }) {
  const [cat, setCat] = useState<Cat>("laser");
  const [isNew, setNew] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);
  const [gift, setGift] = useState(money(NOMINALS[0]));
  const [format, setFormat] = useState("Электронный в WhatsApp");
  const dialog = useRef<HTMLDialogElement>(null);

  const cost = (s: Service) => isNew && s.cat === "laser" ? Math.round(s.price * 0.7) : s.price;
  const chosen = services.filter(s => picked.includes(s.id));
  const total = chosen.reduce((a, s) => a + cost(s), 0);
  const saved = chosen.reduce((a, s) => a + s.price - cost(s), 0);
  const from = chosen.some(s => s.max) ? "от " : "";
  const toggle = (id: string) => setPicked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const summary = `Здравствуйте! Хочу записаться:\n${chosen.map(s => `• ${s.name}: ${s.max ? "от " : ""}${money(cost(s))}`).join("\n")}\nИтого: ${from}${money(total)}${saved ? " (первый визит, −30% на лазер)" : ""}`;

  const book = (cls = "btn") => altegio
    ? <a className={cls} href={altegio} target="_blank" rel="noopener noreferrer">Записаться онлайн</a>
    : <button className={cls} onClick={() => dialog.current?.showModal()}>Записаться онлайн</button>;
  const price = (s: Service) => <p className="font-bold text-plum">
    {cost(s) !== s.price && <s className="mr-2 font-normal text-ink/50">{money(s.price)}</s>}
    {s.max ? `${money(s.price)} – ${money(s.max)}` : money(cost(s))}
    {s.demo && <span className="block text-xs font-normal text-ink/60">ориентировочно, уточняйте</span>}
  </p>;
  const newToggle = <label className="flex min-h-11 items-center gap-2 font-semibold">
    <input type="checkbox" className="size-5 accent-plum" checked={isNew} onChange={e => setNew(e.target.checked)} /> Новый клиент: −30% на лазер
  </label>;

  return <>
    <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2">
      <img src="/logo.jpg" alt="Sofi Studio" className="h-16 w-32 object-cover mix-blend-multiply" />
      <a className="btn2 text-sm" href={wa("Здравствуйте! Хочу консультацию.")}>WhatsApp</a>
    </header>
    <main className="pb-20">
      <section className="wrap text-center">
        <p className="mx-auto mb-5 inline-block rounded-full bg-powder px-4 py-2 text-sm font-bold text-plum">−30% на первый визит на лазерную эпиляцию</p>
        <h1 className="mx-auto max-w-3xl text-4xl leading-tight sm:text-6xl">Гладкая кожа и подтянутый силуэт с медицинским подходом</h1>
        <p className="mx-auto mt-4 max-w-xl">Специалисты с медицинским образованием подберут процедуры под вашу кожу и цель. Темиртау, два филиала.</p>
        <div className="mt-6 grid gap-3 sm:flex sm:justify-center">{book()}<a className="btn2" href="#calc">Рассчитать стоимость визита</a></div>
        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-t-[8rem] border border-powder bg-powder pt-px sm:grid-cols-4">
          {[["8 лет", "опыта работы"], ["5 000+", "довольных клиентов"], ["Медики", "специалисты с медобразованием"], ["Сертификат", "современное оборудование"]].map(([a, b]) =>
            <li key={a} className="bg-white px-3 py-6"><b className="block font-display text-2xl text-plum">{a}</b><span className="text-sm">{b}</span></li>)}
        </ul>
      </section>

      <section id="services" className="wrap">
        <h2 className="text-4xl">Процедуры и цены</h2>
        <div className="my-4 flex flex-wrap gap-2">{(Object.keys(CATS) as Cat[]).map(c =>
          <button key={c} className={`chip ${cat === c ? "on" : ""}`} aria-pressed={cat === c} onClick={() => setCat(c)}>{CATS[c]}</button>)}</div>
        {cat === "laser" && newToggle}
        {cat === "face" && <div className="card mb-3 overflow-x-auto"><h3 className="text-2xl">Чем 4D отличается от 7D</h3>
          <table className="mt-2 w-full text-left text-sm"><thead><tr><th></th><th>4D</th><th>7D</th></tr></thead><tbody>
            {[["Линии воздействия", "несколько глубин", "расширенный набор насадок и режимов"], ["Задача", "профилактика, мягкая подтяжка", "более выраженная подтяжка"], ["Цена", "15 000 – 55 000 ₸", "22 000 – 75 000 ₸"]].map(r =>
              <tr key={r[0]} className="border-t border-powder align-top"><th className="py-2 pr-2">{r[0]}</th><td className="pr-2">{r[1]}</td><td>{r[2]}</td></tr>)}
          </tbody></table><p className="mt-2 text-sm text-ink/70">Названия 4D и 7D зависят от производителя аппарата. Что подойдёт вам, определит специалист.</p></div>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.filter(s => s.cat === cat).map(s =>
          <article key={s.id} className="card flex flex-col gap-2"><h3 className="text-2xl">{s.name}</h3><p className="text-sm">{s.about}</p>
            <p className="text-sm text-ink/70">Показания: {s.fit}</p><div className="mt-auto">{price(s)}</div>
            <button className={`chip ${picked.includes(s.id) ? "on" : ""}`} onClick={() => toggle(s.id)}>{picked.includes(s.id) ? "В расчёте ✓" : "Добавить в расчёт"}</button></article>)}</div>
      </section>

      <section id="calc" className="wrap">
        <h2 className="text-4xl">Рассчитайте визит</h2>{newToggle}
        <div className="card mt-2">
          {(Object.keys(CATS) as Cat[]).map(c => <details key={c} open={c === "laser"} className="border-b border-powder py-2">
            <summary className="cursor-pointer py-2 font-bold text-plum">{CATS[c]}</summary>
            {services.filter(s => s.cat === c).map(s => <label key={s.id} className="flex min-h-11 items-center gap-3 text-sm">
              <input type="checkbox" className="size-5 shrink-0 accent-plum" checked={picked.includes(s.id)} onChange={() => toggle(s.id)} />
              <span className="flex-1">{s.name}{s.demo && " *"}</span><b>{s.max && "от "}{money(cost(s))}</b></label>)}
          </details>)}
          <div aria-live="polite" className="py-4"><p className="font-display text-3xl text-plum">Итого: {from}{money(total)}</p>
            {saved > 0 && <p className="font-semibold">Экономия на первом визите: {money(saved)}</p>}
            <p className="text-xs text-ink/60">* ориентировочная цена. Окончательную стоимость подтвердит студия.</p></div>
          <div className="grid gap-3 sm:flex">{book()}{chosen.length > 0 && <a className="btn2" href={wa(summary)} target="_blank" rel="noopener noreferrer">Отправить подборку в WhatsApp</a>}</div>
        </div>
      </section>

      <section id="gift" className="wrap">
        <h2 className="text-4xl">Подарочный сертификат</h2>
        <div className="card mt-4 grid gap-4 md:grid-cols-2">
          <div className="grid content-start gap-3">
            <div className="flex flex-wrap gap-2">{NOMINALS.map(n => <button key={n} className={`chip ${gift === money(n) ? "on" : ""}`} onClick={() => setGift(money(n))}>{money(n)}</button>)}</div>
            <select className="field" aria-label="Или конкретная процедура" value={gift} onChange={e => setGift(e.target.value)}>
              <option value={gift}>{gift}</option>{services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}</select>
            {["Электронный в WhatsApp", "Бумажный конверт в студии"].map(f => <label key={f} className="flex min-h-11 items-center gap-2"><input type="radio" className="accent-plum" checked={format === f} onChange={() => setFormat(f)} />{f}</label>)}
          </div>
          <LeadForm type="Сертификат" details={`${gift}; ${format}`} cta="Заказать сертификат" />
        </div>
      </section>

      <section className="wrap grid gap-8 md:grid-cols-2">
        <div><h2 className="mb-4 text-4xl">Частые вопросы</h2>{FAQ.map(([q, a]) => <details key={q} className="card mb-2"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 text-sm">{a}</p></details>)}</div>
        <div><h2 className="mb-4 text-4xl">Консультация</h2><div className="card"><LeadForm type="Консультация" details={chosen.map(s => s.name).join(", ")} cta="Получить консультацию" /></div></div>
      </section>

      <footer className="wrap">
        <h2 className="mb-4 text-4xl">Наши филиалы в Темиртау</h2>
        <div className="grid gap-3 sm:grid-cols-2">{BRANCHES.map(b => <div key={b} className="card"><h3 className="text-2xl">{b}</h3><p className="text-sm">{HOURS}</p>
          <a className="font-semibold text-plum underline" href={`https://2gis.kz/search/${encodeURIComponent("Темиртау " + b)}`}>Открыть в 2ГИС</a></div>)}</div>
        <p className="mt-4"><a href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}>{PHONE}</a><br /><a href={`https://instagram.com/${INSTAGRAM}`}>@{INSTAGRAM}</a></p>
        <p className="mt-4 text-xs text-ink/60">Имеются противопоказания, необходима консультация специалиста. Результат индивидуален.</p>
      </footer>
    </main>
    <div className="fixed inset-x-0 bottom-0 grid border-t border-powder bg-milk p-2 sm:hidden">{book()}</div>
    <dialog ref={dialog} className="w-[92vw] max-w-md rounded-2xl p-5 backdrop:bg-ink/50">
      <div className="mb-3 flex items-center justify-between"><h2 className="text-3xl">Запись на визит</h2><button className="chip" onClick={() => dialog.current?.close()}>Закрыть</button></div>
      <LeadForm type="Запись" details={chosen.map(s => s.name).join(", ")} cta="Оставить заявку на запись" />
    </dialog>
  </>;
}
