"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, Check, Copy, FileDown } from "lucide-react"
import { profile } from "@/lib/content"
import { useI18n } from "@/lib/i18n"

const FORMSPREE = "https://formspree.io/f/xovwkvdp"

export function Contact() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle")
  const [before, word, after] = t.contactTitle

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* presse-papiers indisponible : le lien mailto reste utilisable */
    }
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setState("sending")
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setState("ok")
    } catch {
      setState("error")
    }
  }

  const field =
    "mt-2 w-full rounded-md border border-line bg-paper px-3.5 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-0"

  const links = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
    { label: "Voltura Code", href: profile.voltura },
  ]

  return (
    <section id="contact" aria-labelledby="contact-titre" className="page py-20 lg:py-28">
      <div className="grid gap-6 border-t border-line pt-6 lg:grid-cols-12">
        <p className="label lg:col-span-3">
          <span className="text-accent">{t.sections.contact.n}</span> <span aria-hidden="true">/</span>{" "}
          {t.sections.contact.title}
        </p>
        <div className="lg:col-span-9">
          <h2 id="contact-titre" className="font-serif text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.95] tracking-[-0.015em]">
            {before} <em className="text-accent">{word}</em>
            {after}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.contactLead}</p>
        </div>
      </div>

      <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:col-start-4">
          <p className="label">E-mail</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="link break-all text-2xl text-ink sm:text-[1.7rem]">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? t.copied : t.copyEmail}
            </button>
            <span className="sr-only" role="status">
              {copied ? t.copied : ""}
            </span>
          </div>

          <p className="label mt-10">{t.phone}</p>
          <a href={`tel:${profile.phoneHref}`} className="link mt-2 inline-block text-xl text-ink">
            {profile.phone}
          </a>

          <ul className="mt-10 border-t border-line">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-ink"
                >
                  {l.label}
                  <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-accent" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li className="border-b border-line">
              <a href={profile.cv} download className="group flex items-center justify-between py-4 text-ink">
                {t.downloadCv} <span className="sr-only">(PDF)</span>
                <FileDown className="h-4 w-4 text-muted transition-colors group-hover:text-accent" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={submit} className="lg:col-span-4 lg:col-start-9" aria-labelledby="form-titre">
          <h3 id="form-titre" className="label">
            {t.form.title}
          </h3>
          <div className="mt-4 space-y-5">
            <div>
              <label htmlFor="f-name" className="text-sm text-ink">
                {t.form.name}
              </label>
              <input id="f-name" name="name" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="f-email" className="text-sm text-ink">
                {t.form.email}
              </label>
              <input id="f-email" name="email" type="email" required autoComplete="email" className={field} />
            </div>
            <div>
              <label htmlFor="f-company" className="text-sm text-ink">
                {t.form.company} <span className="text-muted">({t.form.optional})</span>
              </label>
              <input id="f-company" name="company" autoComplete="organization" className={field} />
            </div>
            <div>
              <label htmlFor="f-message" className="text-sm text-ink">
                {t.form.message}
              </label>
              <textarea id="f-message" name="message" required rows={5} className={`${field} resize-y`} />
            </div>
            {/* Champ piège anti-spam (Formspree) : invisible pour les humains */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="f-gotcha">Ne pas remplir</label>
              <input id="f-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" disabled={state === "sending"} className="btn-primary w-full disabled:opacity-60">
              {state === "sending" ? t.form.sending : t.form.send}
            </button>
            <p role="status" aria-live="polite" className={`text-sm ${state === "error" ? "text-accent" : "text-ink"}`}>
              {state === "ok" && t.form.ok}
              {state === "error" && t.form.error}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
