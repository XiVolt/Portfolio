import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Stack } from "@/components/stack"
import { Experience } from "@/components/experience"
import { Voltura } from "@/components/voltura"
import { Work } from "@/components/work"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero />
        <Stack />
        <Experience />
        <Voltura />
        <Work />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
