import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { pageTransition, staggerContainer, staggerItem } from '@/utils/animations'
import { products } from '@/data/products'

/**
 * Products listing page
 */
function Products() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-24"
    >
      {/* Hero section */}
      <section className="bg-neutral-950 py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary-500">
              Our Products
            </span>
            <h1 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Combat-Proven <span className="text-gradient">FPV Drones</span>
            </h1>
            <p className="text-lg text-neutral-400">
              Engineered for reliability, designed for victory.
              Each drone is battle-tested and ready for mission-critical operations.
            </p>
          </div>
        </Container>
      </section>

      {/* Products grid */}
      <section className="bg-neutral-900 py-16 lg:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={staggerItem}>
                <Link to={`/products/${product.slug}`} className="group block">
                  <article className="glass h-full rounded-2xl p-6 transition-all duration-300 hover:border-primary-500/30 hover:shadow-glow-sm">
                    {/* Product image placeholder */}
                    <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl bg-neutral-800">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-8xl font-bold text-neutral-700">
                          {product.name[0]}
                        </span>
                      </div>
                      <span className="absolute left-3 top-3 rounded-full bg-primary-500/90 px-3 py-1 text-xs font-medium text-white">
                        {product.category.toUpperCase()}
                      </span>
                    </div>

                    <h2 className="mb-2 font-display text-2xl font-bold text-white group-hover:text-primary-400">
                      {product.name}
                    </h2>
                    <p className="mb-4 text-neutral-400">{product.tagline}</p>

                    {/* Specs grid */}
                    <div className="mb-6 grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-neutral-800/50 p-3">
                        <span className="block text-xs text-neutral-500">Flight Time</span>
                        <span className="font-mono text-sm text-white">{product.specs.flightTime}</span>
                      </div>
                      <div className="rounded-lg bg-neutral-800/50 p-3">
                        <span className="block text-xs text-neutral-500">Range</span>
                        <span className="font-mono text-sm text-white">{product.specs.range}</span>
                      </div>
                      <div className="rounded-lg bg-neutral-800/50 p-3">
                        <span className="block text-xs text-neutral-500">Max Speed</span>
                        <span className="font-mono text-sm text-white">{product.specs.maxSpeed}</span>
                      </div>
                      <div className="rounded-lg bg-neutral-800/50 p-3">
                        <span className="block text-xs text-neutral-500">Payload</span>
                        <span className="font-mono text-sm text-white">{product.specs.payload}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-primary-500 group-hover:text-primary-400">
                      <span className="font-medium">View Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>
    </motion.div>
  )
}

export default Products
