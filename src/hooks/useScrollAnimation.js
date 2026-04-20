import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Custom hook for GSAP scroll-triggered animations
 * @param {Function} animationFn - function receiving (element, gsap, ScrollTrigger)
 * @param {Array} deps - dependency array
 */
export const useScrollAnimation = (animationFn, deps = []) => {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      animationFn(ref.current, gsap, ScrollTrigger)
    }, ref)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

/**
 * Fade up animation utility
 */
export const fadeUpConfig = {
  from: { y: 60, opacity: 0 },
  to: { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
}

/**
 * Stagger reveal utility
 */
export const staggerReveal = (elements, trigger, stagger = 0.12) => {
  gsap.fromTo(
    elements,
    { y: 50, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.7,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  )
}