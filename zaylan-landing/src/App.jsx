// src/App.jsx
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react'
import About from './components/About'
import Branches from './components/Branches'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import HowToOrder from './components/HowToOrder'
import Marquee from './components/Marquee'
import Menu from './components/Menu'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import WhyZaylan from './components/WhyZaylan'

function BrandOpening() {
  const [visible, setVisible] = useState(true)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    // Keep the intro short so returning visitors reach the menu quickly.
    const duration = reduceMotion ? 450 : 1900
    const timer = window.setTimeout(() => setVisible(false), duration)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="zaylan-opening"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FBF5EA]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduceMotion ? 0.15 : 0.55, ease: [0.76, 0, 0.24, 1] } }}
          aria-label="Welcome to Zaylan"
          role="status"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.78, y: 22, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center px-8"
          >
            <motion.div
              className="absolute inset-[-24px] rounded-full bg-[#B7CF7B]/25 blur-3xl"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 0.8, 0.35], scale: [0.6, 1.2, 1] }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              aria-hidden="true"
            />
            <motion.img
              src="/zaylanlogo.png"
              alt="Zaylan"
              width="350"
              height="207"
              className="relative z-10 w-[min(68vw,300px)] drop-shadow-[0_18px_24px_rgba(74,16,19,.14)]"
              initial={reduceMotion ? false : { filter: 'blur(8px)' }}
              animate={{ filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.12 }}
            />
            <motion.p
              className="relative z-10 mt-5 text-center text-xs font-extrabold uppercase tracking-[.28em] text-[#7A1F23]/75"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
            >
              A little taste of Egypt
            </motion.p>
            <motion.span
              className="relative z-10 mt-6 h-1 w-16 overflow-hidden rounded-full bg-[#7A1F23]/10"
              aria-hidden="true"
            >
              <motion.span
                className="block h-full rounded-full bg-[#7A1F23]"
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0.2 : 1.35, delay: 0.25, ease: 'easeInOut' }}
              />
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrandOpening />
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:font-bold"
      >
        Skip to the menu
      </a>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Menu />
        <WhyZaylan />
        <Gallery />
        <HowToOrder />
        <Branches />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}

export default App
