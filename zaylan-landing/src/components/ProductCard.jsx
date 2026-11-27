import { motion } from 'motion/react'
import { orderProduct } from '../lib/config'
import { WhatsAppIcon } from './icons'

export default function ProductCard({ product, index }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
      viewport={{ once: true, margin: '0px 0px -55px 0px' }}
      transition={{ type: 'spring', stiffness: 135, damping: 19, delay: (index % 4) * 0.055 }}
      className="group h-full"
    >
      <article className="product-card-shell flex h-full flex-col rounded-[1.65rem] border border-burgundy/[0.07] bg-white p-2.5 transition-all duration-500 hover:-translate-y-1.5">
        <div
          className="product-photo relative aspect-[5/4] overflow-hidden rounded-[1.25rem]"
          style={{ backgroundColor: product.tone }}
        >
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45 transition-transform duration-700 group-hover:scale-125"
          />
          <img
            src={product.image}
            alt={product.name}
            width={product.w}
            height={product.h}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 m-auto h-[86%] w-[86%] object-contain drop-shadow-[0_20px_18px_rgba(74,16,19,0.25)] transition duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:rotate-[-3deg] group-hover:scale-[1.08]"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full border border-burgundy/10 bg-cream/95 px-3 py-1.5 text-[.68rem] font-extrabold uppercase tracking-wider text-burgundy shadow-sm">
              {product.badge}
            </span>
          )}
          {product.tags.includes('shakes') && !product.badge && (
            <span className="absolute left-3 top-3 rounded-full border border-burgundy/10 bg-cream/95 px-3 py-1.5 text-[.68rem] font-extrabold uppercase tracking-wider text-burgundy shadow-sm">
              Shake
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-4">
          <span className="mb-2 inline-flex w-fit rounded-full bg-[#FBF5EA] px-3 py-1 text-[.65rem] font-extrabold uppercase tracking-[.13em] text-[#741D25]">
            {product.categoryLabel}
          </span>
          <h3 className="font-display text-[1.3rem] font-bold leading-tight tracking-[-.025em] text-burgundy">
            {product.name}
          </h3>
          <p className="mt-2 min-h-[2.7rem] text-sm leading-relaxed text-burgundy/65">
            {product.desc}
          </p>

          <div className="mt-auto pt-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[.14em] text-burgundy/50">Price</span>
              <span className="font-display text-2xl font-extrabold tracking-tight text-burgundy">₹{product.price}</span>
            </div>
            <button
              type="button"
              onClick={() => orderProduct(product)}
              aria-label={`Order ${product.name} on WhatsApp for ₹${product.price}`}
              className="order-product-button flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#741D25] px-4 py-3 text-sm font-extrabold text-white shadow-[0_5px_14px_rgba(74,16,19,.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A1013] hover:shadow-[0_8px_20px_rgba(74,16,19,.24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy active:translate-y-0 active:scale-[.98]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Order on WhatsApp</span>
            </button>
          </div>
        </div>
      </article>
    </motion.li>
  )
}
