'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

function SwapCard() {
  const [swapped, setSwapped] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleSwap = () => {
    const card = cardRef.current
    if (!card) return
    gsap.fromTo(card, { scale: 0.97 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1,0.5)' })
    setSwapped((s) => !s)
  }

  return (
    <div
      ref={cardRef}
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 24,
        padding: 0,
        overflow: 'hidden',
        width: '100%',
        maxWidth: 360,
      }}
    >
      {/* Selling panel */}
      <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>{swapped ? 'Buying' : 'Selling'}</span>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>Balance</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: swapped ? 'rgba(196,130,58,0.2)' : 'linear-gradient(145deg,#f7931a,#d07010)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: swapped ? '1px solid rgba(196,130,58,0.4)' : 'none',
            }}>
              {swapped
                ? <Image src="/hyro-logo.png" alt="HYRO" width={24} height={24} style={{ objectFit: 'contain' }} />
                : <svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M17.06 11.57c.27-1.8-1.1-2.77-2.97-3.42l.61-2.43-1.48-.37-.59 2.37c-.39-.1-.79-.19-1.19-.28l.6-2.39-1.48-.37-.6 2.43c-.32-.07-.64-.14-.94-.22l-2.04-.51-.39 1.58s1.1.25 1.08.27c.6.15.71.54.69.86l-1.66 6.67c-.07.18-.26.44-.68.34.01.02-1.08-.27-1.08-.27l-.74 1.7 1.92.48 1.05.27-.61 2.46 1.48.37.61-2.44c.4.11.8.21 1.19.3l-.6 2.43 1.48.37.61-2.46c2.52.48 4.42.29 5.22-1.99.64-1.84-.03-2.91-1.37-3.6.97-.22 1.7-.86 1.9-2.17zm-3.4 4.76c-.46 1.84-3.56.85-4.56.6l.81-3.27c1.01.25 4.23.75 3.75 2.67zm.46-4.78c-.42 1.68-3-.84-3.84-.62l.74-2.97c.84.21 3.54.6 3.1 2.37z"/></svg>
              }
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{swapped ? 'HYRO' : 'Bitcoin'}</span>
          </div>
          <span style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -1 }}>
            {swapped ? '558,475' : '154.58'}
          </span>
        </div>
      </div>

      {/* Swap button */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '14px 0', position: 'relative' }}>
        <button
          onClick={handleSwap}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'linear-gradient(135deg, #8C4E1C, #C4823A)',
            border: '3px solid rgba(13,13,13,0.8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'transform 0.3s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'rotate(180deg)' }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'rotate(0deg)' }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="7 16 12 21 17 16"/>
            <polyline points="7 8 12 3 17 8"/>
          </svg>
        </button>
      </div>

      {/* Buying panel */}
      <div style={{ padding: '20px 24px 24px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>{swapped ? 'Selling' : 'Buying'}</span>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>Balance</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: swapped ? 'linear-gradient(145deg,#f7931a,#d07010)' : 'rgba(196,130,58,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: swapped ? 'none' : '1px solid rgba(196,130,58,0.4)',
            }}>
              {swapped
                ? <svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M17.06 11.57c.27-1.8-1.1-2.77-2.97-3.42l.61-2.43-1.48-.37-.59 2.37c-.39-.1-.79-.19-1.19-.28l.6-2.39-1.48-.37-.6 2.43c-.32-.07-.64-.14-.94-.22l-2.04-.51-.39 1.58s1.1.25 1.08.27c.6.15.71.54.69.86l-1.66 6.67c-.07.18-.26.44-.68.34.01.02-1.08-.27-1.08-.27l-.74 1.7 1.92.48 1.05.27-.61 2.46 1.48.37.61-2.44c.4.11.8.21 1.19.3l-.6 2.43 1.48.37.61-2.46c2.52.48 4.42.29 5.22-1.99.64-1.84-.03-2.91-1.37-3.6.97-.22 1.7-.86 1.9-2.17zm-3.4 4.76c-.46 1.84-3.56.85-4.56.6l.81-3.27c1.01.25 4.23.75 3.75 2.67zm.46-4.78c-.42 1.68-3-.84-3.84-.62l.74-2.97c.84.21 3.54.6 3.1 2.37z"/></svg>
                : <Image src="/hyro-logo.png" alt="HYRO" width={24} height={24} style={{ objectFit: 'contain' }} />
              }
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{swapped ? 'Bitcoin' : 'HYRO'}</span>
          </div>
          <span style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -1 }}>
            {swapped ? '154.58' : '558,475'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function FinancialSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.fin-reveal').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 28 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: { trigger: el, start: 'top 85%' },
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="fin"
      style={{ padding: '0 32px', marginBottom: 24 }}
    >
      <div
        className="glass-card fin-main-grid"
        style={{
          maxWidth: 1320, margin: '0 auto',
          padding: '64px 60px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 60,
          alignItems: 'center',
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Curved grid bg */}
        <svg aria-hidden="true" viewBox="0 0 1100 500" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 1 }} preserveAspectRatio="xMidYMid slice">
          <g stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" fill="none">
            <path d="M 0 55 Q 550 30 1100 55"/><path d="M 0 130 Q 550 105 1100 130"/>
            <path d="M 0 205 Q 550 180 1100 205"/><path d="M 0 280 Q 550 255 1100 280"/>
            <path d="M 0 355 Q 550 330 1100 355"/><path d="M 0 430 Q 550 405 1100 430"/>
            <path d="M 110 0 Q 75 250 110 500"/><path d="M 220 0 Q 196 250 220 500"/>
            <path d="M 330 0 Q 316 250 330 500"/><path d="M 440 0 Q 434 250 440 500"/>
            <path d="M 550 0 L 550 500"/><path d="M 660 0 Q 666 250 660 500"/>
            <path d="M 770 0 Q 784 250 770 500"/><path d="M 880 0 Q 904 250 880 500"/>
          </g>
        </svg>

        {/* Left — Swap card */}
        <div className="fin-reveal" style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <SwapCard />
        </div>

        {/* Right — Copy */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="label fin-reveal">Financial Tools</span>
          <h2
            className="fin-reveal"
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(26px, 2.8vw, 40px)',
              fontWeight: 800, letterSpacing: '-1px', color: '#fff',
              lineHeight: 1.1, marginBottom: 16,
            }}
          >
            Access Cutting-Edge<br />Financial Tools.
          </h2>
          <p className="fin-reveal" style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 36 }}>
            Trade and participate across multiple blockchains with tools built specifically for the African market.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 36 }}>
            {/* DeFi */}
            <div className="fin-reveal glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>DeFi Access</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.55 }}>Access decentralised finance protocols directly from your HYRO account.</div>
            </div>
            {/* Staking */}
            <div className="fin-reveal glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="7.5" rx="7" ry="2.5"/>
                  <path d="M5 7.5v3c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-3"/>
                  <path d="M5 10.5v3c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-3"/>
                  <path d="M19 18l2-2-2-2"/>
                  <path d="M15 18h6"/>
                </svg>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Staking</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.55 }}>Participate in on-chain staking to support networks and earn rewards.</div>
            </div>
          </div>

          <button className="btn-outline fin-reveal" type="button">Learn More</button>
        </div>
      </div>
    </section>
  )
}
