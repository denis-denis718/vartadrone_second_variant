import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, ArrowRight } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { pageTransition, staggerContainer, staggerItem } from '@/utils/animations'
import { getProductBySlug } from '@/data/products'

/**
 * Product detail page
 */
function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const product = getProductBySlug(slug || '')

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-24">
        <Container>
          <div className="text-center">
            <h1 className="mb-4 text-3xl font-bold text-white">Product Not Found</h1>
            <p className="mb-8 text-neutral-400">The product you're looking for doesn't exist.</p>
            <Button variant="primary">
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
        </Container>
      </div>
    )
  }

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-24"
    >
      <Container>
        {/* Back link */}
        <Link
          to="/products"
          className="mb-8 inline-flex items-center gap-2 text-neutral-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Product image/3D viewer placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass aspect-square overflow-hidden rounded-3xl"
          >
            <div className="flex h-full items-center justify-center bg-neutral-800">
              <span className="text-[200px] font-bold text-neutral-700">
                {product.name[0]}
              </span>
            </div>
          </motion.div>

          {/* Product info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={staggerItem}>
              <span className="mb-2 inline-block rounded-full bg-primary-500/20 px-3 py-1 text-sm font-medium text-primary-400">
                {product.category.toUpperCase()}
              </span>
              <h1 className="mb-2 font-display text-4xl font-bold text-white md:text-5xl">
                {product.name}
              </h1>
              <p className="mb-6 text-xl text-neutral-400">{product.tagline}</p>
            </motion.div>

            <motion.p variants={staggerItem} className="mb-8 text-neutral-300">
              {product.description}
            </motion.p>

            {/* Specifications */}
            <motion.div variants={staggerItem} className="mb-8">
              <h2 className="mb-4 text-xl font-bold text-white">Specifications</h2>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="glass rounded-xl p-4">
                    <span className="block text-sm capitalize text-neutral-500">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="font-mono text-lg text-white">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div variants={staggerItem} className="mb-8">
              <h2 className="mb-4 text-xl font-bold text-white">Features</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-neutral-300">
                    <Check className="h-5 w-5 shrink-0 text-primary-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={staggerItem} className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                Request Quote
              </Button>
              <Button variant="outline" size="lg">
                <Link to="/contact">Contact Sales</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      {/* Spacer */}
      <div className="h-24" />
    </motion.div>
  )
}

export default ProductDetail
