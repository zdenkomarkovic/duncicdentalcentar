import { JsonLd } from "@/components/seo/JsonLd";
import {
  ADDRESS,
  EMAIL,
  DOCTOR_NAME,
  GOOGLE_URL,
  MAPS_PROFILE_URL,
  INSTAGRAM_URL,
  PHONE_TEL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import { Hero } from "@/components/sections/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { ONama } from "@/components/sections/ONama";
import { Usluge } from "@/components/sections/Usluge";
import { Viniri } from "@/components/sections/Viniri";
import { Protetika } from "@/components/sections/Protetika";
import { Recenzije } from "@/components/sections/Recenzije";
import { Kontakt } from "@/components/sections/Kontakt";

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
          email: EMAIL,
          image: `${SITE_URL}/og-image.png`,
          logo: `${SITE_URL}/icon.png`,
          sameAs: [INSTAGRAM_URL, GOOGLE_URL],
          employee: {
            "@type": "Person",
            name: DOCTOR_NAME,
            jobTitle: "Doktor stomatologije",
          },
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

      <Hero />

      <Reveal cut="uspravno">
        <ONama />
      </Reveal>

      <Reveal cut="vodoravno">
        <Usluge />
      </Reveal>

      <Reveal cut="uspravno">
        <Viniri />
      </Reveal>

      <Reveal cut="vodoravno">
        <Protetika />
      </Reveal>

      <Reveal cut="uspravno">
        <Recenzije />
      </Reveal>

      <Reveal cut="vodoravno">
        <Kontakt />
      </Reveal>
    </main>
  );
}