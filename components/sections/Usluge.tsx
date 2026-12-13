import Image from "next/image";
import Link from "next/link";
import { PHONE_TEL } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

const TOOTH =
  "M12 5.5C10.5 4 8.8 3 7.2 3 4.8 3 3.5 5 3.5 7.5c0 2.2 1 3.5 1.5 5.5.6 2.5.8 8 2.8 8 2.2 0 1.7-6 4.2-6s2 6 4.2 6c2 0 2.2-5.5 2.8-8 .5-2 1.5-3.3 1.5-5.5C20.5 5 19.2 3 16.8 3c-1.6 0-3.3 1-4.8 2.5z";

// ids: usluge iz lib/services koje kartica obuhvata (prva određuje sliku, osim ako je zadata)
const CARDS = [
  {
    ids: ["konzervativna"],
    title: "Opšta i konzervativna stomatologija",
    text: "Dijagnostika, lečenje i očuvanje prirodnih zuba.",
    icon: TOOTH,
    image: "/usluge/opsta-konzervativna.jpeg",
  },
  {
    ids: ["endodoncija"],
    title: "Endodoncija",
    image: "/usluge/endodoncija-model.jpeg",
    position: "62% center",
    text: "Lečenje oboljenja zubne pulpe i kanala korena zuba.",
    icon: `${TOOTH}M9.5 8c1 1 1 3 0 8M14.5 8c-1 1-1 3 0 8`,
  },
  {
    ids: ["decija", "preventiva"],
    title: "Preventivna i dečja stomatologija",
    text: "Preventivna nega i stomatološka zaštita najmlađih.",
    icon: `${TOOTH}M9 8.5h.01M15 8.5h.01M9.5 11c1.5 1.4 3.5 1.4 5 0`,
  },
  {
    ids: ["parodontologija"],
    title: "Parodontologija",
    image: "/usluge/parodontologija-desni.jpeg",
    text: "Prevencija, dijagnostika i lečenje oboljenja desni i potpornog aparata zuba.",
    icon: "M8 4c2-1.5 6-1.5 8 0 2 2 1 6 0 9l-1 5-2-4h-2l-2 4-1-5c-1-3-2-7 0-9zM2 20c2-4 4-5 6-4M22 20c-2-4-4-5-6-4M2 21h20",
  },
  {
    ids: ["protetika"],
    title: "Stomatološka protetika",
    image: "/usluge/stomatoloska-protetika.jpeg",
    text: "Obnova funkcije i estetike zuba protetskim nadoknadama.",
    icon: "M4 18L3 7l5 4 4-7 4 7 5-4-1 11H4zM4 21h16",
  },
  {
    ids: ["estetika"],
    title: "Estetska stomatologija",
    image: "/usluge/estetska-stomatologija.jpeg",
    text: "Unapređenje izgleda osmeha uz očuvanje prirodne estetike.",
    icon: "M10 6.5C8.800 5.300 7.500 5 6.300 5 4.300 5 3.200 6.600 3.200 8.600c0 1.800.8 2.900 1.2 4.500.5 2 .7 6.400 2.3 6.400 1.800 0 1.400-4.800 3.300-4.800s1.500 4.800 3.3 4.800c1.600 0 1.8-4.400 2.300-6.400.4-1.600 1.200-2.700 1.200-4.500 0-1.200-.4-2.200-1.1-2.8M18.500 2v7M15 5.500h7",
  },
  {
    ids: ["hirurgija"],
    title: "Oralna hirurgija",
    text: "Hirurški zahvati u oblasti oralnog zdravlja.",
    icon: "M7 4C3 3 2 7 3 10c1 2 1 9 3 9s1-6 2.5-6 .8 6 2.5 6 1.500-7 2-9c1-3-1-7-6-6zM15 4l5 12M21 4l-5 12M14.500 17a2 2 0 1 0 .1 0M21 17a2 2 0 1 0 .1 0",
  },
  {
    ids: ["implantologija"],
    title: "Implantologija",
    text: "Nadoknada izgubljenih zuba pomoću dentalnih implantata.",
    icon: "M7 3h10l1 4-2 3H8L6 7l1-4zM9 10l.5 3M15 10l-.5 3M8 13h8M9 16h6M10 19h4M10 13l1.500 9h1L14 13",
  },
  {
    ids: ["ortodoncija"],
    title: "Ortodoncija",
    text: "Korekcija položaja zuba i nepravilnosti zagrižaja.",
    icon: "M2 9c6-3 14-3 20 0v6c-6 3-14 3-20 0V9zM2 12h20M6 10.500h3v3H6zM15 10.500h3v3h-3zM10.500 10.500h3v3h-3z",
  },
];

const VENEER_POINTS = [
  { label: "Prirodan izgled", icon: "M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM4 21L14 10" },
  { label: "Visoka estetika", icon: "M6 4h12l4 5-10 11L2 9l4-5zM2 9h20M8.500 9L12 20l3.500-11M6 4l2.500 5L12 4l3.500 5L18 4" },
  { label: "Dugotrajno rešenje", icon: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3zM8.500 12l2.500 2.500 4.500-5" },
];

function Icon({ d, className, strokeWidth = 1.2 }: { d: string; className: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Usluge() {
  return (
    <section id="usluge" className="bg-cream">
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)]">
        <div className="relative">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,black_75%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_30%,black_75%,transparent)] aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[46%]">
          <Image
            src="/o-nama-recepcija.jpeg"
            alt=""
            fill
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover object-[center_30%]"
          />
        </div>
        <div className="relative py-10 lg:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-copper">Usluge · Dunčić Dental Centar</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] text-ink md:text-5xl">
            Kompletna stomatološka nega
            <br className="hidden md:block" /> za zdrav, funkcionalan i prirodan <em className="text-copper">osmeh.</em>
          </h2>
          <span className="mt-5 block h-px w-14 bg-copper/60" aria-hidden="true" />
          <p className="mt-5 max-w-xl leading-relaxed text-ink/90">
            Pružamo širok spektar stomatoloških usluga, uz individualan pristup, savremene metode rada i
            posvećenost dugoročnom zdravlju i estetici vašeg osmeha.
          </p>
        </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)] pb-20 pt-8 lg:pt-12">
        <div className="relative grid overflow-hidden rounded-3xl bg-forest text-cream lg:grid-cols-[37%_23%_40%]">
          <div className="p-7 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6a877]">Istaknuta usluga</p>
            <h3 className="mt-3 font-serif text-4xl font-medium md:text-5xl">Keramički viniri</h3>
            <p className="mt-3 leading-relaxed text-cream/90">
              Minimalno invazivno rešenje za skladan, prirodan i estetski ujednačen osmeh.
            </p>
            <Link href="/keramicki-viniri" className="mt-6 inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3 font-semibold text-forest transition hover:bg-sand">
              Saznajte više o vinirima <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="flex flex-col justify-center gap-6 px-7 pb-7 lg:my-10 lg:border-l lg:border-[#d6a877]/50 lg:py-0 lg:pb-0">
            {VENEER_POINTS.map((p) => (
              <li key={p.label} className="flex items-center gap-4">
                <Icon d={p.icon} className="h-9 w-9 shrink-0 text-[#d6a877]" />
                {p.label}
              </li>
            ))}
          </ul>
          <div className="relative min-h-60">
            <Image
              src="/viniri/viniri-1.jpeg"
              alt="Izbor nijanse keramičkih vinira"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[60%_center] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
            />
          </div>
        </div>

        <h3 className="mb-7 mt-10 flex items-center justify-center gap-4 text-center text-sm font-bold uppercase tracking-[0.25em] text-copper md:gap-8 md:text-lg">
          <span className="hidden h-px w-36 bg-copper/50 sm:block" aria-hidden="true" />
          Naše stomatološke usluge
          <span className="hidden h-px w-36 bg-copper/50 sm:block" aria-hidden="true" />
        </h3>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => {
            const [main, ...rest] = card.ids;
            const items = SERVICES.filter((s) => card.ids.includes(s.id)).flatMap((s) => s.items);
            return (
              <article key={main} id={`usluga-${main}`} className="flex items-start gap-4 rounded-2xl border border-copper/20 bg-white/50 p-3 transition hover:shadow-lg">
                {rest.map((id) => (
                  <span key={id} id={`usluga-${id}`} className="absolute" />
                ))}
                <div className="relative aspect-[4/5] w-[38%] shrink-0 overflow-hidden rounded-xl">
                  <Image src={card.image ?? `/usluge/${main}.jpeg`} alt={card.title} fill sizes="(min-width: 1024px) 14vw, 38vw" className="object-cover" style={{ objectPosition: card.position }} />
                </div>
                <div className="min-w-0 flex-1 py-1">
                  <Icon d={card.icon} className="h-9 w-9 text-copper" />
                  <h4 className="mt-1 font-serif text-xl font-bold leading-tight text-ink">{card.title}</h4>
                  <p className="mt-2 text-sm leading-snug text-ink/90">{card.text}</p>
                  <details className="group mt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-copper-dark hover:text-copper">
                      <span className="group-open:hidden">Saznajte više →</span>
                      <span className="hidden group-open:inline">Zatvorite ↑</span>
                    </summary>
                    <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted marker:text-copper">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                </div>
              </article>
            );
          })}
        </div>

        <div id="usluga-hitna" className="mt-6 flex flex-col items-center gap-6 rounded-3xl bg-forest px-7 py-7 text-center text-cream lg:flex-row lg:text-left">
          <Icon d={`${TOOTH}M18 10a4 4 0 1 0 .1 0M18 12v4M16 14h4`} className="h-20 w-20 shrink-0 lg:mx-6" strokeWidth={1} />
          <div className="flex-1 lg:border-l lg:border-[#d6a877]/50 lg:pl-8">
            <h3 className="font-serif text-3xl font-medium md:text-4xl">Hitna stomatološka pomoć</h3>
            <p className="mt-2 leading-relaxed text-cream/90">
              Pomoć kod iznenadnog bola, otoka, povreda i drugih hitnih stanja.
              <br className="hidden lg:block" /> Obratite nam se kako bismo procenili mogućnost što skorijeg pregleda.
            </p>
          </div>
          <a href={`tel:${PHONE_TEL}`} className="inline-flex shrink-0 items-center gap-3 rounded-full bg-cream px-7 py-3 font-semibold text-forest transition hover:bg-sand">
            <Icon d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" className="h-5 w-5 text-copper" strokeWidth={1.8} />
            Kontaktirajte nas
          </a>
        </div>
      </div>
    </section>
  );
}
