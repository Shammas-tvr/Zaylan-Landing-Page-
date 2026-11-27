// src/components/About.jsx
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

const statement =
  'Zaylan brings the soul of Egypt to Bharuch through authentic desserts made with traditional recipes, quality ingredients, and a passion for perfection. Every bite is a journey to the streets of Cairo and the heart of Egyptian homes.'

const words = statement.split(' ')

// One word that lights up as you scroll
function Word({ children, progress, range, still }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className="mr-[0.26em] inline-block">
      {children}
    </motion.span>
  )
}

export default function About() {
  const textRef = useRef(null)
  const picsRef = useRef(null)
  const reduce = useReducedMotion()

  // Words light up as the paragraph moves up the screen
  const { scrollYProgress: textProgress } = useScroll({
    target: textRef,
    offset: ['start 0.82', 'end 0.5'],
  })

  // The two photos move at different speeds (parallax)
  const { scrollYProgress: picsProgress } = useScroll({
    target: picsRef,
    offset: ['start end', 'end start'],
  })
  const yBack = useTransform(picsProgress, [0, 1], [50, -50])
  const yFront = useTransform(picsProgress, [0, 1], [-30, 70])

  return (
    <section id="about" className="relative overflow-hidden bg-cream px-5 py-24 sm:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div ref={textRef}>
          <h2 className="headline text-[clamp(1.4rem,2.4vw,1.8rem)] text-burgundy/70">About Zaylan</h2>
          <p className="mt-6 font-display text-[clamp(1.75rem,3.6vw,3.2rem)] font-bold leading-[1.15] tracking-tight [font-stretch:90%]">
            {words.map((w, i) => {
              const start = (i / words.length) * 0.85
              return (
                <Word key={i} progress={textProgress} range={[start, start + 0.15]} still={reduce}>
                  {w}
                </Word>
              )
            })}
          </p>
        </div>

        <div ref={picsRef} className="relative mx-auto h-[470px] w-full max-w-[460px] sm:h-[560px]">
          <motion.div style={{ y: yBack }} className="absolute right-0 top-0 h-[68%] w-[62%]">
            <div className="absolute inset-0 rounded-t-[999px] rounded-b-[2rem] bg-pistachio-light" />
            <img
              src="/products/royal-pistachio.webp"
              alt="Royal Pistachio dessert"
              width="1000"
              height="681"
              loading="lazy"
              className="absolute -left-[14%] bottom-[10%] w-[118%] max-w-none drop-shadow-[0_22px_20px_rgba(74,16,19,0.3)]"
            />
          </motion.div>
          <motion.div style={{ y: yFront }} className="absolute bottom-0 left-0 h-[46%] w-[58%]">
            <div className="absolute inset-0 rounded-[2rem] bg-burgundy" />
            <img
              src="/products/nutella-lotus.webp"
              alt="Nutella Lotus dessert"
              width="1000"
              height="813"
              loading="lazy"
              className="absolute -left-[10%] top-1/2 w-[120%] max-w-none -translate-y-[55%] drop-shadow-[0_22px_20px_rgba(0,0,0,0.4)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
