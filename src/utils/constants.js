// ============================================================
// CONSTANTS — All portfolio data centralized
// ============================================================

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const SKILLS = {
  frontend: [
    { name: 'React.js', level: 90, color: '#61DAFB' },
    { name: 'Next.js', level: 85, color: '#ffffff' },
    { name: 'JavaScript ES6+', level: 88, color: '#F7DF1E' },
    { name: 'HTML5 & CSS3', level: 92, color: '#E34F26' },
    { name: 'Material-UI', level: 80, color: '#007FFF' },
    { name: 'Responsive Design', level: 88, color: '#06b6d4' },
    { name: 'Tailwind CSS', level: 82, color: '#38bdf8' },
  ],
  backend: [
    { name: 'Node.js', level: 85, color: '#339933' },
    { name: 'Express.js', level: 85, color: '#ffffff' },
    { name: 'RESTful APIs', level: 88, color: '#6366f1' },
    { name: 'JWT Auth', level: 83, color: '#8b5cf6' },
    { name: 'Middleware & Security', level: 80, color: '#f59e0b' },
  ],
  database: [
    { name: 'MongoDB', level: 85, color: '#47A248' },
    { name: 'Mongoose', level: 83, color: '#800020' },
  ],
  aiIntegration: [
    { name: 'Gemini API', level: 80, color: '#4285F4' },
    { name: 'Resume Analysis', level: 78, color: '#34A853' },
    { name: 'Skill Gap Detection', level: 75, color: '#FBBC04' },
  ],
  tools: [
    { name: 'Git & GitHub', level: 88, color: '#f05032' },
    { name: 'Postman', level: 85, color: '#FF6C37' },
    { name: 'Multer', level: 80, color: '#6366f1' },
    { name: 'Puppeteer', level: 75, color: '#40b5a4' },
    { name: 'Context API', level: 85, color: '#61DAFB' },
    { name: 'Axios', level: 88, color: '#5A29E4' },
  ],
}

export const PROJECTS = [
  {
    id: 1,
    title: 'Attendance Management System',
    subtitle: 'Enterprise-Grade Full-Stack Platform',
    description:
      'A comprehensive, enterprise-grade Attendance Management System built for real-world organizational use. The platform enables secure, location-verified employee check-ins with real-time data visualization and full admin control.',
    longDescription: `Built a production-ready full-stack Attendance Management System featuring geolocation-based check-in/check-out with device restriction enforcement. The system includes a dynamic admin dashboard powered by real-time Line and Pie charts, giving administrators instant visibility into attendance trends. Developed robust REST API services covering employee lifecycle management, attendance records, and administrative controls. Implemented a polished, responsive UI with dynamic history filters, error boundaries, and comprehensive validation across all user interactions.`,
    features: [
      'Geolocation-based check-in/check-out with device restrictions',
      'Real-time dashboard with Line & Pie chart analytics',
      'Employee management APIs with full CRUD operations',
      'Dynamic attendance history with advanced filters',
      'Responsive UI with comprehensive error handling',
      'Admin panel with role-based access control',
    ],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Material-UI'],
    techColors: {
      'Next.js': '#ffffff',
      'TypeScript': '#3178C6',
      'Node.js': '#339933',
      'Express.js': '#888888',
      'MongoDB': '#47A248',
      'Material-UI': '#007FFF',
    },
    gradient: 'from-indigo-500/20 via-purple-500/10 to-transparent',
    accentColor: '#6366f1',
    period: 'Jan 2025 – May 2025',
    category: 'Full-Stack',
    github: 'https://github.com/ManojGohel1620/AI-Job-Preparation-Platform',
    live: '#',
    icon: '📊',
  },
  {
    id: 2,
    title: 'AI Job Preparation Platform',
    subtitle: 'Gen AI-Powered Career Assistant',
    description:
      'A sophisticated, AI-powered job preparation platform that leverages Google\'s Gemini API to provide personalized career coaching, resume optimization, and interview preparation at scale.',
    longDescription: `Engineered a cutting-edge full-stack Gen AI platform that transforms how job seekers prepare for their careers. Integrated Google Gemini AI to deliver intelligent resume analysis, pinpoint skill gaps against job descriptions, and auto-generate targeted interview questions. Built a secure authentication pipeline with JWT and token blacklisting to prevent session hijacking. Developed file upload and parsing infrastructure using Multer, and implemented ATS-optimized PDF resume generation with Puppeteer. Optimized frontend performance through strategic memoization, custom hooks, and efficient API caching for seamless UX.`,
    features: [
      'Gemini AI-powered resume analysis & optimization',
      'Intelligent skill gap detection against job descriptions',
      'Personalized interview question generation',
      'JWT auth with token blacklisting security',
      'ATS-optimized PDF resume generation (Puppeteer)',
      'Protected routes & role-based access control',
      'Performance optimization via memoization',
      'Resume upload & parsing via Multer',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI', 'JWT', 'Puppeteer'],
    techColors: {
      'React.js': '#61DAFB',
      'Node.js': '#339933',
      'Express.js': '#888888',
      'MongoDB': '#47A248',
      'Gemini AI': '#4285F4',
      'JWT': '#8b5cf6',
      'Puppeteer': '#40b5a4',
    },
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    accentColor: '#06b6d4',
    period: 'Jan 2026 – Mar 2026',
    category: 'AI / Full-Stack',
    github: 'https://github.com/ManojGohel1620/AI-Job-Preparation-Platform',
    live: '#',
    icon: '🤖',
  },
]

export const EXPERIENCE = [
  {
    id: 1,
    role: 'MERN Stack Developer',
    type: 'Internship',
    company: 'Raimptech Solutions Pvt. Ltd.',
    location: 'Ahmedabad, India',
    period: 'Jan 2025 – May 2025',
    duration: '5 Months',
    description:
      'Contributed as a MERN Stack Developer Intern, working on production-level full-stack applications. Developed scalable features, implemented secure authentication flows, and collaborated on enterprise attendance management systems.',
    highlights: [
      'Developed full-stack features using the MERN ecosystem',
      'Built secure REST APIs with Node.js & Express.js',
      'Implemented geolocation-based attendance features',
      'Designed real-time data visualization dashboards',
      'Demonstrated strong analytical thinking and debugging skills',
      'Delivered responsive, user-centered UI/UX designs',
    ],
    color: '#6366f1',
  },
]

export const EDUCATION = [
  {
    id: 1,
    degree: 'Bachelor of Computer Applications (BCA)',
    major: 'Computer Science',
    institution: 'Gujarat Vidyapith',
    location: 'Ahmedabad, India',
    period: 'Oct 2022 – May 2025',
    cgpa: '6.45',
    icon: '🎓',
    color: '#6366f1',
  },
  {
    id: 2,
    degree: 'Higher Secondary Certificate (HSC)',
    major: 'Science Stream',
    institution: 'Gujarat Board',
    location: 'Gujarat, India',
    period: 'Jun 2019 – Apr 2020',
    icon: '📚',
    color: '#8b5cf6',
  },
  {
    id: 3,
    degree: 'Secondary School Certificate (SSC)',
    major: 'General',
    institution: 'Gujarat Board',
    location: 'Gujarat, India',
    period: 'Jun 2017 – Apr 2018',
    icon: '🏫',
    color: '#06b6d4',
  },
]

export const ACHIEVEMENTS = [
  {
    id: 1,
    icon: '🤖',
    title: 'AI-Powered Application Developer',
    description:
      'Successfully integrated Google Gemini AI API into a production web application for intelligent resume analysis, skill gap detection, and personalized interview preparation — demonstrating cutting-edge AI/ML integration skills.',
    color: '#6366f1',
    stat: 'Gen AI',
    statLabel: 'Integrated',
  },
  {
    id: 2,
    icon: '🚀',
    title: 'Full-Stack Project Architect',
    description:
      'Independently architected and delivered two production-grade full-stack applications from concept to deployment — spanning complex authentication, database design, API development, and modern frontend engineering.',
    color: '#8b5cf6',
    stat: '2',
    statLabel: 'Live Projects',
  },
  {
    id: 3,
    icon: '🔐',
    title: 'Security Implementation Expert',
    description:
      'Engineered enterprise-grade security systems including JWT authentication with token blacklisting, role-based access control, protected routes, and geolocation-based device restrictions for enhanced application integrity.',
    color: '#06b6d4',
    stat: '100%',
    statLabel: 'Secure Auth',
  },
  {
    id: 4,
    icon: '⚡',
    title: 'Performance Optimization Specialist',
    description:
      'Applied advanced performance techniques including React memoization, efficient API caching, lazy loading, and optimized state management — delivering consistently smooth, high-performance user experiences.',
    color: '#10b981',
    stat: '3x',
    statLabel: 'Faster UX',
  },
]

export const CONTACT_INFO = {
  email: 'gohelmanoj2003@gmail.com',
  phone: '+91 9510651300',
  location: 'Ahmedabad, India',
  github: 'https://github.com/ManojGohel1620/AI-Job-Preparation-Platform',
  linkedin: 'https://www.linkedin.com/in/gohel-manoj-865959340?utm_source=share_via&utm_content=profile&utm_medium=member_android',
}