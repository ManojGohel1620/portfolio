import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ACHIEVEMENTS } from '../utils/constants'

gsap.registerPlugin(ScrollTrigger)

/**
 * Achievements / Highlights Section
 */
const Achievements = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ach-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="achievements" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 60%, rgba(99,102,241,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="section-badge mx-auto w-fit">
            <span>🏆</span> Achievements
          </div>
          <h2 className="section-title text-white mt-4">
            Key <span className="gradient-text">Highlights</span>
          </h2>
          <p className="text-slate-500 text-base mt-4 max-w-xl mx-auto">
            Milestones that define my development journey
          </p>
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((ach, i) => (
            <motion.div
              key={ach.id}
              className="ach-card opacity-0 glass-card-hover p-8 relative overflow-hidden group"
              whileHover={{ scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {/* Background gradient glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at top left, ${ach.color}08 0%, transparent 70%)`,
                }}
              />

              {/* Corner stat */}
              <div
                className="absolute top-6 right-6 text-right"
              >
                <div
                  className="text-3xl font-black"
                  style={{ color: ach.color }}
                >
                  {ach.stat}
                </div>
                <div className="text-xs text-slate-500 font-mono">{ach.statLabel}</div>
              </div>

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${ach.color}12`,
                  border: `1px solid ${ach.color}25`,
                }}
              >
                {ach.icon}
              </div>

              <h3 className="text-white font-bold text-lg mb-3 pr-20">{ach.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{ach.description}</p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ background: `linear-gradient(90deg, ${ach.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats Strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: '2+', label: 'Projects Shipped', icon: '🚀' },
            { value: '5mo', label: 'Industry Experience', icon: '💼' },
            { value: '10+', label: 'Technologies', icon: '⚡' },
            { value: '1', label: 'AI Platform Built', icon: '🤖' },
          ].map(({ value, label, icon }) => (
            <motion.div
              key={label}
              className="glass-card p-5 text-center group hover:border-indigo-500/30 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-2xl font-black gradient-text">{value}</div>
              <div className="text-xs text-slate-500 mt-1">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements