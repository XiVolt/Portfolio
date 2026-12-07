"use client"

import { ArrowUpRight } from "lucide-react"
import { education, experience, pick } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "./section-heading"

export function Experience() {
  const { t, locale } = useI18n()
  const title =
    locale === "fr" ? "Le réseau le jour, le code depuis toujours." : "Networks by day, code all along."

  return (
    <section id="path" aria-labelledby="path-titre" className="page py-20 lg:py-28">
      <SectionHeading id="path" n={t.sections.path.n} label={t.sections.path.title} title={title} />

      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8 lg:col-start-4">
          <h3 className="label mb-2">{t.experience}</h3>
          <ol>
            {experience.map((job) => (
              <li key={job.role.fr} className="grid gap-2 border-b border-line py-7 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <div className="font-mono text-xs leading-6 text-muted">
                  <p>{pick(job.period, locale)}</p>
                  {job.current && (
                    <p className="mt-1 inline-flex items-center gap-1.5 text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {t.now}
                    </p>
                  )}
                </div>
                <div>
                  <h4 className="text-lg font-medium text-ink">{pick(job.role, locale)}</h4>
                  <p className="mt-0.5 text-sm text-muted">
                    {job.href ? (
                      <a href={job.href} className="link text-ink" rel="noopener noreferrer" target="_blank">
                        {job.org}
                        <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-ink">{job.org}</span>
                    )}
                    <span aria-hidden="true"> · </span>
                    {pick(job.place, locale)}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-[0.95rem] leading-relaxed text-ink/85">
                    {pick(job.points, locale).map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-line" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="label mb-2 mt-16">{t.education}</h3>
          <ol>
            {education.map((e) => (
              <li key={e.period} className="grid gap-2 border-b border-line py-6 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="font-mono text-xs leading-6 text-muted">{e.period}</p>
                <div>
                  <h4 className="text-lg font-medium text-ink">{pick(e.title, locale)}</h4>
                  <p className="mt-0.5 text-sm text-muted">{pick(e.org, locale)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
