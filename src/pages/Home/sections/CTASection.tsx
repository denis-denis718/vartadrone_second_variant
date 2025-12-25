import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { staggerContainer, staggerItem } from '@/utils/animations'

/**
 * CTA section with lead capture form
 */
export function CTASection() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitted(true)
    setIsLoading(false)
  }

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-24 lg:py-32">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-3xl" />
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Section header */}
          <motion.div variants={staggerItem}>
            <h2 className="mb-4 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Ready to Elevate Your{' '}
              <span className="text-gradient">Mission Capabilities</span>?
            </h2>
            <p className="mb-8 text-lg text-neutral-400">
              Get in touch with our team to discuss your requirements and receive
              a customized solution for your operations.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div variants={staggerItem}>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="mx-auto max-w-md">
                <div className="glass flex flex-col gap-3 rounded-2xl p-2 sm:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 rounded-xl bg-neutral-800 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isLoading}
                    rightIcon={<Send className="h-4 w-4" />}
                  >
                    Get Started
                  </Button>
                </div>
                <p className="mt-3 text-sm text-neutral-500">
                  We'll respond within 24 hours. No spam, ever.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass mx-auto max-w-md rounded-2xl p-8"
              >
                <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-500" />
                <h3 className="mb-2 text-xl font-bold text-white">
                  Thank You!
                </h3>
                <p className="text-neutral-400">
                  We've received your request and will be in touch soon.
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Contact alternatives */}
          <motion.div
            variants={staggerItem}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-neutral-400"
          >
            <div>
              Or contact us directly:
            </div>
            <a
              href="mailto:info@vartadrone.com"
              className="text-primary-400 transition-colors hover:text-primary-300"
            >
              info@vartadrone.com
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
