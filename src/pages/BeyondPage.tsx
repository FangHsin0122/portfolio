import Navbar from '../components/Navbar.tsx'
import Section from '../components/Section.tsx'
import Footer from '../components/Footer.tsx'
import { homeUrl } from '../links.ts'

export default function BeyondPage() {
  return (
    <>
      <Navbar />
      <main>
        <Section id="beyond" title="What My Resume Doesn't Tell You">
          <p>Placeholder: headline about who I am outside of work.</p>
          <p>Placeholder: 3–4 themes with photos (from 2-Beyond.txt).</p>
          <p>
            <a href={homeUrl} className="underline">
              ← Back to home
            </a>
          </p>
        </Section>
      </main>
      <Footer />
    </>
  )
}
