import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { filters, products } from '../data/products'
import ProductCard from './ProductCard'

export default function Menu() {
  const [active, setActive] = useState('all')
  const visible = useMemo(
    () => active === 'all' ? products : products.filter((product) => product.categories.includes(active)),
    [active],
  )

  return (
    <section id="menu" className="menu-section bg-cream-milk px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="menu-heading flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow text-burgundy/70">
              <span className="h-2 w-2 rounded-full bg-pistachio-deep" /> Made for the moment
            </span>
            <h2 className="section-title mt-5">A little joy, one spoon at a time.</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-burgundy/75 sm:text-lg">
              Browse all 24 menu selections across our dessert families. Choose an item and order directly through WhatsApp.
            </p>
          </div>
        </div>

        <LayoutGroup id="menu-filters">
          <div className="menu-filter-wrap mt-10" role="group" aria-label="Filter desserts by menu category">
            <div className="menu-filters flex gap-2 overflow-x-auto pb-3">
              {filters.map((filter) => {
                const selected = active === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActive(filter.id)}
                    aria-pressed={selected}
                    className={`filter-chip relative shrink-0 rounded-full px-5 py-3 text-sm font-bold transition-colors duration-300 ${
                      selected ? 'text-cream' : 'border border-burgundy/15 bg-white/70 text-burgundy hover:bg-cream'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-burgundy"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </LayoutGroup>

        <div className="mt-7 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-burgundy/65" aria-live="polite">
            {active === 'all' ? 'All 24 menu selections' : `${filters.find((filter) => filter.id === active)?.label} selection`}
          </p>
          <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-burgundy/70">
            {visible.length} {visible.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  )
}
