"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useI18n } from "@/lib/i18n"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useI18n()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:text-ink"
      aria-label={t.theme}
      title={t.theme}
    >
      <Sun className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
      <Moon className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
    </button>
  )
}

export function LangToggle() {
  const { t, toggleLocale } = useI18n()
  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="grid h-10 min-w-10 place-items-center rounded-full px-2 font-mono text-xs text-muted transition-colors hover:text-ink"
      aria-label={t.lang}
      title={t.lang}
    >
      {t.langShort}
    </button>
  )
}
