import Section from './Section.tsx'
import { underControlUrl } from '../links.ts'

export default function FeaturedProjects() {
  return (
    <Section id="projects" title="Featured Projects">
      <p>Placeholder: 2 featured project cards (from 3-Projects.txt).</p>
      {/* Temporary: prototype v0.1, online for playtesting. */}
      <div className="rounded-lg border border-gray-300 p-4">
        <h3 className="text-lg font-bold">Under Control (Prototype v0.1)</h3>
        <p className="mt-1">
          My college robot could launch a ball, but it couldn’t tell where it landed. Can you keep
          it on target for 60 seconds?
        </p>
        <a
          href={underControlUrl}
          className="mt-3 inline-block rounded-md bg-gray-900 px-4 py-2 font-semibold text-white hover:bg-gray-700"
        >
          Play Prototype
        </a>
      </div>
    </Section>
  )
}
