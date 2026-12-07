import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tristan Bras",
    short_name: "T. Bras",
    description: "Portfolio de Tristan Bras, alternance cybersécurité 2027",
    start_url: "/",
    display: "browser",
    background_color: "#0e1013",
    theme_color: "#0e1013",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  }
}
