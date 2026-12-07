import Link from "next/link"

export default function NotFound() {
  return (
    <main id="contenu" className="page flex min-h-[80vh] flex-col justify-center py-24">
      <p className="label">
        <span className="text-accent">404</span> / Introuvable · Not found
      </p>
      <h1 className="mt-6 font-serif text-[clamp(3rem,9vw,7rem)] leading-[0.95]">
        Cette page n&apos;existe pas.
      </h1>
      <p className="mt-6 max-w-lg text-lg text-muted">
        Le lien est peut-être ancien : le site a été entièrement refait. This link may be outdated.
      </p>
      <p className="mt-10">
        <Link href="/" className="btn-primary">
          Retour à l&apos;accueil · Home
        </Link>
      </p>
    </main>
  )
}
