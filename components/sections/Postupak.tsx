"use client";

import { useState } from "react";

const STEPS = [
  { title: "Prvi pregled i konsultacija", text: "Prvi korak je detaljan pregled i razgovor o željama i očekivanjima pacijenta. Procena obuhvata stanje zuba, desni i zagrižaja, kako bi se utvrdilo da li su keramički viniri odgovarajuće rešenje." },
  { title: "Planiranje osmeha", text: "Definišu se oblik, dužina, proporcije i boja budućih zuba. U zavisnosti od slučaja, planiranje može uključivati digitalnu analizu i dijagnostički wax-up." },
  { title: "Mock-up – proba budućeg izgleda", text: "Kada je indikovan, mock-up omogućava pacijentu da u ustima vidi predloženi izgled budućeg osmeha. U ovoj fazi mogu se razmotriti i prilagoditi određeni detalji pre nastavka terapije." },
  { title: "Preparacija zuba i uzimanje otiska", text: "Ukoliko je potrebna, preparacija se izvodi pažljivo, uz nastojanje da se sačuva što više prirodnog zubnog tkiva. Nakon toga se uzima otisak ili digitalni sken, na osnovu kojeg se izrađuju viniri. Po potrebi se postavljaju privremene nadoknade." },
  { title: "Izrada keramičkih vinira", text: "Na osnovu plana i uzetog otiska ili digitalnog skena, viniri se izrađuju u saradnji sa zubotehničkim timom. Posebna pažnja posvećuje se obliku, boji, proporcijama i detaljima koji doprinose prirodnom izgledu." },
  { title: "Proba i definitivno cementiranje", text: "Pre postavljanja proveravaju se boja, oblik, uklapanje i funkcija svakog vinira. Nakon završnih provera, svaki vinir se zasebno cementira na odgovarajući zub, bez međusobnog povezivanja." },
];

export function Postupak() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div>
      <ol className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {STEPS.map((s, i) => {
          const open = active === i;
          return (
            <li key={s.title} className="flex">
              <button
                type="button"
                aria-expanded={open}
                aria-controls="postupak-panel"
                onClick={() => setActive(open ? null : i)}
                className={`flex w-full flex-col items-center rounded-2xl border px-3 pb-2 pt-4 text-center transition ${
                  open ? "border-forest bg-forest text-cream" : "border-copper/20 bg-cream text-forest hover:border-copper/60"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border font-serif text-xl font-semibold ${
                    open ? "border-cream/60 text-cream" : "border-copper/50 text-copper"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="mt-3 max-w-44 font-serif text-lg font-semibold leading-tight">{s.title}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" className={`mt-auto h-5 w-5 self-end ${open ? "text-cream" : "text-copper"}`} aria-hidden="true">
                  <path d={open ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
                </svg>
              </button>
            </li>
          );
        })}
      </ol>

      <div id="postupak-panel" aria-live="polite">
        {active !== null && (
          <div className="relative mt-3 rounded-2xl border border-copper/20 bg-cream px-6 py-5">
            <span
              className="absolute -top-[7px] hidden h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-copper/20 bg-cream lg:block"
              style={{ left: `${((active + 0.5) * 100) / STEPS.length}%` }}
              aria-hidden="true"
            />
            <p className="max-w-4xl leading-relaxed text-ink/90">{STEPS[active]?.text}</p>
          </div>
        )}
      </div>
    </div>
  );
}
