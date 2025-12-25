import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { staggerContainer, staggerItem } from '@/utils/animations'
import { testimonials } from '@/data/testimonials'

/**
 * Testimonials section with customer quotes
 */
export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 py-24 lg:py-32">
      {/* Section number */}
      <div className="absolute left-8 top-24 hidden text-[200px] font-bold leading-none text-neutral-800/30 lg:block">
        03
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section header */}
          <motion.div variants={staggerItem} className="mb-12 lg:mb-16">
            <span className="mb-2 inline-block text-sm font-medium uppercase tracking-widest text-primary-500">
              Testimonials
            </span>
            <h2 className="mb-4 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Trusted by Those Who{' '}
              <span className="text-gradient">Defend Freedom</span>
            </h2>
          </motion.div>

          {/* Testimonials grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={staggerItem}
                className="group"
              >
                <blockquote className="glass h-full rounded-2xl p-6 transition-all duration-300 hover:border-primary-500/30 md:p-8">
                  {/* Quote icon */}
                  <Quote className="mb-4 h-8 w-8 text-primary-500/50" />

                  {/* Quote text */}
                  <p className="mb-6 text-lg text-neutral-300">
                    "{testimonial.quote}"
                  </p>

                  {/* Author info */}
                  <footer className="flex items-center gap-4">
                    {/* Avatar placeholder */}
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500/20 font-bold text-primary-500">
                      {testimonial.author[0]}
                    </div>
                    <div>
                      <cite className="not-italic">
                        <span className="block font-semibold text-white">
                          {testimonial.author}
                        </span>
                        <span className="text-sm text-neutral-400">
                          {testimonial.role}, {testimonial.organization}
                        </span>
                      </cite>
                    </div>
                  </footer>
                </blockquote>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
