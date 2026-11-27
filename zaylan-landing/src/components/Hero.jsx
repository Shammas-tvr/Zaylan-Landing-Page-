// src/components/Hero.jsx
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { openWhatsApp } from '../lib/config'
import CountUp from './CountUp'
import { SparkleIcon, WhatsAppIcon } from './icons'

const ease = [0.22, 1, 0.36, 1]
const headlineLines = ['Authentic', 'Egyptian', 'desserts, fresh', 'in Bharuch.']

const stats = [
  { to: 24, prefix: '', label: 'menu selections' },
  { to: 1, prefix: '', label: 'confirmed location' },
  { to: 99, prefix: '₹', label: 'shakes start at' },
]

// Little pistachio crumbs floating around the products
const crumbs = [
  { l: '4%', t: '30%', s: 14, r: 20, d: '0s', c: 'bg-pistachio' },
  { l: '88%', t: '48%', s: 18, r: -35, d: '1.2s', c: 'bg-pistachio' },
  { l: '70%', t: '86%', s: 12, r: 60, d: '0.6s', c: 'bg-cream' },
  { l: '30%', t: '4%', s: 16, r: 15, d: '2s', c: 'bg-pistachio-deep' },
  { l: '56%', t: '14%', s: 10, r: -20, d: '1.6s', c: 'bg-cream' },
  { l: '92%', t: '78%', s: 14, r: 40, d: '0.3s', c: 'bg-pistachio' },
  { l: '12%', t: '56%', s: 10, r: -50, d: '2.4s', c: 'bg-cream' },
]

// One product in the hero cluster.
// outer = mouse movement, middle = pop-in at page load, inner = slow floating
function Layer({ mx, my, depth, delay, className, floatClass, floatDelay, children }) {
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.55, y: 90, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 90, damping: 13, delay }}
      >
        <div className={floatClass} style={{ animationDelay: floatDelay }}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  // Mouse position from -0.5 to 0.5. Products drift a little with the mouse.
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 70, damping: 16 })
  const my = useSpring(rawY, { stiffness: 70, damping: 16 })

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return
    rawX.set(e.clientX / window.innerWidth - 0.5)
    rawY.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section
      id="top"
      onPointerMove={onPointerMove}
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_72%_38%,#A32F34_0%,#7A1F23_46%,#4A1013_100%)] pb-28 pt-32 text-cream md:pb-36 md:pt-40"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        {/* Text side */}
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cream/20 bg-cream/[0.07] px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-cream/85 backdrop-blur-sm"><span className="h-2 w-2 rounded-full bg-pistachio shadow-[0_0_0_5px_rgba(183,207,123,.14)]" /> A taste of Egypt in Bharuch</div>
          <h1 className="headline text-[clamp(2.6rem,13vw,3.9rem)] md:text-[clamp(3.2rem,6.6vw,5.9rem)]">
            {headlineLines.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block"
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, ease, delay: 0.3 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="mt-8 max-w-md text-lg leading-relaxed text-cream/85 md:text-xl"
          >
            Bringing the rich, timeless flavors of Egypt to Bharuch. Handcrafted with love, made
            fresh, made for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <button type="button" onClick={() => openWhatsApp()} className="btn-cream">
              <WhatsAppIcon /> Order on WhatsApp
            </button>
            <a href="#menu" className="btn-outline-cream">
              See the menu
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.35 }}
            className="mt-12 flex max-w-lg flex-wrap gap-x-10 gap-y-5 border-t border-cream/20 pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="headline text-4xl md:text-5xl">
                  <CountUp to={s.to} prefix={s.prefix} delay={1.4} />
                </dd>
                <p className="mt-1 text-sm text-cream/70" aria-hidden="true">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Product side */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.2 }}
            className="absolute inset-[3%] rounded-full bg-gradient-to-br from-cream/25 via-cream/10 to-transparent ring-1 ring-cream/25"
          />

          {crumbs.map((c, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`absolute rounded-[38%] ${c.c} animate-float`}
              style={{
                left: c.l,
                top: c.t,
                width: c.s,
                height: c.s * 0.62,
                rotate: `${c.r}deg`,
                animationDelay: c.d,
              }}
            />
          ))}

          <Layer
            mx={mx}
            my={my}
            depth={22}
            delay={0.55}
            className="left-[8%] top-[27%] z-10 w-[84%]"
            floatClass="animate-float"
          >
            <img
              src="/products/trio.webp"
              alt="Zaylan Trio dessert bowl with chocolate, cream and pistachio"
              width="1000"
              height="866"
              fetchPriority="high"
              className="h-auto w-full drop-shadow-[0_34px_30px_rgba(0,0,0,0.4)]"
            />
          </Layer>

          <Layer
            mx={mx}
            my={my}
            depth={44}
            delay={0.8}
            className="right-[-2%] top-[-5%] z-20 w-[35%]"
            floatClass="animate-float-alt"
            floatDelay="0.4s"
          >
            <img
              src="/products/kunafa-pistachio-shake.webp"
              alt="Kunafa Pistachio Shake"
              width="810"
              height="925"
              className="h-auto w-full drop-shadow-[0_26px_24px_rgba(0,0,0,0.4)]"
            />
          </Layer>

          <Layer
            mx={mx}
            my={my}
            depth={34}
            delay={1.0}
            className="bottom-[-3%] left-[-3%] z-30 w-[55%]"
            floatClass="animate-float"
            floatDelay="1.1s"
          >
            <img
              src="/products/belgium-bueno.webp"
              alt="Belgium Bueno dessert box"
              width="1000"
              height="660"
              className="h-auto w-full drop-shadow-[0_26px_24px_rgba(0,0,0,0.4)]"
            />
          </Layer>

          {/* Turning sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 1.5 }}
            className="absolute left-[0%] top-[2%] z-40 h-[104px] w-[104px] sm:h-[128px] sm:w-[128px]"
          >
            <div className="relative h-full w-full rounded-full bg-pistachio text-burgundy shadow-xl">
              <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
                <defs>
                  <path id="stamp-circle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
                </defs>
                <text fontSize="21" fontWeight="700" fill="currentColor">
                  <textPath href="#stamp-circle" textLength="440" lengthAdjust="spacing">
                    Fresh daily • Made in Bharuch • Egyptian recipes •
                  </textPath>
                </text>
              </svg>
              <SparkleIcon className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wavy edge into the next section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-1px] z-0 h-8 w-full text-pistachio md:h-12"
        fill="currentColor"
      >
        <path d="M0 56V22C180 50 360 50 540 30S900 4 1080 26s300 20 360 2v28Z" />
      </svg>
    </section>
  )
}
