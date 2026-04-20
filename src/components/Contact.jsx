import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCopy,
  FiCheck,
} from 'react-icons/fi'
import { CONTACT_INFO } from '../utils/constants'

gsap.registerPlugin(ScrollTrigger)

const contactItems = [
  {
    icon: FiMail,
    label: 'Email',
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    color: '#6366f1',
    copyable: true,
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: CONTACT_INFO.phone,
    href: `tel:${CONTACT_INFO.phone}`,
    color: '#10b981',
    copyable: true,
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: CONTACT_INFO.location,
    href: '#',
    color: '#f59e0b',
    copyable: false,
  },
]

/**
 * Contact Section — with copy-to-clipboard + form teaser
 */
const Contact = () => {
  const sectionRef = useRef(null)
  const [copied, setCopied] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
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

  const handleCopy = async (value, key) => {
    await navigator.clipboard.writeText(value)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* BG gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="section-badge mx-auto w-fit">
            <span>📬</span> Get In Touch
          </div>
          <h2 className="section-title text-white mt-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-500 text-base mt-4 max-w-xl mx-auto">
            I'm currently open to new opportunities. Whether you have a project, a question,
            or just want to say hi — my inbox is always open!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left — Contact Cards */}
          <div className="space-y-4">
            <p className="text-slate-300 text-base leading-relaxed mb-6">
              I'm a{' '}
              <span className="text-white font-medium">MERN Stack Developer</span> actively
              seeking full-time roles or exciting freelance projects. I bring hands-on
              experience, strong problem-solving skills, and genuine passion for building
              impactful software.
            </p>

            {contactItems.map(({ icon: Icon, label, value, href, color, copyable }) => (
              <motion.div
                key={label}
                className="contact-item opacity-0 glass-card-hover p-5 flex items-center gap-4 group"
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-slate-500 font-mono uppercase tracking-wider mb-0.5">
                    {label}
                  </div>
                  <a
                    href={href}
                    className="text-slate-300 text-sm font-medium hover:text-white transition-colors truncate block"
                  >
                    {value}
                  </a>
                </div>
                {copyable && (
                  <button
                    onClick={() => handleCopy(value, label)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-all duration-200 flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                    title="Copy to clipboard"
                  >
                    {copied === label ? (
                      <FiCheck size={14} className="text-emerald-400" />
                    ) : (
                      <FiCopy size={14} />
                    )}
                  </button>
                )}
              </motion.div>
            ))}

            {/* Social Links */}
            <div className="contact-item opacity-0 pt-4 flex gap-3">
              {[
                { icon: FiGithub, href: CONTACT_INFO.github, label: 'GitHub', color: '#ffffff' },
                { icon: FiLinkedin, href: CONTACT_INFO.linkedin, label: 'LinkedIn', color: '#0077b5' },
              ].map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 glass-card-hover py-3 px-4 flex items-center justify-center gap-2 text-slate-400 hover:text-white text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                >
                  <Icon size={16} />
                  {label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right — CTA Card */}
          <div className="contact-item opacity-0">
            <motion.div
              className="relative rounded-2xl overflow-hidden p-8"
              style={{
                background: 'rgba(99,102,241,0.06)',
                border: '1px solid rgba(99,102,241,0.18)',
                boxShadow: '0 20px 60px rgba(99,102,241,0.08)',
              }}
              whileHover={{
                boxShadow: '0 30px 80px rgba(99,102,241,0.15)',
                borderColor: 'rgba(99,102,241,0.3)',
              }}
            >
              {/* Glow orbs */}
              <div
                className="absolute top-0 left-0 w-48 h-48 rounded-full pointer-events-none opacity-30"
                style={{
                  background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                }}
              />
              <div
                className="absolute bottom-0 right-0 w-36 h-36 rounded-full pointer-events-none opacity-20"
                style={{
                  background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
                  filter: 'blur(30px)',
                }}
              />

              <div className="relative z-10">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-white font-bold text-xl mb-3">
                  Ready to Build Something Amazing?
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-7">
                  Whether it's a startup MVP, enterprise application, AI-powered tool, or anything
                  in between — I'm ready to bring your vision to life with clean code and
                  exceptional attention to detail.
                </p>

                <div className="space-y-3">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <FiSend size={16} />
                    Send Me an Email
                  </a>
                  <a
                    href="/resume.pdf"
                    download="Manoj_Gohel_Resume.pdf"
                    className="btn-outline w-full flex items-center justify-center gap-2 text-center"
                  >
                    Download Resume
                  </a>
                </div>

                {/* Availability badge */}
                <div className="mt-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-slate-400">
                    Available for full-time roles & freelance
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact