import { motion } from 'framer-motion'
import { Shield, Zap, Headphones } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations'

const features = [
  {
    icon: Shield,
    title: 'Battle-Tested Reliability',
    description: 'Every drone is tested in real combat conditions by Ukrainian forces before reaching you.',
  },
  {
    icon: Zap,
    title: 'Cutting-Edge Technology',
    description: 'NATO-standard components and encrypted communications ensure mission success.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our team is available around the clock to support your operations.',
  },
]

/**
 * Mission section with company values
 */
export function MissionSection() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 py-24 lg:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950" />

      {/* Section number */}
      <div className="absolute right-8 top-24 hidden text-[200px] font-bold leading-none text-neutral-800/30 lg:block">
        02
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section header */}
          <motion.div variants={staggerItem} className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-2 inline-block text-sm font-medium uppercase tracking-widest text-primary-500">
              Our Mission
            </span>
            <h2 className="mb-6 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Empowering Defenders with{' '}
              <span className="text-gradient">Superior Technology</span>
            </h2>
            <p className="text-lg text-neutral-400">
              We are committed to providing the most reliable, advanced, and
              effective drone systems to those who protect freedom and democracy.
            </p>
          </motion.div>

          {/* Features grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                className="group"
              >
                <div className="glass rounded-2xl p-8 text-center transition-all duration-300 hover:border-primary-500/30 hover:shadow-glow-sm">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500"
                  >
                    <feature.icon className="h-8 w-8" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="mb-3 font-display text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-400">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
