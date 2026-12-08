import type { Metadata } from "next";
import {
  ADDRESS,
  ADDRESS_LINE,
  DOCTOR_NAME,
  EMAIL,
  GOOGLE_URL,
  INSTAGRAM_URL,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  MAPS_PROFILE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_URL,
  WORKING_HOURS,
} from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kontakt i lokacija – ${SITE_NAME}, ${ADDRESS_LINE}. Telefon ${PHONE_DISPLAY}, radno vreme, mapa i uputstvo za dolazak.`,
  alternates: { canonical: "/kontakt" },
  openGraph: { url: `${SITE_URL}/kontakt` },
};

const btnPrimary =
  "inline-flex items-center justify-center btn-gold rounded-full px-6 py-3 font-medium";
const btnGhost =
  "inline-flex items-center justify-center rounded-full border border-copper px-6 py-3 font-medium text-copper transition hover:bg-copper hover:text-white";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-copper/10 py-4 last:border-0">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-copper">{label}</p>
      <div className="mt-1 text-lg">{children}</div>
    </div>
  );
}

export default function KontaktPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Kontakt – ${SITE_NAME}`,
          url: `${SITE_URL}/kontakt`,
          mainEntity: {
            "@type": "Dentist",
            name: SITE_NAME,
            telephone: PHONE_TEL,
            email: EMAIL,
            hasMap: MAPS_PROFILE_URL,
            address: {
              "@type": "PostalAddress",
              streetAddress: ADDRESS.street,
              addressLocality: ADDRESS.city,
              postalCode: ADDRESS.postalCode,
              addressCountry: ADDRESS.country,
            },
          },
        }}
      />

      <section className="bg-gradient-to-b from-sand/60 to-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-copper">Kontakt</p>
          <h1 className="font-serif text-5xl md:text-6xl">Zakažite pregled</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Pregledi kod {DOCTOR_NAME} organizuju se prema prethodno zakazanim terminima. Po
            dogovoru su mogući i termini van zvaničnog radnog vremena.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-8">
          <div className="rounded-3xl border border-copper/15 bg-white/80 p-8">
            <Row label="Adresa">
              <address className="not-italic">
                {ADDRESS.street}
                <br />
                {ADDRESS.postalCode} {ADDRESS.city}
              </address>
            </Row>
            <Row label="Telefon / WhatsApp">
              <a href={`tel:${PHONE_TEL}`} className="text-copper hover:text-copper-dark">
                {PHONE_DISPLAY}
              </a>
            </Row>
            <Row label="E-mail">
              <a href={`mailto:${EMAIL}`} className="break-all text-copper hover:text-copper-dark">
                {EMAIL}
              </a>
            </Row>
            <Row label="Radno vreme">
              <ul>
                {WORKING_HOURS.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="font-medium">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-sm text-muted">Termini van radnog vremena – po dogovoru.</p>
            </Row>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${PHONE_TEL}`} className={btnPrimary}>
                Pozovi
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                WhatsApp
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={btnGhost}
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="min-h-[360px] flex-1 overflow-hidden rounded-3xl border border-copper/15 shadow-sm">
              <iframe
                title={`Mapa – ${SITE_NAME}`}
                src={MAPS_EMBED_URL}
                className="h-full min-h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                Uputstvo za dolazak
              </a>
              <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                Google profil i recenzije
              </a>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-24">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
