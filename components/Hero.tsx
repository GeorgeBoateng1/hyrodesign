'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagnetic } from '@/hooks/useMagnetic'
import { SpecialText } from '@/components/SpecialText'

gsap.registerPlugin(ScrollTrigger)

const CYCLING_WORDS = [
  'GHANA',
  'COMPLIANCE',
  'BLOCKCHAIN',
  'FOR THE PEOPLE',
]

const FINAL_WORD   = "Africa's Digital Asset Exchange"
const SPEED        = 22   // ms per scramble step
const HOLD         = 680  // ms hold after each word decodes
const TYPE_SPEED   = 68   // ms per character for the final typewriter

function cycleDuration(word: string) {
  return word.length * 4 * SPEED + HOLD
}

export default function Hero() {
  const sectionRef  = useRef<HTMLElement>(null)
  const badgeRef    = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const shimmerRef  = useRef<HTMLDivElement>(null)
  const glowRef     = useRef<HTMLDivElement>(null)
  const ruleRef     = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const btnsRef     = useRef<HTMLDivElement>(null)

  const [wordIdx,      setWordIdx]      = useState(0)
  const [showText,     setShowText]     = useState(false)
  const [typingFinal,  setTypingFinal]  = useState(false)
  const [typedText,    setTypedText]    = useState('')
  const [typingDone,   setTypingDone]   = useState(false)

  const magneticPrimary   = useMagnetic(0.35)
  const magneticSecondary = useMagnetic(0.25)

  // ── Cycling words → then kick off typewriter ─────────────────────────────
  useEffect(() => {
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []

    const kickoff = setTimeout(() => {
      if (cancelled) return
      setShowText(true)

      let elapsed = 0

      CYCLING_WORDS.forEach((_, i) => {
        if (i === 0) return
        elapsed += cycleDuration(CYCLING_WORDS[i - 1])
        const t = setTimeout(() => {
          if (!cancelled) setWordIdx(i)
        }, elapsed)
        timers.push(t)
      })

      // After last cycling word holds, start typewriter
      elapsed += cycleDuration(CYCLING_WORDS[CYCLING_WORDS.length - 1])
      const finalTimer = setTimeout(() => {
        if (!cancelled) setTypingFinal(true)
      }, elapsed)
      timers.push(finalTimer)

    }, 960)

    timers.push(kickoff)
    return () => { cancelled = true; timers.forEach(clearTimeout) }
  }, [])

  // ── Typewriter for the final phrase ──────────────────────────────────────
  useEffect(() => {
    if (!typingFinal) return
    let i = 0
    const interval = setInterval(() => {
      i++
      setTypedText(FINAL_WORD.slice(0, i))
      if (i >= FINAL_WORD.length) {
        clearInterval(interval)
        setTypingDone(true)
      }
    }, TYPE_SPEED)
    return () => clearInterval(interval)
  }, [typingFinal])

  // ── Reveal bottom content once typing is done ────────────────────────────
  useEffect(() => {
    if (!typingDone) return
    const timers: ReturnType<typeof setTimeout>[] = []

    const r = setTimeout(() => {
      if (!ruleRef.current) return
      gsap.fromTo(ruleRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: 'power3.inOut', transformOrigin: 'left center' }
      )
    }, 240)

    const s = setTimeout(() => {
      if (!subtitleRef.current) return
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' }
      )
    }, 660)

    const b = setTimeout(() => {
      if (!btnsRef.current) return
      gsap.fromTo(btnsRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      )
    }, 1120)

    timers.push(r, s, b)
    return () => timers.forEach(clearTimeout)
  }, [typingDone])

  // ── GSAP entrance + scroll parallax ──────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(badgeRef.current,
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.2
      )
      tl.fromTo(wordmarkRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power4.out' },
        0.4
      )

      // Shimmer sweeps once after wordmark lands
      tl.fromTo(shimmerRef.current,
        { x: '-115%' },
        { x: '215%', duration: 1.05, ease: 'power2.inOut' },
        1.35
      )

      // Glow breathes continuously behind the letters
      gsap.to(glowRef.current, {
        opacity: 0.65,
        scale: 1.22,
        duration: 3.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.5,
      })

      gsap.to([badgeRef.current, subtitleRef.current, btnsRef.current], {
        opacity: 0, y: -20, ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '30% top', end: '65% top', scrub: 1,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative', zIndex: 1,
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 72px', paddingTop: 108, paddingBottom: 88,
        maxWidth: 1280, margin: '0 auto',
      }}
    >
      {/* SEC badge */}
      <div ref={badgeRef} style={{ opacity: 0, marginBottom: 48 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '7px 16px', borderRadius: 30,
          background: 'rgba(77,240,216,0.07)',
          border: '1px solid rgba(77,240,216,0.22)',
          fontSize: 11, fontWeight: 700, letterSpacing: '1.5px',
          color: 'var(--accent)', textTransform: 'uppercase',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--accent)', display: 'inline-block',
            animation: 'dotPulse 2s ease-out infinite',
          }} />
          SEC Ghana Sandbox Approved
        </div>
      </div>

      {/* HYRO wordmark — glow behind, shimmer over */}
      <div style={{ position: 'relative', marginBottom: 24 }}>

        {/* Breathing glow — sits behind, not clipped */}
        <div
          ref={glowRef}
          style={{
            position: 'absolute',
            top: '50%', left: '-5%',
            transform: 'translateY(-50%)',
            width: '65%', height: '280%',
            background: 'radial-gradient(ellipse at 35% 50%, rgba(196,130,58,0.32) 0%, rgba(140,78,28,0.1) 52%, transparent 75%)',
            filter: 'blur(28px)',
            opacity: 0.4,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Text + shimmer — overflow hidden clips the sweep to letter bounds */}
        <div style={{ position: 'relative', zIndex: 1, display: 'inline-block', overflow: 'hidden' }}>
          <div
            ref={wordmarkRef}
            style={{
              fontSize: 'clamp(40px, 5.5vw, 76px)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              background: 'linear-gradient(135deg, #8C4E1C 0%, #C4823A 44%, #f0a856 64%, #C4823A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              opacity: 0,
              userSelect: 'none',
            }}
          >
            HYRO
          </div>

          {/* Shimmer — a thin light band that sweeps once on load */}
          <div
            ref={shimmerRef}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.08) 42%, rgba(255,255,255,0.32) 50%, rgba(255,255,255,0.08) 58%, transparent 78%)',
              pointerEvents: 'none',
              transform: 'translateX(-115%)',  // pre-position to match GSAP from state
            }}
          />
        </div>
      </div>

      {/* Headline area — scramble → typewriter */}
      <div style={{
        fontSize: 'clamp(30px, 5vw, 68px)',
        fontWeight: 700,
        letterSpacing: '-0.025em',
        lineHeight: 1.1,
        minHeight: '1.15em',
        marginBottom: 52,
      }}>
        {/* Cycling scramble words */}
        {showText && !typingFinal && (
          <SpecialText
            key={wordIdx}
            speed={SPEED}
            style={{
              fontFamily: 'monospace',
              fontSize: 'inherit',
              fontWeight: 'inherit',
              letterSpacing: 'inherit',
              lineHeight: 'inherit',
              background: 'linear-gradient(160deg, rgba(255,255,255,0.72) 0%, #ffffff 40%, rgba(255,255,255,0.88) 70%, rgba(255,255,255,0.65) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {CYCLING_WORDS[wordIdx]}
          </SpecialText>
        )}

        {/* Final phrase — clean typewriter, no scramble */}
        {typingFinal && (
          <span style={{
            fontFamily: 'inherit',
            background: 'linear-gradient(160deg, rgba(255,255,255,0.72) 0%, #ffffff 40%, rgba(255,255,255,0.88) 70%, rgba(255,255,255,0.65) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {typedText}
            {!typingDone && (
              <span style={{
                display: 'inline-block',
                width: '2px',
                height: '0.85em',
                background: 'rgba(196,130,58,0.8)',
                WebkitTextFillColor: 'initial',
                marginLeft: '3px',
                verticalAlign: 'middle',
                animation: 'cursorBlink 0.9s step-end infinite',
              }} />
            )}
          </span>
        )}
      </div>

      {/* Gold rule */}
      <div
        ref={ruleRef}
        style={{
          height: 1,
          background: 'linear-gradient(90deg, rgba(196,130,58,0.75) 0%, rgba(196,130,58,0.18) 60%, transparent 100%)',
          marginBottom: 30,
          transform: 'scaleX(0)',
          transformOrigin: 'left center',
        }}
      />

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        style={{
          fontSize: 15, fontWeight: 400, lineHeight: 1.85,
          color: 'var(--muted)', maxWidth: 380,
          marginBottom: 36, opacity: 0,
        }}
      >
        Ghana&apos;s first SEC sandbox-approved digital asset platform.
        Fund with MTN MoMo, Vodafone Cash, or bank transfer.
      </p>

      {/* CTAs */}
      <div ref={btnsRef} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', opacity: 0 }}>
        <button
          ref={magneticPrimary as React.RefObject<HTMLButtonElement>}
          className="btn-primary btn-magnetic" type="button"
        >
          Join the Waitlist
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 7h10M8 3l4 4-4 4"/>
          </svg>
        </button>
        <button
          ref={magneticSecondary as React.RefObject<HTMLButtonElement>}
          className="btn-secondary btn-magnetic" type="button"
        >
          Learn More
        </button>
      </div>
    </section>
  )
}
