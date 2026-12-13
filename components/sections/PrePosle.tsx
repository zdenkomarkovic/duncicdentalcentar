import Image from "next/image";

// Svaka fotografija je kvadrat: gornja polovina "pre", donja "posle"
const CASES = [
  { src: "/pre-posle-2.jpeg", alt: "frontalni prikaz osmeha" },
  { src: "/pre-posle-1.jpeg", alt: "bočni prikaz osmeha" },
];

export function PrePosle() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {CASES.map((c) => (
        <div key={c.src} className="grid grid-cols-2 gap-0.5 overflow-hidden rounded-2xl shadow-md">
          {(["Pre", "Posle"] as const).map((label) => (
            <figure key={label} className="relative aspect-[2/1]">
              <Image
                src={c.src}
                alt={`${label} – ${c.alt}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`object-cover ${label === "Pre" ? "object-top" : "object-bottom"}`}
              />
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-ink/70 px-3 py-1 text-xs text-cream">
                {label}
              </figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
