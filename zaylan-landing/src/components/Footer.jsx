// src/components/Footer.jsx
import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { INSTAGRAM_URL } from '../lib/config'
import { InstagramIcon } from './icons'

const lines = ['Taste the', 'finest sweetness.']
const year = new Date().getFullYear()

export default function Footer() {
  const lineRef = useRef(null)
  const seen = useInView(lineRef, { once: true, margin: '0px 0px -10% 0px' })
  return (
    <footer className="overflow-hidden bg-burgundy-deep px-5 pb-10 pt-24 text-cream sm:px-8 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <p ref={lineRef} className="headline text-[clamp(3.2rem,10.5vw,9.5rem)]" aria-label="Taste the finest sweetness.">
          {lines.map((line, i) => (
            <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]" aria-hidden="true">
              <motion.span
                className="block"
                initial={{ y: '115%' }}
                animate={{ y: seen ? 0 : '115%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </p>

        <div className="mt-20 flex flex-col gap-10 border-t border-cream/15 pt-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <img src="/zaylanlogo-cream.png" alt="Zaylan" width="110" height="65" className="h-16 w-auto" />
            <p className="max-w-[14rem] text-cream/80">Authentic Egyptian Desserts in Bharuch</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-8 gap-y-3 font-semibold">
            <a href="#about" className="hover:text-pistachio">About</a>
            <a href="#menu" className="hover:text-pistachio">Our Desserts</a>
            <a href="#gallery" className="hover:text-pistachio">Gallery</a>
            <a href="#contact" className="hover:text-pistachio">Contact</a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Zaylan on Instagram"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream/30 transition hover:border-pistachio hover:text-pistachio"
            >
              <InstagramIcon />
            </a>
          </nav>
        </div>

        <p className="mt-10 text-sm text-cream/60">© {year} Zaylan. All rights reserved.</p>
      </div>
    </footer>
  )
}
