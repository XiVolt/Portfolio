import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProjectView } from "@/components/project-view"
import { getProject } from "@/lib/content"

// Rendu à la demande : chaque réponse reçoit son propre nonce CSP (voir middleware.ts).
export const dynamic = "force-dynamic"

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug)
  if (!p) return {}
  return {
    title: p.title.fr,
    description: p.summary.fr,
    alternates: { canonical: `/projets/${p.slug}` },
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug)
  if (!project || !project.page) notFound()

  return (
    <>
      <SiteHeader />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <ProjectView slug={project.slug} />
      </main>
      <SiteFooter />
    </>
  )
}
