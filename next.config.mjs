/**
 * En-têtes de sécurité appliqués à toutes les réponses.
 * La Content-Security-Policy (avec nonce par requête) est posée dans middleware.ts.
 */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    // Anciennes adresses de la version précédente du site
    const moved = {
      "algorithmes-tri": "algorithmes-de-tri",
      "portfolio-nextjs": "portfolio",
      "jeu-c": "fracture-up",
      "marathon-web-blues": "marathon-web",
    }
    return [
      ...Object.entries(moved).map(([from, to]) => ({
        source: `/projects/${from}`,
        destination: `/projets/${to}`,
        permanent: true,
      })),
      { source: "/projects/volturacode-website", destination: "/#voltura", permanent: true },
      { source: "/projects/:slug", destination: "/projets/:slug", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
    ]
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
}

export default nextConfig
