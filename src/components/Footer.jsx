import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import { NAV_LINKS, CONTACT_INFO } from '../utils/constants'
import profile from "../../public/assets/profile.jpg"; 

/**
 * Clean, minimal footer
 */
const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 py-12 overflow-hidden">
      {/* Subtle bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(0deg, rgba(99,102,241,0.03) 0%, transparent 100%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
  className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden"
  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
>
  <img
    src={profile}
    alt="Profile"
    className="w-full h-full object-cover"
  />
</div>
            <div>
              <div className="text-white font-bold text-sm">Manoj Gohel</div>
              <div className="text-slate-500 text-xs font-mono">MERN Stack Developer</div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.slice(1).map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="text-slate-500 hover:text-white text-xs transition-colors animated-underline"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, href: CONTACT_INFO.github, label: 'GitHub' },
              { icon: FiLinkedin, href: CONTACT_INFO.linkedin, label: 'LinkedIn' },
              { icon: FiMail, href: `mailto:${CONTACT_INFO.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                whileHover={{ scale: 1.15, borderColor: 'rgba(99,102,241,0.4)' }}
                aria-label={label}
              >
                <Icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
          <p className="text-slate-600 text-xs font-mono">
            © {year} Manoj Gohel. All rights reserved.
          </p>
          {/* <p className="text-slate-600 text-xs flex items-center gap-1">
            Crafted with{' '}
            <FiHeart size={11} className="text-red-500/70" />{' '}
            using React, Tailwind & Framer Motion
          </p> */}
        </div>
      </div>
    </footer>
  )
}

export default Footer