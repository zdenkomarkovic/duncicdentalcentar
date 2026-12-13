"use client";

import { useState } from "react";

const TOOTH =
  "M12 5.5C10.5 4 8.8 3 7.2 3 4.8 3 3.5 5 3.5 7.5c0 2.2 1 3.5 1.5 5.5.6 2.5.8 8 2.8 8 2.2 0 1.7-6 4.2-6s2 6 4.2 6c2 0 2.2-5.5 2.8-8 .5-2 1.5-3.3 1.5-5.5C20.5 5 19.2 3 16.8 3c-1.6 0-3.3 1-4.8 2.5z";

const ITEMS = [
  {
    title: "Stručnost i posvećenost",
    icon: "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 6.5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM8.5 14L7 21l5-2.5 5 2.500-1.500-7",
    text: "Svakom pacijentu pristupamo sa pažnjom, odgovornošću i razumevanjem njegovih individualnih potreba. Važno nam je da svaki korak terapije bude pažljivo osmišljen i prilagođen pacijentu.",
  },
  {
    title: "Savremena stomatologija",
    icon: "M6 21h13M9 17h6a5 5 0 0 0 1-9.9M9 3h4v3H9zM10 6h2v7h-2zM8 13h6M7 21c0-2 1-3 3-4",
    text: "Pratimo razvoj stomatologije, kontinuirano unapređujemo svoja znanja i primenjujemo savremene metode rada kako bismo pacijentima pružili kvalitetnu i pouzdanu stomatološku negu.",
  },
  {
    title: "Pažnja prema detaljima",
    icon: "M6 4h12l4 5-10 11L2 9l4-5zM2 9h20M8.5 9L12 20l3.5-11M6 4l2.5 5L12 4l3.5 5L18 4",
    text: "Verujemo da se kvalitetan rezultat krije u detaljima. Zato posebnu pažnju posvećujemo ravnoteži između zdravlja, funkcije i prirodne estetike, sa ciljem da svaki osmeh bude skladan i individualno prilagođen.",
  },
  {
    title: "Poverenje i individualan pristup",
    icon: "M12 20l-8-8a5 5 0 0 1 7-7l1 1 1-1a5 5 0 0 1 7 7l-8 8zM8 11l3 3 2-2 3 3",
    text: "Smatramo da je poverenje temelj svakog uspešnog odnosa između stomatologa i pacijenta. Zato negujemo otvorenu komunikaciju, strpljenje i prijatan pristup, kako bi se svaki pacijent osećao sigurno i saslušano.",
  },
  {
    title: "Zubotehnička laboratorija",
    icon: TOOTH,
    text: "Povezanost sa porodičnom zubotehničkom laboratorijom omogućava blisku saradnju stomatološkog i zubotehničkog tima, preciznije planiranje i veću pažnju pri izradi protetskih radova.",
  },
];

function Icon({ d, className }: { d: string; className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Zasto() {
  const [active, setActive] = useState<number | null>(ITEMS.length - 1);

  return (
    <div>
      <h3 className="mb-7 flex items-center justify-center gap-4 text-center text-sm font-bold uppercase tracking-[0.25em] text-copper md:gap-8 md:text-lg">
        <span className="hidden h-px w-40 bg-copper/40 sm:block" aria-hidden="true" />
        Zašto Dunčić Dental Centar?
        <span className="hidden h-px w-40 bg-copper/40 sm:block" aria-hidden="true" />
      </h3>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {ITEMS.map((item, i) => {
          const open = active === i;
          return (
            <button
              key={item.title}
              type="button"
              aria-expanded={open}
              aria-controls="zasto-panel"
              onClick={() => setActive(open ? null : i)}
              className={`flex flex-col items-center rounded-2xl border px-3 pb-2 pt-4 text-center transition last:col-span-2 lg:last:col-span-1 ${
                open ? "border-forest bg-forest text-cream" : "border-copper/20 bg-white/40 text-forest hover:border-copper/60"
              }`}
            >
              <Icon d={item.icon} className={`h-11 w-11 ${open ? "text-cream" : "text-copper"}`} />
              <span className="mt-3 max-w-44 font-serif text-lg font-semibold leading-tight">{item.title}</span>
              <Icon d={open ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} className={`mt-auto h-5 w-5 self-end ${open ? "text-cream" : "text-copper"}`} />
            </button>
          );
        })}
      </div>

      <div id="zasto-panel" aria-live="polite">
        {active !== null && (
          <div className="relative mt-3 rounded-2xl border border-copper/20 bg-white/40 px-6 py-5 md:pr-36">
            <span
              className="absolute -top-[7px] hidden h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-copper/20 bg-cream lg:block"
              style={{ left: `${active * 20 + 10}%` }}
              aria-hidden="true"
            />
            <p className="max-w-4xl leading-relaxed text-ink/90">{ITEMS[active]?.text}</p>
            <Icon d={TOOTH} className="absolute right-8 top-1/2 hidden h-20 w-20 -translate-y-1/2 text-copper/20 md:block" />
          </div>
        )}
      </div>
    </div>
  );
}
