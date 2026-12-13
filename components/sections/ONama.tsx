import Image from "next/image";
import { DOCTOR_NAME, INSTAGRAM_URL } from "@/lib/constants";
import { Zasto } from "@/components/sections/Zasto";

export function ONama() {
  return (
    <section id="o-nama" className="bg-cream pt-16 lg:pt-24">
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)]">
        <div className="relative">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,black_75%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_30%,black_75%,transparent)] aspect-square sm:aspect-[3/2] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
          <Image
            src="/o-nama-recepcija.jpeg"
            alt="Recepcija sa logom Dunčić Dental Centra"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[center_20%]"
          />
        </div>
        <div className="relative py-10 lg:py-14">
          <div className="lg:w-[52%]">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-copper">
              O nama · Dunčić Dental Centar
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.05] text-ink md:text-[3.25rem]">
              Stručnost koja gradi <em className="text-copper">poverenje.</em> Posvećenost koja čuva{" "}
              <em className="text-copper">osmeh.</em>
            </h2>
            <span className="mt-5 block h-px w-14 bg-copper/60" aria-hidden="true" />
            <div className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-ink/90">
              <p className="font-bold">
                Dunčić Dental Centar je savremeni stomatološki centar posvećen zdravlju, estetici i
                očuvanju prirodnog osmeha.
              </p>
              <p>
                Verujemo da kvalitetna stomatologija podrazumeva mnogo više od samog tretmana. Ona
                počinje pažljivim slušanjem, razumevanjem potreba svakog pacijenta i individualnim
                pristupom koji stavlja zdravlje, funkciju i estetiku u ravnotežu.
              </p>
              <p>
                Naš rad zasnivamo na stručnosti, posvećenosti, kontinuiranom usavršavanju i primeni
                savremenih metoda. Posebnu pažnju posvećujemo svakom detalju, jer verujemo da se
                kvalitet ne ogleda samo u konačnom rezultatu, već i u poverenju i sigurnosti koje
                pacijent oseća tokom celog procesa. Dodatnu vrednost našem pristupu pruža i porodična
                povezanost sa zubnom tehnikom, kroz dugogodišnju tradiciju i saradnju sa porodičnom
                zubotehničkom laboratorijom.
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)] pb-20 pt-8">
        <Zasto />

        <div className="mt-12 grid overflow-hidden rounded-3xl bg-sand/70 md:grid-cols-[45%_1fr]">
          <div className="relative aspect-[3/2] overflow-hidden md:aspect-auto md:min-h-72">
            <Image
              src="/doktor.jpeg"
              alt={`${DOCTOR_NAME} u ordinaciji`}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="origin-[63%_15%] scale-125 object-cover object-[63%_15%] sepia-[.15]"
            />
          </div>
          <div className="flex items-center px-6 py-8 md:px-10">
            <div className="md:border-l md:border-copper/40 md:pl-10">
              <h3 className="font-serif text-4xl font-medium text-ink">{DOCTOR_NAME}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-ink/90">
                Iza svakog osmeha stoje znanje, posvećenost i iskrena ljubav prema stomatologiji.
                Upoznajte osobu koja svojim radom i pristupom gradi priču Dunčić Dental Centra.
              </p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-3 font-medium text-cream transition hover:bg-forest-dark"
              >
                Upoznajte dr Aleksandru <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
