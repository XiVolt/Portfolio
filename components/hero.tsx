"use client"

import Link from "next/link"
import { ArrowDown, FileDown } from "lucide-react"
import { hero, pick, profile } from "@/lib/content"
import { useI18n } from "@/lib/i18n"

export function Hero() {
  const { t, locale } = useI18n()
  const [before, word, after] = pick(hero.title, locale)

  return (
    <section aria-labelledby="hero-titre" className="page pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
      <p className="mb-10 inline-flex items-start gap-2.5 rounded-2xl border sm:items-center sm:rounded-full border-line py-1.5 pl-3 pr-4 text-sm text-muted">
        <span className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-accent sm:mt-0" aria-hidden="true" />
        <span>
          <span className="sr-only">{t.available} : </span>
          {pick(hero.status, locale)}
        </span>
      </p>

      <h1
        id="hero-titre"
        className="font-serif text-[clamp(3.4rem,10.5vw,9.5rem)] leading-[0.92] tracking-[-0.02em] text-ink"
      >
        {before}
        <br />
        <em className="text-accent">{word}</em>
        {after}
      </h1>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink/85 sm:text-xl">{pick(hero.lead, locale)}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={profile.cv} className="btn-primary" download>
              <FileDown className="h-4 w-4" aria-hidden="true" />
              {t.downloadCv}
              <span className="sr-only">(PDF)</span>
            </a>
            <Link href="/#contact" className="btn-ghost">
              {t.contactMe}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="lg:col-span-5 lg:col-start-8">
          <div className="overflow-hidden rounded-lg border border-line bg-surface">
            <figcaption className="flex items-center gap-2 border-b border-line px-4 py-2.5 font-mono text-xs text-muted">
              <span aria-hidden="true" className="text-accent">
                $
              </span>
              whois tristan-bras
            </figcaption>
            <dl className="divide-y divide-line font-mono text-[0.8rem] leading-relaxed">
              {hero.record.map((row) => (
                <div key={row.k.fr} className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5">
                  <dt className="text-muted">{pick(row.k, locale)}</dt>
                  <dd className="text-ink">{pick(row.v, locale)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </figure>
      </div>
    </section>
  )
}
