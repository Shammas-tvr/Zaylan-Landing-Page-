// src/components/Gallery.jsx
import { useRef } from 'react'
import { motion } from 'motion/react'
import { products } from '../data/products'
import { ChevronLeft, ChevronRight } from './icons'

// Show each distinct dessert once in the gallery; repeated category listings stay in the menu.
const items = [...new Map(products.map((product) => [product.name, product])).values()]

export default function Gallery() {
  const trackRef = useRef(null)

  const scrollBy = (direction) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.75, behavior: 'smooth' })
  }

  return (
    <section id="gallery" className="overflow-hidden bg-cream py-24 md:py-32">
      <div className="px-5 sm:px-8"><div className="mx-auto flex max-w-7xl items-end justify-between gap-6">
        <div>
          <h2 className="section-title">Gallery</h2>
          <p className="mt-5 text-lg text-burgundy/75">Swipe or use the arrows to see more.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Previous photos"
            className="grid h-12 w-12 place-items-center rounded-full border-2 border-burgundy/25 transition hover:border-burgundy hover:bg-burgundy hover:text-cream active:scale-90"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Next photos"
            className="grid h-12 w-12 place-items-center rounded-full border-2 border-burgundy/25 transition hover:border-burgundy hover:bg-burgundy hover:text-cream active:scale-90"
          >
            <ChevronRight />
          </button>
        </div>
      </div></div>

      <ul
        ref={trackRef}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-ps-5 pb-6 ps-5 pe-5 sm:scroll-ps-[max(2rem,calc((100vw_-_80rem)/2))] sm:ps-[max(2rem,calc((100vw_-_80rem)/2))]"
      >
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px -40px 0px 0px' }}
            transition={{ duration: 0.7, delay: Math.min(i, 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[5/4] w-[82%] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[46%] lg:w-[34%] xl:w-[30%]"
            style={{ backgroundColor: item.tone }}
          >
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45 transition-transform duration-700 group-hover:scale-125"
            />
            <img
              src={item.image}
              alt={item.name}
              width={item.w}
              height={item.h}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 m-auto h-[80%] w-[80%] object-contain drop-shadow-[0_20px_18px_rgba(74,16,19,0.35)] transition duration-700 ease-out group-hover:scale-110 group-hover:-rotate-3"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-burgundy px-4 py-1.5 text-sm font-bold text-cream">
              {item.name}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
