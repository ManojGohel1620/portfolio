import { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { gsap } from 'gsap'
import profile from "../../public/assets/profile.jpg"; 
import { HiArrowDown } from 'react-icons/hi'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import HeroCanvas from '../canvas/HeroCanvas'
import { CONTACT_INFO } from '../utils/constants'

const Hero = () => {
  const containerRef = useRef(null)
  const [imgError, setImgError]   = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Mouse parallax
  const mouseX  = useMotionValue(0)
  const mouseY  = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })
  const rotateX  = useTransform(springY, [-300, 300], [5, -5])
  const rotateY  = useTransform(springX, [-300, 300], [-5, 5])
  const parallaxX = useTransform(springX, [-300, 300], [-15, 15])
  const parallaxY = useTransform(springY, [-300, 300], [-10, 10])

  useEffect(() => {
    setIsMounted(true)

    const tl = gsap.timeline({ delay: 0.2 })
    tl.fromTo('.hero-badge',
      { y: 30, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.7, ease: 'power3.out' }
    )
    .fromTo('.hero-title',
      { y: 50, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-subtitle',
      { y: 30, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.7, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo('.hero-desc',
      { y: 20, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-cta',
      { y: 20, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.2'
    )
    .fromTo('.hero-social',
      { y: 20, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.1 },
      '-=0.3'
    )
    .fromTo('.hero-photo',
      { scale: 0.8, opacity: 0, y: 30 },
      { scale: 1,   opacity: 1, y: 0,  duration: 1, ease: 'back.out(1.4)' },
      '-=0.8'
    )

    return () => tl.kill()
  }, [])

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - (rect.left + rect.width / 2))
    mouseY.set(e.clientY - (rect.top  + rect.height / 2))
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center
                 overflow-hidden grid-pattern"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Background Blobs ─────────────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="glow-orb blob-1 w-96 h-96"
          style={{
            background: 'radial-gradient(circle,rgba(99,102,241,0.2) 0%,transparent 70%)',
            top: '15%', left: '10%',
          }}
        />
        <div className="glow-orb blob-2 w-80 h-80"
          style={{
            background: 'radial-gradient(circle,rgba(139,92,246,0.15) 0%,transparent 70%)',
            bottom: '20%', right: '15%',
          }}
        />
        <div className="glow-orb w-72 h-72"
          style={{
            background: 'radial-gradient(circle,rgba(6,182,212,0.1) 0%,transparent 70%)',
            top: '60%', left: '50%',
            animation: 'blobFloat1 18s ease-in-out infinite',
          }}
        />
      </div>

      {/* ── 3D Canvas background ─────────────────────────────── */}
      <div className="absolute inset-0 md:left-1/2 opacity-40 md:opacity-80">
        <HeroCanvas />
      </div>

      {/* ── Main Content ─────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6
                      py-28 md:py-32 w-full">

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ════════════════════════════════════════
              LEFT — Text Content
          ════════════════════════════════════════ */}
          <motion.div
            style={{ rotateX, rotateY, x: parallaxX, y: parallaxY }}
            className="flex flex-col gap-5 order-2 md:order-1"
          >
            {/* Available badge */}
            <div className="hero-badge opacity-0">
              <span className="section-badge">
                <span className="w-2 h-2 rounded-full bg-emerald-400
                                 animate-pulse inline-block" />
                Available for Opportunities
              </span>
            </div>

            {/* Name */}
            <div className="hero-title opacity-0">
              <h1
                className="font-black leading-none tracking-tight text-white"
                style={{ fontSize: 'clamp(2.6rem,6vw,4.8rem)' }}
              >
                Manoj
              </h1>
              <h1
                className="font-black leading-none tracking-tight gradient-text"
                style={{ fontSize: 'clamp(2.6rem,6vw,4.8rem)' }}
              >
                Gohel
              </h1>
            </div>

            {/* Typing animation */}
            <div className="hero-subtitle opacity-0 font-mono text-base md:text-lg font-medium">
              <span className="text-indigo-400">{'> '}</span>
              <TypeAnimation
                sequence={[
                  'MERN Stack Developer',    2000,
                  'Full-Stack Engineer',     2000,
                  'AI Integration Expert',   2000,
                  'React & Node.js Builder', 2000,
                  'Problem Solver',          2000,
                ]}
                wrapper="span"
                speed={50}
                deletionSpeed={70}
                repeat={Infinity}
                className="text-white"
              />
              <span className="animate-pulse text-indigo-400 ml-1">|</span>
            </div>

            {/* Description */}
            <p className="hero-desc opacity-0 text-slate-400 text-sm md:text-base
                          leading-relaxed max-w-lg">
              I architect and build{' '}
              <span className="text-white font-medium">
                high-performance full-stack applications
              </span>{' '}
              — from AI-powered career platforms to enterprise attendance
              systems — using the MERN stack and modern development practices.
            </p>

            {/* CTA Buttons */}
            <div className="hero-cta opacity-0 flex flex-wrap gap-3">
              <button
                onClick={() =>
                  document.querySelector('#projects')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-primary"
              >
                View My Work
              </button>
              <a
                href="/resume.pdf"
                download="Manoj_Gohel_Resume.pdf"
                className="btn-outline"
              >
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-1">
              {[
                { icon: FiGithub,   href: CONTACT_INFO.github,            label: 'GitHub'   },
                { icon: FiLinkedin, href: CONTACT_INFO.linkedin,           label: 'LinkedIn' },
                { icon: FiMail,     href: `mailto:${CONTACT_INFO.email}`,  label: 'Email'    },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social opacity-0 w-10 h-10 rounded-xl
                             flex items-center justify-center
                             text-slate-400 hover:text-white
                             transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border    : '1px solid rgba(255,255,255,0.08)',
                  }}
                  whileHover={{
                    scale      : 1.15,
                    background : 'rgba(99,102,241,0.15)',
                    borderColor: 'rgba(99,102,241,0.4)',
                    boxShadow  : '0 0 20px rgba(99,102,241,0.3)',
                  }}
                  aria-label={label}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-5 mt-1 pt-5
                            border-t border-white/5">
              {[
                { value: '2+',  label: 'Projects Shipped'    },
                { value: '5mo', label: 'Industry Experience' },
                { value: 'MERN',label: 'Core Stack'          },
                { value: 'AI',  label: 'Integrated'          },
              ].map(({ value, label }) => (
                <div key={label} className="hero-stats">
                  <div className="text-lg font-black gradient-text">{value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ════════════════════════════════════════
              RIGHT — Photo Card
          ════════════════════════════════════════ */}
          <div className="hero-photo opacity-0 flex justify-center
                          md:justify-end order-1 md:order-2">
            <HeroPhotoCard imgError={imgError} setImgError={setImgError} />
          </div>

        </div>
      </div>

      {/* ── Scroll Indicator ─────────────────────────────────── */}
      <motion.button
        onClick={() =>
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2
                   flex flex-col items-center gap-2
                   text-slate-500 hover:text-white transition-colors duration-300"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <HiArrowDown size={15} />
      </motion.button>
    </section>
  )
}

/* ──────────────────────────────────────────────────────────────────
   Hero Photo Card Component
   ────────────────────────────────────────────────────────────────── */
const HeroPhotoCard = ({ imgError, setImgError }) => {
  return (
    <div className="relative">

      {/* ── Outer glow ring ───────────────────────────────────── */}
      <div
        className="absolute -inset-3 rounded-3xl opacity-40 blur-xl"
        style={{
          background: 'linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)',
        }}
      />

      {/* ── Rotating border ring ──────────────────────────────── */}
      <motion.div
        className="absolute -inset-1 rounded-3xl"
        style={{
          background: 'linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4,#6366f1)',
          backgroundSize: '300% 300%',
        }}
        animate={{ backgroundPosition: ['0% 50%','100% 50%','0% 50%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />

      {/* ── Photo container ───────────────────────────────────── */}
      <div
        className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80
                   rounded-3xl overflow-hidden"
        style={{
          border    : '2px solid rgba(255,255,255,0.1)',
          background: 'rgba(10,10,20,0.8)',
        }}
      >
        {/* ── Your actual photo ─────────────────────────────── */}
        {!imgError ? (
          <img
           src={profile}
            alt="Manoj Gohel — MERN Stack Developer"
            className="w-full h-full object-cover object-top
                       transition-transform duration-700 hover:scale-105"
            onError={() => setImgError(true)}
            loading="eager"
          />
        ) : (
          // Fallback avatar if image not found
          <FallbackAvatar />
        )}

        {/* ── Bottom gradient overlay on photo ─────────────── */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1/3"
          style={{
            background: 'linear-gradient(0deg,rgba(10,10,20,0.8) 0%,transparent 100%)',
          }}
        />
      </div>

      {/* ── Floating badge — top right ────────────────────────── */}
      <motion.div
        className="absolute -top-4 -right-4 px-3 py-2 rounded-xl
                   flex items-center gap-2 text-xs font-bold text-white"
        style={{
          background: 'rgba(99,102,241,0.9)',
          border    : '1px solid rgba(255,255,255,0.2)',
          boxShadow : '0 8px 24px rgba(99,102,241,0.4)',
        }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span>⚡</span>
        MERN Stack
      </motion.div>

      {/* ── Floating badge — bottom left ──────────────────────── */}
      <motion.div
        className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl
                   flex items-center gap-2 text-xs font-bold text-white"
        style={{
          background: 'rgba(6,182,212,0.9)',
          border    : '1px solid rgba(255,255,255,0.2)',
          boxShadow : '0 8px 24px rgba(6,182,212,0.4)',
        }}
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <span>🤖</span>
        AI Developer
      </motion.div>

      {/* ── Floating badge — bottom right ─────────────────────── */}
      <motion.div
        className="absolute -bottom-4 -right-4 px-3 py-2 rounded-xl
                   flex items-center gap-2 text-xs font-bold"
        style={{
          background: 'rgba(16,185,129,0.9)',
          border    : '1px solid rgba(255,255,255,0.2)',
          boxShadow : '0 8px 24px rgba(16,185,129,0.4)',
          color     : 'white',
        }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        Open to Work
      </motion.div>

    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────
   Fallback Avatar — shows if image path is wrong
   ────────────────────────────────────────────────────────────────── */
const FallbackAvatar = () => (
  <div
    className="w-full h-full flex flex-col items-center justify-center gap-3"
    style={{
      background: 'linear-gradient(135deg,rgba(99,102,241,0.15),rgba(139,92,246,0.1))',
    }}
  >
    <div
      className="w-24 h-24 rounded-full flex items-center justify-center
                 text-4xl font-black text-white"
      style={{
        background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
        boxShadow : '0 0 30px rgba(99,102,241,0.4)',
      }}
    >
      MG
    </div>
    <span className="text-slate-400 text-sm font-mono">Manoj Gohel</span>
    <span className="text-slate-600 text-xs">Add photo to /public/images/</span>
  </div>
)

export default Hero