import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiAward, FiCalendar, FiMapPin } from 'react-icons/fi'
import { EDUCATION } from '../utils/constants'

gsap.registerPlugin(ScrollTrigger)

/**
 * Education Section — timeline cards
 */
const Education = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-card',
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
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
    <section id="education" ref={sectionRef} className="py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(6,182,212,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="section-badge mx-auto w-fit">
            <span>🎓</span> Education
          </div>
          <h2 className="section-title text-white mt-4">
            Academic <span className="gradient-text">Foundation</span>
          </h2>
        </div>

        {/* Education Cards */}
        <div className="space-y-6">
          {EDUCATION.map((edu, i) => (
            <div
              key={edu.id}
              className="edu-card opacity-0"
            >
              <motion.div
                className="glass-card-hover p-7 flex flex-col sm:flex-row gap-6 items-start"
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{
                    background: `${edu.color}15`,
                    border: `1px solid ${edu.color}30`,
                  }}
                >
                  {edu.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight">{edu.degree}</h3>
                      <p className="text-slate-400 text-sm mt-0.5">{edu.major}</p>
                    </div>
                    {edu.cgpa && (
                      <div
                        className="flex items-center gap-2 px-4 py-2 rounded-xl"
                        style={{
                          background: `${edu.color}12`,
                          border: `1px solid ${edu.color}25`,
                        }}
                      >
                        <FiAward size={14} style={{ color: edu.color }} />
                        <span className="text-sm font-bold" style={{ color: edu.color }}>
                          CGPA: {edu.cgpa}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <FiAward size={12} className="text-slate-600" />
                      <span className="text-slate-300 font-medium">{edu.institution}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiMapPin size={12} className="text-slate-600" />
                      {edu.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiCalendar size={12} className="text-slate-600" />
                      {edu.period}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Learning ethos card */}
        <motion.div
          className="mt-10 glass-card p-7 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="text-2xl mb-3">📖</div>
          <h3 className="text-white font-bold mb-2">Continuous Learner</h3>
          <p className="text-slate-400 text-sm leading-relaxed max-w-lg mx-auto">
            Beyond formal education, I continuously upskill through hands-on projects, online
            courses, and staying current with the latest developments in web technology and
            AI/ML integration.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Education