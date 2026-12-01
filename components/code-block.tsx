'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(value)
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      }}
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-border hover:text-foreground',
        className,
      )}
      aria-label={copied ? 'Copied' : 'Copy to clipboard'}
    >
      {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
    </button>
  )
}

export function CodeBlock({
  code,
  title,
  className,
}: {
  code: string
  title?: string
  className?: string
}) {
  const lines = code.split('\n')
  return (
    <figure className={cn('overflow-hidden rounded-lg border bg-card', className)}>
      <figcaption className="flex items-center justify-between border-b py-1 pr-1 pl-4">
        <span className="font-mono text-xs text-muted-foreground">{title}</span>
        <CopyButton value={code} />
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">
        <code>
          {lines.map((line, i) => {
            const trimmed = line.trimStart()
            const isComment = trimmed.startsWith('#') && !trimmed.startsWith('#!')
            const isHeader = trimmed.startsWith('[')
            return (
              <span
                key={i}
                className={cn(
                  'block',
                  isComment && 'text-muted-foreground',
                  isHeader && 'text-primary',
                )}
              >
                {line || ' '}
              </span>
            )
          })}
        </code>
      </pre>
    </figure>
  )
}
