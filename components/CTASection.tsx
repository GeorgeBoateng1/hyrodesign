'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagnetic } from '@/hooks/useMagnetic'
import { useCharReveal } from '@/hooks/useCharReveal'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '#1',  label: 'SEC Sandbox\nApproved in Ghana' },
  { value: 'GHS', label: 'Native Cedi &\nMulti-Currency' },
  { value: '<2s', label: 'Average Settlement\nSpeed' },
  { value: '8',   label: 'African Markets\nat Launch' },
]

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const statCellsRef = useRef<(HTMLDivElement | null)[]>([])
  const statValuesRef = useRef<(HTMLDivElement | null)[]>([])
  const badgeRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  const titleRef = useCharReveal(0.1)
  const magneticPrimary = useMagnetic(0.35)
  const magneticSecondary = useMagnetic(0.25)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Gold line draws across on scroll (SVG path-draw style) ──
      gsap.fromTo(lineRef.current,
        { scaleX: 0, transformOrigin: 'center center' },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      )

      // ── Stats cells: SCRUB TIMELINE — each stat slams in as you scroll ──
      // The whole stats strip becomes a mini scroll-driven sequence.
      const statsTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'top 20%',
          scrub: 1.2,
        },
      })

      statCellsRef.current.forEach((cell, i) => {
        statsTl.fromTo(cell,
          { opacity: 0, y: 28, scale: 0.88 },
          { opacity: 1, y: 0,  scale: 1, ease: 'power3.out', duration: 0.3 },
          i * 0.15   // stagger start within the timeline
        )
      })

      // ── Stat values: scale pop with scrub ──
      statValuesRef.current.forEach((el, i) => {
        gsap.fromTo(el,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1, opacity: 1,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 0.8,
            },
          }
        )
      })

      // ── Logo, badge, title, body — stagger entrance ──
      const bodyTl = gsap.timeline({
        scrollTrigger: {
          trigger: logoRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
      bodyTl
        .fromTo(logoRef.current,   { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
        .fromTo(badgeRef.current,  { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.3')
        .fromTo(subRef.current,    { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.2')
        .fromTo(actionsRef.current,{ opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6,  ease: 'power3.out' }, '-=0.2')

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" style={{ padding: '0 32px', marginBottom: 24 }}>
      <div
        className="glass-card"
        style={{ maxWidth: 1320, margin: '0 auto', padding: 0, overflow: 'hidden', position: 'relative' }}
      >
        {/* Gold line */}
        <div
          ref={lineRef}
          style={{
            position: 'absolute', top: 0, left: '10%', right: '10%', height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(196,130,58,0.6), rgba(240,168,86,0.8), rgba(196,130,58,0.6), transparent)',
            transform: 'scaleX(0)',
          }}
        />

        {/* ── Stats strip — scrub-animated ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          {STATS.map((s, i) => (
            <div
              key={s.value}
              ref={(el) => { statCellsRef.current[i] = el }}
              style={{
                padding: '32px 24px', textAlign: 'center',
                borderRight: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                opacity: 0,
              }}
            >
              <div
                ref={(el) => { statValuesRef.current[i] = el }}
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 36, fontWeight: 900, letterSpacing: '-1.5px',
                  color: '#fff', marginBottom: 6, opacity: 0,
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.36)', lineHeight: 1.55, whiteSpace: 'pre-line' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── CTA body ── */}
        <div style={{ padding: '80px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div ref={logoRef} style={{ marginBottom: 32, opacity: 0 }}>
            <Image
              src="/hyro-logo.png" alt="HYRO"
              width={160} height={48}
              style={{ objectFit: 'contain', filter: 'drop-shadow(0 0 24px rgba(196,130,58,0.45))' }}
            />
          </div>

          <div
            ref={badgeRef}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '7px 18px', borderRadius: 30,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              fontSize: 12, fontWeight: 700, letterSpacing: '0.8px',
              color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase',
              marginBottom: 28, opacity: 0,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'dotPulse 2s ease-out infinite' }} />
            Now Accepting Early Access
          </div>

          <h2
            ref={titleRef as React.RefObject<HTMLHeadingElement>}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontWeight: 900, letterSpacing: '-2.5px', color: '#fff',
              lineHeight: 1.05, marginBottom: 24, userSelect: 'none',
            }}
          >
            Trade Crypto on Africa&apos;s Terms.
          </h2>

          <p
            ref={subRef}
            style={{
              fontSize: 16, color: 'rgba(255,255,255,0.5)',
              maxWidth: 420, lineHeight: 1.7, marginBottom: 40, opacity: 0,
            }}
          >
            Join thousands of Africans on a platform built for them, by them.
          </p>

          <div ref={actionsRef} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', opacity: 0 }}>
            <button
              ref={magneticPrimary as React.RefObject<HTMLButtonElement>}
              className="btn-primary btn-magnetic" type="button"
            >
              Join the Waitlist
            </button>
            <button
              ref={magneticSecondary as React.RefObject<HTMLButtonElement>}
              className="btn-secondary btn-magnetic" type="button"
            >
              Learn More
            </button>
          </div>

          <p style={{ marginTop: 28, fontSize: 12, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.3 }}>
            Participating in the SEC Ghana Sandbox Programme · Not yet fully licensed
          </p>
        </div>
      </div>
    </section>
  )
}
