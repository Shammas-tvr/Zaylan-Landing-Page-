// src/components/Marquee.jsx
import { SparkleIcon } from './icons'

const words = ['Pistachio', 'Nutella', 'Lotus Biscoff', 'Kunafa', 'Hazelnut', 'Kinder', 'Cheese Bomb', 'Belgium Bueno']

// Slow moving band of flavour names. Pauses when you hover over it.
export default function Marquee() {
  const row = (
    <ul className="flex shrink-0 items-center" aria-hidden="true">
      {words.map((w) => (
        <li key={w} className="flex items-center">
          <span className="headline px-6 text-5xl md:px-9 md:text-7xl">{w}</span>
          <SparkleIcon className="h-6 w-6 shrink-0 text-burgundy/70 md:h-8 md:w-8" />
        </li>
      ))}
    </ul>
  )

  return (
    <section
      aria-label="Our flavours: pistachio, Nutella, Lotus Biscoff, kunafa, hazelnut, Kinder, cheese bomb and Belgium Bueno"
      className="overflow-hidden bg-pistachio py-5 text-burgundy md:py-7"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </section>
  )
}
