import type { Metadata } from "next";
import { Protetika } from "@/components/sections/Protetika";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

const title = "Protetika i zubotehnička laboratorija Niš";
const description = `Krunice, mostovi, proteze i viniri iz sopstvene zubotehničke laboratorije – ${SITE_NAME}, Niš. Kako nastaje zubna nadoknada, od otiska do osmeha.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/protetika" },
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: SITE_NAME,
    url: `${SITE_URL}/protetika`,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/og-image.png"],
  },
};

export default function ProtetikaPage() {
  return (
    <main>
      <Protetika />
    </main>
  );
}
