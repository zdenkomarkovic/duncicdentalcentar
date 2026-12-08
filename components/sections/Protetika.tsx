import Image from "next/image";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

const VENEER_VARIANTS = [
  {
    name: "Keramički viniri",
    alt: "keramičke fasete",
    text: "Tanke keramičke ljuske koje se lepe na prednju stranu zuba. Estetski i trajan izbor za potpunu transformaciju osmeha.",
  },
  {
    name: "Kompozitni viniri",
    alt: "kompozitne fasete",
    text: "Izrađuju se od kompozitnog materijala i omogućavaju estetsku korekciju oblika, boje i razmaka među zubima.",
  },
];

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

function Icon({ name }: { name: StepIcon }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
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
    <section id="protetika" className="relative overflow-hidden bg-cream py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 text-center">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">
            Sopstvena zubotehnička laboratorija
          </p>
          <h2 className="font-serif text-4xl md:text-6xl">Protetika</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted">
            Krunice, mostovi, proteze i viniri – precizno izrađeni da izgledaju prirodno i traju. Sve
            nadoknade izrađujemo u sopstvenoj zubotehničkoj laboratoriji, uz 25 godina iskustva, pa
            svaki rad možemo da prilagodimo baš vama.
          </p>
        </div>

        {/* Viniri – istaknuto */}
        <div className="overflow-hidden rounded-[2rem] bg-ink text-cream shadow-xl">
          <div className="grid lg:grid-cols-2">
            <div className="grid grid-cols-2 grid-rows-[2fr_1fr] gap-1 bg-ink">
              <div className="relative col-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src="/viniri/viniri-1.jpeg"
                  alt="Biranje nijanse vinira uz uzorak boje zuba"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[170px]">
                <Image
                  src="/viniri/viniri-2.jpeg"
                  alt="Konsultacija o izgledu osmeha uz ogledalo"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[170px]">
                <Image
                  src="/viniri/viniri-3.jpeg"
                  alt="Keramički viniri – uzorci nijansi"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="p-8 md:p-12">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">Istaknuto</p>
              <h3 className="font-serif text-4xl leading-tight md:text-5xl">Viniri</h3>
              <p className="mt-2 font-serif text-2xl text-copper">Viniri su keramičke fasete</p>
              <p className="mt-5 leading-relaxed text-cream/75">
                Viniri menjaju oblik, boju i veličinu zuba i zatvaraju razmake, uz prirodan i skladan
                izgled osmeha. Svaki rad planiramo individualno, prema vašem licu i željama.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-copper/20 px-4 py-2 text-sm font-medium text-cream">
                <span className="h-2 w-2 rounded-full bg-copper" aria-hidden="true" />
                Viniri se izrađuju u našoj zubotehničkoj laboratoriji
              </p>

              <ul className="mt-6 space-y-4">
                {VENEER_VARIANTS.map((v) => (
                  <li key={v.name} className="rounded-2xl border border-cream/15 bg-cream/5 p-5">
                    <p className="font-medium">
                      {v.name} <span className="font-normal text-cream/60">– {v.alt}</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-cream/70">{v.text}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center justify-center rounded-full bg-copper px-6 py-3 font-medium text-white transition hover:bg-copper-dark"
                >
                  Zakažite konsultaciju · {PHONE_DISPLAY}
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-cream/40 px-6 py-3 font-medium transition hover:bg-cream hover:text-ink"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Šta su viniri */}
        <div className="mt-10 grid items-start gap-8 rounded-[2rem] border border-copper/20 bg-white p-8 shadow-sm md:p-12 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">Najčešće pitanje</p>
            <h3 className="font-serif text-3xl leading-tight md:text-4xl">Šta su zapravo viniri?</h3>
            <p className="mt-4 leading-relaxed text-muted">
              Viniri su keramičke fasete – veoma tanke keramičke ljuske, debljine manje od milimetra,
              koje se lepe na prednju stranu zuba. Ne menjaju ceo zub, već samo njegov vidljivi deo, pa
              osmeh dobija novi oblik i boju, a izgleda prirodno jer keramika propušta svetlost slično
              zubnoj gleđi.
            </p>
            <h4 className="mt-6 font-medium">Kada se koriste</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              {[
                "kada su zubi obojeni, a izbeljivanje ne daje željeni rezultat",
                "kod otkrnjenih, ispucalih ili istrošenih zuba",
                "za zatvaranje razmaka između zuba",
                "kada su zubi neujednačenog oblika ili veličine",
              ].map((t) => (
                <li
                  key={t}
                  className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-copper"
                >
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Da li su viniri pravo rešenje za vas, doktor procenjuje na pregledu. U zavisnosti od
              slučaja, često je dovoljna samo minimalna priprema površine zuba.
            </p>
          </div>

          <div className="space-y-4">
            <figure className="rounded-3xl bg-sand/60 p-5">
              <svg
                viewBox="0 0 420 280"
                role="img"
                aria-label="Presek gornjeg sekutića sa vinirom: vinir je veoma tanak sloj keramike na prednjoj strani krunice"
                className="mx-auto w-full max-w-md"
              >
                <defs>
                  <linearGradient id="gum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e7a89f" />
                    <stop offset="1" stopColor="#f1c3bb" />
                  </linearGradient>
                  <linearGradient id="enamel" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#fffdf8" />
                    <stop offset="1" stopColor="#f6ecdb" />
                  </linearGradient>
                  <linearGradient id="veneer" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#c98550" />
                    <stop offset="1" stopColor="#a8622f" />
                  </linearGradient>
                  <radialGradient id="gumFade" cx="0.5" cy="0.9" r="0.75">
                    <stop offset="0.55" stopColor="#fff" />
                    <stop offset="1" stopColor="#000" />
                  </radialGradient>
                  <mask id="gumMask" maskUnits="userSpaceOnUse" x="0" y="0" width="420" height="140">
                    <rect x="0" y="0" width="420" height="140" fill="url(#gumFade)" />
                  </mask>
                </defs>

                {/* desni */}
                <g mask="url(#gumMask)">
                  <path
                    d="M0 0 H420 V104 C350 112 280 128 232 126 L156 118 C112 116 60 112 0 104 Z"
                    fill="url(#gum)"
                  />
                </g>

                {/* zub */}
                <path
                  d="M188 8 C172 12 160 50 156 90 C154 110 152 125 150 140 C147 180 148 215 154 250 L170 255 C176 230 184 190 198 162 C214 146 228 126 226 100 C224 60 206 14 188 8 Z"
                  fill="url(#enamel)"
                  stroke="#b8743f"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {/* dentin */}
                <path
                  d="M188 22 C176 28 168 60 166 92 C165 112 163 128 162 142 C160 180 162 212 166 238 C172 214 180 186 194 160 C208 146 218 126 216 100 C214 64 202 28 188 22 Z"
                  fill="#f2dcae"
                  opacity="0.9"
                />
                {/* pulpa */}
                <path
                  d="M188 34 C184 64 184 100 186 132 C187 150 190 162 193 172 C191 160 193 140 193 108 C193 76 192 52 188 34 Z"
                  fill="#e59a92"
                />

                {/* vinir – tanak sloj preko cele prednje strane krunice, prati ivicu zuba */}
                <path
                  d="M154.8 101.4 C153.2 116 151.6 128 150 140 C147 180 148 215 154 250 L170 255"
                  transform="translate(-2 0)"
                  fill="none"
                  stroke="url(#veneer)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* oznake */}
                <text x="8" y="192" fontSize="14" fill="#3a2a1f" fontWeight="600">
                  Vinir
                </text>
                <text x="8" y="209" fontSize="11" fill="#7a665a">
                  tanka keramička ljuska
                </text>
                <text x="8" y="223" fontSize="11" fill="#7a665a">
                  (manje od 1 mm)
                </text>
                <line x1="128" y1="200" x2="142" y2="200" stroke="#b8743f" strokeWidth="1.5" />
                <circle cx="143" cy="200" r="3" fill="#b8743f" />

                <line x1="190" y1="60" x2="262" y2="48" stroke="#7a665a" strokeWidth="1.2" />
                <text x="266" y="52" fontSize="12" fill="#3a2a1f">
                  Pulpa (živac)
                </text>
                <line x1="205" y1="128" x2="262" y2="150" stroke="#7a665a" strokeWidth="1.2" />
                <text x="266" y="154" fontSize="12" fill="#3a2a1f">
                  Zub (gleđ i dentin)
                </text>
                <text x="290" y="92" fontSize="12" fill="#7a3b33" fontWeight="600">
                  Desni
                </text>
              </svg>
              <figcaption className="mt-2 text-center text-xs text-muted">
                Šematski prikaz preseka zuba – vinir je tanak sloj na prednjoj strani zuba
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/viniri/viniri-4.jpeg"
                  alt="Set keramičkih vinira"
                  fill
                  sizes="(min-width: 1024px) 20vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/viniri/viniri-5.jpeg"
                  alt="Bočni prikaz vinira – vidi se koliko su tanki"
                  fill
                  sizes="(min-width: 1024px) 20vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Ostala protetika */}
        <div className="mt-10">
          <h3 className="mb-5 text-center font-serif text-2xl">Ostali protetski radovi</h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {OTHER_ITEMS.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-copper/20 bg-white px-5 py-4 text-sm text-ink/85 shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Zubotehnička laboratorija i proces */}
        <div className="mt-20">
          <div className="grid overflow-hidden rounded-[2rem] border border-copper/20 bg-sand/60 md:grid-cols-5">
            <div className="relative min-h-[240px] md:col-span-2">
              <Image
                src="/usluge/laboratorija.jpeg"
                alt="Zubne nadoknade izrađene u zubotehničkoj laboratoriji"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 md:col-span-3 md:p-12">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">
                Iza svakog rada
              </p>
              <h3 className="font-serif text-3xl leading-tight md:text-4xl">
                25 godina iskustva u izradi zubnih nadoknada
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                U zubotehničkoj laboratoriji se izrađuju svi protetski radovi – a to uključuje i vinire.
                Zubni tehničar je deo našeg tima, pa se svaki rad pravi sa znanjem o vama i vašem osmehu.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                {["Viniri", "Krunice", "Mostovi", "Inleji i onleji", "Proteze"].map((t) => (
                  <li
                    key={t}
                    className={`rounded-full px-4 py-1.5 ${
                      t === "Viniri" ? "bg-copper text-white" : "border border-copper/30 bg-white text-ink/80"
                    }`}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-10 mt-16 text-center">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-copper">Kako to izgleda</p>
            <h3 className="font-serif text-3xl md:text-4xl">Od otiska do osmeha</h3>
            <p className="mx-auto mt-3 max-w-2xl text-muted">
              Stomatolog planira i ugrađuje, a zubni tehničar u laboratoriji izrađuje. Zato je saradnja
              između njih ključna za rezultat.
            </p>
          </div>

          <ol className="relative grid gap-5 lg:grid-cols-4">
            <div
              className="absolute left-0 right-0 top-9 hidden h-px bg-copper/30 lg:block"
              aria-hidden="true"
            />
            {STEPS.map((s) => (
              <li
                key={s.n}
                className={`relative rounded-3xl p-6 ${
                  s.highlight
                    ? "bg-ink text-cream shadow-xl"
                    : "border border-copper/15 bg-white text-ink shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${
                      s.highlight ? "bg-copper text-white" : "bg-sand text-copper"
                    }`}
                  >
                    <Icon name={s.icon} />
                  </span>
                  <span className="font-serif text-4xl text-copper/60">{s.n}</span>
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-copper">{s.who}</p>
                <h4 className="mt-1 font-serif text-2xl leading-tight">{s.title}</h4>
                <p className={`mt-3 text-sm leading-relaxed ${s.highlight ? "text-cream/75" : "text-muted"}`}>
                  {s.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 text-center">
            <h3 className="font-serif text-3xl md:text-4xl">Zašto je to važno</h3>
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {WHY.map((w) => (
              <li key={w.title} className="rounded-3xl border border-copper/20 bg-sand/50 p-7">
                <span className="mb-3 block h-1 w-10 rounded-full bg-copper" aria-hidden="true" />
                <h4 className="font-serif text-xl leading-tight">{w.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}