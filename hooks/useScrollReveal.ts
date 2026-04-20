'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Fade+slide reveal on scroll for a container of `.reveal` elements */
export function useScrollReveal(containerSelector = '.reveal') {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(containerSelector).forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.04,
            scrollTrigger: {
              trigger: el,
              start: 'top 87%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, ref.current ?? document.body)

    return () => ctx.revert()
  }, [containerSelector])

  return ref
}
