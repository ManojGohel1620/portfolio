import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

/**
 * Premium preloader with animated brand intro
 */
const Preloader = ({ onComplete }) => {
  const loaderRef = useRef(null)
  const logoRef = useRef(null)
  const lineRef = useRef(null)
  const textRef = useRef(null)
  const counterRef = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Counter animation
    let current = 0
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5
      if (current >= 100) {
        current = 100
        clearInterval(interval)
      }
      setCount(current)
    }, 80)

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          y: '-100%',
          duration: 0.9,
          ease: 'power4.inOut',
          delay: 0.3,
          onComplete,
        })
      },
    })

    tl.fromTo(
      logoRef.current,
      { scale: 0.5, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.5)' }
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.6, ease: 'power3.inOut' },
        '-=0.2'
      )
      .fromTo(
        textRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4 },
        '-=0.2'
      )
      .to({}, { duration: 1.5 }) // Hold

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div
      ref={loaderRef}
      className="preloader"
      style={{
        background: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 100%)',
      }}
    >
      {/* Background orbs */}
      <div
        className="absolute w-80 h-80 rounded-full blob-1"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
          top: '20%',
          left: '20%',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute w-80 h-80 rounded-full blob-2"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
          bottom: '20%',
          right: '20%',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Logo */}
        <div ref={logoRef} className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 0 40px rgba(99,102,241,0.4)',
            }}
          >
            MG
          </div>
          <div>
            <div className="text-2xl font-bold text-white tracking-tight">Manoj Gohel</div>
            <div className="text-sm text-indigo-400 font-mono tracking-widest uppercase">
              MERN Stack Developer
            </div>
          </div>
        </div>

        {/* Progress line */}
        <div className="w-64 h-px bg-white/10 relative overflow-hidden rounded-full">
          <div
            ref={lineRef}
            className="absolute inset-y-0 left-0 rounded-full origin-left"
            style={{
              background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)',
              width: `${count}%`,
              transition: 'width 0.15s ease',
            }}
          />
        </div>

        {/* Counter */}
        <div ref={counterRef} className="flex items-center gap-2">
          <span
            ref={textRef}
            className="text-white/40 font-mono text-sm"
          >
            Loading experience
          </span>
          <span className="text-indigo-400 font-mono text-sm font-bold">
            {count}%
          </span>
        </div>
      </div>
    </div>
  )
}

export default Preloader