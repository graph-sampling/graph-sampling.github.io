import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { QuickStart } from '@/components/quick-start'
import { Samplers } from '@/components/samplers'
import { Benchmarks } from '@/components/benchmarks'
import { Extend } from '@/components/extend'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <QuickStart />
        <Samplers />
        <Benchmarks />
        <Extend />
      </main>
      <SiteFooter />
    </>
  )
}
