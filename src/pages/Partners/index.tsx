import { motion } from 'framer-motion'
import { Handshake, Shield, Zap, Globe } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { pageTransition, staggerContainer, staggerItem } from '@/utils/animations'
import { partners } from '@/data/partners'

const benefits = [
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Access to NATO-standard, battle-tested drone systems.',
  },
  {
    icon: Zap,
    title: 'Priority Support',
    description: '24/7 dedicated support and rapid response for partner organizations.',
  },
  {
    icon: Handshake,
    title: 'Custom Solutions',
    description: 'Tailored drone configurations to meet your specific operational needs.',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Join a growing network of defense and humanitarian organizations.',
  },
]

/**
 * Partners page
 */
function Partners() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-24"
    >
      {/* Hero */}
      <section className="bg-neutral-950 py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary-500">
              Partners
            </span>
            <h1 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Trusted <span className="text-gradient">Partners</span>
            </h1>
            <p className="text-lg text-neutral-400">
              We work with leading defense organizations, government agencies,
              and humanitarian groups to deliver mission-critical drone solutions.
            </p>
          </div>
        </Container>
      </section>

      {/* Partners grid */}
      <section className="bg-neutral-900 py-16 lg:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
          >
            {partners.map((partner) => (
              <motion.div key={partner.id} variants={staggerItem}>
                <div className="glass flex h-32 items-center justify-center rounded-xl p-6 transition-all duration-300 hover:border-primary-500/30">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-12 w-auto max-w-full object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-neutral-950 py-16 lg:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={staggerItem} className="mb-12 text-center">
              <h2 className="mb-4 font-display text-3xl font-bold text-white md:text-4xl">
                Partnership Benefits
              </h2>
              <p className="text-neutral-400">
                Why organizations choose to partner with Vartadrone
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <motion.div key={benefit.title} variants={staggerItem}>
                  <div className="glass h-full rounded-2xl p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
                      <benefit.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-white">{benefit.title}</h3>
                    <p className="text-sm text-neutral-400">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-neutral-900 py-16 lg:py-24">
        <Container>
          <div className="glass mx-auto max-w-2xl rounded-3xl p-8 text-center lg:p-12">
            <h2 className="mb-4 font-display text-3xl font-bold text-white">
              Become a Partner
            </h2>
            <p className="mb-8 text-neutral-400">
              Interested in partnering with Vartadrone? Get in touch with our
              partnership team to discuss opportunities.
            </p>
            <Button variant="primary" size="lg">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>

      <div className="h-12" />
    </motion.div>
  )
}

export default Partners
