import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMapPin, FiCalendar, FiAward } from 'react-icons/fi'
import { EXPERIENCE } from '../utils/constants'

gsap.registerPlugin(ScrollTrigger)

/**
 * Experience Section — animated timeline layout
 */
const Experience = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline line draw
      gsap.fromTo(
        '.exp-timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      )

      gsap.fromTo(
        '.exp-card',
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.exp-card',
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Subtle radial bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(99,102,241,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="section-badge mx-auto w-fit">
            <span>💼</span> Experience
          </div>
          <h2 className="section-title text-white mt-4">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-slate-500 text-base mt-4 max-w-xl mx-auto">
            Where I've applied my skills and grown as a developer
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div
            className="exp-timeline-line absolute left-6 md:left-1/2 top-0 bottom-0 w-px origin-top"
            style={{
              background: 'linear-gradient(180deg, transparent, rgba(99,102,241,0.5), transparent)',
              transform: 'scaleY(0)',
            }}
          />

          {EXPERIENCE.map((exp, i) => (
            <div
              key={exp.id}
              className={`exp-card opacity-0 relative flex flex-col md:flex-row gap-8 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div
                className="absolute left-6 md:left-1/2 top-8 w-4 h-4 rounded-full border-2 border-indigo-500 bg-primary z-10 -translate-x-1/2"
                style={{ boxShadow: '0 0 12px rgba(99,102,241,0.6)' }}
              />

              {/* Period badge — center */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 -translate-y-1/2">
                <span
                  className="px-3 py-1 rounded-full text-xs font-mono text-indigo-300 whitespace-nowrap"
                  style={{
                    background: 'rgba(99,102,241,0.12)',
                    border: '1px solid rgba(99,102,241,0.25)',
                  }}
                >
                  {exp.period}
                </span>
              </div>

              {/* Spacer */}
              <div className="hidden md:block md:w-1/2" />

              {/* Card */}
              <div className="ml-14 md:ml-0 md:w-1/2 md:pl-8">
                <div
                  className="glass-card-hover p-7 relative overflow-hidden"
                >
                  {/* Accent glow */}
                  <div
                    className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10"
                    style={{ background: `linear-gradient(135deg, ${exp.color}, transparent)` }}
                  />

                  {/* Type badge */}
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: `${exp.color}18`,
                        color: exp.color,
                        border: `1px solid ${exp.color}30`,
                      }}
                    >
                      {exp.type}
                    </span>
                    <span
                      className="px-2 py-1 rounded-lg text-xs font-mono text-amber-400"
                      style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)' }}
                    >
                      {exp.duration}
                    </span>
                    {/* Mobile period */}
                    <span className="md:hidden text-xs text-slate-500 font-mono ml-auto">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-xl mb-1">{exp.role}</h3>
                  <p className="text-indigo-400 font-medium text-base mb-4">{exp.company}</p>

                  <div className="flex flex-wrap gap-4 mb-5 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <FiMapPin size={13} className="text-slate-600" />
                      {exp.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiCalendar size={13} className="text-slate-600" />
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{exp.description}</p>

                  {/* Highlights */}
                  <div className="space-y-2">
                    {exp.highlights.map((h, hi) => (
                      <div key={hi} className="flex items-start gap-2 text-sm text-slate-400">
                        <span style={{ color: exp.color }} className="mt-0.5 flex-shrink-0">▸</span>
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Future Dot */}
          <div className="relative flex justify-center md:justify-start md:ml-[calc(50%-12px)]">
            <div className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(99,102,241,0.15)',
                  border: '2px dashed rgba(99,102,241,0.4)',
                }}
              >
                <span className="text-xs">+</span>
              </div>
              <span className="text-slate-500 text-sm font-mono">Next opportunity...</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience