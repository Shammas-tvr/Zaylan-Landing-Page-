// src/components/ScrollProgress.jsx
import { motion, useScroll, useSpring } from 'motion/react'

// Thin line at the top of the page that fills as you scroll
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-pistachio"
    />
  )
}
