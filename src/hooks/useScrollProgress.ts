import { useState, useEffect, useCallback } from 'react'

interface ScrollProgress {
  progress: number
  isScrolled: boolean
  scrollY: number
  scrollDirection: 'up' | 'down' | null
}

/**
 * Hook to track scroll progress and direction
 * @param threshold - Number of pixels scrolled before isScrolled becomes true
 * @returns Object with scroll progress, direction, and position info
 */
export function useScrollProgress(threshold: number = 50): ScrollProgress {
  const [scrollState, setScrollState] = useState<ScrollProgress>({
    progress: 0,
    isScrolled: false,
    scrollY: 0,
    scrollDirection: null,
  })

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0

    setScrollState((prev) => ({
      progress,
      isScrolled: scrollY > threshold,
      scrollY,
      scrollDirection: scrollY > prev.scrollY ? 'down' : scrollY < prev.scrollY ? 'up' : prev.scrollDirection,
    }))
  }, [threshold])

  useEffect(() => {
    // Initial check
    handleScroll()

    // Add scroll listener with passive flag for performance
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return scrollState
}
