import type { ReactNode, HTMLAttributes } from 'react'

// Base component props
export interface BaseProps {
  className?: string
  children?: ReactNode
}

// Button variants
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

export interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  disabled?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  type?: 'button' | 'submit' | 'reset'
}

// Card variants
export type CardVariant = 'default' | 'glass' | 'glass-light' | 'glass-orange' | 'outlined'

export interface CardProps extends BaseProps {
  variant?: CardVariant
  hoverable?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

// Badge variants
export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'tactical'

export interface BadgeProps extends BaseProps {
  variant?: BadgeVariant
  size?: 'sm' | 'md'
}

// Input types
export interface InputProps extends HTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
}

// Modal types
export interface ModalProps extends BaseProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

// Navigation types
export interface NavLink {
  href: string
  label: string
  isExternal?: boolean
}

export interface NavLinkWithChildren extends NavLink {
  children?: NavLink[]
}

// Testimonial type
export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  organization: string
  avatar?: string
}

// Partner type
export interface Partner {
  id: string
  name: string
  logo: string
  url?: string
  description?: string
}

// Blog post type
export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  author: string
  publishedAt: string
  category: string
  readTime: number
}

// Form types
export interface ContactFormData {
  name: string
  email: string
  organization?: string
  subject: string
  message: string
}

export interface LeadFormData {
  name: string
  email: string
  organization?: string
  phone?: string
}

// Animation props
export interface AnimationProps {
  delay?: number
  duration?: number
  once?: boolean
}
