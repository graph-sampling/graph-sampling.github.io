import Image from 'next/image'
import { GithubIcon } from '@/components/github-icon'
import icon from '@/app/icon.png'
import { links } from '@/lib/site'

const nav = [
  { href: '#samplers', label: 'Samplers' },
  { href: '#benchmarks', label: 'Benchmarks' },
  { href: '#extend', label: 'Extend' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#top" className="flex items-center gap-3">
          <Image src={icon} alt="" width={28} height={28} className="rounded-sm" />
          <span className="font-medium tracking-tight">distributed-sampling</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={links.github}
          className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary"
        >
          <GithubIcon className="size-4" />
          <span>GitHub</span>
        </a>
      </div>
    </header>
  )
}
