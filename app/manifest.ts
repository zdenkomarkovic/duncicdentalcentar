import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Dunčić Dental",
    description: "Savremeni stomatološki centar",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf5ee",
    theme_color: "#b8743f",
    lang: "sr",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
