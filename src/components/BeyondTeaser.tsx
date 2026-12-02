import Section from './Section.tsx'
import { beyondUrl } from '../links.ts'

export default function BeyondTeaser() {
  return (
    <Section id="beyond-teaser" title="Beyond Engineering">
      <p>Placeholder: one or two lines about life outside work.</p>
      <p>
        <a href={beyondUrl} className="underline">
          See more →
        </a>
      </p>
    </Section>
  )
}
