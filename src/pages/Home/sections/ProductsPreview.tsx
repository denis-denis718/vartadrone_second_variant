import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations'
import { featuredProducts } from '@/data/products'
import { cn } from '@/utils/cn'

/**
 * Products preview section
 * Shows featured products with cards
 */
export function ProductsPreview() {
  return (
    <section className="relative bg-neutral-950 py-24 lg:py-32">
      {/* Section number */}
      <div className="absolute left-8 top-24 hidden text-[200px] font-bold leading-none text-neutral-900/50 lg:block">
        01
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
              Our Products
            </span>
            <h2 className="mb-4 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Combat-Proven FPV Drones
            </h2>
            <p className="max-w-2xl text-lg text-neutral-400">
              Designed for reliability in the most demanding conditions.
              Each drone is battle-tested and ready for mission-critical operations.
            </p>
          </motion.div>

          {/* Product cards grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Link
                  to={`/products/${product.slug}`}
                  className="group block h-full"
                >
                  <article className="glass h-full rounded-2xl p-6 transition-all duration-300 group-hover:border-primary-500/30 group-hover:shadow-glow-sm">
                    {/* Product image placeholder */}
                    <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl bg-neutral-800">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-bold text-neutral-700">
                          {product.name[0]}
                        </span>
                      </div>
                      {/* Category badge */}
                      <span className="absolute left-3 top-3 rounded-full bg-primary-500/90 px-3 py-1 text-xs font-medium text-white">
                        {product.category.toUpperCase()}
                      </span>
                    </div>

                    {/* Product info */}
                    <h3 className="mb-2 font-display text-xl font-bold text-white group-hover:text-primary-400">
                      {product.name}
                    </h3>
                    <p className="mb-4 text-sm text-neutral-400">
                      {product.tagline}
                    </p>

                    {/* Key specs */}
                    <div className="mb-4 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-lg bg-neutral-800/50 px-3 py-2">
                        <span className="block text-neutral-500">Flight Time</span>
                        <span className="font-mono text-white">{product.specs.flightTime}</span>
                      </div>
                      <div className="rounded-lg bg-neutral-800/50 px-3 py-2">
                        <span className="block text-neutral-500">Range</span>
                        <span className="font-mono text-white">{product.specs.range}</span>
                      </div>
                    </div>

                    {/* View product link */}
                    <div className="flex items-center gap-2 text-sm font-medium text-primary-500 transition-colors group-hover:text-primary-400">
                      View Details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* View all link */}
          <motion.div variants={staggerItem} className="mt-12 text-center">
            <Button
              variant="outline"
              size="lg"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              <Link to="/products">View All Products</Link>
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
