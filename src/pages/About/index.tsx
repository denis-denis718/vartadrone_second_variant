import { motion } from 'framer-motion'
import { Shield, Target, Users, Award } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { pageTransition, staggerContainer, staggerItem } from '@/utils/animations'

const values = [
  {
    icon: Shield,
    title: 'Reliability',
    description: 'Every product is tested in real-world conditions to ensure mission success.',
  },
  {
    icon: Target,
    title: 'Precision',
    description: 'We engineer our drones to deliver exceptional accuracy and performance.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We work closely with operators to continuously improve our solutions.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We never compromise on quality or safety in our pursuit of innovation.',
  },
]

/**
 * About page
 */
function About() {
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
              About Us
            </span>
            <h1 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Our <span className="text-gradient">Mission</span>
            </h1>
            <p className="text-lg text-neutral-400">
              We are a Ukrainian defense technology company dedicated to developing
              advanced drone systems that protect those who defend freedom and democracy.
            </p>
          </div>
        </Container>
      </section>

      {/* Story */}
      <section className="bg-neutral-900 py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 font-display text-3xl font-bold text-white md:text-4xl">
                Born from Necessity, Built for Victory
              </h2>
              <div className="space-y-4 text-neutral-400">
                <p>
                  Vartadrone was founded in 2022 in response to the urgent need for
                  reliable, effective drone systems on the modern battlefield.
                </p>
                <p>
                  Our team combines experienced engineers, military advisors, and
                  innovation experts who understand the critical importance of
                  reliable equipment in life-or-death situations.
                </p>
                <p>
                  Today, our drones serve with Ukrainian forces across the front lines,
                  providing reconnaissance, strike capabilities, and tactical advantage.
                </p>
              </div>
            </div>
            <div className="glass aspect-video rounded-2xl bg-neutral-800" />
          </div>
        </Container>
      </section>

      {/* Values */}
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
                Our Core Values
              </h2>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <motion.div key={value.title} variants={staggerItem}>
                  <div className="glass h-full rounded-2xl p-6 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
                      <value.icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">{value.title}</h3>
                    <p className="text-sm text-neutral-400">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <div className="h-12" />
    </motion.div>
  )
}

export default About
