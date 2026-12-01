import { ArrowRight } from 'lucide-react'
import { GlowingLogo } from '@/components/glowing-logo'
import { CopyButton } from '@/components/code-block'
import { links } from '@/lib/site'

const install = 'pip install graph-distributed-sampling'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-24">
        <div className="flex min-w-0 flex-col gap-8">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            Apache Spark Edition
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            Distributed graph sampling, one function call away.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Graph sampling methods built natively on Apache Spark GraphFrames. Select existing
            strategies or plug in your own without touching the core.
          </p>

          <div className="flex max-w-md items-center gap-2 rounded-lg border bg-card py-1 pr-1 pl-4">
            <span aria-hidden className="font-mono text-sm text-primary">
              $
            </span>
            <code className="min-w-0 flex-1 truncate font-mono text-sm">{install}</code>
            <CopyButton value={install} />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#quick-start"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get started
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={links.github}
              className="inline-flex items-center gap-2 rounded-md border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              View on GitHub
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="[mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_78%)]">
            <GlowingLogo />
          </div>
        </div>
      </div>
    </section>
  )
}
