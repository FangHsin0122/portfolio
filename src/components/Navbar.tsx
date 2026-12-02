import { beyondUrl, homeUrl } from '../links.ts'

// Phone menu (☰) comes later; for now the links just wrap on small screens.
export default function Navbar() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-4">
        <a href={homeUrl} className="mr-auto font-bold">
          Cindy Li
        </a>
        <a href={`${homeUrl}#about`}>About</a>
        <a href={`${homeUrl}#projects`}>Projects</a>
        <a href={`${homeUrl}#timeline`}>Timeline</a>
        <a href={beyondUrl}>Beyond</a>
      </nav>
    </header>
  )
}
