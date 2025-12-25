import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations'

/**
 * Hero section with headline, description, and CTAs
 * Full viewport height with scroll indicator
 */
export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-neutral-950">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-neutral-950/70" />

      {/* Decorative elements */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/5 blur-3xl" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-tactical-700/20 blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          {/* Badge */}
          <motion.div variants={staggerItem} className="mb-6">
            <span className="glass-orange inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary-500" />
              Combat-Proven Technology
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={staggerItem}
            className="mb-6 font-display text-display-lg font-bold tracking-tight text-white md:text-display-xl lg:text-display-2xl"
          >
            Defending the{' '}
            <span className="text-gradient">Future</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={staggerItem}
            className="mx-auto mb-8 max-w-2xl text-lg text-neutral-400 md:text-xl"
          >
            Combat-proven FPV drones designed for modern warfare.
            NATO-standard quality. Battlefield-tested reliability.
            24/7 support for mission-critical operations.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              <Link to="/products">Explore Products</Link>
            </Button>
            <Button variant="outline" size="lg">
              <Link to="/contact">Contact Sales</Link>
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={staggerItem}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-neutral-500"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-primary-500">1000+</span>
              <span>Drones Deployed</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-primary-500">99.9%</span>
              <span>Mission Success</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-primary-500">24/7</span>
              <span>Support</span>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-neutral-500"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
