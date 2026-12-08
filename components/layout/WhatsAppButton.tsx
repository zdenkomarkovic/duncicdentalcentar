import { WHATSAPP_URL } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      href={`${WHATSAPP_URL}?text=${encodeURIComponent("Poštovani, želela bih da zakažem termin.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pišite nam na WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4L3 21z" />
        <path d="M9 10c0 3 2.500 5 5 5l1.200-1.200-1.700-1-.8.700c-1-.4-1.800-1.200-2.200-2.200l.7-.8-1-1.700L9 10z" fill="currentColor" stroke="none" />
      </svg>
    </a>
  );
}
