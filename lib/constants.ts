// Globalne konstante sajta

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME ?? "Dunčić Dental Centar";

export const SITE_DESCRIPTION =
  "Dunčić Dental Centar – savremeni stomatološki centar: preventiva, estetika, endodoncija, implantologija, protetika, ortodoncija i dečija stomatologija. Sopstvena zubotehnička laboratorija već 25 godina.";

export const DOCTOR_NAME = "Dr Aleksandra Dunčić";

export const PHONE_DISPLAY = "060 333 1504";
export const PHONE_TEL = "+381603331504";
export const WHATSAPP_URL = "https://wa.me/381603331504";
export const INSTAGRAM_URL = "https://www.instagram.com/duncicdentalcentar";
export const GOOGLE_URL = "https://share.google/x91QgzT4B9aiw4aqn";

export const EMAIL = "duncicdentalcentar@gmail.com";

export const ADDRESS = {
  street: "Bulevar Svetog Pantelejmona 89/8",
  city: "Niš",
  postalCode: "18000",
  country: "RS",
} as const;

export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`;

const MAPS_QUERY = encodeURIComponent(`Dunčić Dental Centar, ${ADDRESS.street}, ${ADDRESS.city}`);
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
export const MAPS_PROFILE_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;

export const WORKING_HOURS = [
  { day: "Ponedeljak – Petak", time: "09:00 – 17:00" },
  { day: "Subota", time: "10:00 – 14:00" },
] as const;
