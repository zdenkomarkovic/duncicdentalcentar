import Image from "next/image";
import Link from "next/link";
import {
  ADDRESS_LINE,
  DOCTOR_NAME,
  EMAIL,
  INSTAGRAM_URL,
  MAPS_PROFILE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  WHATSAPP_URL,
  WORKING_HOURS,
} from "@/lib/constants";

const NAV = [
  { href: "/", label: "Početna" },
  { href: "/#o-nama", label: "O nama" },
  { href: "/#usluge", label: "Usluge" },
  { href: "/#rezultati", label: "Rezultati" },
  { href: "/#protetika", label: "Protetika" },
  { href: "/kontakt", label: "Kontakt" },
];

const link = "transition hover:text-copper";

export function Footer() {
  return (
    <footer className="border-t border-copper/15 bg-sand/50 text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label={`${SITE_NAME} – početna`}>
            <Image
              src="/logo.jpeg"
              alt={SITE_NAME}
              width={112}
              height={112}
              className="h-28 w-28 rounded-full object-cover ring-1 ring-copper/30"
            />
            <span className="font-serif text-xl leading-tight text-ink">
              Dunčić
              <br />
              <span className="text-copper">Dental Centar</span>
            </span>
          </Link>
          <p className="mt-4 leading-relaxed">
            Savremeni stomatološki centar posvećen zdravlju, estetici i lepom osmehu.
            <br />
            <span className="text-ink">{DOCTOR_NAME}</span>
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-medium text-ink">Navigacija</h3>
          <ul className="space-y-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-medium text-ink">Kontakt</h3>
          <ul className="space-y-2">
            <li>
              <a href={MAPS_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={link}>
                {ADDRESS_LINE}
              </a>
            </li>
            <li>
              <a href={`tel:${PHONE_TEL}`} className={link}>
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={link}>
                {EMAIL}
              </a>
            </li>
            <li className="flex gap-4 pt-1">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-medium text-ink">Radno vreme</h3>
          <ul className="space-y-2">
            {WORKING_HOURS.map((h) => (
              <li key={h.day} className="flex justify-between gap-3">
                <span>{h.day}</span>
                <span className="text-ink">{h.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed">Termini van radnog vremena – po dogovoru.</p>
        </div>
      </div>

      <div className="border-t border-copper/15 px-5 py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Sva prava zadržana.
          </p>
          <p>
            Izrada sajta{" "}
            <a
              href="https://manikamwebsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-copper"
            >
              Manikam Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
