'use client'

import { useState } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { families, samplers, type Family } from '@/lib/site'
import { cn } from '@/lib/utils'

type Filter = Family | 'All'

export function Samplers() {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = filter === 'All' ? samplers : samplers.filter((s) => s.family === filter)
  const active = families.find((f) => f.id === filter)

  return (
    <section id="samplers" className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20">
        <SectionHeading
          eyebrow="14 samplers · 4 families"
          title="Pick a strategy. Keep the interface."
          description="Every method sits behind the same sample_graph call — switch strategies by changing a single string."
        />

        <div className="flex flex-col gap-3">
          <div role="group" aria-label="Filter by family" className="flex flex-wrap gap-2">
            {(['All', ...families.map((f) => f.id)] as Filter[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                aria-pressed={filter === id}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm transition-colors',
                  filter === id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:border-primary hover:text-foreground',
                )}
              >
                {id === 'All' ? 'All' : families.find((f) => f.id === id)?.label}
              </button>
            ))}
          </div>
          <p className="h-5 text-sm text-muted-foreground" aria-live="polite">
            {active?.description}
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => (
            <li
              key={s.id}
              className="flex flex-col gap-4 rounded-lg border bg-card p-6 transition-colors hover:border-primary/50"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-medium">{s.name}</h3>
                <span className="shrink-0 rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
                  {s.family}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
