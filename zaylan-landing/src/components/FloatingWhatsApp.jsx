// src/components/FloatingWhatsApp.jsx
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { openWhatsApp } from '../lib/config'
import { WhatsAppIcon } from './icons'

// Round WhatsApp button. It appears after you scroll past the first screen.
export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => openWhatsApp()}
          aria-label="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0.4, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 40 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="floating-whatsapp-safe group fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-6px_rgba(0,0,0,0.45)] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
        >
          <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-[#25D366]" />
          <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-burgundy px-4 py-2 text-sm font-semibold text-cream opacity-0 transition group-hover:opacity-100 sm:block">
            Order on WhatsApp
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
