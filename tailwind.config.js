/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // ✅ ADD THIS — custom xs breakpoint
    screens: {
      'xs' : '380px',
      'sm' : '640px',
      'md' : '768px',
      'lg' : '1024px',
      'xl' : '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary      : "#0a0a0f",
        secondary    : "#12121a",
        accent       : "#6366f1",
        accentPurple : "#8b5cf6",
        accentCyan   : "#06b6d4",
        accentGreen  : "#10b981",
        glass        : "rgba(255,255,255,0.04)",
        glassBorder  : "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        sans : ['Inter', 'system-ui', 'sans-serif'],
        mono : ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient'  : 'radial-gradient(ellipse at center, rgba(99,102,241,0.15) 0%, transparent 70%)',
      },
      animation: {
        'float'      : 'float 6s ease-in-out infinite',
        'glow-pulse' : 'glowPulse 2s ease-in-out infinite',
        'shimmer'    : 'shimmer 2.5s linear infinite',
        'gradient-x' : 'gradientX 3s ease infinite',
        'spin-slow'  : 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)'   },
          '50%'     : { transform: 'translateY(-20px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(99,102,241,0.3)' },
          '50%'     : { boxShadow: '0 0 40px rgba(99,102,241,0.6), 0 0 60px rgba(139,92,246,0.3)' },
        },
        shimmer: {
          '0%'  : { backgroundPosition: '-1000px 0'  },
          '100%': { backgroundPosition:  '1000px 0'  },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0%   50%' },
          '50%'     : { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}