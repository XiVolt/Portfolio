"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { CommandMenu } from "./command-menu"
import { LangToggle, ThemeToggle } from "./theme-toggle"
import { useI18n } from "@/lib/i18n"

const links = ["stack", "path", "work", "about", "contact"] as const

export function SiteHeader() {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open ? "border-line bg-paper/85 backdrop-blur-md" : "border-transparent bg-paper"
      }`}
    >
      <a
        href="#contenu"
        className="sr-only left-4 top-3 z-50 rounded bg-ink px-3 py-2 text-sm text-paper focus:not-sr-only focus:absolute"
      >
        {t.skip}
      </a>
      <div className="page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-2 text-ink" aria-label="Tristan Bras, accueil">
          <span className="font-serif text-2xl leading-none">Tristan Bras</span>
        </Link>

        <nav aria-label="Principale" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm text-muted">
            {links.map((id) => (
              <li key={id}>
                <Link href={`/#${id}`} className="transition-colors hover:text-ink">
                  {t.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <CommandMenu />
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="menu-mobile" aria-label="Mobile" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="page py-3">
          {links.map((id) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-3 font-serif text-3xl text-ink"
              >
                <span className="font-mono text-xs text-muted">{t.sections[id].n}</span>
                {t.nav[id]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
