import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ADDRESS,
  ADDRESS_LINE,
  GOOGLE_URL,
  MAPS_PROFILE_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_URL,
} from "@/lib/constants";
import { Protetika } from "@/components/sections/Protetika";
import { REVIEWS } from "@/lib/reviews";
import { SERVICES } from "@/lib/services";

const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-copper px-7 py-3 font-medium text-white transition hover:bg-copper-dark";
const btnGhost =
  "inline-flex items-center justify-center rounded-full border border-copper px-7 py-3 font-medium text-copper transition hover:bg-copper hover:text-white";

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">{eyebrow}</p>
      <h2 className="font-serif text-4xl text-ink md:text-5xl">{title}</h2>
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="top">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dentist",
          name: SITE_NAME,
          description: SITE_DESCRIPTION,
          url: SITE_URL,
          telephone: PHONE_TEL,
          image: `${SITE_URL}/og-image.png`,
          logo: `${SITE_URL}/icon.png`,
          sameAs: [INSTAGRAM_URL, GOOGLE_URL],
          hasMap: MAPS_PROFILE_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: ADDRESS.street,
            addressLocality: ADDRESS.city,
            postalCode: ADDRESS.postalCode,
            addressCountry: ADDRESS.country,
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "09:00",
              closes: "17:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "10:00",
              closes: "14:00",
            },
          ],
        }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-sand/60 to-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-copper">
              Savremeni stomatološki centar
            </p>
            <h1 className="font-serif text-5xl leading-[1.05] text-ink md:text-7xl">
              Dunčić Dental Centar
              <span className="mt-3 block text-3xl leading-tight text-copper md:text-4xl">
                Zdrav i lep osmeh, individualno za vas
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Dunčić Dental Centar pruža širok spektar stomatoloških usluga – od prevencije i
              dečije stomatologije do implantologije i estetske rekonstrukcije osmeha.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${PHONE_TEL}`} className={btnPrimary}>
                Zakažite termin
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                WhatsApp
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-3xl shadow-xl">
            <Image
              src="/doktor.jpeg"
              alt="Doktor u ordinaciji Dunčić Dental Centar"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-[62%_center]"
            />
          </div>
        </div>
      </section>

      {/* O nama */}
      <section id="o-nama" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lg md:order-2">
            <Image
              src="/osmeh-detalj.jpeg"
              alt="Detalj završenog estetskog rada"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">O nama</p>
            <h2 className="font-serif text-4xl md:text-5xl">Posvećeni vašem osmehu</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Dunčić Dental Centar je savremeni stomatološki centar posvećen zdravlju, estetici i
              očuvanju lepog i zdravog osmeha. Pružamo širok spektar stomatoloških usluga, uključujući
              preventivnu i opštu stomatologiju, dečiju stomatologiju, endodonciju, oralnu hirurgiju,
              implantologiju, protetiku, ortodonciju i estetsku stomatologiju.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Posvećeni smo individualnom pristupu svakom pacijentu, profesionalnosti i savremenim
              metodama rada. Naš cilj je da vam pružimo kvalitetnu stomatološku negu, osećaj sigurnosti
              i osmeh kojim ćete biti zadovoljni.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[
                ["25", "godina zubotehničke laboratorije"],
                ["12", "oblasti stomatologije"],
                ["1:1", "individualan pristup"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-sand/60 p-4">
                  <dt className="font-serif text-4xl text-copper">{n}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Usluge */}
      <section id="usluge" className="bg-sand/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="Usluge" title="Sve za vaš osmeh na jednom mestu" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <article
                key={s.id}
                className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                  s.urgent ? "border-copper" : "border-copper/15"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={`/usluge/${s.id}.jpeg`}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 font-serif text-lg text-copper backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl leading-tight">{s.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-copper/60"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                  {s.urgent && (
                    <a href={`tel:${PHONE_TEL}`} className="mt-auto pt-5 font-medium text-copper hover:text-copper-dark">
                      Pozovite odmah: {PHONE_DISPLAY}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Protetika />

      {/* Rezultati */}
      <section id="rezultati" className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Rezultati" title="Pre i posle" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { src: "/pre-posle-1.jpeg", alt: "Pre i posle – bočni prikaz osmeha", cls: "aspect-square" },
            { src: "/pre-posle-2.jpeg", alt: "Pre i posle – frontalni prikaz osmeha", cls: "aspect-square" },
            { src: "/osmeh-detalj.jpeg", alt: "Detalj završenog estetskog rada", cls: "aspect-square" },
          ].map((img) => (
            <div key={img.src} className={`relative overflow-hidden rounded-3xl shadow-md ${img.cls}`}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Recenzije */}
      <section id="utisci" className="bg-sand/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="Recenzije" title="Utisci naših pacijenata" />
          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.author} className="flex flex-col rounded-3xl border border-copper/15 bg-white p-7 shadow-sm">
                <span className="font-serif text-6xl leading-none text-copper/40" aria-hidden="true">
                  “
                </span>
                <blockquote className="-mt-2 flex-1 leading-relaxed text-ink/85">{r.text}</blockquote>
                <figcaption className="mt-5 border-t border-copper/10 pt-4 text-sm">
                  <span className="font-medium">{r.author}</span>
                  <span className="text-muted"> · Google recenzija</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className={btnGhost}>
              Sve recenzije na Google-u
            </a>
          </div>
        </div>
      </section>

      {/* Laboratorija */}
      <section id="laboratorija" className="relative overflow-hidden bg-ink py-24 text-cream">
        <Image
          src="/usluge/laboratorija.jpeg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">Zubotehnička laboratorija</p>
          <h2 className="font-serif text-4xl md:text-5xl">25 godina iskustva u izradi zubnih nadoknada</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-cream/75">
            Imamo sopstvenu zubotehničku laboratoriju, što znači da su doktor i zubni tehničar u stalnom
            kontaktu – krunice, mostovi, fasete i proteze prilagođavaju se baš vama, uz individualan
            pristup i preciznu kontrolu kvaliteta.
          </p>
        </div>
      </section>

      {/* Kontakt CTA */}
      <section id="kontakt" className="mx-auto max-w-4xl px-5 py-20 text-center">
        <SectionTitle eyebrow="Kontakt" title="Zakažite pregled" />
        <p className="mx-auto -mt-4 max-w-xl text-muted">
          {ADDRESS_LINE}. Pozovite nas ili pišite na WhatsApp, a termine van radnog vremena dogovaramo
          individualno.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:${PHONE_TEL}`} className={btnPrimary}>
            {PHONE_DISPLAY}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={btnGhost}>
            WhatsApp
          </a>
          <Link href="/kontakt" className={btnGhost}>
            Mapa i radno vreme
          </Link>
        </div>
      </section>
    </main>
  );
}