import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "./lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Zaitech",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#f5f6fa",
    // Matches the background of the ZI app icon.
    theme_color: "#1b1448",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
