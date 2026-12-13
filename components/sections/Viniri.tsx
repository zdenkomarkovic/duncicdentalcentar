import Image from "next/image";
import { PHONE_TEL } from "@/lib/constants";
import { Rezultati } from "@/components/sections/Rezultati";
import { Postupak } from "@/components/sections/Postupak";

const CONDITIONS = [
  { img: "boja", text: "Neželjene prebojenosti zuba koja se ne može adekvatno korigovati drugim estetskim procedurama." },
  { img: "oblik", text: "Neodgovarajućeg oblika ili veličine zuba." },
  { img: "ostecenja", text: "Okrnjenih ili istrošenih zuba, kada klinički uslovi to dozvoljavaju." },
  { img: "razmak", text: "Razmaka između zuba." },
  { img: "sta-su", text: "Manjih nepravilnosti u izgledu i proporcijama zuba." },
];

const BENEFITS = [
  ["Prirodan izgled", "savremena keramika omogućava verno oponašanje izgleda prirodne zubne gleđi."],
  ["Stabilnost boje", "keramika pokazuje dobru otpornost na promenu boje."],
  ["Korekcija oblika i proporcija", "mogu se unaprediti oblik, veličina i međusobni odnos zuba."],
  ["Planiran estetski rezultat", "oblik i izgled vinira usklađuju se sa karakteristikama osmeha i lica."],
];

const CARE = [
  "Redovno pranje zuba i korišćenje sredstava za čišćenje međuzubnih prostora.",
  "Redovne kontrole kod stomatologa.",
  "Izbegavanje korišćenja zuba za otvaranje ambalaže ili grickanje veoma tvrdih predmeta.",
  "Procena eventualnog bruksizma i, kada je potrebno, korišćenje zaštitne folije.",
];

const FAQ = [
  ["Da li je neophodno brušenje zuba za postavljanje keramičkih vinira?", "Ne uvek. Potreba za preparacijom zavisi od položaja, oblika i postojećeg stanja zuba, kao i od planiranog rezultata. U određenim slučajevima moguća je minimalna preparacija ili postavljanje bez nje."],
  ["Šta je mock-up?", "Mock-up je probni prikaz budućeg osmeha direktno u ustima pacijenta. Omogućava da se pre definitivne izrade procene predloženi oblik i proporcije zuba."],
  ["Da li je postavljanje keramičkih vinira bolno?", "Sam postupak se planira tako da bude što prijatniji za pacijenta. Ukoliko je potrebna preparacija zuba, može se primeniti lokalna anestezija."],
  ["Koliko dugo traju keramički viniri?", "Trajnost zavisi od kvaliteta izrade, stanja zuba, zagrižaja, oralne higijene i navika pacijenta. Redovne kontrole i pravilno održavanje važni su za njihovu dugotrajnost."],
  ["Da li keramički viniri menjaju boju?", "Dentalna keramika ima dobru stabilnost boje i otporna je na prebojavanje. Ipak, prirodni zubi i okolna tkiva mogu se vremenom menjati."],
  ["Koja je razlika između keramičkih i kompozitnih vinira?", "Keramički viniri izrađuju se od dentalne keramike, dok se kompozitni izrađuju od kompozitnog materijala. Razlikuju se po načinu izrade, estetskim karakteristikama i dugoročnom ponašanju. Izbor odgovarajućeg rešenja zavisi od stanja zuba i procene stomatologa."],
  ["Da li je svako kandidat za keramičke vinire?", "Ne. Pogodnost za ovu vrstu terapije procenjuje se na osnovu stanja zuba i desni, zagrižaja i drugih kliničkih faktora. Nakon pregleda moguće je predložiti najadekvatnije rešenje za svakog pacijenta."],
];

const h2 = "font-serif text-3xl font-semibold leading-tight text-forest md:text-4xl";
const h2Small = "font-serif text-2xl font-semibold leading-tight text-forest";
const body = "space-y-4 leading-relaxed text-ink/90";
const wrap = "mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)]";

function Photo({ src, alt, aspect = "aspect-[3/2]" }: { src: string; alt: string; aspect?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl shadow-md ${aspect}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
    </div>
  );
}

export function Viniri() {
  return (
    <div id="viniri">
      {/* Uvod */}
      <section className="bg-gradient-to-r from-cream to-sand">
        <div className={wrap}>
        <div className="relative">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,black_75%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_30%,black_75%,transparent)] aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
          <Image
            src="/viniri/osmeh-hero.jpeg"
            alt="Osmeh sa belim, ujednačenim zubima"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="relative py-12 lg:py-16">
          <div className="lg:w-1/2">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-copper">Estetska stomatologija</p>
            <h2 className="mt-4 font-serif text-5xl font-semibold text-forest md:text-6xl">Keramički viniri</h2>
            <p className="mt-3 font-serif text-2xl italic text-copper md:text-3xl">
              Prirodna lepota osmeha, pažljivo planirana.
            </p>
            <span className="mt-5 block h-px w-14 bg-copper/60" aria-hidden="true" />
            <div className={`mt-5 ${body}`}>
              <p>
                Keramički viniri predstavljaju savremeno estetsko rešenje za korekciju izgleda zuba i
                unapređenje osmeha. Omogućavaju promenu boje, oblika i proporcija zuba, uz individualno
                planiranje i pažnju prema očuvanju prirodnog zubnog tkiva.
              </p>
              <p>
                U Dunčić Dental Centru verujemo da lep osmeh ne treba da izgleda veštački ili
                neprirodno. Zato svakom planu pristupamo pažljivo, uzimajući u obzir karakteristike
                lica, zuba i želje pacijenta.
              </p>
            </div>
          </div>
        </div>
        </div>
        </div>
      </section>

      {/* Šta su */}
      <section className={`grid items-center gap-10 py-16 md:grid-cols-2 ${wrap}`}>
        <Photo src="/viniri/sta-su.jpeg" alt="Keramički vinir u pinceti pre postavljanja" />
        <div>
          <h2 className={h2}>Šta su zapravo keramički viniri?</h2>
          <div className={`mt-5 ${body}`}>
            <p>
              Keramički viniri (fasete, luminiri) su tanke keramičke nadoknade koje se postavljaju na
              prednju površinu zuba kako bi se unapredio njihov izgled. Mogu se koristiti za korekciju
              određenih nepravilnosti u boji, obliku, veličini i proporcijama zuba, kao i za zatvaranje
              manjih razmaka.
            </p>
            <p>
              Zahvaljujući svojstvima savremene dentalne keramike, viniri mogu pružiti prirodan izgled i
              dobro imitirati karakteristike prirodne zubne gleđi.
            </p>
          </div>
        </div>
      </section>

      {/* Kada */}
      <section className="bg-sand/50 py-16">
        <div className={wrap}>
          <h2 className={h2}>Kada su keramički viniri odgovarajuće rešenje?</h2>
          <p className="mt-4 text-ink/90">Keramički viniri mogu biti odgovarajuće rešenje kod:</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CONDITIONS.map((c) => (
              <li key={c.img} className="overflow-hidden rounded-2xl border border-copper/20 bg-cream">
                <div className="relative aspect-[4/3]">
                  <Image src={`/viniri/${c.img}.jpeg`} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
                </div>
                <p className="p-4 text-sm leading-relaxed">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl italic leading-relaxed text-ink/80">
            Da li su viniri pravo rešenje zavisi od stanja zuba, desni, zagrižaja i drugih kliničkih
            faktora. Zato je prvi korak uvek detaljan pregled i razgovor sa pacijentom.
          </p>
        </div>
      </section>

      {/* Planiranje, mock-up, minimalno invazivno */}
      <section className={`space-y-16 py-16 ${wrap}`}>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className={h2}>Individualno planiranje osmeha</h2>
            <div className={`mt-5 ${body}`}>
              <p>
                Svaki estetski tretman započinjemo analizom postojećeg stanja i razgovorom o željama i
                očekivanjima pacijenta.
              </p>
              <p>
                Prilikom planiranja uzimamo u obzir oblik lica, liniju osmeha, položaj i proporcije
                zuba, boju i odnos sa okolnim strukturama. U zavisnosti od slučaja, planiranje može
                uključivati fotografsku i digitalnu analizu, kao i dijagnostički wax-up.
              </p>
              <p>
                Wax-up predstavlja model budućeg oblika zuba koji nam omogućava da unapred sagledamo
                planirani rezultat i pažljivo isplaniramo potrebne promene.
              </p>
            </div>
          </div>
          <Photo src="/viniri/planiranje.jpeg" alt="Digitalno planiranje osmeha na ekranu – prikaz pre i posle" aspect="aspect-video" />
        </div>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Photo src="/viniri/viniri-2.jpeg" alt="Pacijentkinja gleda predloženi osmeh u ogledalu" />
          <div>
            <h2 className={h2}>Mock-up – proba budućeg osmeha</h2>
            <div className={`mt-5 ${body}`}>
              <p>
                Mock-up je probna faza u kojoj se planirani oblik i proporcije zuba privremeno prenose
                direktno u usta pacijenta, pomoću odgovarajućeg materijala i na osnovu prethodnog
                planiranja.
              </p>
              <p>
                Na taj način pacijent može da vidi kako bi predloženi osmeh mogao da izgleda, da proceni
                njegov oblik i proporcije i da zajedno sa stomatologom razmotri eventualne izmene pre
                početka definitivne izrade.
              </p>
              <p>
                Važno je naglasiti da mock-up nije konačan keramički rad, već proba koja pomaže u
                planiranju budućeg osmeha.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl bg-forest p-8 text-cream md:p-12">
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">Minimalno invazivan pristup</h2>
          <div className="mt-5 grid gap-6 leading-relaxed text-cream/90 md:grid-cols-3">
            <p>
              Jedan od važnih principa našeg pristupa jeste očuvanje prirodnog zubnog tkiva. Preparacija
              zuba planira se pažljivo i svodi na klinički opravdan minimum.
            </p>
            <p>
              U određenim slučajevima moguće je izvesti minimalnu preparaciju ili postaviti vinire bez
              nje, dok je u drugim situacijama potrebno drugačije prilagođavanje zuba.
            </p>
            <p>
              Odluka zavisi od položaja i oblika zuba, njihovog postojećeg stanja i željenog estetskog
              rezultata. Cilj je da se postigne skladan izgled uz maksimalno očuvanje zdravih zubnih
              struktura.
            </p>
          </div>
        </div>
      </section>

      {/* Postupak */}
      <section className="bg-sand/50 py-16">
        <div className={wrap}>
          <h2 className={`text-center ${h2}`}>Kako izgleda postupak izrade keramičkih vinira?</h2>
          <div className="mt-10">
            <Postupak />
          </div>
          <p className="mt-10 text-center font-serif text-2xl italic text-copper-dark">
            Verujemo da se kvalitetan rezultat gradi kroz dobru komunikaciju, preciznost i posvećenost
            svakom detalju.
          </p>
        </div>
      </section>

      {/* Prednosti i održavanje – slike i tekstovi u jednom redu */}
      <section className={`grid gap-6 py-16 md:grid-cols-2 xl:grid-cols-[1fr_1.15fr_1fr_1.15fr] ${wrap}`}>
        <Photo src="/viniri/viniri-5.jpeg" alt="Ključ nijansi keramike" aspect="aspect-[3/2] md:aspect-auto md:min-h-80" />
        <div>
          <h2 className={h2Small}>Prednosti keramičkih vinira</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/90">Keramički viniri mogu pružiti brojne estetske prednosti:</p>
          <ul className="mt-3 space-y-2 text-sm">
            {BENEFITS.map(([title, text]) => (
              <li key={title} className="flex gap-2 leading-relaxed">
                <span className="text-copper" aria-hidden="true">✓</span>
                <span>
                  <strong className="font-semibold">{title}</strong> – {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Photo src="/usluge/preventiva.jpeg" alt="Demonstracija pravilnog pranja zuba na modelu" aspect="aspect-[3/2] md:aspect-auto md:min-h-80" />
        <div>
          <h2 className={h2Small}>Kako održavati keramičke vinire?</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/90">
            Keramički viniri zahtevaju redovnu i pravilnu oralnu higijenu, kao i redovne stomatološke
            kontrole. Preporučuje se:
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {CARE.map((item) => (
              <li key={item} className="flex gap-2 leading-relaxed">
                <span className="text-copper" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-ink/80">
            Trajnost keramičkih vinira zavisi od više faktora, uključujući stanje zuba, zagrižaj, oralnu
            higijenu i navike pacijenta.
          </p>
        </div>
      </section>

      {/* Pitanja i rezultati – jedno pored drugog */}
      <section className="bg-sand/50 py-16">
        <div className={`grid gap-12 lg:grid-cols-2 ${wrap}`}>
          <div>
            <h2 className={`text-center ${h2}`}>Često postavljana pitanja</h2>
            <div className="mt-8 space-y-3">
              {FAQ.map(([q, a]) => (
                <details key={q} className="rounded-2xl border border-copper/20 bg-cream px-5 py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
                    {q}
                    <span className="chevron text-copper transition-transform" aria-hidden="true">⌄</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink/80">{a}</p>
                </details>
              ))}
            </div>
          </div>
          <Rezultati />
        </div>
      </section>

      {/* Poziv */}
      <section className={`py-16 ${wrap}`}>
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-forest p-8 text-center text-cream md:p-10 lg:flex-row lg:text-left">
          <div className="flex-1">
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">Vaš osmeh počinje dobrim planom.</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-cream/90">
              Prvi korak ka osmehu kakav želite jeste razgovor i stručna procena. Zakažite konsultaciju u
              Dunčić Dental Centru i zajedno ćemo pronaći rešenje koje odgovara vašim željama i potrebama.
            </p>
          </div>
          <a href={`tel:${PHONE_TEL}`} className="shrink-0 rounded-full bg-cream px-8 py-3 font-semibold text-forest transition hover:bg-sand">
            Zakažite konsultaciju
          </a>
        </div>
      </section>
    </div>
  );
}
