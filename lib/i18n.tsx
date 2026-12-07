"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import type { Locale } from "./content"

const ui = {
  fr: {
    skip: "Aller au contenu",
    nav: { stack: "Compétences", path: "Parcours", work: "Projets", about: "À propos", contact: "Contact" },
    menu: "Menu",
    close: "Fermer",
    search: "Rechercher",
    searchPlaceholder: "Aller à une section, copier mon e-mail…",
    noResult: "Aucun résultat.",
    groups: { go: "Naviguer", act: "Actions", projects: "Projets", links: "Liens" },
    theme: "Changer de thème",
    themeLight: "Thème clair",
    themeDark: "Thème sombre",
    lang: "Switch to English",
    langShort: "EN",
    downloadCv: "Télécharger le CV",
    contactMe: "Me contacter",
    copyEmail: "Copier l'e-mail",
    copied: "E-mail copié",
    available: "Disponible",
    sections: {
      stack: { n: "01", title: "Compétences" },
      path: { n: "02", title: "Parcours" },
      voltura: { n: "03", title: "Entreprise" },
      work: { n: "04", title: "Projets" },
      about: { n: "05", title: "À propos" },
      contact: { n: "06", title: "Contact" },
    },
    layer: "Couche",
    proof: "Mis en pratique",
    where: "Où",
    experience: "Expérience",
    education: "Formation",
    now: "En cours",
    featured: "Études de cas",
    index: "Index des projets",
    cols: { when: "Quand", project: "Projet", domain: "Domaine", stack: "Stack" },
    readCase: "Lire l'étude de cas",
    viewSource: "Code source",
    languages: "Langues",
    interests: "Centres d'intérêt",
    contactTitle: ["Parlons de", "septembre 2027", "."],
    contactLead:
      "Vous recrutez un alternant en cybersécurité pour un Master ou un cycle ingénieur ? Écrivez-moi, je serai ravi d'en parler.",
    form: {
      title: "Écrire un message",
      name: "Nom",
      email: "E-mail",
      company: "Entreprise ou école",
      optional: "facultatif",
      message: "Message",
      send: "Envoyer",
      sending: "Envoi…",
      ok: "Message envoyé. Merci, je vous réponds rapidement.",
      error: "L'envoi a échoué. Écrivez-moi directement à l'adresse ci-dessus.",
    },
    phone: "Téléphone",
    footer: {
      built: "Conçu et développé par Tristan Bras.",
      security: "Ce site applique ce que je défends : CSP avec nonce, HSTS, aucun script tiers, aucun cookie.",
      securityLink: "Voir comment",
      source: "Code source",
    },
    project: {
      back: "Tous les projets",
      context: "Cadre",
      when: "Quand",
      domain: "Domaine",
      stack: "Stack",
      overview: "Le projet",
      highlights: "Ce que j'ai fait",
      excerpt: "Extrait",
      next: "Projet suivant",
      notFound: "Ce projet n'existe pas.",
    },
  },
  en: {
    skip: "Skip to content",
    nav: { stack: "Skills", path: "Experience", work: "Work", about: "About", contact: "Contact" },
    menu: "Menu",
    close: "Close",
    search: "Search",
    searchPlaceholder: "Jump to a section, copy my email…",
    noResult: "No results.",
    groups: { go: "Navigate", act: "Actions", projects: "Projects", links: "Links" },
    theme: "Toggle theme",
    themeLight: "Light theme",
    themeDark: "Dark theme",
    lang: "Passer en français",
    langShort: "FR",
    downloadCv: "Download CV",
    contactMe: "Get in touch",
    copyEmail: "Copy email",
    copied: "Email copied",
    available: "Available",
    sections: {
      stack: { n: "01", title: "Skills" },
      path: { n: "02", title: "Experience" },
      voltura: { n: "03", title: "Business" },
      work: { n: "04", title: "Work" },
      about: { n: "05", title: "About" },
      contact: { n: "06", title: "Contact" },
    },
    layer: "Layer",
    proof: "In practice",
    where: "Where",
    experience: "Experience",
    education: "Education",
    now: "Current",
    featured: "Case studies",
    index: "Project index",
    cols: { when: "When", project: "Project", domain: "Domain", stack: "Stack" },
    readCase: "Read the case study",
    viewSource: "Source code",
    languages: "Languages",
    interests: "Interests",
    contactTitle: ["Let's talk about", "September 2027", "."],
    contactLead:
      "Hiring a cybersecurity apprentice for a Master's or engineering programme? Drop me a line, I'd be glad to talk.",
    form: {
      title: "Send a message",
      name: "Name",
      email: "Email",
      company: "Company or school",
      optional: "optional",
      message: "Message",
      send: "Send",
      sending: "Sending…",
      ok: "Message sent. Thank you, I'll get back to you soon.",
      error: "Sending failed. Please email me directly at the address above.",
    },
    phone: "Phone",
    footer: {
      built: "Designed and built by Tristan Bras.",
      security: "This site practises what I preach: nonce-based CSP, HSTS, no third-party scripts, no cookies.",
      securityLink: "See how",
      source: "Source code",
    },
    project: {
      back: "All projects",
      context: "Context",
      when: "When",
      domain: "Domain",
      stack: "Stack",
      overview: "The project",
      highlights: "What I did",
      excerpt: "Excerpt",
      next: "Next project",
      notFound: "This project doesn't exist.",
    },
  },
} as const

export type UI = (typeof ui)["fr"]

type Ctx = { locale: Locale; t: UI; setLocale: (l: Locale) => void; toggleLocale: () => void }

const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr")

  useEffect(() => {
    const saved = window.localStorage.getItem("locale")
    if (saved === "fr" || saved === "en") setLocaleState(saved)
    else if (!navigator.language.toLowerCase().startsWith("fr")) setLocaleState("en")
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    window.localStorage.setItem("locale", l)
  }, [])

  const toggleLocale = useCallback(() => setLocale(locale === "fr" ? "en" : "fr"), [locale, setLocale])

  return (
    <I18nContext.Provider value={{ locale, t: ui[locale] as UI, setLocale, toggleLocale }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider")
  return ctx
}
