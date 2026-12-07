import type { ReactNode } from "react"

export function SectionHeading({
  n,
  label,
  title,
  intro,
  id,
}: {
  n: string
  label: string
  title: ReactNode
  intro?: ReactNode
  id: string
}) {
  return (
    <div className="mb-12 grid gap-6 border-t border-line pt-6 md:mb-16 lg:grid-cols-12">
      <p className="label lg:col-span-3">
        <span className="text-accent">{n}</span> <span aria-hidden="true">/</span> {label}
      </p>
      <div className="lg:col-span-9">
        <h2 id={`${id}-titre`} className="max-w-3xl text-balance font-serif text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
          {title}
        </h2>
        {intro && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </div>
  )
}
