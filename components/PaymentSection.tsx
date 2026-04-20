'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PAYMENT_METHODS = [
  {
    name: 'MTN Mobile Money',
    sub: "Ghana · Nigeria · Uganda · Côte d'Ivoire",
    badge: 'Instant',
    badgeColor: '#4df0d8',
    iconBg: '#FFCC00',
    icon: (
      <svg viewBox="0 0 44 24" width="36" height="20">
        <text x="2" y="18" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="14" fill="#000">MTN</text>
      </svg>
    ),
  },
  {
    name: 'Vodafone Cash',
    sub: 'Ghana',
    badge: 'Instant',
    badgeColor: '#4df0d8',
    iconBg: '#E60000',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path d="M12 2C7.6 2 4 5.1 4 9c0 2.8 1.7 5.2 4.2 6.5L12 22l3.8-6.5C18.3 14.2 20 11.8 20 9c0-3.9-3.6-7-8-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 6.5 12 6.5s2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z" fill="#fff"/>
      </svg>
    ),
  },
  {
    name: 'AirtelTigo Money',
    sub: 'Ghana',
    badge: 'Instant',
    badgeColor: '#4df0d8',
    iconBg: 'linear-gradient(135deg,#E40000,#BF0000)',
    icon: (
      <svg viewBox="0 0 32 24" width="32" height="24">
        <text x="1" y="18" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="15" fill="#fff">AT</text>
      </svg>
    ),
  },
  {
    name: 'Bank Transfer',
    sub: 'GHS · USD · EUR — All major Ghanaian banks',
    badge: '1–2 hrs',
    badgeColor: '#f97316',
    iconBg: '#1a2740',
    iconBorder: '1px solid rgba(96,165,250,0.25)',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#60a5fa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M8 10v11M12 10v11M16 10v11M20 10v11"/>
      </svg>
    ),
  },
  {
    name: 'Crypto Deposit',
    sub: 'BTC · ETH · USDT · BNB · SOL + more',
    badge: 'On-chain',
    badgeColor: '#736efe',
    iconBg: 'linear-gradient(135deg,#1a1030,#2a1060)',
    iconBorder: '1px solid rgba(139,92,246,0.3)',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#a78bfa" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    ),
  },
]

const MARKET_DELAYS = [0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8]

const MARKETS = [
  { flag: '🇲🇦', name: 'Morocco',   top: 0,         left: '50%',     bottom: undefined, right: undefined,  xform: 'translate(-50%,0)',  hq: false },
  { flag: '🇪🇬', name: 'Egypt',     top: 50,        right: 20,       bottom: undefined, left: undefined,   xform: 'translate(0,-50%)',  hq: false },
  { flag: '🇪🇹', name: 'Ethiopia',  top: '50%',     right: 0,        bottom: undefined, left: undefined,   xform: 'translateY(-50%)',   hq: false },
  { flag: '🇰🇪', name: 'Kenya',     top: undefined, right: 20,       bottom: 50,        left: undefined,   xform: 'translate(0,50%)',   hq: false },
  { flag: '🇹🇿', name: 'Tanzania',  top: undefined, right: undefined, bottom: 0,        left: '50%',       xform: 'translate(-50%,0)',  hq: false },
  { flag: '🇿🇦', name: 'S. Africa', top: undefined, right: undefined, bottom: 50,       left: 20,          xform: 'translate(0,50%)',   hq: false },
  { flag: '🇳🇬', name: 'Nigeria',   top: '50%',     right: undefined, bottom: undefined, left: 0,          xform: 'translateY(-50%)',   hq: false },
  { flag: '🇬🇭', name: 'Ghana',     top: 50,        right: undefined, bottom: undefined, left: 20,         xform: 'translate(0,-50%)',  hq: true  },
]

export default function PaymentSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.pay-card').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
            delay: i * 0.12,
            scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none none' },
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={sectionRef}
      id="markets"
      className="pay-section-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 20,
        padding: '0 32px',
        maxWidth: 1320,
        margin: '0 auto 24px',
      }}
    >
      {/* ── Card A: Payment Methods ── */}
      <div
        className="glass-card pay-card"
        style={{ padding: '48px 44px 52px', display: 'flex', flexDirection: 'column', gap: 28, opacity: 0 }}
      >
        <div>
          <span className="label">Built for Africa</span>
          <h3 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(22px, 2.2vw, 32px)', fontWeight: 800,
            letterSpacing: '-0.8px', color: '#fff', lineHeight: 1.15, marginBottom: 12,
          }}>
            Deposit the Way<br />You Already Pay.
          </h3>
          <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.65 }}>
            No crypto required to get started. Fund your account using the payment methods Africans use every day.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {PAYMENT_METHODS.map((m, i) => (
            <div
              key={m.name}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 0',
                borderBottom: i < PAYMENT_METHODS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                  background: m.iconBg,
                  border: m.iconBorder ?? 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {m.icon}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)', lineHeight: 1.4 }}>{m.sub}</div>
                </div>
              </div>
              <span style={{
                padding: '4px 10px', borderRadius: 20,
                background: `${m.badgeColor}18`,
                border: `1px solid ${m.badgeColor}40`,
                fontSize: 10, fontWeight: 700, letterSpacing: '0.4px',
                color: m.badgeColor, whiteSpace: 'nowrap',
              }}>
                {m.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Card B: Key Markets orbit ── */}
      <div
        className="glass-card pay-card"
        style={{
          padding: '48px 40px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24,
          opacity: 0,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <span className="label" style={{ justifyContent: 'center', display: 'flex' }}>Key Markets</span>
          <h3 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(22px, 2.2vw, 32px)', fontWeight: 800,
            letterSpacing: '-0.8px', color: '#fff', lineHeight: 1.15,
          }}>
            Expanding Across Africa
          </h3>
        </div>

        {/* Orbit */}
        <div className="orbit-map" style={{ position: 'relative', width: 320, height: 320, flexShrink: 0 }}>
          {/* SVG connection lines */}
          <svg viewBox="0 0 320 320" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
              const rad = (deg - 90) * Math.PI / 180
              const x2  = 160 + Math.cos(rad) * 135
              const y2  = 160 + Math.sin(rad) * 135
              return (
                <line key={i} x1="160" y1="160" x2={x2} y2={y2}
                  stroke="rgba(196,130,58,0.14)" strokeWidth="1" strokeDasharray="3 5" />
              )
            })}
          </svg>

          {/* Globe center */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 72, height: 72, borderRadius: '50%',
            background: 'radial-gradient(circle at 38% 35%, rgba(196,130,58,0.38) 0%, rgba(140,78,28,0.12) 55%, transparent 70%)',
            border: '1px solid rgba(196,130,58,0.25)',
            boxShadow: '0 0 36px rgba(196,130,58,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26,
          }}>
            🌍
          </div>

          {/* Country chips */}
          {MARKETS.map((m, i) => (
            <div
              key={m.name}
              style={{
                position: 'absolute',
                top: m.top, left: m.left, bottom: m.bottom, right: m.right,
                transform: m.xform,
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 11px', borderRadius: 20,
                background: m.hq ? 'rgba(196,130,58,0.12)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${m.hq ? 'rgba(196,130,58,0.35)' : 'rgba(255,255,255,0.1)'}`,
                fontSize: 11, fontWeight: 600, color: '#fff',
                whiteSpace: 'nowrap',
                animation: 'fadeOrbit 3s ease-in-out infinite',
                animationDelay: `${MARKET_DELAYS[i % MARKET_DELAYS.length]}s`,
              }}
            >
              <span>{m.flag}</span>
              <span>{m.name}</span>
              {m.hq && (
                <span style={{
                  fontSize: 8, fontWeight: 800, letterSpacing: '0.8px',
                  color: 'var(--gold-b)', textTransform: 'uppercase',
                  padding: '1px 5px', borderRadius: 4,
                  background: 'rgba(196,130,58,0.2)',
                }}>HQ</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
