'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Row = { label: string; value: number }

export function SpeedupCard({
  title,
  note,
  rows,
  max,
  mono,
  visibleCount,
  intervalMs = 2800,
}: {
  title: string
  note: string
  rows: Row[]
  max: number
  mono?: boolean
  visibleCount?: number
  intervalMs?: number
}) {
  const rotates = visibleCount !== undefined && visibleCount < rows.length
  const [offset, setOffset] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!rotates || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setOffset((o) => (o + 1) % rows.length), intervalMs)
    return () => clearInterval(id)
  }, [rotates, paused, rows.length, intervalMs])

  const shown = rotates
    ? Array.from({ length: visibleCount }, (_, i) => rows[(offset + i) % rows.length])
    : rows

  return (
    <div
      className="flex flex-col gap-6 rounded-lg border bg-card p-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>
      </div>
      <ul className="flex flex-col gap-3.5" aria-live={rotates ? 'off' : undefined}>
        {shown.map((r, i) => (
          <li
            key={rotates ? `${offset}-${r.label}` : r.label}
            className={cn(
              'flex flex-col gap-1.5',
              rotates && 'animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500',
            )}
            style={rotates ? { animationDelay: `${i * 80}ms` } : undefined}
          >
            <div className="flex items-baseline justify-between text-sm">
              <span className={mono ? 'font-mono' : undefined}>{r.label}</span>
              <span className="font-mono text-primary">{r.value.toFixed(1)}×</span>
            </div>
            <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(r.value / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      {rotates && (
        <div aria-hidden className="mt-auto flex gap-1.5">
          {rows.map((r, i) => (
            <span
              key={r.label}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors duration-500',
                (i - offset + rows.length) % rows.length < visibleCount ? 'bg-primary' : 'bg-border',
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}
