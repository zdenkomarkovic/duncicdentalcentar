import Image from "next/image";
import { SERVICES } from "@/lib/services";

const OTHER_ITEMS =
  SERVICES.find((s) => s.id === "protetika")?.items.filter((i) => i !== "Keramičke fasete") ?? [];

type StepIcon = "exam" | "impression" | "lab" | "fit";

const STEPS: {
  n: string;
  who: string;
  title: string;
  text: string;
  icon: StepIcon;
  highlight?: boolean;
}[] = [
  {
    n: "01",
    who: "Stomatolog",
    title: "Pregled i planiranje",
    text: "Pregled, dijagnostika i razgovor o vašim željama. Zajedno biramo vrstu rada i planiramo terapiju.",
    icon: "exam",
  },
  {
    n: "02",
    who: "Stomatolog",
    title: "Priprema i otisak",
    text: "Priprema zuba, uzimanje otiska i izbor nijanse boje, koji se prosleđuju zubnom tehničaru.",
    icon: "impression",
  },
  {
    n: "03",
    who: "Zubni tehničar",
    title: "Izrada u našoj laboratoriji",
    text: "Krunice, mostovi, viniri i proteze izrađuju se u sopstvenoj laboratoriji, po vašem otisku.",
    icon: "lab",
    highlight: true,
  },
  {
    n: "04",
    who: "Stomatolog",
    title: "Proba i ugradnja",
    text: "Proba rada, kontrola boje, oblika i zagrižaja, pa trajna ugradnja i uputstvo za održavanje.",
    icon: "fit",
  },
];

const WHY = [
  {
    title: "Doktor i tehničar pod istim krovom",
    text: "Nema posrednika. Stomatolog i zubni tehničar direktno razmenjuju sve što je važno za vaš rad.",
  },
  {
    title: "Rad prilagođen baš vama",
    text: "Oblik, boja i prozirnost zuba usklađuju se sa vašim licem i susednim zubima, da osmeh izgleda prirodno.",
  },
  {
    title: "Preciznost i kontrola kvaliteta",
    text: "Naleganje i izgled rada proveravaju se tokom izrade, a eventualne korekcije rešavamo brzo, bez čekanja na spoljnu laboratoriju.",
  },
];

const TOOTH =
  "M12 5.500C10.500 4 8.800 3 7.200 3 4.800 3 3.500 5 3.500 7.500c0 2.200 1 3.500 1.500 5.500.6 2.500.8 8 2.800 8 2.200 0 1.700-6 4.200-6s2 6 4.2 6c2 0 2.2-5.500 2.800-8 .5-2 1.500-3.300 1.500-5.500C20.500 5 19.200 3 16.800 3c-1.600 0-3.300 1-4.8 2.500z";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-copper">
      <span className="hidden h-px w-14 bg-copper/50 sm:block" aria-hidden="true" />
      {children}
      <span className="hidden h-px w-14 bg-copper/50 sm:block" aria-hidden="true" />
    </p>
  );
}

function Icon({ name }: { name: StepIcon }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "exam":
      return (
        <svg {...common}>
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="M15 15l5.5 5.5" />
          <path d="M8 10.5h5M10.5 8v5" />
        </svg>
      );
    case "impression":
      return (
        <svg {...common}>
          <path d="M4 14c0-4 3-8 8-8s8 4 8 8v3H4v-3z" />
          <path d="M8 17v-3M12 17v-4M16 17v-3" />
        </svg>
      );
    case "lab":
      return (
        <svg {...common}>
          <path d="M7 4c-2 0-3 1.8-3 4 0 3 1.5 4 1.5 8 0 2.5 1 4 2 4s1.5-2 2-4c.4-1.5 1-2 2.5-2s2.1.5 2.5 2c.5 2 1 4 2 4s2-1.5 2-4c0-4 1.5-5 1.5-8 0-2.2-1-4-3-4-1.5 0-2.5 1-5 1S8.500 4 7 4z" />
        </svg>
      );
    case "fit":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12.5l2.8 2.8L16 9.5" />
        </svg>
      );
  }
}

export function Protetika() {
  return (
    <section id="protetika" className="bg-cream py-20">
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)]">
        <div className="text-center">
          <Eyebrow>Sopstvena zubotehnička laboratorija</Eyebrow>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-ink md:text-5xl">Protetika</h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-ink/90">
            Krunice, mostovi, proteze i viniri – precizno izrađeni da izgledaju prirodno i traju. Sve
            nadoknade izrađujemo u sopstvenoj zubotehničkoj laboratoriji, uz 25 godina iskustva, pa
            svaki rad možemo da prilagodimo baš vama.
          </p>
        </div>

        {/* Zubotehnička laboratorija */}
        <div className="mt-10 grid overflow-hidden rounded-3xl bg-forest text-cream lg:grid-cols-[58%_42%]">
          <div className="p-7 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6a877]">Iza svakog rada</p>
            <h3 className="mt-3 font-serif text-3xl font-medium leading-tight md:text-4xl">
              25 godina iskustva u izradi zubnih nadoknada
            </h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-cream/90">
              U zubotehničkoj laboratoriji se izrađuju svi protetski radovi – a to uključuje i vinire.
              Zubni tehničar je deo našeg tima, pa se svaki rad pravi sa znanjem o vama i vašem osmehu.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {["Viniri", "Krunice", "Mostovi", "Inleji i onleji", "Proteze"].map((t) => (
                <li
                  key={t}
                  className={`rounded-full px-4 py-1.5 ${
                    t === "Viniri" ? "bg-sand font-semibold text-forest" : "border border-[#d6a877]/60 text-cream"
                  }`}
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-64">
            <Image
              src="/usluge/laboratorija.jpeg"
              alt="Zubne nadoknade izrađene u zubotehničkoj laboratoriji"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
            />
          </div>
        </div>

        {/* Ostala protetika */}
        <h3 className="mb-7 mt-14 text-center text-sm font-bold uppercase tracking-[0.25em] text-copper md:text-lg">
          Ostali protetski radovi
        </h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OTHER_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-4 rounded-2xl border border-copper/20 bg-white/50 px-5 py-4 text-ink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 shrink-0 text-copper" aria-hidden="true">
                <path d={TOOTH} />
              </svg>
              {item}
            </li>
          ))}
        </ul>

        {/* Proces */}
        <div className="mb-10 mt-16 text-center">
          <Eyebrow>Kako to izgleda</Eyebrow>
          <h3 className="mt-3 font-serif text-3xl font-semibold text-ink md:text-4xl">
            Od otiska do <em className="text-copper">osmeha</em>
          </h3>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-ink/90">
            Stomatolog planira i ugrađuje, a zubni tehničar u laboratoriji izrađuje. Zato je saradnja
            između njih ključna za rezultat.
          </p>
        </div>

        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-copper/30 lg:block" aria-hidden="true" />
          {STEPS.map((s) => (
            <li
              key={s.n}
              className={`relative rounded-3xl border p-6 ${
                s.highlight ? "border-forest bg-forest text-cream shadow-lg" : "border-copper/20 bg-[#fdf9f4] text-ink"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full border ${
                    s.highlight ? "border-[#d6a877]/60 text-[#d6a877]" : "border-copper/30 bg-sand text-copper"
                  }`}
                >
                  <Icon name={s.icon} />
                </span>
                <span className={`font-serif text-4xl font-medium ${s.highlight ? "text-[#d6a877]" : "text-copper/70"}`}>{s.n}</span>
              </div>
              <p className={`mt-5 text-xs font-bold uppercase tracking-[0.2em] ${s.highlight ? "text-[#d6a877]" : "text-copper"}`}>{s.who}</p>
              <h4 className="mt-2 font-serif text-2xl font-bold leading-tight">{s.title}</h4>
              <p className={`mt-3 text-sm leading-relaxed ${s.highlight ? "text-cream/90" : "text-ink/90"}`}>{s.text}</p>
            </li>
          ))}
        </ol>

        {/* Zašto */}
        <div className="mt-16 rounded-3xl bg-sand/60 px-7 py-9 md:px-10">
          <h3 className="text-center font-serif text-3xl font-semibold text-ink md:text-4xl">
            Zašto je to <em className="text-copper">važno</em>
          </h3>
          <ul className="mt-8 grid gap-7 md:grid-cols-3 md:gap-0 md:divide-x md:divide-copper/30">
            {WHY.map((w) => (
              <li key={w.title} className="text-center md:px-8">
                <span className="mx-auto mb-3 block h-px w-14 bg-copper" aria-hidden="true" />
                <h4 className="font-serif text-2xl font-bold leading-tight text-ink">{w.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink/90">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
