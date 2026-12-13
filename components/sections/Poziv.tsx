import { PHONE_TEL, WHATSAPP_URL } from "@/lib/constants";
import { Icon, ICONS } from "@/components/sections/Kontakt";

export function Poziv() {
  return (
    <section className="bg-cream pt-4">
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)]">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-r from-forest to-forest-dark px-7 py-8 text-center text-cream lg:flex-row lg:text-left">
          <Icon d={ICONS.tooth} className="h-20 w-20 shrink-0 text-[#e2bd8f] lg:mx-4" />
          <div className="flex-1 lg:border-l lg:border-[#d6a877]/50 lg:pl-8">
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">Vaš osmeh počinje dobrim planom.</h2>
            <p className="mt-2 max-w-md leading-relaxed text-cream/90">
              Zakažite konsultaciju i napravite prvi korak ka zdravom i lepom osmehu.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-3">
            <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-3 rounded-full bg-sand px-9 py-3 font-serif text-xl font-semibold text-ink transition hover:bg-cream">
              <Icon d={ICONS.calendar} className="h-6 w-6" />
              Zakažite pregled
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-[#e2bd8f]">
              <Icon d={ICONS.whatsapp} className="h-6 w-6" />
              Kontaktirajte nas putem WhatsApp-a
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
