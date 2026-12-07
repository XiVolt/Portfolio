"use client"

import Image from "next/image"
import { about, pick, profile } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "./section-heading"

export function About() {
  const { t, locale } = useI18n()
  const title = locale === "fr" ? "Comprendre avant de protéger." : "Understand before you protect."

  return (
    <section id="about" aria-labelledby="about-titre" className="page py-20 lg:py-28">
      <SectionHeading id="about" n={t.sections.about.n} label={t.sections.about.title} title={title} />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <Image
            src={profile.photo}
            alt={locale === "fr" ? "Portrait de Tristan Bras" : "Portrait of Tristan Bras"}
            width={360}
            height={360}
            className="h-40 w-40 rounded-full object-cover grayscale-[15%] sm:h-48 sm:w-48"
          />
        </div>

        <div className="space-y-5 text-pretty text-lg leading-relaxed text-ink/90 lg:col-span-5">
          {pick(about.text, locale).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <dl className="self-start border-t border-line text-sm lg:col-span-3 lg:col-start-10">
          <div className="border-b border-line py-4">
            <dt className="label">{t.languages}</dt>
            {about.languages.map((l) => (
              <dd key={l.k.fr} className="mt-1.5 flex justify-between gap-4 text-ink">
                <span>{pick(l.k, locale)}</span>
                <span className="text-muted">{pick(l.v, locale)}</span>
              </dd>
            ))}
          </div>
          <div className="border-b border-line py-4">
            <dt className="label">{t.interests}</dt>
            {pick(about.interests, locale).map((i) => (
              <dd key={i} className="mt-1.5 text-ink">
                {i}
              </dd>
            ))}
          </div>
          <div className="border-b border-line py-4">
            <dt className="label">{locale === "fr" ? "Mobilité" : "Mobility"}</dt>
            <dd className="mt-1.5 text-ink">
              {profile.city} · {pick(about.extra, locale)}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
