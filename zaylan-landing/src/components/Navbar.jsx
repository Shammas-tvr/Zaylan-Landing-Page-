// src/components/Navbar.jsx
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { openWhatsApp } from '../lib/config'
import { CloseIcon, MenuIcon, WhatsAppIcon } from './icons'

const links = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Our Desserts' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Stop the page from scrolling behind the phone menu
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the phone menu with the Escape key
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const light = scrolled && !open

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2 transition-all duration-500 sm:px-6 ${
            light
              ? 'bg-cream/85 text-burgundy shadow-[0_14px_40px_-14px_rgba(74,16,19,0.45)] backdrop-blur-xl'
              : 'bg-transparent text-cream'
          }`}
        >
          <a href="#top" aria-label="Zaylan home" className="relative block h-11 w-[74px] shrink-0">
            <img
              src="/zaylanlogo-cream.png"
              alt="Zaylan"
              width="74"
              height="44"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${light ? 'opacity-0' : 'opacity-100'}`}
            />
            <img
              src="/zaylanlogo.png"
              alt=""
              width="74"
              height="44"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${light ? 'opacity-100' : 'opacity-0'}`}
            />
          </a>

          <ul className="hidden items-center gap-9 font-semibold md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative py-1 after:absolute after:-bottom-0.5 after:left-0 after:h-[3px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-pistachio-deep after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className={`${light ? 'btn-burgundy' : 'btn-cream'} !px-4 !py-2.5 text-sm sm:!px-5`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span className="sm:hidden">Order</span>
              <span className="hidden sm:inline">Order on WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full md:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: 'circle(0px at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(160% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0px at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="mobile-menu-panel fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-burgundy-deep px-6 py-24 text-cream sm:px-8 md:hidden"
          >
            <ul className="space-y-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.5 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="headline block break-words py-2 text-[clamp(2.65rem,11vw,4rem)] leading-[1.05]"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.button
              type="button"
              onClick={() => {
                setOpen(false)
                openWhatsApp()
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="btn-cream mt-10 self-start"
            >
              <WhatsAppIcon /> Order on WhatsApp
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
