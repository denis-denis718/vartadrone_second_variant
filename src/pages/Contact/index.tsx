import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, CheckCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { pageTransition, staggerContainer, staggerItem } from '@/utils/animations'
import { SITE_CONFIG } from '@/utils/constants'

/**
 * Contact page
 */
function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitted(true)
    setIsLoading(false)
  }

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
              Contact
            </span>
            <h1 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-lg text-neutral-400">
              Have questions about our products? Need a custom solution?
              Our team is ready to help.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact form and info */}
      <section className="bg-neutral-900 py-16 lg:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-12 lg:grid-cols-2"
          >
            {/* Form */}
            <motion.div variants={staggerItem}>
              <div className="glass rounded-2xl p-8">
                <h2 className="mb-6 text-2xl font-bold text-white">Send us a message</h2>

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-neutral-300">
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          className="w-full rounded-lg bg-neutral-800 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-neutral-300">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          className="w-full rounded-lg bg-neutral-800 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="organization" className="mb-2 block text-sm font-medium text-neutral-300">
                        Organization
                      </label>
                      <input
                        type="text"
                        id="organization"
                        className="w-full rounded-lg bg-neutral-800 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Your organization"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="mb-2 block text-sm font-medium text-neutral-300">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        required
                        className="w-full rounded-lg bg-neutral-800 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Select a subject</option>
                        <option value="quote">Request a Quote</option>
                        <option value="partnership">Partnership Inquiry</option>
                        <option value="support">Technical Support</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-medium text-neutral-300">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        className="w-full rounded-lg bg-neutral-800 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      isLoading={isLoading}
                      rightIcon={<Send className="h-4 w-4" />}
                    >
                      Send Message
                    </Button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
                    <h3 className="mb-2 text-2xl font-bold text-white">Message Sent!</h3>
                    <p className="text-neutral-400">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Contact info */}
            <motion.div variants={staggerItem} className="space-y-8">
              <div>
                <h2 className="mb-6 text-2xl font-bold text-white">Contact Information</h2>
                <div className="space-y-6">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="glass flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-primary-500/30"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-400">Email</p>
                      <p className="font-medium text-white">{SITE_CONFIG.email}</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="glass flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-primary-500/30"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-400">Phone</p>
                      <p className="font-medium text-white">{SITE_CONFIG.phone}</p>
                    </div>
                  </a>

                  <div className="glass flex items-center gap-4 rounded-xl p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-400">Location</p>
                      <p className="font-medium text-white">Kyiv, Ukraine</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <div className="h-12" />
    </motion.div>
  )
}

export default Contact
