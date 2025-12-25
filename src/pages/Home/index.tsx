import { motion } from 'framer-motion'
import { pageTransition } from '@/utils/animations'
import { HeroSection } from './sections/HeroSection'
import { ProductsPreview } from './sections/ProductsPreview'
import { MissionSection } from './sections/MissionSection'
import { StatsSection } from './sections/StatsSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { CTASection } from './sections/CTASection'

/**
 * Home page component
 * Main landing page with all key sections
 */
function Home() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <HeroSection />
      <ProductsPreview />
      <MissionSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </motion.div>
  )
}

export default Home
