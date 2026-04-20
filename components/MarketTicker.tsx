'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const COINS = [
  { ticker: 'BTC', bg: 'linear-gradient(145deg,#f9a242,#e07c14)', shadow: 'rgba(247,147,26,0.25)', icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/btc.svg' },
  { ticker: 'ETH', bg: 'linear-gradient(145deg,#8a9ef5,#4a68e0)', shadow: 'rgba(98,126,234,0.25)',  icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/eth.svg' },
  { ticker: 'BNB', bg: 'linear-gradient(145deg,#f8d050,#d4a010)', shadow: 'rgba(243,186,47,0.25)',  icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/bnb.svg' },
  { ticker: 'SOL', bg: 'linear-gradient(145deg,#c87af8,#8b32e8)', shadow: 'rgba(153,69,255,0.25)',  icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/sol.svg' },
  { ticker: 'USDT',bg: 'linear-gradient(145deg,#38c898,#1a8860)', shadow: 'rgba(38,161,123,0.25)',  icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/usdt.svg' },
  { ticker: 'USDC',bg: 'linear-gradient(145deg,#4e98f8,#1e58c8)', shadow: 'rgba(39,117,202,0.25)',  icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/usdc.svg' },
  { ticker: 'AVAX',bg: 'linear-gradient(145deg,#f06060,#c02020)', shadow: 'rgba(232,65,66,0.25)',   icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/avax.svg' },
  { ticker: 'DOT', bg: 'linear-gradient(145deg,#e860d8,#a018a0)', shadow: 'rgba(230,0,122,0.25)',   icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/dot.svg' },
  { ticker: 'XRP', bg: 'linear-gradient(145deg,#5888e8,#2040b0)', shadow: 'rgba(0,51,173,0.25)',    icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/xrp.svg' },
  { ticker: 'LINK',bg: 'linear-gradient(145deg,#4a7af8,#1440d8)', shadow: 'rgba(42,90,218,0.25)',   icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/link.svg' },
  { ticker: 'DOGE',bg: 'linear-gradient(145deg,#d8b840,#a07010)', shadow: 'rgba(194,166,51,0.25)',  icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/doge.svg' },
  { ticker: 'ADA', bg: 'linear-gradient(145deg,#40c8e0,#1090b0)', shadow: 'rgba(60,200,200,0.25)',  icon: 'https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/white/ada.svg' },
]

export default function MarketTicker() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const labelRef   = useRef<HTMLSpanElement>(null)
  const gridRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Label + heading slide up
      gsap.fromTo([labelRef.current, headingRef.current],
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0,
          duration: 0.9, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: 'top 86%', toggleActions: 'play none none none' },
        }
      )

      // Coin spheres fan out from the centre — the GSAP stagger signature
      if (gridRef.current) {
        const cells = gridRef.current.querySelectorAll<HTMLElement>('.coin-cell')
        gsap.fromTo(cells,
          { opacity: 0, y: 28, scale: 0.78 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.7, ease: 'power3.out',
            stagger: { amount: 0.7, from: 'center' },
            scrollTrigger: { trigger: gridRef.current, start: 'top 83%', toggleActions: 'play none none none' },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="digital" style={{ padding: '0 32px', marginBottom: 24 }}>
      <div
        className="glass-card"
        style={{
          maxWidth: 1320, margin: '0 auto',
          padding: '56px 52px 64px',
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Curved spherical grid — decorative */}
        <svg aria-hidden="true" viewBox="0 0 1200 420"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" fill="none">
            <path d="M 0 50 Q 600 26 1200 50"/><path d="M 0 120 Q 600 96 1200 120"/>
            <path d="M 0 190 Q 600 166 1200 190"/><path d="M 0 260 Q 600 236 1200 260"/>
            <path d="M 0 330 Q 600 306 1200 330"/><path d="M 0 400 Q 600 376 1200 400"/>
            <path d="M 120 0 Q 82 210 120 420"/><path d="M 240 0 Q 214 210 240 420"/>
            <path d="M 360 0 Q 346 210 360 420"/><path d="M 480 0 Q 475 210 480 420"/>
            <path d="M 600 0 L 600 420"/><path d="M 720 0 Q 725 210 720 420"/>
            <path d="M 840 0 Q 854 210 840 420"/><path d="M 960 0 Q 986 210 960 420"/>
            <path d="M 1080 0 Q 1118 210 1080 420"/>
          </g>
        </svg>

        {/* Header row */}
        <div style={{
          position: 'relative', zIndex: 1,
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 52, flexWrap: 'wrap', gap: 16,
        }}>
          <div>
            <span ref={labelRef} className="label" style={{ opacity: 0 }}>50+ Assets</span>
            <h2
              ref={headingRef}
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 'clamp(24px, 2.8vw, 40px)',
                fontWeight: 800, letterSpacing: '-1.2px', color: '#fff',
                lineHeight: 1.1, opacity: 0,
              }}
            >
              Trade the World&apos;s Top<br />Digital Assets.
            </h2>
          </div>
          <button className="btn-outline" type="button" style={{ flexShrink: 0 }}>
            View All Assets
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 7h10M8 3l4 4-4 4"/>
            </svg>
          </button>
        </div>

        {/* Coin sphere grid */}
        <div
          ref={gridRef}
          style={{
            position: 'relative', zIndex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
            gap: 24,
          }}
        >
          {COINS.map((coin) => (
            <div
              key={coin.ticker}
              className="coin-cell"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: 0 }}
            >
              <div
                className="coin-sphere"
                style={{
                  background: coin.bg,
                  boxShadow: `0 8px 24px ${coin.shadow}, 0 3px 8px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.22)`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={coin.icon} alt={coin.ticker} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.5 }}>
                {coin.ticker}
              </span>
            </div>
          ))}

          {/* +40 More */}
          <div className="coin-cell" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: 0 }}>
            <div
              className="coin-sphere"
              style={{
                background: 'linear-gradient(145deg,#282838,#1a1a28)',
                boxShadow: '0 8px 24px rgba(100,100,160,0.18), 0 4px 10px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 800, color: 'rgba(255,255,255,0.6)', letterSpacing: -0.5, position: 'relative', zIndex: 1 }}>+40</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: 0.5 }}>More</span>
          </div>
        </div>
      </div>
    </section>
  )
}
