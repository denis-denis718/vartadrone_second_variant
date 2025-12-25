import type { Variants, Transition } from 'framer-motion'

// Common easing curves
export const EASING = {
  easeOut: [0.25, 0.46, 0.45, 0.94],
  easeIn: [0.55, 0.055, 0.675, 0.19],
  easeInOut: [0.645, 0.045, 0.355, 1],
  spring: { type: 'spring', stiffness: 300, damping: 30 },
} as const

// Common transitions
export const TRANSITIONS: Record<string, Transition> = {
  fast: { duration: 0.15, ease: EASING.easeOut },
  normal: { duration: 0.3, ease: EASING.easeOut },
  slow: { duration: 0.5, ease: EASING.easeOut },
  slower: { duration: 0.8, ease: EASING.easeOut },
  spring: EASING.spring,
}

// Fade in animation
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: TRANSITIONS.normal,
  },
}

// Fade in from bottom
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASING.easeOut },
  },
}

// Fade in from left
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASING.easeOut },
  },
}

// Fade in from right
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASING.easeOut },
  },
}

// Scale up animation
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASING.easeOut },
  },
}

// Stagger container for children
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

// Stagger container with faster stagger
export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
}

// Stagger item (child of stagger container)
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASING.easeOut },
  },
}

// Slide in from left (for navigation)
export const slideInLeft: Variants = {
  hidden: { x: '-100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: EASING.easeOut },
  },
  exit: {
    x: '-100%',
    opacity: 0,
    transition: { duration: 0.2, ease: EASING.easeIn },
  },
}

// Slide in from right (for mobile menu)
export const slideInRight: Variants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: EASING.easeOut },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.2, ease: EASING.easeIn },
  },
}

// Page transition variants
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASING.easeOut },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: EASING.easeIn },
  },
}

// Hero text animation (staggered characters)
export const heroText: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
  },
}

export const heroChar: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASING.easeOut },
  },
}

// Button hover animation
export const buttonHover = {
  scale: 1.02,
  transition: { duration: 0.2 },
}

export const buttonTap = {
  scale: 0.98,
}

// Card hover animation
export const cardHover = {
  y: -4,
  transition: { duration: 0.2 },
}

// Glow pulse animation
export const glowPulse: Variants = {
  initial: { boxShadow: '0 0 20px rgba(240, 138, 36, 0.2)' },
  animate: {
    boxShadow: [
      '0 0 20px rgba(240, 138, 36, 0.2)',
      '0 0 40px rgba(240, 138, 36, 0.4)',
      '0 0 20px rgba(240, 138, 36, 0.2)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Number counter animation helper
export const counterAnimation = {
  duration: 2,
  ease: EASING.easeOut,
}
