"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { pick, profile, voltura } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "./section-heading"

export function Voltura() {
  const { t, locale } = useI18n()
  const title = locale === "fr" ? "Voltura Code, mon entreprise." : "Voltura Code, my business."

  return (
    <section id="voltura" aria-labelledby="voltura-titre" className="page py-20 lg:py-28">
      <SectionHeading id="voltura" n={t.sections.voltura.n} label={t.sections.voltura.title} title={title} />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <div className="grid h-28 w-28 place-items-center overflow-hidden rounded-2xl border border-line bg-white">
            <Image src="/Voltura.png" alt="Logo Voltura Code" width={112} height={112} className="scale-125" />
          </div>
          <p className="label mt-5">{pick(voltura.since, locale)}</p>
        </div>

        <div className="lg:col-span-6">
          <p className="text-pretty text-xl leading-relaxed text-ink/90">{pick(voltura.text, locale)}</p>
          <a
            href={profile.voltura}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 font-mono text-sm text-ink underline decoration-accent decoration-1 underline-offset-4"
          >
            volturacode.fr
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <dl className="self-start border-t border-line lg:col-span-3">
          {voltura.facts.map((f) => (
            <div key={f.k.fr} className="border-b border-line py-3.5">
              <dt className="label">{pick(f.k, locale)}</dt>
              <dd className="mt-1 text-sm text-ink">{pick(f.v, locale)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
