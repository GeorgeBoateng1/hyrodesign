'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenisInstance: Lenis | null = null
// keep a reference so we can remove it from the ticker
let tickerFn: ((time: number) => void) | null = null

export function useLenis() {
  useEffect(() => {
    if (lenisInstance) return

    const lenis = new Lenis({
      lerp: 0.05,
      smoothWheel: true,
      syncTouch: false,
    })
    lenisInstance = lenis

    // Bridge Lenis → GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    tickerFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      if (tickerFn) {
        gsap.ticker.remove(tickerFn)
        tickerFn = null
      }
      lenis.destroy()
      lenisInstance = null
    }
  }, [])
}
