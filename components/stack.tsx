"use client"

import { ShieldCheck } from "lucide-react"
import { pick, stack, term } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "./section-heading"

export function Stack() {
  const { t, locale } = useI18n()

  return (
    <section id="stack" aria-labelledby="stack-titre" className="page py-20 lg:py-28">
      <SectionHeading
        id="stack"
        n={t.sections.stack.n}
        label={t.sections.stack.title}
        title={pick(stack.title, locale)}
        intro={pick(stack.intro, locale)}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_7.5rem]">
        {/* Bande transversale : la sécurité traverse toutes les couches */}
        <aside
          aria-label={pick(stack.security, locale)}
          className="hatch order-first flex items-center gap-4 rounded-lg border border-accent/40 px-5 py-4 lg:order-last lg:flex-col lg:justify-between lg:px-0 lg:py-6"
        >
          <ShieldCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
          <p className="bg-paper px-1 font-serif text-3xl italic text-accent lg:rotate-180 lg:px-0 lg:py-2 lg:text-4xl lg:[writing-mode:vertical-rl]">
            {pick(stack.security, locale)}
          </p>
          <p className="ml-auto max-w-[14rem] bg-paper px-1 text-right font-mono text-[0.7rem] uppercase leading-relaxed tracking-label text-ink/80 lg:ml-0 lg:rotate-180 lg:px-0 lg:py-2 lg:text-left lg:[writing-mode:vertical-rl]">
            {pick(stack.securityNote, locale)}
          </p>
        </aside>

        <ol className="overflow-hidden rounded-lg border border-line">
          {stack.layers.map((layer) => (
            <li
              key={layer.id}
              className="grid gap-x-8 gap-y-4 border-b border-line bg-paper px-5 py-6 transition-colors last:border-b-0 hover:bg-surface sm:px-6 md:grid-cols-[9rem_1fr_1fr] lg:py-7"
            >
              <div className="flex items-baseline gap-3 md:block">
                <p className="font-mono text-xs text-muted">
                  <span className="sr-only">{t.layer} </span>
                  {layer.n}
                </p>
                <h3 className="font-serif text-3xl leading-none md:mt-2">{pick(layer.name, locale)}</h3>
              </div>

              <ul className="flex flex-wrap content-start gap-1.5" aria-label={pick(layer.name, locale)}>
                {layer.skills.map((s) => (
                  <li key={s} className="rounded border border-line px-2 py-1 font-mono text-xs text-ink">
                    {term(s, locale)}
                  </li>
                ))}
              </ul>

              <div className="text-sm leading-relaxed">
                <p className="sr-only">{t.proof}</p>
                <ul className="space-y-1.5 text-ink/85">
                  {pick(layer.proof, locale).map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-label text-muted">
                  <span className="sr-only">{t.where} : </span>
                  {pick(layer.where, locale)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
