'use client'

import Image from 'next/image'

const COLS = [
  { heading: 'Product', links: ['Trading', 'Staking', 'Savings', 'Education Hub'] },
  { heading: 'Company', links: ['About Us', 'Blog', 'Careers', 'Press Kit'] },
  { heading: 'Support',  links: ['Help Centre', 'Contact Us', 'Community', 'Status'] },
  { heading: 'Legal',    links: ['Privacy Policy', 'Terms of Service', 'AML Policy', 'Cookies'] },
]

export default function Footer() {
  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      borderTop: '1px solid rgba(255,255,255,0.07)',
      padding: '64px 52px 32px',
      maxWidth: 1380, margin: '0 auto',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: 60, marginBottom: 56,
        alignItems: 'flex-start',
      }}>
        {/* Brand */}
        <div style={{ maxWidth: 260 }}>
          <Image src="/hyro-logo.png" alt="HYRO Exchange" width={110} height={30} style={{ objectFit: 'contain', marginBottom: 16 }} />
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.38)', lineHeight: 1.7 }}>
            Ghana&apos;s first SEC sandbox digital asset exchange. Built for Africa, by Africa.
          </p>
        </div>

        {/* Link columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 52 }}>
          {COLS.map((col) => (
            <div key={col.heading}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16 }}>{col.heading}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontSize: 13, color: 'rgba(255,255,255,0.38)',
                        textDecoration: 'none', transition: 'color .2s',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.8)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.38)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 24,
        display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
      }}>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>
          © 2026 HYRO Exchange Ghana Ltd. All rights reserved.
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>
          SEC Ghana Sandbox Participant — Not yet fully licensed
        </p>
      </div>
    </footer>
  )
}
