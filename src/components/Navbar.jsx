import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { NAV_LINKS } from '../utils/constants'
import profile from "../../public/assets/profile.jpg"; 
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'

/**
 * Navbar with ACCURATE active section detection
 * Uses scroll position calculation instead of IntersectionObserver
 * This gives 100% accurate active link highlighting at all times
 */
const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [isScrolled,    setIsScrolled]    = useState(false)
  const [mobileOpen,    setMobileOpen]    = useState(false)

  const { scrollY } = useScroll()

  // ─── Scroll → isScrolled ──────────────────────────────────────
  useEffect(() => {
    const unsub = scrollY.onChange((y) => setIsScrolled(y > 60))
    return unsub
  }, [scrollY])

  // ─── ACCURATE active section via scroll position ───────────────
  // This method calculates which section is currently in view
  // by comparing scroll position against each section's offsetTop
  const updateActiveSection = useCallback(() => {
    const scrollPosition = window.scrollY + window.innerHeight * 0.3

    // Get all section elements from NAV_LINKS
    const sections = NAV_LINKS.map(({ href }) => {
      const id = href.replace('#', '')
      const el = document.getElementById(id)
      return el ? { id, top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight } : null
    }).filter(Boolean)

    if (sections.length === 0) return

    // Special case: if at very top → hero is active
    if (window.scrollY < 80) {
      setActiveSection('hero')
      return
    }

    // Special case: if at very bottom → last section is active
    const isAtBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
    if (isAtBottom) {
      setActiveSection(sections[sections.length - 1].id)
      return
    }

    // Find which section scroll position falls into
    let currentSection = sections[0].id
    for (const section of sections) {
      if (scrollPosition >= section.top) {
        currentSection = section.id
      }
    }

    setActiveSection(currentSection)
  }, [])

  useEffect(() => {
    // Run once on mount
    updateActiveSection()

    // Throttled scroll listener for performance
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActiveSection()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [updateActiveSection])

  // ─── Close menu on resize ─────────────────────────────────────
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
      // Recalculate on resize (section positions may shift)
      updateActiveSection()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [updateActiveSection])

  // ─── Body scroll lock when mobile menu open ───────────────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // ─── Smooth scroll on nav click ───────────────────────────────
  const handleNavClick = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // ─── Scrolled glass style ─────────────────────────────────────
  const scrolledStyle = isScrolled
    ? {
        background          : 'rgba(10,10,15,0.90)',
        borderBottom        : '1px solid rgba(255,255,255,0.06)',
        boxShadow           : '0 8px 40px rgba(0,0,0,0.45)',
        backdropFilter      : 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }
    : {}

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          DESKTOP + MOBILE HEADER
      ═══════════════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
        className="fixed top-0 left-0 right-0 z-50 w-full"
        style={{
          transition: 'background 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease',
          ...scrolledStyle,
        }}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 md:h-[70px]">

            {/* ── Logo ──────────────────────────────────── */}
            <button
              onClick={() => handleNavClick('#hero')}
              className="flex items-center gap-2.5 flex-shrink-0 group"
              aria-label="Go to top"
            >
           <div
  className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0
             transition-transform duration-300 group-hover:scale-110"
  style={{
    boxShadow: '0 0 18px rgba(99,102,241,0.35)',
  }}
>
  <img
  src={profile}
  alt="Profile"
  className="w-full h-full object-cover"
/>
</div>
              <span className="font-bold text-white tracking-tight text-sm sm:text-base">
                Manoj<span className="gradient-text">Gohel</span>
              </span>
            </button>

            {/* ── Desktop Nav ───────────────────────────── */}
            <nav
              className="hidden md:flex items-center gap-0.5 lg:gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map(({ label, href }) => {
                const sectionId = href.replace('#', '')
                const isActive  = activeSection === sectionId

                return (
                  <button
                    key={href}
                    onClick={() => handleNavClick(href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`
                      relative px-3 lg:px-4 py-2 rounded-xl
                      text-xs lg:text-sm font-medium
                      transition-colors duration-200 cursor-pointer
                      ${isActive
                        ? 'text-white'
                        : 'text-slate-400 hover:text-slate-200'}
                    `}
                  >
                    {/* Animated pill background */}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: 'rgba(99,102,241,0.15)',
                          border    : '1px solid rgba(99,102,241,0.30)',
                        }}
                        transition={{
                          type    : 'spring',
                          bounce  : 0.18,
                          duration: 0.42,
                        }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                )
              })}
            </nav>

            {/* ── Desktop CTA ───────────────────────────── */}
            <div className="hidden md:flex items-center gap-3 flex-shrink-0">
              <a
                href="/resume.pdf"
                download="Manoj_Gohel_Resume.pdf"
                className="btn-primary flex items-center gap-2
                           text-xs lg:text-sm py-2 px-4 lg:px-5"
              >
                <FiDownload size={14} />
                Download CV
              </a>
            </div>

            {/* ── Mobile Hamburger ──────────────────────── */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden flex items-center justify-center
                         w-10 h-10 rounded-xl flex-shrink-0
                         text-slate-300 hover:text-white
                         transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border    : '1px solid rgba(255,255,255,0.09)',
              }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit   ={{ rotate:  90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex"
                  >
                    <FiX size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate:  90, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit   ={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex"
                  >
                    <FiMenu size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

          </div>
        </div>
      </motion.header>

      {/* ═══════════════════════════════════════════════════
          MOBILE MENU
      ═══════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* ── Dark backdrop ─────────────────────────── */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit   ={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{
                background    : 'rgba(0,0,0,0.65)',
                backdropFilter: 'blur(4px)',
              }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* ── Slide-down panel ──────────────────────── */}
            <motion.div
              key="mobile-panel"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0,   scale: 1    }}
              exit   ={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="fixed left-3 right-3 z-50 md:hidden rounded-2xl overflow-hidden"
              style={{
                top           : '76px',
                background    : 'rgba(10,10,18,0.97)',
                border        : '1px solid rgba(255,255,255,0.09)',
                boxShadow     : '0 24px 60px rgba(0,0,0,0.6)',
                backdropFilter: 'blur(24px)',
              }}
            >
              {/* Nav Links */}
              <div className="px-3 pt-3 pb-2 flex flex-col gap-1">
                {NAV_LINKS.map(({ label, href }, i) => {
                  const sectionId = href.replace('#', '')
                  const isActive  = activeSection === sectionId

                  return (
                    <motion.button
                      key={href}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0   }}
                      transition={{ delay: i * 0.045, duration: 0.2 }}
                      onClick={() => handleNavClick(href)}
                      className={`
                        w-full text-left px-4 py-3 rounded-xl
                        text-sm font-medium
                        flex items-center gap-3
                        transition-all duration-200
                        ${isActive
                          ? 'text-white'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'}
                      `}
                      style={
                        isActive
                          ? {
                              background: 'rgba(99,102,241,0.14)',
                              border    : '1px solid rgba(99,102,241,0.28)',
                            }
                          : { border: '1px solid transparent' }
                      }
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {/* Active indicator dot */}
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300"
                        style={{
                          background: isActive
                            ? '#6366f1'
                            : 'rgba(255,255,255,0.15)',
                          boxShadow : isActive
                            ? '0 0 7px rgba(99,102,241,0.8)'
                            : 'none',
                        }}
                      />
                      {label}

                      {/* Active right arrow */}
                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0  }}
                          className="ml-auto text-indigo-400 text-xs"
                        >
                          ●
                        </motion.span>
                      )}
                    </motion.button>
                  )
                })}
              </div>

              {/* Divider */}
              <div
                className="mx-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
              />

              {/* Bottom CTAs */}
              <div className="px-3 py-3 flex flex-col gap-2">
                <a
                  href="/resume.pdf"
                  download="Manoj_Gohel_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full text-center text-sm py-3
                             flex items-center justify-center gap-2"
                >
                  <FiDownload size={15} />
                  Download Resume
                </a>

                <button
                  onClick={() => handleNavClick('#contact')}
                  className="w-full text-center text-sm py-3 rounded-2xl
                             text-slate-400 hover:text-white
                             transition-all duration-200 font-medium"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border    : '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  Get In Touch
                </button>
              </div>

              {/* Current section indicator */}
              <div
                className="px-4 py-2.5 flex items-center gap-2"
                style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
              >
                <span className="text-slate-600 text-xs font-mono">
                  Currently viewing:
                </span>
                <span className="text-indigo-400 text-xs font-mono font-medium capitalize">
                  #{activeSection}
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar