import Image from "next/image";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

const VENEER_VARIANTS = [
  {
    name: "Keramički viniri",
    alt: "keramičke fasete",
    text: "Tanke keramičke ljuske koje se lepe na prednju stranu zuba. Estetski i trajan izbor za potpunu transformaciju osmeha.",
  },
  {
    name: "Kompozitni viniri",
    alt: "kompozitne fasete",
    text: "Izrađuju se od kompozitnog materijala i omogućavaju estetsku korekciju oblika, boje i razmaka među zubima.",
  },
];

const OTHER_ITEMS =
  SERVICES.find((s) => s.id === "protetika")?.items.filter((i) => i !== "Keramičke fasete") ?? [];

export function Protetika() {
  return (
    <section id="protetika" className="relative overflow-hidden bg-cream py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 text-center">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">Naš akcenat</p>
          <h2 className="font-serif text-4xl md:text-6xl">Protetika</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Krunice, mostovi, proteze i viniri – precizno izrađeni da izgledaju prirodno i traju.
            Sopstvena zubotehnička laboratorija sa 25 godina iskustva.
          </p>
        </div>

        {/* Viniri – istaknuto */}
        <div className="overflow-hidden rounded-[2rem] bg-ink text-cream shadow-xl">
          <div className="grid lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-1 bg-ink">
              <div className="relative aspect-square lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src="/pre-posle-2.jpeg"
                  alt="Viniri – zubi pre i posle"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src="/osmeh-detalj.jpeg"
                  alt="Viniri – detalj završenog rada"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="p-8 md:p-12">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">Istaknuto</p>
              <h3 className="font-serif text-4xl leading-tight md:text-5xl">Viniri</h3>
              <p className="mt-2 font-serif text-2xl text-copper">Viniri su keramičke fasete</p>
              <p className="mt-5 leading-relaxed text-cream/75">
                Viniri menjaju oblik, boju i veličinu zuba i zatvaraju razmake, uz prirodan i skladan
                izgled osmeha. Svaki rad planiramo individualno, prema vašem licu i željama.
              </p>

              <ul className="mt-7 space-y-4">
                {VENEER_VARIANTS.map((v) => (
                  <li key={v.name} className="rounded-2xl border border-cream/15 bg-cream/5 p-5">
                    <p className="font-medium">
                      {v.name} <span className="font-normal text-cream/60">– {v.alt}</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-cream/70">{v.text}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center justify-center rounded-full bg-copper px-6 py-3 font-medium text-white transition hover:bg-copper-dark"
                >
                  Zakažite konsultaciju · {PHONE_DISPLAY}
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-cream/40 px-6 py-3 font-medium transition hover:bg-cream hover:text-ink"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Ostala protetika */}
        <div className="mt-10">
          <h3 className="mb-5 text-center font-serif text-2xl">Ostali protetski radovi</h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {OTHER_ITEMS.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-copper/20 bg-white px-5 py-4 text-sm text-ink/85 shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
