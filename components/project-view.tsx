"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { getProject, pick, projects, term } from "@/lib/content"
import { useI18n } from "@/lib/i18n"

// Dimensions réelles des captures (évite les sauts de mise en page).
const sizes: Record<string, [number, number]> = {
  "/Lensymphony2.png": [1525, 904],
  "/Lensymphony.png": [1874, 953],
  "/Marathon.png": [1876, 952],
  "/bd.png": [521, 281],
  "/bomberman.png": [615, 675],
  "/echecs.png": [1485, 828],
  "/tri.png": [732, 687],
  "/biosymphonie.png": [1857, 952],
  "/Fracture.png": [1596, 924],
}

export function ProjectView({ slug }: { slug: string }) {
  const { t, locale } = useI18n()
  const p = getProject(slug)!
  const pages = projects.filter((x) => x.page)
  const next = pages[(pages.findIndex((x) => x.slug === slug) + 1) % pages.length]
  const [w, h] = p.image ? sizes[p.image] ?? [1200, 800] : [0, 0]
  const portrait = h > w

  const meta = [
    { k: t.project.context, v: pick(p.frame, locale) },
    { k: t.project.when, v: pick(p.when, locale) },
    { k: t.project.domain, v: pick(p.domain, locale) },
  ]

  return (
    <article className="page pb-16 pt-10 lg:pt-14">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t.project.back}
      </Link>

      <header className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <h1 className="text-balance font-serif text-[clamp(2.8rem,7vw,6rem)] leading-[0.98] tracking-[-0.015em]">
            {pick(p.title, locale)}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-xl leading-relaxed text-ink/85">{pick(p.summary, locale)}</p>
        </div>
        <dl className="self-end border-t border-line text-sm lg:col-span-3 lg:col-start-10">
          {meta.map((m) => (
            <div key={m.k} className="grid grid-cols-[6rem_1fr] gap-3 border-b border-line py-3">
              <dt className="label leading-5">{m.k}</dt>
              <dd className="text-ink">{m.v}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[6rem_1fr] gap-3 border-b border-line py-3">
            <dt className="label leading-5">{t.project.stack}</dt>
            <dd className="font-mono text-xs leading-5 text-ink">{p.stack.map((s) => term(s, locale)).join(", ")}</dd>
          </div>
          {p.repo && (
            <div className="py-4">
              <a
                href={p.repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ink underline decoration-accent underline-offset-4"
              >
                {t.viewSource} · {p.repo.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </dl>
      </header>

      <div className="mt-20 grid gap-14 border-t border-line pt-12 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-14 lg:col-span-7">
          {p.body && (
            <section aria-labelledby="overview">
              <h2 id="overview" className="label">
                {t.project.overview}
              </h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-ink/90">{pick(p.body, locale)}</p>
            </section>
          )}

          {p.highlights && (
            <section aria-labelledby="highlights">
              <h2 id="highlights" className="label">
                {t.project.highlights}
              </h2>
              <ul className="mt-4 border-t border-line">
                {pick(p.highlights, locale).map((h) => (
                  <li key={h} className="flex gap-4 border-b border-line py-3.5 text-[1.02rem] leading-relaxed">
                    <span className="mt-[0.75em] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {p.excerpt && (
            <section aria-labelledby="excerpt">
              <h2 id="excerpt" className="label">
                {t.project.excerpt}
              </h2>
              <figure className="mt-4 overflow-hidden rounded-lg border border-line bg-surface">
                <figcaption className="border-b border-line px-4 py-2.5 font-mono text-xs text-muted">{p.excerpt.file}</figcaption>
                <pre className="overflow-x-auto p-4 font-mono text-[0.8rem] leading-relaxed text-ink" tabIndex={0}>
                  <code>{p.excerpt.code}</code>
                </pre>
              </figure>
            </section>
          )}
        </div>

        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          {p.angle && (
            <blockquote className="border-l-2 border-accent pl-6">
              <p className="label text-accent">{pick(p.angle.title, locale)}</p>
              <p className="mt-3 text-pretty font-serif text-2xl leading-snug">{pick(p.angle.text, locale)}</p>
            </blockquote>
          )}
          {p.image && (
            <figure className={portrait ? "max-w-xs" : ""}>
              <Image
                src={p.image}
                alt={p.imageAlt ? pick(p.imageAlt, locale) : ""}
                width={w}
                height={h}
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="w-full rounded-lg border border-line"
              />
            </figure>
          )}
        </aside>
      </div>

      <nav aria-label={t.project.next} className="mt-24 border-t border-line pt-8">
        <Link href={`/projets/${next.slug}`} className="group flex items-end justify-between gap-6">
          <span>
            <span className="label">{t.project.next}</span>
            <span className="mt-2 block font-serif text-3xl transition-colors group-hover:text-accent sm:text-5xl">
              {pick(next.title, locale)}
            </span>
          </span>
          <ArrowRight className="mb-2 h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  )
}
