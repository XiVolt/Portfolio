"use client"

import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { pick, projects, term } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "./section-heading"

export function Work() {
  const { t, locale } = useI18n()
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const title =
    locale === "fr" ? "Ce que j'ai construit, et ce que j'en retiens." : "What I've built, and what I took from it."

  return (
    <section id="work" aria-labelledby="work-titre" className="page py-20 lg:py-28">
      <SectionHeading id="work" n={t.sections.work.n} label={t.sections.work.title} title={title} />

      <h3 className="label mb-2">{t.featured}</h3>
      <ol>
        {featured.map((p, i) => (
          <li key={p.slug} className="group relative grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-muted">
                {String(i + 1).padStart(2, "0")} <span aria-hidden="true">·</span> {pick(p.frame, locale)}{" "}
                <span aria-hidden="true">·</span> {pick(p.when, locale)}
              </p>
              <h4 className="mt-4 font-serif text-4xl leading-[1.05] sm:text-5xl">
                <Link href={`/projets/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
                  {pick(p.title, locale)}
                </Link>
              </h4>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink/85">{pick(p.summary, locale)}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.cols.stack}>
                {p.stack.map((s) => (
                  <li key={s} className="rounded border border-line px-2 py-1 font-mono text-xs">
                    {term(s, locale)}
                  </li>
                ))}
              </ul>
              <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink" aria-hidden="true">
                {t.readCase}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </p>
            </div>

            {p.angle && (
              <blockquote className="self-end border-l-2 border-accent pl-6 lg:col-span-4 lg:col-start-9">
                <p className="label text-accent">{pick(p.angle.title, locale)}</p>
                <p className="mt-3 text-pretty font-serif text-2xl leading-snug text-ink">{pick(p.angle.text, locale)}</p>
              </blockquote>
            )}
          </li>
        ))}
      </ol>

      <h3 className="label mb-4 mt-20">{t.index}</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-ink/70 font-mono text-[0.7rem] uppercase tracking-label text-muted">
              <th scope="col" className="w-28 py-3 pr-4 font-normal">{t.cols.when}</th>
              <th scope="col" className="py-3 pr-4 font-normal">{t.cols.project}</th>
              <th scope="col" className="hidden py-3 pr-4 font-normal md:table-cell">{t.cols.domain}</th>
              <th scope="col" className="hidden py-3 pr-4 font-normal lg:table-cell">{t.cols.stack}</th>
              <th scope="col" className="w-10 py-3 font-normal">
                <span className="sr-only">Lien</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rest.map((p) => {
              const href = p.page ? `/projets/${p.slug}` : p.repo?.href
              const external = !p.page && !!p.repo
              return (
                <tr key={p.slug} className="group relative border-b border-line align-top transition-colors hover:bg-surface">
                  <td className="py-4 pr-4 font-mono text-xs leading-6 text-muted">{pick(p.when, locale)}</td>
                  <td className="py-4 pr-4">
                    {href ? (
                      <Link
                        href={href}
                        className="font-medium text-ink after:absolute after:inset-0 group-hover:text-accent"
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {pick(p.title, locale)}
                      </Link>
                    ) : (
                      <span className="font-medium text-ink">{pick(p.title, locale)}</span>
                    )}
                    <p className="mt-1 max-w-md text-[0.85rem] leading-relaxed text-muted">{pick(p.summary, locale)}</p>
                  </td>
                  <td className="hidden py-4 pr-4 leading-6 text-ink/80 md:table-cell">{pick(p.domain, locale)}</td>
                  <td className="hidden py-4 pr-4 font-mono text-xs leading-6 text-muted lg:table-cell">
                    {p.stack.map((s) => term(s, locale)).join(", ")}
                  </td>
                  <td className="py-4 text-right">
                    {href &&
                      (external ? (
                        <ArrowUpRight className="ml-auto h-4 w-4 text-muted group-hover:text-accent" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="ml-auto h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                      ))}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
