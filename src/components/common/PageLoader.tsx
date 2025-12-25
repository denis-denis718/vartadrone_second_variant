import { motion } from 'framer-motion'

/**
 * Full-page loading spinner
 * Used as Suspense fallback for lazy-loaded pages
 */
export function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950">
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated loader */}
        <div className="relative h-12 w-12">
          {/* Outer ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary-500/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          {/* Inner spinning segment */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          {/* Center dot */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>

        {/* Loading text */}
        <span className="text-sm text-neutral-400">Loading...</span>
      </motion.div>
    </div>
  )
}
