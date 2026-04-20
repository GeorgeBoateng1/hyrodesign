'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    num: '01',
    label: 'Regulatory Backbone',
    title: 'SEC Ghana Sandbox Approved',
    desc: "HYRO is Ghana's first digital asset platform admitted into the SEC sandbox programme — the highest regulatory endorsement available. Every trade happens inside a legal framework built for the future.",
    color: '#4df0d8',
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
        <circle cx="16" cy="16" r="14" stroke="#4df0d8" strokeWidth="0.8" strokeOpacity="0.2" strokeDasharray="2.5 2"/>
        <circle cx="16" cy="16" r="10.5" stroke="#4df0d8" strokeWidth="1.4" strokeOpacity="0.85"/>
        <circle cx="16" cy="16" r="7" stroke="#4df0d8" strokeWidth="0.7" strokeOpacity="0.28" fill="#4df0d8" fillOpacity="0.04"/>
        <path d="M11 16.5l3 3 7.5-7.5" stroke="#4df0d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    num: '02',
    label: 'Multi-Chain Liquidity',
    title: 'Trade Across Every Major Chain',
    desc: 'Access Bitcoin, Ethereum, Solana, BNB, and 50+ assets from a single account. Cross-chain settlement in under 2 seconds, with Ghanaian Cedi as the native base currency.',
    color: '#736efe',
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
        <circle cx="16" cy="16" r="2.8" stroke="#736efe" strokeWidth="1.4" fill="#736efe" fillOpacity="0.18"/>
        <circle cx="16"  cy="5"    r="1.8" stroke="#736efe" strokeWidth="1.2"/>
        <circle cx="25"  cy="10.5" r="1.8" stroke="#736efe" strokeWidth="1.2"/>
        <circle cx="25"  cy="21.5" r="1.8" stroke="#736efe" strokeWidth="1.2"/>
        <circle cx="16"  cy="27"   r="1.8" stroke="#736efe" strokeWidth="1.2"/>
        <circle cx="7"   cy="21.5" r="1.8" stroke="#736efe" strokeWidth="1.2"/>
        <circle cx="7"   cy="10.5" r="1.8" stroke="#736efe" strokeWidth="1.2"/>
        <line x1="16"   y1="13.2" x2="16"   y2="6.8"  stroke="#736efe" strokeWidth="0.9" strokeOpacity="0.5"/>
        <line x1="18.4" y1="14.6" x2="23.2" y2="11.5" stroke="#736efe" strokeWidth="0.9" strokeOpacity="0.5"/>
        <line x1="18.4" y1="17.4" x2="23.2" y2="20.5" stroke="#736efe" strokeWidth="0.9" strokeOpacity="0.5"/>
        <line x1="16"   y1="18.8" x2="16"   y2="25.2" stroke="#736efe" strokeWidth="0.9" strokeOpacity="0.5"/>
        <line x1="13.6" y1="17.4" x2="8.8"  y2="20.5" stroke="#736efe" strokeWidth="0.9" strokeOpacity="0.5"/>
        <line x1="13.6" y1="14.6" x2="8.8"  y2="11.5" stroke="#736efe" strokeWidth="0.9" strokeOpacity="0.5"/>
        <path d="M16 5 A11 11 0 0 1 25 10.5"  stroke="#736efe" strokeWidth="0.7" strokeOpacity="0.28"/>
        <path d="M25 21.5 A11 11 0 0 1 16 27" stroke="#736efe" strokeWidth="0.7" strokeOpacity="0.28"/>
        <path d="M7 21.5 A11 11 0 0 0 7 10.5" stroke="#736efe" strokeWidth="0.7" strokeOpacity="0.28"/>
      </svg>
    ),
  },
  {
    num: '03',
    label: 'African Payment Rails',
    title: 'Fund With MTN, Vodafone, or Your Bank',
    desc: 'No international card required. Deposit instantly using MTN MoMo, Vodafone Cash, AirtelTigo Money, or direct bank transfer. Crypto feels local for the first time.',
    color: '#f97316',
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
        <rect x="4" y="4" width="14" height="22" rx="2.5" stroke="#f97316" strokeWidth="1.4"/>
        <line x1="8"  y1="7.5" x2="14" y2="7.5" stroke="#f97316" strokeWidth="1"   strokeOpacity="0.45" strokeLinecap="round"/>
        <line x1="4"  y1="11"  x2="18" y2="11"  stroke="#f97316" strokeWidth="0.7" strokeOpacity="0.28"/>
        <line x1="4"  y1="21"  x2="18" y2="21"  stroke="#f97316" strokeWidth="0.7" strokeOpacity="0.28"/>
        <circle cx="11" cy="23.5" r="1.1" stroke="#f97316" strokeWidth="1"/>
        <path d="M10 15.5 A2 2 0 0 1 13 15.5"  stroke="#f97316" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M8.5 13.5 A4 4 0 0 1 14.5 13.5" stroke="#f97316" strokeWidth="1"   strokeLinecap="round" strokeOpacity="0.5"/>
        <path d="M20 11c0 0 2.2 2.8 2.2 5s-2.2 5-2.2 5" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85"/>
        <path d="M23.5 8.5c0 0 4 4 4 7.5s-4 7.5-4 7.5" stroke="#f97316" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.4"/>
      </svg>
    ),
  },
  {
    num: '04',
    label: 'Institutional Grade',
    title: 'Built to Institutional Standards',
    desc: 'Military-grade encryption, multi-sig cold storage, and real-time compliance monitoring. The same infrastructure global exchanges rely on — deployed for the African continent.',
    color: '#C4823A',
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
        <rect x="2.5" y="4" width="23" height="22" rx="3" stroke="#C4823A" strokeWidth="1.4"/>
        <circle cx="14" cy="15" r="7"   stroke="#C4823A" strokeWidth="1.3"/>
        <circle cx="14" cy="15" r="3.5" stroke="#C4823A" strokeWidth="0.9" strokeOpacity="0.45"/>
        <circle cx="14" cy="15" r="1.3" fill="#C4823A" fillOpacity="0.55"/>
        <line x1="14" y1="8"  x2="14" y2="10" stroke="#C4823A" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="14" y1="20" x2="14" y2="22" stroke="#C4823A" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="7"  y1="15" x2="9"  y2="15" stroke="#C4823A" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="19" y1="15" x2="21" y2="15" stroke="#C4823A" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="25.5" y1="10" x2="28.5" y2="10" stroke="#C4823A" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="25.5" y1="20" x2="28.5" y2="20" stroke="#C4823A" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="27"   y1="10" x2="27"   y2="20" stroke="#C4823A" strokeWidth="0.9" strokeOpacity="0.38"/>
      </svg>
    ),
  },
]

export default function SECSection() {
  const outerRef   = useRef<HTMLDivElement>(null)   // pinned container
  const trackRef   = useRef<HTMLDivElement>(null)   // sliding horizontal track
  const progressRef = useRef<HTMLDivElement>(null)  // gold progress bar
  const headingRef = useRef<HTMLDivElement>(null)   // left-side fixed heading

  useEffect(() => {
    const outer = outerRef.current
    const track = trackRef.current
    if (!outer || !track) return

    if (window.innerWidth < 800) return   // vertical stack on mobile

    const ctx = gsap.context(() => {

      // Measure the true scroll distance needed:
      // last card's right edge → viewport right edge (with 64px breathing room)
      const getTravel = () => {
        const lastCard = track.lastElementChild as HTMLElement
        const lastRight = lastCard.getBoundingClientRect().right
        const targetRight = window.innerWidth - 64
        return Math.max(lastRight - targetRight, 0)
      }

      let travelX = getTravel()

      // Master timeline — drives everything, scrubbed to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outer,
          pin: true,
          pinSpacing: true,
          start: 'top top',
          end: () => {
            travelX = getTravel()   // recalculate on resize
            return `+=${travelX + 300}`
          },
          scrub: 1.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => { travelX = getTravel() },
        },
      })

      // 1. Gold progress bar fills exactly with scroll
      tl.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        duration: 1,
      }, 0)

      // 2. Track slides left — all 4 cards come fully into view
      tl.to(track, {
        x: () => -travelX,
        ease: 'none',
        duration: 1,
      }, 0)

      // 3. Heading fades out gently at the very end
      tl.to(headingRef.current, {
        opacity: 0.35,
        ease: 'power2.inOut',
        duration: 0.2,
      }, 0.8)

      // 4. Cards: each one glows into full visibility as it centres in the viewport
      const cards = track.querySelectorAll<HTMLElement>('.sec-card')
      cards.forEach((card, i) => {
        const startPct = i * (1 / cards.length) * 0.85
        tl.fromTo(card,
          { opacity: 0.2, scale: 0.92, filter: 'blur(4px)' },
          { opacity: 1,   scale: 1,    filter: 'blur(0px)', ease: 'power2.out', duration: 0.22 },
          startPct
        )
      })

    }, outer)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={outerRef}
      id="sec"
      className="sec-outer-container"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        overflow: 'hidden',
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Gold progress bar at very top */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2, zIndex: 20,
        background: 'rgba(255,255,255,0.06)',
      }}>
        <div
          ref={progressRef}
          style={{
            height: '100%', width: '100%',
            background: 'linear-gradient(90deg, #8C4E1C, #C4823A, #f0a856, #C4823A)',
            transformOrigin: 'left center',
            transform: 'scaleX(0)',
          }}
        />
      </div>

      {/* Subtle grid overlay */}
      <svg aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {[25, 50, 75].map((p) => (
          <line key={p} x1={`${p}%`} y1="0" x2={`${p}%`} y2="100%"
            stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
        ))}
        {[33, 66].map((p) => (
          <line key={p} x1="0" y1={`${p}%`} x2="100%" y2={`${p}%`}
            stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
        ))}
      </svg>

      {/* Two-column layout: fixed left label + scrolling card track */}
      <div className="sec-inner-layout" style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        height: '100vh',
        padding: '0 0 0 64px',
        gap: 0,
        overflow: 'hidden',
      }}>

        {/* ── Left column: stays fixed while cards scroll past ── */}
        <div
          ref={headingRef}
          className="sec-left-col"
          style={{
            flexShrink: 0,
            width: 300,
            paddingRight: 48,
          }}
        >
          <span className="label">Platform Pillars</span>
          <h2 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(32px, 3.2vw, 48px)',
            fontWeight: 900, letterSpacing: '-2px', color: '#fff',
            lineHeight: 1.05, marginBottom: 20,
          }}>
            Built to Last.<br />Built for<br />Africa.
          </h2>
          <p style={{
            fontSize: 13, color: 'rgba(255,255,255,0.42)',
            lineHeight: 1.75, marginBottom: 28,
          }}>
            Scroll to move through HYRO&apos;s four institutional pillars.
          </p>
          {/* Scroll hint */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 11, fontWeight: 600, letterSpacing: 1.5,
            color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase',
          }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 3v14M4 13l6 6 6-6" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Scroll
          </div>
        </div>

        {/* ── Horizontal card track ── */}
        <div
          ref={trackRef}
          className="sec-card-track"
          style={{
            display: 'flex',
            gap: 20,
            alignItems: 'stretch',
            paddingRight: 64,
            willChange: 'transform',
            flexShrink: 0,
          }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.num}
              className="sec-card"
              style={{
                width: 'clamp(300px, 28vw, 420px)',
                flexShrink: 0,
                padding: '44px 40px',
                borderRadius: 24,
                background: 'rgba(255,255,255,0.035)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderTop: `1px solid ${f.color}30`,
                borderLeft: `3px solid ${f.color}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                opacity: 0.2,
                willChange: 'transform, opacity, filter',
              }}
            >
              {/* Icon */}
              <div style={{
                width: 60, height: 60, borderRadius: 16,
                background: `${f.color}10`,
                border: `1px solid ${f.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {f.icon}
              </div>

              {/* Number + label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  fontSize: 11, fontWeight: 800, letterSpacing: 2,
                  color: f.color, opacity: 0.55,
                }}>{f.num}</span>
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: 1.5,
                  color: f.color, textTransform: 'uppercase',
                }}>{f.label}</span>
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 'clamp(18px, 1.6vw, 24px)',
                fontWeight: 800, letterSpacing: '-0.5px',
                color: '#fff', lineHeight: 1.2,
              }}>
                {f.title}
              </h3>

              {/* Divider */}
              <div style={{
                height: 1,
                background: `linear-gradient(90deg, ${f.color}40, transparent)`,
              }} />

              {/* Description */}
              <p style={{
                fontSize: 14, color: 'rgba(255,255,255,0.48)',
                lineHeight: 1.75, flex: 1,
              }}>
                {f.desc}
              </p>

              {/* Bottom accent */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '6px 12px', borderRadius: 20,
                background: `${f.color}0d`,
                border: `1px solid ${f.color}22`,
                fontSize: 11, fontWeight: 700,
                color: f.color, letterSpacing: 0.5,
                alignSelf: 'flex-start',
              }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: f.color, display: 'inline-block' }} />
                Active
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
