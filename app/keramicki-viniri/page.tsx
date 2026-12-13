import type { Metadata } from "next";
import { Viniri } from "@/components/sections/Viniri";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

const title = "Keramički viniri Niš";
const description = `Keramički viniri u ${SITE_NAME}u, Niš: kada su pravo rešenje, kako izgleda planiranje i izrada, prednosti, održavanje i česta pitanja.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/keramicki-viniri" },
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: SITE_NAME,
    url: `${SITE_URL}/keramicki-viniri`,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/og-image.png"],
  },
};

export default function KeramickiViniriPage() {
  return (
    <main>
      <Viniri />
    </main>
  );
}
