import Image from "next/image";
import {
  ADDRESS,
  EMAIL,
  INSTAGRAM_URL,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  WHATSAPP_URL,
  WORKING_HOURS,
} from "@/lib/constants";

const ICONS = {
  tooth:
    "M12 5.5C10.5 4 8.8 3 7.2 3 4.8 3 3.5 5 3.5 7.5c0 2.2 1 3.5 1.5 5.5.6 2.5.8 8 2.8 8 2.2 0 1.7-6 4.2-6s2 6 4.2 6c2 0 2.2-5.5 2.8-8 .5-2 1.5-3.3 1.5-5.5C20.5 5 19.2 3 16.8 3c-1.6 0-3.3 1-4.8 2.5z",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01",
  whatsapp: "M3 21l1.65-4.9A9 9 0 1 1 8 19.4L3 21zM9 10c0 3 2.500 5 5 5l1.200-1.200-1.700-1-.8.700c-1-.4-1.800-1.200-2.200-2.200l.7-.8-1-1.700L9 10z",
  pin: "M12 21s-7-6.500-7-12a7 7 0 0 1 14 0c0 5.500-7 12-7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  phone: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.500 6.500h.01",
};

const PHOTOS = [
  { src: "/o-nama-recepcija.jpeg", alt: "Recepcija Dunčić Dental Centra" },
  { src: "/doktor.jpeg", alt: "Dr Aleksandra Dunčić" },
  { src: "/usluge/estetska-stomatologija.jpeg", alt: "Lep, zdrav osmeh" },
];

function Icon({ d, className }: { d: string; className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Kontakt() {
  return (
    <div className="bg-cream">
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)]">
        {/* CTA */}
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-r from-forest to-forest-dark px-7 py-8 text-center text-cream lg:flex-row lg:text-left">
          <Icon d={ICONS.tooth} className="h-20 w-20 shrink-0 text-[#e2bd8f] lg:mx-4" />
          <div className="flex-1 lg:border-l lg:border-[#d6a877]/50 lg:pl-8">
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">Vaš osmeh počinje dobrim planom.</h2>
            <p className="mt-2 max-w-md leading-relaxed text-cream/90">
              Zakažite konsultaciju i napravite prvi korak ka zdravom i lepom osmehu.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-3">
            <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-3 rounded-full bg-sand px-9 py-3 font-serif text-xl font-semibold text-ink transition hover:bg-cream">
              <Icon d={ICONS.calendar} className="h-6 w-6" />
              Zakažite pregled
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-[#e2bd8f]">
              <Icon d={ICONS.whatsapp} className="h-6 w-6" />
              Kontaktirajte nas putem WhatsApp-a
            </a>
          </div>
        </div>

        {/* Lokacija */}
        <section id="kontakt" className="grid gap-8 py-10 lg:grid-cols-[36%_1fr]">
          <div className="lg:border-r lg:border-copper/30 lg:pr-8">
            <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.25em] text-copper md:text-sm">
              <span className="h-px w-12 bg-copper/60" aria-hidden="true" />
              Kontakt i lokacija
            </p>
            <h2 className="mt-3 font-serif text-5xl font-semibold text-ink">Posetite nas.</h2>
            <p className="mt-2 leading-relaxed text-ink">Biće nam zadovoljstvo da vas ugostimo u Dunčić Dental Centru.</p>

            <ul className="mt-5 space-y-4 text-ink">
              <li className="flex gap-4">
                <Icon d={ICONS.pin} className="h-7 w-7 shrink-0 text-copper" />
                <address className="not-italic">
                  {ADDRESS.street},
                  <br />
                  {ADDRESS.postalCode} {ADDRESS.city}
                </address>
              </li>
              <li className="flex items-center gap-4">
                <Icon d={ICONS.phone} className="h-7 w-7 shrink-0 text-copper" />
                <a href={`tel:${PHONE_TEL}`} className="hover:text-copper">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-center gap-4">
                <Icon d={ICONS.mail} className="h-7 w-7 shrink-0 text-copper" />
                <a href={`mailto:${EMAIL}`} className="break-all hover:text-copper">{EMAIL}</a>
              </li>
              <li className="flex gap-4">
                <Icon d={ICONS.clock} className="h-7 w-7 shrink-0 text-copper" />
                <div>
                  <p className="font-bold">Radno vreme</p>
                  <dl className="grid grid-cols-[auto_auto] justify-start gap-x-4">
                    {WORKING_HOURS.map((h) => (
                      <div key={h.day} className="contents">
                        <dt>{h.day}</dt>
                        <dd>{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-sm italic">Termini van radnog vremena – po dogovoru.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <div className="min-h-80 flex-1 overflow-hidden rounded-2xl border border-copper/20">
              <iframe
                title={`Mapa – ${SITE_NAME}`}
                src={MAPS_EMBED_URL}
                className="h-full min-h-80 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="self-end font-semibold text-copper-dark hover:text-copper">
              Uputstvo za dolazak →
            </a>
          </div>
        </section>

        {/* Instagram */}
        <section className="grid items-center gap-8 border-t border-copper/25 py-10 lg:grid-cols-[30%_1fr]">
          <div>
            <Icon d={ICONS.instagram} className="h-10 w-10 text-copper" />
            <h2 className="mt-3 font-serif text-4xl font-semibold text-ink">Pratite našu priču.</h2>
            <p className="mt-2 leading-relaxed text-ink">
              Zavirite u naš svakodnevni rad, upoznajte naš tim i otkrijte još priča o zdravim i lepim osmesima.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full border border-copper px-8 py-2.5 font-serif text-xl font-semibold text-ink transition hover:bg-copper hover:text-white"
            >
              @duncicdentalcentar
            </a>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {PHOTOS.map((p) => (
              <a key={p.src} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="relative aspect-square overflow-hidden rounded-xl">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, 30vw" className="object-cover transition hover:scale-105" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
