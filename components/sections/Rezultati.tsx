import { INSTAGRAM_URL } from "@/lib/constants";
import { PrePosle } from "@/components/sections/PrePosle";

export function Rezultati() {
  return (
    <section id="rezultati" className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)] py-16 text-center">
      <p className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.25em] text-copper">
        <span className="h-px w-14 bg-copper/50" aria-hidden="true" />
        Rezultati našeg rada
        <span className="h-px w-14 bg-copper/50" aria-hidden="true" />
      </p>
      <h2 className="mt-3 font-serif text-3xl font-semibold text-ink md:text-4xl">
        Stvarne promene, prirodni rezultati.
      </h2>
      <p className="mx-auto mb-8 mt-4 max-w-2xl leading-relaxed text-ink/90">
        Svaki osmeh ima svoju priču, a iza svakog rezultata stoje pažljivo planiranje, precizna izrada i
        posvećenost detaljima. Pogledajte primere naših radova i upoznajte se sa promenama koje keramički
        viniri mogu da pruže kada su pravilno indikovani i pažljivo planirani.
      </p>
      <PrePosle />
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-3 rounded-full border border-copper px-7 py-3 font-semibold text-forest transition hover:bg-sand"
      >
        Pogledajte više rezultata <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
