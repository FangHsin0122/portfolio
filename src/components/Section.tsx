import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

// Shared layout for every page section: same width, padding, and heading style.
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-4xl px-6 py-12">
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  )
}
