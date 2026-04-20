'use client'

import { useLenis } from '@/hooks/useLenis'

export default function Providers({ children }: { children: React.ReactNode }) {
  // Boot Lenis smooth scroll + GSAP ticker bridge — nothing else.
  // Each section component owns its own GSAP / ScrollTrigger animations.
  useLenis()
  return <>{children}</>
}
