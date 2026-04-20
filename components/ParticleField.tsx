'use client'

import { useRef, useEffect } from 'react'

const COUNT   = 340
const TRAIL   = 0.15   // slightly crisper over text
const MAX_SPD = 3.4

// [r, g, b, weight] — weighted random pick
const PALETTE = [
  [240, 168,  86, 35],   // gold bright
  [196, 130,  58, 30],   // gold mid
  [255, 210, 130, 15],   // gold light
  [ 77, 240, 216, 12],   // teal
  [255, 255, 255,  8],   // white sparkle
]

function pickColor() {
  const total = PALETTE.reduce((s, c) => s + c[3], 0)
  let r = Math.random() * total
  for (const c of PALETTE) { r -= c[3]; if (r <= 0) return c }
  return PALETTE[0]
}

interface P {
  x: number; y: number
  vx: number; vy: number
  size: number
  baseAlpha: number
  color: number[]
}

function spawn(W: number, H: number, cx: number, cy: number): P {
  const angle  = Math.random() * Math.PI * 2
  const radius = 110 + Math.random() * Math.max(W, H) * 0.7
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
    vx: 0,
    vy: 0,
    size:      0.35 + Math.random() * 1.6,
    baseAlpha: 0.25 + Math.random() * 0.75,
    color:     pickColor(),
  }
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef    = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let particles: P[] = Array.from({ length: COUNT }, () =>
      spawn(canvas.width, canvas.height, canvas.width / 2, canvas.height / 2)
    )

    const draw = () => {
      const W   = canvas.width
      const H   = canvas.height
      const cx  = W / 2
      const cy  = H / 2

      // Soft fade — creates motion trails
      ctx.fillStyle = `rgba(13,13,13,${TRAIL})`
      ctx.fillRect(0, 0, W, H)

      for (const p of particles) {
        const dx   = cx - p.x
        const dy   = cy - p.y
        const dist = Math.sqrt(dx * dx + dy * dy) || 1

        // Radial pull toward centre
        const radF = 0.14 / Math.max(dist, 18)
        p.vx += dx * radF
        p.vy += dy * radF

        // Tangential nudge — creates the spiral
        const tanF = 0.072 / Math.max(dist, 18)
        p.vx += -dy * tanF
        p.vy +=  dx * tanF

        // Micro-turbulence for organic feel
        p.vx += (Math.random() - 0.5) * 0.045
        p.vy += (Math.random() - 0.5) * 0.045

        // Velocity cap + drag
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (spd > MAX_SPD) { p.vx *= MAX_SPD / spd; p.vy *= MAX_SPD / spd }
        p.vx *= 0.965
        p.vy *= 0.965

        p.x += p.vx
        p.y += p.vy

        // Fade near the logo centre
        const a = dist < 55 ? (dist / 55) * p.baseAlpha : p.baseAlpha

        const [r, g, b] = p.color

        // Outer glow
        const g1 = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5)
        g1.addColorStop(0, `rgba(${r},${g},${b},${a * 0.25})`)
        g1.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2)
        ctx.fillStyle = g1
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(a * 1.4, 1)})`
        ctx.fill()

        // Respawn when swallowed or escaped
        if (dist < 7 || p.x < -80 || p.x > W + 80 || p.y < -80 || p.y > H + 80) {
          Object.assign(p, spawn(W, H, cx, cy))
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        display: 'block',
        borderRadius: 'inherit',
      }}
    />
  )
}
