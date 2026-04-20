'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCharReveal(delay = 0) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Hide immediately — before the split — so the unsplit text never shows
    el.style.opacity = '0'

    const text = el.textContent || ''
    // Wrap each word in a no-break container so the browser never splits mid-word
    el.innerHTML = text
      .split(' ')
      .map((word) => {
        const chars = word
          .split('')
          .map((ch) => `<span class="char-mask"><span class="char-inner">${ch}</span></span>`)
          .join('')
        return `<span style="display:inline-block;white-space:nowrap">${chars}</span>`
      })
      .join(' ')

    // Restore visibility — chars are now clipped by char-mask overflow
    el.style.opacity = '1'

    const chars = el.querySelectorAll<HTMLElement>('.char-inner')
    gsap.set(chars, { y: '110%' })   // set hard before any render

    const ctx = gsap.context(() => {
      gsap.to(chars, {
        y: '0%',
        duration: 0.85,
        ease: 'power4.out',
        stagger: 0.016,
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      })
    }, el)

    return () => ctx.revert()
  }, [delay])

  return ref
}
