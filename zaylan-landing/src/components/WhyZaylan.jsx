// src/components/WhyZaylan.jsx
import { motion } from 'motion/react'
import { BookIcon, ClockIcon, GemIcon, PinIcon } from './icons'

const cardMotion = (i) => ({
  initial: { opacity: 0, scale: 0.9, y: 36 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -80px 0px' },
  transition: { type: 'spring', stiffness: 110, damping: 17, delay: i * 0.09 },
  whileHover: { y: -6 },
})

function IconBadge({ children, className = '' }) {
  return (
    <span
      className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${className}`}
    >
      {children}
    </span>
  )
}

export default function WhyZaylan() {
  return (
    <section className="relative overflow-hidden bg-burgundy px-5 py-24 text-cream sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="section-title">Why Zaylan</h2>

        <div className="mt-14 grid gap-4 md:grid-cols-4 md:auto-rows-[minmax(230px,auto)]">
          {/* Big card with photo */}
          <motion.div
            {...cardMotion(0)}
            className="group relative min-h-[430px] overflow-hidden rounded-[2rem] bg-burgundy-soft p-8 md:col-span-2 md:row-span-2"
          >
            <IconBadge className="bg-cream/15">
              <BookIcon />
            </IconBadge>
            <h3 className="headline mt-6 text-4xl md:text-5xl">Authentic Recipes</h3>
            <p className="mt-3 max-w-[16rem] text-lg text-cream/80">Traditional Egyptian desserts</p>
            <div className="absolute -bottom-8 -right-8 w-[82%] animate-float">
              <img
                src="/products/royal-pistachio.webp"
                alt="Royal Pistachio dessert"
                width="1000"
                height="681"
                loading="lazy"
                className="h-auto w-full -rotate-6 drop-shadow-[0_30px_26px_rgba(0,0,0,0.45)] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div
            {...cardMotion(1)}
            className="group flex flex-col justify-between rounded-[2rem] bg-cream p-8 text-burgundy md:col-span-2"
          >
            <IconBadge className="bg-burgundy text-cream">
              <ClockIcon />
            </IconBadge>
            <div className="mt-10">
              <h3 className="headline text-4xl md:text-5xl">Fresh Daily</h3>
              <p className="mt-3 text-lg text-burgundy/75">Made with love every day</p>
            </div>
          </motion.div>

          <motion.div
            {...cardMotion(2)}
            className="group flex flex-col justify-between rounded-[2rem] bg-pistachio p-8 text-burgundy"
          >
            <IconBadge className="bg-burgundy text-cream">
              <GemIcon />
            </IconBadge>
            <div className="mt-10">
              <h3 className="headline text-3xl md:text-4xl">Premium Ingredients</h3>
              <p className="mt-3 text-burgundy/80">Only the finest quality</p>
            </div>
          </motion.div>

          <motion.div
            {...cardMotion(3)}
            className="group flex flex-col justify-between rounded-[2rem] bg-burgundy-deep p-8"
          >
            <IconBadge className="bg-pistachio text-burgundy">
              <PinIcon />
            </IconBadge>
            <div className="mt-10">
              <h3 className="headline text-3xl md:text-4xl">Local in Bharuch</h3>
              <p className="mt-3 text-cream/80">Visit our City Centre branch</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
