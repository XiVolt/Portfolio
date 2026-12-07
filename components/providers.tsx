"use client"

import { ThemeProvider } from "next-themes"
import { I18nProvider } from "@/lib/i18n"

export function Providers({ children, nonce }: { children: React.ReactNode; nonce?: string }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange nonce={nonce}>
      <I18nProvider>{children}</I18nProvider>
    </ThemeProvider>
  )
}
