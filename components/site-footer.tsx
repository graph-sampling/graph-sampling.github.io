import { links } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl leading-relaxed">
          Released under the Apache 2.0 License.
        </p>
        <nav aria-label="Footer" className="flex gap-6">
          <a href={links.github} className="hover:text-foreground">GitHub</a>
          <a href={links.pypi} className="hover:text-foreground">PyPI</a>
          <a href={links.graphframes} className="hover:text-foreground">GraphFrames</a>
        </nav>
      </div>
    </footer>
  )
}
