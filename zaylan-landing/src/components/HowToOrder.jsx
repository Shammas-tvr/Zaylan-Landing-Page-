// src/components/HowToOrder.jsx
import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { openWhatsApp } from '../lib/config'
import { BagIcon, ChatIcon, ListIcon, WhatsAppIcon } from './icons'

const steps = [
  { icon: ListIcon, title: 'Browse our desserts', text: 'Pick what you like from the menu.' },
  { icon: ChatIcon, title: 'Click Order on WhatsApp', text: 'Your order opens in chat. Just press send.' },
  { icon: BagIcon, title: 'Enjoy fresh delivery', text: 'We pack it fresh and bring it to you in Bharuch.' },
]

export default function HowToOrder() {
  const ref = useRef(null)
  // The line between the steps draws itself as you scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] })

  return (
    <section className="bg-pistachio px-5 py-24 text-burgundy sm:px-8 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="section-title">How to Order</h2>
        <p className="mt-5 text-xl text-burgundy/80">Simple, fast, and delicious.</p>

        <div ref={ref} className="relative mt-16">
          <div aria-hidden="true" className="absolute left-[16.6%] right-[16.6%] top-11 hidden h-1 rounded-full bg-burgundy/15 md:block">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left rounded-full bg-burgundy" />
          </div>

          <ol className="grid gap-12 md:grid-cols-3 md:gap-6">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                transition={{ type: 'spring', stiffness: 110, damping: 16, delay: i * 0.12 }}
                className="relative flex flex-col items-center"
              >
                <div className="relative">
                  <motion.span
                    whileHover={{ rotate: -8, scale: 1.08 }}
                    className="grid h-[88px] w-[88px] place-items-center rounded-full bg-burgundy text-cream shadow-[0_18px_30px_-12px_rgba(74,16,19,0.6)]"
                  >
                    <s.icon className="h-9 w-9" />
                  </motion.span>
                  <span className="headline absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-cream text-xl">
                    {i + 1}
                  </span>
                </div>
                <h3 className="headline mt-6 text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-[16rem] text-burgundy/80">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <button type="button" onClick={() => openWhatsApp()} className="btn-burgundy mt-16 !px-10 !py-4 text-lg">
          <WhatsAppIcon className="h-6 w-6" /> Order on WhatsApp Now
        </button>
      </div>
    </section>
  )
}
