"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

const LINKS = [
  { href: "/", label: "Početna" },
  { href: "/#o-nama", label: "O nama" },
  { href: "/#usluge", label: "Usluge" },
  { href: "/#rezultati", label: "Rezultati" },
  { href: "/protetika", label: "Laboratorija" },
  { href: "/keramicki-viniri", label: "Keramički viniri" },
  { href: "/#kontakt", label: "Kontakt" },
];

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-copper" aria-hidden="true">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2zM14 3a7 7 0 0 1 7 7M14 7a3 3 0 0 1 3 3" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Dva praga da zaglavlje ne "treperi" dok menja visinu
    const onScroll = () => setScrolled((s) => window.scrollY > (s ? 10 : 80));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          solid ? "bg-cream/75 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex h-20 max-w-[100rem] items-center justify-between gap-3 px-5 lg:px-[min(3.9vw,3.75rem)] transition-[height] duration-300 ${
            scrolled ? "lg:h-20" : "lg:h-[clamp(6rem,calc(var(--u)*8.8),8.75rem)]"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center gap-2 xl:gap-4" aria-label="Dunčić Dental Centar – početna">
            <Image
              src="/logo.jpeg"
              alt=""
              width={120}
              height={120}
              className={`h-14 w-14 rounded-full object-cover transition-all duration-300 ${
                scrolled ? "lg:h-14 lg:w-14" : "lg:h-[clamp(4rem,calc(var(--u)*7.6),7.5rem)] lg:w-[clamp(4rem,calc(var(--u)*7.6),7.5rem)]"
              }`}
              priority
            />
            <span className="flex flex-col items-stretch">
              <span
                className={`font-serif font-medium uppercase leading-none tracking-[0.08em] text-forest transition-all duration-300 ${
                  scrolled ? "text-2xl xl:text-3xl" : "text-[1.75rem] lg:text-[clamp(1.75rem,calc(var(--u)*3.5),3.5rem)]"
                }`}
              >
                Dunčić
              </span>
              <span className="mt-1 flex items-center gap-2 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-copper-dark xl:text-[clamp(0.6rem,calc(var(--u)*0.85),0.85rem)]">
                <span className="h-px flex-1 bg-copper/60" aria-hidden="true" />
                <span className="whitespace-nowrap">Dental Centar</span>
                <span className="h-px flex-1 bg-copper/60" aria-hidden="true" />
              </span>
            </span>
          </Link>

        <nav className="hidden items-center gap-3 text-[clamp(0.8rem,calc(var(--u)*1.04),1.05rem)] font-medium lg:flex xl:gap-[calc(var(--u)*1.4)] 2xl:gap-6" aria-label="Glavna navigacija">
          {LINKS.map((l) => {
            const active = l.href === pathname;
            const link = (
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-1 border-b-2 py-2 text-forest transition hover:text-copper ${
                  active ? "border-copper" : "border-transparent"
                }`}
              >
                {l.label}
                {l.label === "Usluge" && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                )}
              </Link>
            );

            if (l.label !== "Usluge") return <div key={l.href}>{link}</div>;

            return (
              <div key={l.href} className="group relative">
                {link}
                <ul className="invisible absolute left-1/2 top-full max-h-[70vh] w-72 -translate-x-1/2 overflow-y-auto rounded-2xl border border-copper/15 bg-cream py-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {SERVICES.map((s) => (
                    <li key={s.id}>
                      <Link href={`/#usluga-${s.id}`} className="block px-5 py-2 text-forest transition hover:bg-sand hover:text-copper-dark">
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <a href={`tel:${PHONE_TEL}`} className="hidden items-center gap-2 whitespace-nowrap text-[clamp(0.85rem,calc(var(--u)*1.1),1.1rem)] font-medium text-forest transition hover:text-copper xl:flex">
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
          <a href={`tel:${PHONE_TEL}`} className="whitespace-nowrap rounded-full bg-forest px-4 py-2.5 text-[clamp(0.8rem,calc(var(--u)*1.08),1.1rem)] font-medium text-cream xl:px-[calc(var(--u)*1.6)] xl:py-[calc(var(--u)*0.9)] transition hover:bg-forest-dark">
            Zakažite termin
          </a>
        </div>

        <button
          type="button"
          className="p-2 text-forest lg:hidden"
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-copper/15 bg-cream px-5 py-3 lg:hidden" aria-label="Mobilna navigacija">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-forest">
              {l.label}
            </Link>
          ))}
          <a href={`tel:${PHONE_TEL}`} className="mt-2 flex items-center justify-center gap-2 rounded-full border border-copper px-4 py-3 font-medium text-forest">
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
          <a href={`tel:${PHONE_TEL}`} className="mt-2 block rounded-full bg-forest px-4 py-3 text-center font-medium text-cream">
            Zakažite termin
          </a>
        </nav>
      )}
      </header>
      {/* Na početnoj hero ide ispod providnog zaglavlja; ostale stranice počinju ispod njega */}
      {pathname !== "/" && <div className="h-20 lg:h-[clamp(6rem,calc(var(--u)*8.8),8.75rem)]" />}
    </>
  );
}
