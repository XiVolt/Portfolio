"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import * as Dialog from "@radix-ui/react-dialog"
import { Command } from "cmdk"
import { useTheme } from "next-themes"
import { ArrowUpRight, Copy, CornerDownLeft, FileDown, Hash, Languages, Search, SunMoon } from "lucide-react"
import { pick, profile, projects } from "@/lib/content"
import { useI18n } from "@/lib/i18n"

const sectionIds = ["stack", "path", "voltura", "work", "about", "contact"] as const

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const [isMac, setIsMac] = useState(false)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { t, locale, toggleLocale } = useI18n()

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform))
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const run = useCallback((fn: () => void) => {
    setOpen(false)
    fn()
  }, [])

  const go = (hash: string) => router.push(`/#${hash}`)

  const item =
    "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm text-ink aria-selected:bg-ink/[0.06] dark:aria-selected:bg-ink/10"
  const heading =
    "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.68rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-label [&_[cmdk-group-heading]]:text-muted"

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-sm text-muted transition-colors hover:border-ink hover:text-ink"
          aria-label={t.search}
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <kbd className="hidden font-mono text-[0.7rem] sm:inline" aria-hidden="true">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-paper/70 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed left-1/2 top-[12vh] z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/10"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">{t.search}</Dialog.Title>
          <Command label={t.search} loop>
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <Command.Input
                placeholder={t.searchPlaceholder}
                className="h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
              />
            </div>
            <Command.List className={`max-h-[60vh] overflow-y-auto p-2 ${heading}`}>
              <Command.Empty className="px-3 py-8 text-center text-sm text-muted">{t.noResult}</Command.Empty>

              <Command.Group heading={t.groups.go}>
                {sectionIds.map((id) => (
                  <Command.Item key={id} value={`${t.sections[id].title} ${id}`} onSelect={() => run(() => go(id))} className={item}>
                    <Hash className="h-4 w-4 text-muted" aria-hidden="true" />
                    <span className="font-mono text-xs text-muted">{t.sections[id].n}</span>
                    {t.sections[id].title}
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading={t.groups.act}>
                <Command.Item
                  value={`${t.copyEmail} email mail`}
                  onSelect={() => run(() => navigator.clipboard?.writeText(profile.email))}
                  className={item}
                >
                  <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                  {t.copyEmail}
                  <span className="ml-auto font-mono text-xs text-muted">{profile.email}</span>
                </Command.Item>
                <Command.Item
                  value={`${t.downloadCv} cv pdf resume`}
                  onSelect={() => run(() => window.open(profile.cv, "_blank", "noopener"))}
                  className={item}
                >
                  <FileDown className="h-4 w-4 text-muted" aria-hidden="true" />
                  {t.downloadCv}
                </Command.Item>
                <Command.Item
                  value={`${t.theme} theme dark light`}
                  onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
                  className={item}
                >
                  <SunMoon className="h-4 w-4 text-muted" aria-hidden="true" />
                  {resolvedTheme === "dark" ? t.themeLight : t.themeDark}
                </Command.Item>
                <Command.Item value={`${t.lang} language langue`} onSelect={() => run(toggleLocale)} className={item}>
                  <Languages className="h-4 w-4 text-muted" aria-hidden="true" />
                  {t.lang}
                </Command.Item>
              </Command.Group>

              <Command.Group heading={t.groups.projects}>
                {projects
                  .filter((p) => p.page)
                  .map((p) => (
                    <Command.Item
                      key={p.slug}
                      value={`${pick(p.title, locale)} ${p.stack.join(" ")}`}
                      onSelect={() => run(() => router.push(`/projets/${p.slug}`))}
                      className={item}
                    >
                      <CornerDownLeft className="h-4 w-4 text-muted" aria-hidden="true" />
                      {pick(p.title, locale)}
                      <span className="ml-auto hidden font-mono text-xs text-muted sm:inline">{pick(p.when, locale)}</span>
                    </Command.Item>
                  ))}
              </Command.Group>

              <Command.Group heading={t.groups.links}>
                {[
                  { label: "GitHub", href: profile.github },
                  { label: "LinkedIn", href: profile.linkedin },
                  { label: "Voltura Code", href: profile.voltura },
                ].map((l) => (
                  <Command.Item
                    key={l.label}
                    value={l.label}
                    onSelect={() => run(() => window.open(l.href, "_blank", "noopener,noreferrer"))}
                    className={item}
                  >
                    <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                    {l.label}
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
