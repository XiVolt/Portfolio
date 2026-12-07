"use client"

import Link from "next/link"
import { profile } from "@/lib/content"
import { useI18n } from "@/lib/i18n"

export function SiteFooter() {
  const { t } = useI18n()

  return (
    <footer className="mt-10 border-t border-line">
      <div className="page grid gap-6 py-10 text-sm text-muted md:grid-cols-12">
        <p className="md:col-span-3">
          © 2026 {profile.name}
          <br />
          {t.footer.built}
        </p>
        <p className="max-w-md md:col-span-6">
          <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent" aria-hidden="true" />
          {t.footer.security}{" "}
          <Link href="/projets/portfolio" className="link text-ink">
            {t.footer.securityLink}
          </Link>
        </p>
        <ul className="flex gap-5 md:col-span-3 md:justify-end">
          <li>
            <a href="https://github.com/XiVolt/Portfolio" className="link" target="_blank" rel="noopener noreferrer">
              {t.footer.source}
            </a>
          </li>
          <li>
            <a href="/.well-known/security.txt" className="link font-mono text-xs">
              security.txt
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
