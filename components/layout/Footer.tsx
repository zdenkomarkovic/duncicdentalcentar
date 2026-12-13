import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL, SITE_NAME, WHATSAPP_URL } from "@/lib/constants";

const NAV = [
  { href: "/", label: "Početna" },
  { href: "/#o-nama", label: "O nama" },
  { href: "/#usluge", label: "Usluge" },
  { href: "/#rezultati", label: "Rezultati" },
  { href: "/protetika", label: "Protetika" },
  { href: "/keramicki-viniri", label: "Keramički viniri" },
  { href: "/#kontakt", label: "Kontakt" },
];

const SOCIAL = [
  {
    href: INSTAGRAM_URL,
    label: "Instagram",
    d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.500 6.500h.01",
  },
  {
    href: WHATSAPP_URL,
    label: "WhatsApp",
    d: "M3 21l1.65-4.9A9 9 0 1 1 8 19.4L3 21zM9 10c0 3 2.500 5 5 5l1.200-1.200-1.700-1-.8.700c-1-.4-1.800-1.200-2.200-2.200l.7-.8-1-1.700L9 10z",
  },
];

export function Footer() {
  return (
    <footer className="bg-forest-dark text-sm text-cream">
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)] pb-24 pt-10 md:pb-6">
        <div className="flex flex-col items-center gap-7 text-center lg:flex-row lg:text-left">
          <Link href="/" className="flex shrink-0 items-center gap-4" aria-label={`${SITE_NAME} – početna`}>
            <Image src="/logo.jpeg" alt={SITE_NAME} width={80} height={80} className="h-20 w-20 rounded-full object-cover ring-1 ring-[#d6a877]/60" />
            <span className="font-serif uppercase leading-none">
              <span className="block text-4xl font-semibold tracking-wider">Dunčić</span>
              <span className="mt-1 block text-sm tracking-[0.3em]">Dental Centar</span>
            </span>
          </Link>

          <div className="flex-1 lg:border-l lg:border-[#d6a877]/50 lg:pl-9">
            <p className="font-serif text-2xl italic">Zdrav i lep osmeh, individualno za vas.</p>
            <nav aria-label="Navigacija u podnožju">
              <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-base lg:justify-start">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="transition hover:text-[#e2bd8f]">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex shrink-0 gap-5 lg:border-l lg:border-[#d6a877]/50 lg:py-4 lg:pl-9">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="transition hover:text-[#e2bd8f]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#d6a877]/40 pt-5 text-cream/80 md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Sva prava zadržana.
          </p>
          <p>
            Izrada sajta{" "}
            <a href="https://manikamwebsolutions.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#e2bd8f]">
              Manikam Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
