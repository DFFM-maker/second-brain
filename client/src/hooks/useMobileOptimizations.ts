import { useEffect } from 'react'

export function useMobileOptimizations() {
  useEffect(() => {
    const handleResize = () => {
      // Adjust viewport height when keyboard opens
      const vh = window.innerHeight * 0.01
      document.documentElement.style.setProperty('--vh', `${vh}px`)
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => window.removeEventListener('resize', handleResize)
  }, [])
}
