import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { Container } from '@/components/common/Container'
import { STATS } from '@/utils/constants'

interface CounterProps {
  value: number
  suffix: string
}

function Counter({ value, suffix }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [displayValue, setDisplayValue] = useState(0)

  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    duration: 2000,
    bounce: 0,
  })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest * 10) / 10)
    })
    return unsubscribe
  }, [springValue])

  return (
    <span ref={ref} className="font-mono text-4xl font-bold text-primary-500 md:text-5xl lg:text-6xl">
      {displayValue}
      {suffix}
    </span>
  )
}

/**
 * Stats section with animated counters
 */
export function StatsSection() {
  return (
    <section className="relative bg-neutral-950 py-24">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-primary-500/5" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <Container className="relative z-10">
        <div className="glass-dark rounded-3xl p-8 md:p-12 lg:p-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-sm text-neutral-400 md:text-base">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
