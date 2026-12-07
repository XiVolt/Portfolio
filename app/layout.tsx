import type { Metadata, Viewport } from "next"
import { headers } from "next/headers"
import { IBM_Plex_Mono, IBM_Plex_Sans, Instrument_Serif } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import { profile } from "@/lib/content"
import "./globals.css"

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

const description =
  "Étudiant en BUT Informatique et technicien réseau en alternance chez Orange, développeur indépendant (Voltura Code). Recherche une alternance en cybersécurité, Master ou cycle ingénieur, à partir de septembre 2027 dans la métropole lilloise."

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1013" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: "Tristan Bras · Alternance cybersécurité 2027",
    template: "%s · Tristan Bras",
  },
  description,
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "fr_FR",
    url: profile.site,
    siteName: profile.name,
    title: "Tristan Bras · Construire, relier, sécuriser.",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tristan Bras · Construire, relier, sécuriser.",
    description,
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.site,
  image: `${profile.site}${profile.photo}`,
  jobTitle: "Technicien service client (alternance), Orange",
  alumniOf: { "@type": "CollegeOrUniversity", name: "IUT de Lens" },
  address: { "@type": "PostalAddress", addressLocality: "Hénin-Beaumont", addressCountry: "FR" },
  sameAs: [profile.linkedin, profile.github, profile.voltura],
  knowsAbout: ["Réseaux IPv4/IPv6", "Linux", "Docker", "TypeScript", "React", "Next.js", "NestJS", "PostgreSQL", "Cybersécurité"],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = headers().get("x-nonce") ?? undefined

  return (
    <html lang="fr" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers nonce={nonce}>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
