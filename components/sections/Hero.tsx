import Image from "next/image";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/constants";

// Zakrivljena ivica fotografije (koordinate 0–1), ista za isecanje i zlatnu liniju
const CURVE = "M0.12 0C0.04 0.14 0 0.28 0 0.43C0 0.68 0.14 0.86 0.35 1";

// Na mobilnom je fotografija gore, sa istim lukom i zlatnom linijom po donjoj ivici
const MOBILE_CURVE = "M1 0.84C0.7 1.02 0.3 1.02 0 0.84";

const FEATURES = [
  {
    title: "25+",
    text: "godina iskustva laboratorije",
    icon: <path d="M6 4h12l4 5-10 11L2 9l4-5zM2 9h20M8.500 9L12 20l3.500-11M6 4l2.500 5L12 4l3.500 5L18 4" />,
  },
  {
    text: "Kompletna stomatološka nega",
    icon: (
      <path d="M12 5.500C10.500 4 8.800 3 7.200 3 4.800 3 3.500 5 3.500 7.500c0 2.200 1 3.500 1.500 5.500.6 2.500.8 8 2.800 8 2.200 0 1.700-6 4.200-6s2 6 4.2 6c2 0 2.2-5.500 2.800-8 .5-2 1.500-3.300 1.500-5.500C20.500 5 19.200 3 16.800 3c-1.600 0-3.300 1-4.8 2.500z" />
    ),
  },
  {
    text: "Individualan pristup",
    icon: (
      <path d="M2 7l4-2 5 2M22 7l-4-2-6 2-4 4c1 1.500 3 1.500 4.500 0l1-1 5.500 5c1 1-.5 2.500-1.500 1.500M2 7v8l2.500.5 5 4c1 .8 2.200-.5 1.5-1.300m1 .8c1 1 2.700-.5 1.700-1.500m1.300 0c1 1 2.700-.5 1.500-1.500M22 7v8l-3 .5" />
    ),
  },
  {
    text: "Prirodna estetika",
    icon: <path d="M10 4c.8 5 2.500 7 7.500 8-5 1-6.700 3-7.500 8-.8-5-2.500-7-7.500-8 5-1 6.700-3 7.500-8zM19 2v5M16.500 4.500h5M19.500 17v4M17.500 19h4" />,
  },
];

// Ulazna animacija: tekst izranja red po red, fotografija se otkriva, zlatna linija i ikonice se iscrtavaju
const ANIMATION = `
@media (prefers-reduced-motion: no-preference) {
  .hero-up { animation: hero-up .9s cubic-bezier(.22,1,.36,1) var(--d, 0s) backwards; }
  .hero-photo { animation: hero-photo 1.4s cubic-bezier(.22,1,.36,1) .1s backwards; }
  .hero-photo img { animation: hero-zoom 2.8s cubic-bezier(.22,1,.36,1) .1s backwards; }
  .hero-line { animation: hero-line 1.6s cubic-bezier(.65,0,.35,1) .7s backwards; }
  .hero-draw * { stroke-dasharray: 200; animation: hero-draw 1.8s ease-out var(--d, 0s) backwards; }
}
@keyframes hero-up { from { opacity: 0; transform: translateY(36px); filter: blur(6px); } }
@keyframes hero-photo { from { opacity: 0; transform: translateX(90px); } }
@keyframes hero-zoom { from { transform: scale(1.18); } }
@keyframes hero-line { from { clip-path: inset(0 -20px 100% -20px); } to { clip-path: inset(0 -20px 0 -20px); } }
@keyframes hero-draw { from { stroke-dashoffset: 200; } }
`;

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-gradient-to-br from-cream via-cream to-sand lg:block">
      <style>{ANIMATION}</style>
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)] pb-7 pt-1 lg:min-h-[min(calc(var(--u)*52.9),52rem)] lg:pb-[calc(var(--u)*1.2)] lg:pt-[clamp(7rem,calc(var(--u)*11),11rem)]">
        <div className="lg:w-[47%]">
          <p style={delay(0.1)} className="hero-up mb-2 flex items-center gap-4 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-copper sm:text-xs lg:tracking-[0.25em] lg:mb-[calc(var(--u)*1.3)] lg:text-[clamp(0.75rem,calc(var(--u)*1.1),1.05rem)]">
            Savremena stomatologija · Niš
            <span className="hidden h-px w-24 bg-copper/50 sm:block" aria-hidden="true" />
          </p>
          <h1 className="font-serif text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.01em] text-forest md:text-6xl lg:text-[min(calc(var(--u)*4.4),4.3rem)] lg:leading-[0.99]">
            <span style={delay(0.25)} className="hero-up block lg:whitespace-nowrap">Umetnost lepog osmeha.</span>{" "}
            <span style={delay(0.45)} className="hero-up block">Preciznost savremene stomatologije.</span>
          </h1>
          <p style={delay(0.65)} className="hero-up mt-2 max-w-xl text-sm font-medium leading-snug text-forest sm:text-base sm:leading-relaxed md:text-lg lg:mt-[calc(var(--u)*1.5)] lg:max-w-[calc(var(--u)*42)] lg:text-[clamp(0.9rem,calc(var(--u)*1.33),1.3rem)] lg:leading-[1.4]">
            Dunčić Dental Centar pruža širok spektar stomatoloških usluga – od preventivne i dečije
            stomatologije do implantologije i estetske rekonstrukcije osmeha.
          </p>
          <div style={delay(0.85)} className="hero-up mt-4 flex gap-2 sm:mt-7 sm:flex-wrap sm:gap-3 lg:mt-[calc(var(--u)*1.7)] lg:text-[clamp(0.9rem,calc(var(--u)*1.43),1.375rem)]">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest flex-1 whitespace-nowrap px-3 py-2.5 text-sm sm:flex-none sm:py-3.5 sm:text-base lg:text-[1em] sm:gap-3 sm:px-8 lg:px-[calc(var(--u)*2.6)] lg:py-[calc(var(--u)*0.95)] font-medium text-cream transition hover:bg-forest-dark"
            >
              Zakažite termin <span aria-hidden="true">→</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-copper flex-1 whitespace-nowrap px-3 py-2.5 text-sm sm:flex-none sm:py-3.5 sm:text-base lg:text-[1em] sm:gap-3 sm:px-6 lg:px-[calc(var(--u)*2)] lg:py-[calc(var(--u)*0.95)] font-medium text-forest transition hover:bg-sand"
            >
              <svg width="1.3em" height="1.3em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4L3 21z" />
                <path d="M9 10c0 3 2.5 5 5 5l1.2-1.2-1.7-1-.8.7c-1-.4-1.8-1.2-2.2-2.2l.7-.8-1-1.7L9 10z" fill="currentColor" stroke="none" />
              </svg>
              <span>
                <span className="hidden sm:inline">Pišite nam na </span>WhatsApp
              </span>
            </a>
          </div>
          <ul className="mt-4 grid max-w-[45rem] grid-cols-4 divide-x divide-copper/30 sm:mt-10 lg:-ml-[calc(var(--u)*0.8)] lg:mt-[calc(var(--u)*1.9)] lg:w-[calc(var(--u)*49.5)] lg:max-w-[49rem] text-center">
            {FEATURES.map((f, i) => (
              <li key={f.text} style={delay(1.05 + i * 0.15)} className="hero-up flex flex-col items-center px-1 sm:px-2">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hero-draw mb-1 h-6 w-6 text-copper sm:mb-2 sm:h-10 sm:w-10 lg:mb-[calc(var(--u)*0.2)] lg:h-[clamp(2.5rem,calc(var(--u)*3.6),3.5rem)] lg:w-[clamp(2.5rem,calc(var(--u)*3.6),3.5rem)]"
                  aria-hidden="true"
                >
                  {f.icon}
                </svg>
                {f.title && <span className="font-serif text-lg font-semibold leading-none sm:text-2xl text-forest lg:text-[clamp(1.5rem,calc(var(--u)*2.1),2rem)]">{f.title}</span>}
                <span className="mt-1 max-w-40 text-[0.65rem] font-medium leading-tight sm:text-base sm:leading-snug text-forest lg:text-[clamp(0.8rem,calc(var(--u)*1.15),1.1rem)]">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hero-photo relative order-first h-[40svh] min-h-72 sm:h-[50svh] lg:absolute lg:inset-y-0 lg:right-0 lg:order-none lg:h-auto lg:min-h-0 lg:w-[52%]">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="hero-curve" clipPathUnits="objectBoundingBox">
            <path d={`${CURVE}H1V0Z`} />
          </clipPath>
          <clipPath id="hero-curve-mobile" clipPathUnits="objectBoundingBox">
            <path d={`${MOBILE_CURVE}V0H1Z`} />
          </clipPath>
        </svg>
        <div className="absolute inset-0 [clip-path:url(#hero-curve-mobile)] lg:bg-[#e4e1de] lg:[clip-path:url(#hero-curve)]">
          <div className="absolute inset-0 top-12 [mask-image:linear-gradient(to_bottom,transparent,black_20%)] lg:top-[7%]">
          <Image
            src="/doktor.jpeg"
            alt="Doktorka u ordinaciji Dunčić Dental Centar"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-[68%_top] sepia-[.15] lg:object-[80%_top]"
          />
          </div>
          {/* Svetli prelaz na vrhu da meni ostane čitljiv */}
          <div className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-cream via-cream/60 to-transparent lg:h-[30%]" />
        </div>
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-[#d6a877] lg:hidden" aria-hidden="true">
          <path d={MOBILE_CURVE} fill="none" stroke="currentColor" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          className="hero-line pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible text-[#d6a877] lg:block"
          aria-hidden="true"
        >
          {/* Linija bledi na vrhu da ne preseca meni */}
          <linearGradient id="hero-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.08" stopColor="currentColor" stopOpacity="0" />
            <stop offset="0.3" stopColor="currentColor" />
          </linearGradient>
          <path d={CURVE} fill="none" stroke="url(#hero-gold)" strokeWidth="7" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </section>
  );
}
