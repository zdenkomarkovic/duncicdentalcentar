import { GOOGLE_URL } from "@/lib/constants";
import { REVIEWS } from "@/lib/reviews";

const STAR = "M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z";

const GOOGLE_LETTERS = [
  ["G", "#4285F4"],
  ["o", "#EA4335"],
  ["o", "#FBBC05"],
  ["g", "#4285F4"],
  ["l", "#34A853"],
  ["e", "#EA4335"],
];

export function Recenzije() {
  return (
    <section id="utisci" className="bg-cream pb-10 pt-16 lg:pt-20">
      <div className="mx-auto w-full max-w-[100rem] px-5 lg:px-[min(3.9vw,3.75rem)] text-center">
        <p className="flex items-center justify-center gap-5 text-xs font-bold uppercase tracking-[0.25em] text-copper md:text-base">
          <span className="hidden h-px w-20 bg-copper/60 sm:block" aria-hidden="true" />
          Utisci naših pacijenata
          <span className="hidden h-px w-20 bg-copper/60 sm:block" aria-hidden="true" />
        </p>
        <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl">
          Poverenje koje nas posebno raduje.
        </h2>
        <div className="mt-4 flex justify-center gap-1.5 text-copper" role="img" aria-label="Pet zvezdica">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
              <path d={STAR} />
            </svg>
          ))}
        </div>
        <p className="mt-2 text-ink/90">Google recenzije pacijenata</p>

        <div className="mt-6 grid gap-5 text-left md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.author} className="flex flex-col rounded-2xl border border-copper/25 bg-white/40 p-6">
              <div className="flex items-start justify-between">
                <span className="h-8 font-serif text-6xl font-semibold leading-none text-copper" aria-hidden="true">
                  “
                </span>
                <span className="text-2xl font-medium tracking-tight" role="img" aria-label="Google">
                  {GOOGLE_LETTERS.map(([letter, color], i) => (
                    <span key={i} style={{ color }} aria-hidden="true">
                      {letter}
                    </span>
                  ))}
                </span>
              </div>
              <blockquote className="mt-3 flex-1 leading-relaxed text-ink">{r.text}</blockquote>
              <figcaption className="mt-5">
                <span className="mb-2 block h-px w-12 bg-copper/60" aria-hidden="true" />
                <span className="font-serif text-xl font-semibold text-ink">{r.author}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <a
          href={GOOGLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-copper px-10 py-3 font-serif text-xl font-semibold text-ink transition hover:bg-copper hover:text-white"
        >
          Sve recenzije na Google-u
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
            <path d="M11 5H5v14h14v-6M14 4h6v6M20 4l-9 9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
