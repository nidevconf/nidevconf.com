import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NIDC — Northern Ireland Developer Conference",
    short_name: "NIDC",
    description:
      "The event of the year for the tech community. NIDC 2027 date to be announced.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBFBFB",
    theme_color: "#EC008C",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
