'use client'

import { useEffect, useRef } from 'react'
import logo from '@/public/logo-mark.png'
import { cn } from '@/lib/utils'

type GraphNode = { x: number; y: number; strength: number; phase: number; neighbors: number[] }

const PULSE_PERIOD_MS = 4200
const NEIGHBOR_RADIUS = 20

function detectNodes(data: Uint8ClampedArray, width: number, height: number): GraphNode[] {
  const gold = (x: number, y: number) => {
    const i = (y * width + x) * 4
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    return r > 140 && g > 100 && r > b + 30 ? (r + g) / 2 : 0
  }

  const cell = 5
  const best = new Map<string, GraphNode>()
  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      const v = gold(x, y)
      if (v < 170) continue
      let isPeak = true
      for (let dy = -2; dy <= 2 && isPeak; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if ((dx || dy) && gold(x + dx, y + dy) > v) {
            isPeak = false
            break
          }
        }
      }
      if (!isPeak) continue
      const key = `${Math.floor(x / cell)}:${Math.floor(y / cell)}`
      const existing = best.get(key)
      const strength = Math.min(1, (v - 150) / 105)
      if (!existing || existing.strength < strength) {
        best.set(key, { x, y, strength, phase: Math.random() * Math.PI * 2, neighbors: [] })
      }
    }
  }

  const nodes = [...best.values()]
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x
      const dy = nodes[i].y - nodes[j].y
      if (dx * dx + dy * dy < NEIGHBOR_RADIUS * NEIGHBOR_RADIUS) nodes[i].neighbors.push(j)
    }
  }
  return nodes
}

function createGlowSprite(size: number) {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = size
  const ctx = sprite.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 246, 214, 1)')
  g.addColorStop(0.18, 'rgba(250, 210, 120, 0.9)')
  g.addColorStop(0.5, 'rgba(233, 185, 73, 0.25)')
  g.addColorStop(1, 'rgba(233, 185, 73, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return sprite
}

/**
 * Renders the logo and periodically sends a "sampling wave" through its constellation:
 * golden nodes detected in the artwork light up as a traversal frontier expands from a seed.
 */
export function GlowingLogo({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = logo.src

    let raf = 0
    let visible = true
    let disposed = false

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(canvas)

    img.onload = () => {
      if (disposed) return
      const W = img.naturalWidth
      const H = img.naturalHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = W * dpr
      canvas.height = H * dpr

      const scratch = document.createElement('canvas')
      scratch.width = W
      scratch.height = H
      const sctx = scratch.getContext('2d', { willReadFrequently: true })!
      sctx.drawImage(img, 0, 0)
      const nodes = detectNodes(sctx.getImageData(0, 0, W, H).data, W, H)
      const seeds = nodes.filter((n) => n.x > W * 0.55 && n.strength > 0.6)
      const sprite = createGlowSprite(48)

      const drawBase = () => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
        ctx.drawImage(img, 0, 0, W, H)
      }

      if (reducedMotion || nodes.length === 0) {
        drawBase()
        return
      }

      const render = (t: number) => {
        raf = requestAnimationFrame(render)
        if (!visible) return

        const cycle = Math.floor(t / PULSE_PERIOD_MS)
        const progress = (t % PULSE_PERIOD_MS) / PULSE_PERIOD_MS
        const pool = seeds.length ? seeds : nodes
        const seed = pool[(cycle * 7919) % pool.length]
        const radius = progress * Math.max(W, H) * 1.1
        const fade = 1 - progress * 0.55
        const breathe = 0.5 + 0.5 * Math.sin((t / PULSE_PERIOD_MS) * Math.PI * 2)

        drawBase()
        ctx.globalCompositeOperation = 'lighter'

        const intensity = new Float32Array(nodes.length)
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i]
          const d = Math.hypot(n.x - seed.x, n.y - seed.y)
          const wave = Math.exp(-(((d - radius) / 22) ** 2)) * fade
          const twinkle = 0.12 * (0.5 + 0.5 * Math.sin(t / 650 + n.phase)) * (0.6 + 0.4 * breathe)
          intensity[i] = Math.min(1, (wave + twinkle) * n.strength)
        }

        ctx.lineWidth = 0.6
        for (let i = 0; i < nodes.length; i++) {
          const a = intensity[i]
          if (a < 0.25) continue
          const n = nodes[i]
          for (const j of n.neighbors) {
            const b = Math.min(a, intensity[j])
            if (b < 0.25) continue
            ctx.strokeStyle = `rgba(250, 214, 130, ${b * 0.55})`
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }

        for (let i = 0; i < nodes.length; i++) {
          const a = intensity[i]
          if (a < 0.03) continue
          const n = nodes[i]
          const size = 6 + a * 16
          ctx.globalAlpha = a
          ctx.drawImage(sprite, n.x - size / 2, n.y - size / 2, size, size)
        }
        ctx.globalAlpha = 1
      }

      raf = requestAnimationFrame(render)
    }

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Distributed Graph Sampling logo: a constellation of golden graph nodes forming the profile of an Apache chief, with nodes periodically lighting up"
      width={logo.width}
      height={logo.height}
      className={cn('block h-auto w-full', className)}
      style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
    />
  )
}
