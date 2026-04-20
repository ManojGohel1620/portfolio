import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SKILLS } from '../utils/constants'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  {
    key: 'frontend',
    label: 'Frontend',
    icon: '🎨',
    color: '#61DAFB',
    gradient: 'from-cyan-500/10 to-blue-500/10',
  },
  {
    key: 'backend',
    label: 'Backend',
    icon: '⚙️',
    color: '#339933',
    gradient: 'from-green-500/10 to-emerald-500/10',
  },
  {
    key: 'database',
    label: 'Database',
    icon: '🗄️',
    color: '#47A248',
    gradient: 'from-green-500/10 to-teal-500/10',
  },
  {
    key: 'aiIntegration',
    label: 'AI Integration',
    icon: '🤖',
    color: '#4285F4',
    gradient: 'from-blue-500/10 to-indigo-500/10',
  },
  {
    key: 'tools',
    label: 'Tools & More',
    icon: '🛠️',
    color: '#f59e0b',
    gradient: 'from-amber-500/10 to-orange-500/10',
  },
]

/**
 * Individual Skill Item with progress bar
 */
const SkillItem = ({ name, level, color, delay }) => {
  const barRef = useRef(null)

  useEffect(() => {
    if (!barRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: delay * 0.1,
          scrollTrigger: {
            trigger: barRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
    return () => ctx.revert()
  }, [delay])

  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">
          {name}
        </span>
        <span className="text-xs font-mono" style={{ color }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          ref={barRef}
          className="h-full rounded-full origin-left"
          style={{
            width: `${level}%`,
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </div>
  )
}

/**
 * Skills Section — Categorized with progress bars + floating badges
 */
const Skills = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-category',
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

  // All skills flat for badge display
  const allSkillNames = [
    'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript',
    'JavaScript', 'HTML5', 'CSS3', 'JWT', 'Gemini API', 'REST APIs',
    'Git', 'GitHub', 'Postman', 'Mongoose', 'Multer', 'Puppeteer',
    'Context API', 'Axios', 'MUI', 'Tailwind CSS',
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 50%, rgba(99,102,241,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="section-badge mx-auto w-fit">
            <span>⚡</span> Technical Skills
          </div>
          <h2 className="section-title text-white mt-4">
            My <span className="gradient-text">Tech Arsenal</span>
          </h2>
          <p className="text-slate-500 text-base mt-4 max-w-xl mx-auto">
            A comprehensive toolkit built through real-world projects and continuous learning
          </p>
        </div>

        {/* Floating badges strip */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {allSkillNames.map((skill, i) => (
            <motion.span
              key={skill}
              className="skill-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              whileHover={{ scale: 1.08 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(({ key, label, icon, color, gradient }) => (
            <div
              key={key}
              className={`skill-category opacity-0 glass-card-hover p-7 bg-gradient-to-br ${gradient}`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background: `${color}18`,
                    border: `1px solid ${color}35`,
                  }}
                >
                  {icon}
                </div>
                <div>
                  <h3 className="text-white font-bold">{label}</h3>
                  <p className="text-slate-500 text-xs">{SKILLS[key]?.length} skills</p>
                </div>
                <div className="ml-auto">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                  />
                </div>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {SKILLS[key]?.map((skill, i) => (
                  <SkillItem
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={skill.color}
                    delay={i}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Languages Card */}
          <div className="skill-category opacity-0 glass-card-hover p-7">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                style={{
                  background: 'rgba(16,185,129,0.15)',
                  border: '1px solid rgba(16,185,129,0.3)',
                }}
              >
                🌐
              </div>
              <div>
                <h3 className="text-white font-bold">Languages</h3>
                <p className="text-slate-500 text-xs">Communication</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { lang: 'English', level: 'Professional', pct: 85 },
                { lang: 'Hindi', level: 'Native', pct: 100 },
                { lang: 'Gujarati', level: 'Native', pct: 100 },
              ].map(({ lang, level, pct }) => (
                <div key={lang} className="group">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-slate-300 text-sm font-medium">{lang}</span>
                    <span className="text-xs text-emerald-400 font-mono">{level}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #10b981, #06b6d4)',
                        width: `${pct}%`,
                      }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'power3.out' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills