"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

const LINKS = [
  { href: "/#o-nama", label: "O nama" },
  { href: "/#usluge", label: "Usluge" },
  { href: "/#rezultati", label: "Rezultati" },
  { href: "/#laboratorija", label: "Laboratorija" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-copper/15 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-3" aria-label="Dunčić Dental Centar – početna">
          <Image
            src="/logo.jpeg"
            alt="Dunčić Dental Centar"
            width={48}
            height={48}
            className="h-11 w-11 rounded-full object-cover ring-1 ring-copper/30"
            priority
          />
          <span className="hidden font-serif text-xl leading-none text-ink sm:block">
            Dunčić <span className="text-copper">Dental Centar</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Glavna navigacija">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-ink/80 transition hover:text-copper">
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${PHONE_TEL}`}
            className="rounded-full bg-copper px-4 py-2 font-medium text-white transition hover:bg-copper-dark"
          >
            {PHONE_DISPLAY}
          </a>
        </nav>

        <button
          type="button"
          className="p-2 md:hidden"
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-copper/15 bg-cream px-5 py-3 md:hidden" aria-label="Mobilna navigacija">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-ink/80">
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-2 block rounded-full bg-copper px-4 py-3 text-center font-medium text-white"
          >
            Pozovite: {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}
