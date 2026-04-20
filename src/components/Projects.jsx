import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { PROJECTS } from '../utils/constants'

gsap.registerPlugin(ScrollTrigger)

/**
 * Single Project Card — expandable, glassmorphism, 3D hover tilt
 */
const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false)
  const cardRef = useRef(null)

  // 3D Tilt effect
  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(5px)`
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)'
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl overflow-hidden transition-all duration-500"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: `1px solid rgba(255,255,255,0.07)`,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.2s ease, box-shadow 0.4s ease',
        willChange: 'transform',
      }}
      onMouseEnter={(e) => {
        if (!cardRef.current) return
        cardRef.current.style.boxShadow = `0 30px 80px rgba(0,0,0,0.4), 0 0 40px ${project.accentColor}20`
        cardRef.current.style.borderColor = `${project.accentColor}35`
      }}
    >
      {/* Top gradient accent */}
      <div
        className={`h-1 w-full bg-gradient-to-r`}
        style={{
          background: `linear-gradient(90deg, ${project.accentColor}, ${
            index === 0 ? '#8b5cf6' : '#8b5cf6'
          })`,
        }}
      />

      {/* Card Body */}
      <div className="p-8">
        {/* Header Row */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{
                background: `${project.accentColor}15`,
                border: `1px solid ${project.accentColor}30`,
              }}
            >
              {project.icon}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <span
                  className="text-xs font-mono font-bold px-3 py-1 rounded-full"
                  style={{
                    background: `${project.accentColor}15`,
                    color: project.accentColor,
                    border: `1px solid ${project.accentColor}30`,
                  }}
                >
                  {project.category}
                </span>
                <span className="text-xs text-slate-500 font-mono">{project.period}</span>
              </div>
              <h3 className="text-white font-bold text-xl leading-tight">{project.title}</h3>
              <p className="text-slate-500 text-sm mt-0.5">{project.subtitle}</p>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex gap-2 flex-shrink-0 ml-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              title="View on GitHub"
            >
              <FiGithub size={16} />
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              title="Live Demo"
            >
              <FiExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="tech-tag font-mono"
              style={{
                background: `${project.techColors[tech] || '#6366f1'}12`,
                color: project.techColors[tech] || '#6366f1',
                border: `1px solid ${project.techColors[tech] || '#6366f1'}25`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features Preview */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {project.features.slice(0, 4).map((feature, i) => (
            <div
              key={i}
              className="flex items-start gap-2 text-xs text-slate-400 py-1"
            >
              <span style={{ color: project.accentColor }} className="mt-0.5 flex-shrink-0">
                ▸
              </span>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Expand Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-xs font-medium transition-all duration-200 mt-2"
          style={{ color: project.accentColor }}
        >
          {expanded ? (
            <>
              <FiChevronUp size={14} /> Show Less
            </>
          ) : (
            <>
              <FiChevronDown size={14} /> View Full Details
            </>
          )}
        </button>

        {/* Expanded Content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="pt-5 mt-5 border-t border-white/5 space-y-4">
                <p className="text-slate-300 text-sm leading-relaxed">{project.longDescription}</p>
                <div>
                  <h4 className="text-white text-sm font-bold mb-3 flex items-center gap-2">
                    <span style={{ color: project.accentColor }}>⚡</span>
                    All Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span style={{ color: project.accentColor }} className="mt-0.5 flex-shrink-0">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

/**
 * Projects Section
 */
const Projects = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(139,92,246,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="projects-header opacity-0 text-center mb-20">
          <div className="section-badge mx-auto w-fit">
            <span>🚀</span> Featured Projects
          </div>
          <h2 className="section-title text-white mt-4">
            What I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-slate-500 text-base mt-4 max-w-xl mx-auto">
            Production-ready applications solving real-world challenges with modern technology
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* More Projects Teaser */}
        <div className="text-center mt-16">
          <div
            className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <span className="text-slate-400 text-sm">More projects on the way</span>
            <span className="text-indigo-400 text-sm">•</span>
            <a
              href="https://github.com/ManojGohel1620/AI-Job-Preparation-Platform"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-indigo-400 hover:text-white transition-colors animated-underline font-medium"
            >
              View GitHub →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects