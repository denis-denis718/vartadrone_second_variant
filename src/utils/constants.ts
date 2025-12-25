// Site configuration
export const SITE_CONFIG = {
  name: 'Vartadrone',
  tagline: 'Defending the Future',
  description: 'Combat-proven FPV drones for modern warfare. NATO-standard quality, battlefield-tested technology.',
  url: 'https://vartadrone.com',
  email: 'info@vartadrone.com',
  phone: '+380 XX XXX XX XX',
} as const

// Navigation links
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/partners', label: 'Partners' },
  { href: '/blog', label: 'News' },
  { href: '/contact', label: 'Contact' },
] as const

// Social links
export const SOCIAL_LINKS = [
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'YouTube', href: '#', icon: 'youtube' },
  { name: 'Telegram', href: '#', icon: 'telegram' },
  { name: 'LinkedIn', href: '#', icon: 'linkedin' },
] as const

// Border radius tokens
export const BORDER_RADIUS = {
  none: '0',
  sm: '0.375rem',    // 6px - buttons, badges
  md: '0.5rem',      // 8px - inputs
  lg: '0.75rem',     // 12px - cards
  xl: '1rem',        // 16px - larger cards
  '2xl': '1.5rem',   // 24px - hero elements
  full: '9999px',    // pills
} as const

// Shadow tokens
export const SHADOWS = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  glow: '0 0 40px rgba(240, 138, 36, 0.3)',
  'glow-sm': '0 0 20px rgba(240, 138, 36, 0.2)',
  'glow-lg': '0 0 60px rgba(240, 138, 36, 0.4)',
} as const

// Transition durations
export const TRANSITIONS = {
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
  slower: '500ms',
} as const

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

// Z-index scale
export const Z_INDEX = {
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  overlay: 400,
  modal: 500,
  popover: 600,
  toast: 700,
  tooltip: 800,
} as const

// Stats data for home page
export const STATS = [
  { value: 1000, suffix: '+', label: 'Drones Deployed' },
  { value: 50, suffix: '+', label: 'Partner Organizations' },
  { value: 99.9, suffix: '%', label: 'Mission Success Rate' },
  { value: 24, suffix: '/7', label: 'Support Available' },
] as const
