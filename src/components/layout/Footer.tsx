import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Send,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'
import { Container } from '@/components/common/Container'
import { NAV_LINKS, SITE_CONFIG } from '@/utils/constants'
import { cn } from '@/utils/cn'

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Telegram', icon: Send, href: '#' },
]

const footerLinks = {
  products: [
    { label: 'Kozak', href: '/products/kozak' },
    { label: 'Sich', href: '/products/sich' },
    { label: 'Bulava', href: '/products/bulava' },
    { label: 'Accessories', href: '/products?category=accessories' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Partners', href: '/partners' },
    { label: 'News', href: '/blog' },
    { label: 'Careers', href: '/careers' },
  ],
  support: [
    { label: 'Contact', href: '/contact' },
    { label: 'Documentation', href: '/docs' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Warranty', href: '/warranty' },
  ],
}

/**
 * Site footer with navigation, contact info, and social links
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      {/* Main footer content */}
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-4">
          {/* Brand & description */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="mb-4 flex items-center gap-2 text-xl font-bold text-white"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500">
                <span className="text-lg font-bold">V</span>
              </div>
              <span className="font-display">Vartadrone</span>
            </Link>
            <p className="mb-6 text-sm text-neutral-400">
              {SITE_CONFIG.description}
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400 transition-colors hover:bg-primary-500 hover:text-white"
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-2">
            {/* Products */}
            <div>
              <h3 className="mb-4 font-semibold text-white">Products</h3>
              <ul className="space-y-3">
                {footerLinks.products.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-neutral-400 transition-colors hover:text-primary-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="mb-4 font-semibold text-white">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-neutral-400 transition-colors hover:text-primary-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="mb-4 font-semibold text-white">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-neutral-400 transition-colors hover:text-primary-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-1">
            <h3 className="mb-4 font-semibold text-white">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 text-sm text-neutral-400 transition-colors hover:text-primary-400"
                >
                  <Mail className="h-5 w-5 shrink-0 text-primary-500" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-3 text-sm text-neutral-400 transition-colors hover:text-primary-400"
                >
                  <Phone className="h-5 w-5 shrink-0 text-primary-500" />
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <MapPin className="h-5 w-5 shrink-0 text-primary-500" />
                <span>Kyiv, Ukraine</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <p className="text-sm text-neutral-500">
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-300"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  )
}
