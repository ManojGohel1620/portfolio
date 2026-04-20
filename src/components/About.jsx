import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import profile1 from "../../public/assets/profile1.jpg"; 
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiCode, FiCpu, FiZap, FiTarget } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const traits = [
  {
    icon : FiCode,
    title: 'Clean Code Architect',
    desc : 'Maintainable, scalable code following industry best practices and design patterns.',
    color: '#6366f1',
  },
  {
    icon : FiCpu,
    title: 'AI Integration Pioneer',
    desc : 'Hands-on experience integrating cutting-edge AI APIs to solve real-world problems.',
    color: '#8b5cf6',
  },
  {
    icon : FiZap,
    title: 'Performance Optimizer',
    desc : 'Deep focus on app speed — memoization, efficient API design, and lazy loading.',
    color: '#06b6d4',
  },
  {
    icon : FiTarget,
    title: 'Problem-First Thinker',
    desc : 'Strong analytical mindset — I debug systematically and build solutions that matter.',
    color: '#10b981',
  },
]

const About = () => {
  const sectionRef  = useRef(null)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-text-block',
        { x: -60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )
      gsap.fromTo('.about-photo-block',
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )
      gsap.fromTo('.about-trait-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-traits', start: 'top 80%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-32 relative overflow-hidden">

      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background : 'radial-gradient(circle,rgba(99,102,241,0.06) 0%,transparent 70%)',
          filter     : 'blur(80px)',
          transform  : 'translate(-50%,-50%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* ── Section Header ─────────────────────────────────── */}
        <div className="text-center mb-16 md:mb-20">
          <div className="section-badge mx-auto w-fit">
            <span>👤</span> About Me
          </div>
          <h2 className="section-title text-white mt-4">
            Crafting Digital{' '}
            <span className="gradient-text">Experiences</span>
          </h2>
          <p className="text-slate-500 text-base mt-4 max-w-xl mx-auto">
            Passionate about building software that makes a measurable difference
          </p>
        </div>

        {/* ── Main Grid: Photo + Bio ──────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">

          {/* ── LEFT: About Photo ─────────────────────────────── */}
          <div className="about-photo-block opacity-0 flex justify-center md:justify-start">
            <AboutPhotoCard imgError={imgError} setImgError={setImgError} />
          </div>

          {/* ── RIGHT: Bio Text ───────────────────────────────── */}
          <div className="about-text-block opacity-0 space-y-5">

            {/* Code card */}
            <div
              className="glass-card p-7 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 w-32 h-32 rounded-br-full opacity-10"
                style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center
                               justify-center text-xl"
                    style={{
                      background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.2))',
                      border    : '1px solid rgba(99,102,241,0.3)',
                    }}
                  >
                    👨‍💻
                  </div>
                  <div>
                    <div className="text-white font-bold">Manoj Gohel</div>
                    <div className="text-indigo-400 text-sm font-mono">
                      MERN Stack Developer
                    </div>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed text-sm mb-4">
                  I'm a passionate MERN Stack Developer from Ahmedabad, India,
                  with a strong foundation in full-stack web development and
                  growing expertise in AI-powered application development. I
                  thrive at the intersection of robust backend engineering and
                  intuitive frontend design.
                </p>

                <p className="text-slate-400 leading-relaxed text-sm mb-4">
                  During my internship at{' '}
                  <span className="text-white font-medium">
                    Raimptech Solutions Pvt. Ltd.
                  </span>
                  , I built enterprise-grade features — developing secure APIs,
                  geolocation-based authentication, and real-time data dashboards
                  used in production.
                </p>

                <p className="text-slate-400 leading-relaxed text-sm">
                  My analytical thinking and systematic debugging approach allow
                  me to tackle complex engineering challenges efficiently. I'm
                  driven to write clean, maintainable code that scales — and to
                  keep growing at the bleeding edge of web technology and AI.
                </p>
              </div>
            </div>

            {/* Info pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: '📍', text: 'Ahmedabad, India'         },
                { icon: '🌐', text: 'English · Hindi · Gujarati'},
                { icon: '🎓', text: 'BCA — Gujarat Vidyapith'   },
                { icon: '⚡', text: 'Open to Full-time Roles'   },
              ].map(({ icon, text }) => (
                <span
                  key={text}
                  className="flex items-center gap-2 px-3 py-2
                             rounded-xl text-xs text-slate-300"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border    : '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <span>{icon}</span> {text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Trait Cards ────────────────────────────────────── */}
        <div className="about-traits grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {traits.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="about-trait-card opacity-0 glass-card-hover p-6 group"
            >
              <div
                className="w-11 h-11 rounded-2xl flex items-center
                           justify-center mb-4
                           transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${color}18`,
                  border    : `1px solid ${color}35`,
                }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────────────────────────
   About Photo Card with decorative elements
────────────────────────────────────────────────────────────────── */
const AboutPhotoCard = ({ imgError, setImgError }) => {
  return (
    <div className="relative w-fit mx-auto">

      {/* ── Decorative background squares ─────────────────────── */}
      <div
        className="absolute -top-3 -left-3 w-full h-full rounded-3xl"
        style={{ border: '1px solid rgba(99,102,241,0.2)', borderRadius: '24px' }}
      />
      <div
        className="absolute -top-6 -left-6 w-full h-full rounded-3xl"
        style={{ border: '1px solid rgba(99,102,241,0.1)', borderRadius: '24px' }}
      />

      {/* ── Main photo box ────────────────────────────────────── */}
      <div
        className="relative w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96
                   rounded-3xl overflow-hidden"
        style={{
          border    : '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(10,10,20,0.8)',
          boxShadow : '0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.1)',
        }}
      >
        {/* Photo */}
        {!imgError ? (
          <img
            src={profile1}
            alt="Manoj Gohel"
            className="w-full h-full object-cover object-top
                       transition-transform duration-700 hover:scale-105"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <AboutFallback />
        )}

        {/* Bottom overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 p-4"
          style={{
            background: 'linear-gradient(0deg,rgba(10,10,20,0.95) 0%,transparent 100%)',
          }}
        >
          <div className="text-white font-bold text-sm">Manoj Gohel</div>
          <div className="text-indigo-400 text-xs font-mono">MERN Stack Developer</div>
        </div>
      </div>

      {/* ── Experience badge ──────────────────────────────────── */}
      <motion.div
        className="absolute -right-5 top-8 px-3 py-2.5 rounded-2xl text-center"
        style={{
          background: 'rgba(10,10,20,0.95)',
          border    : '1px solid rgba(99,102,241,0.3)',
          boxShadow : '0 8px 24px rgba(0,0,0,0.4)',
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="text-xl font-black gradient-text">5mo</div>
        <div className="text-slate-400 text-xs leading-tight">Industry<br/>Experience</div>
      </motion.div>

      {/* ── Projects badge ────────────────────────────────────── */}
      <motion.div
        className="absolute -left-5 bottom-12 px-3 py-2.5 rounded-2xl text-center"
        style={{
          background: 'rgba(10,10,20,0.95)',
          border    : '1px solid rgba(16,185,129,0.3)',
          boxShadow : '0 8px 24px rgba(0,0,0,0.4)',
        }}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        <div className="text-xl font-black gradient-text-green">2+</div>
        <div className="text-slate-400 text-xs leading-tight">Live<br/>Projects</div>
      </motion.div>

      {/* ── Tech stack badge ──────────────────────────────────── */}
      <motion.div
        className="absolute -bottom-5 right-4 px-4 py-2 rounded-xl
                   flex items-center gap-2"
        style={{
          background: 'linear-gradient(135deg,rgba(99,102,241,0.9),rgba(139,92,246,0.9))',
          boxShadow : '0 8px 24px rgba(99,102,241,0.4)',
        }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <span className="text-white text-xs font-bold">MERN + AI</span>
        <span>🚀</span>
      </motion.div>

    </div>
  )
}

const AboutFallback = () => (
  <div
    className="w-full h-full flex flex-col items-center justify-center gap-3"
    style={{
      background: 'linear-gradient(135deg,rgba(99,102,241,0.12),rgba(139,92,246,0.08))',
    }}
  >
    <div
      className="w-20 h-20 rounded-full flex items-center justify-center
                 text-3xl font-black text-white"
      style={{
        background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
        boxShadow : '0 0 30px rgba(99,102,241,0.4)',
      }}
    >
      MG
    </div>
    <span className="text-slate-400 text-xs font-mono text-center px-4">
      Add photo to<br />/public/images/manoj-about.jpg
    </span>
  </div>
)

export default About