'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { useMagnetic } from '@/hooks/useMagnetic'

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const btnRef = useMagnetic(0.3)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.fromTo(navRef.current, { y: -32, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 })
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '16px 52px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(13,13,13,0.82)' : 'rgba(13,13,13,0.5)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.05)'}`,
        transition: 'background 0.4s ease, border-color 0.4s ease',
        opacity: 0, // set by GSAP
      }}
    >
      <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <Image src="/hyro-logo.png" alt="HYRO Exchange" width={72} height={20} style={{ objectFit: 'contain' }} priority />
      </a>

      <ul style={{ display: 'flex', alignItems: 'center', gap: 36, listStyle: 'none' }}>
        {[
          { label: 'Company',   href: '#sec'     },
          { label: 'Solutions', href: '#fin'     },
          { label: 'Contact',   href: '#contact' },
        ].map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              style={{
                color: 'rgba(255,255,255,0.65)', fontSize: 14, fontWeight: 500,
                textDecoration: 'none', transition: 'color .2s',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <button
        ref={btnRef as React.RefObject<HTMLButtonElement>}
        className="btn-magnetic"
        style={{
          padding: '10px 24px', borderRadius: 50,
          border: '1.5px solid rgba(255,255,255,0.28)',
          background: 'transparent', color: '#fff',
          fontSize: 14, fontWeight: 500, cursor: 'pointer',
          transition: 'background .2s, border-color .2s',
          fontFamily: 'Space Grotesk, sans-serif',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.55)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)'
        }}
      >
        Join the Waitlist
      </button>
    </nav>
  )
}
