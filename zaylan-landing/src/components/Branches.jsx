// src/components/Branches.jsx
import { motion } from 'motion/react'
import { INSTAGRAM_URL, askAddress } from '../lib/config'
import { InstagramIcon, PinIcon } from './icons'

const cityCentreMapUrl = 'https://maps.app.goo.gl/bhwYwnxS3cbFGBJP7'

// Add branch photos later by replacing the photo placeholder content below.
// Suggested files: /branches/city-centre.jpg and /branches/second-branch.jpg
const branches = [
  {
    id: 'city-centre',
    name: 'City Centre Branch',
    address: 'First Floor, Zaylan Dessert Shop, City Center, No. 183, Building A, near Railway Station Road, Bharuch, Gujarat 392001, India',
    mapUrl: cityCentreMapUrl,
    status: 'Location confirmed',
    photoNote: 'Add City Centre branch photo',
  },
  {
    id: 'second-branch',
    name: 'Our Second Branch',
    address: 'Branch details coming soon',
    mapUrl: null,
    status: 'Details coming soon',
    photoNote: 'Add second branch photo',
  },
]

function BranchPhotoPlaceholder({ label }) {
  return (
    <div
      className="branch-photo-placeholder relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[1.35rem] border border-dashed border-burgundy/20 bg-[radial-gradient(circle_at_20%_20%,rgba(183,207,123,.45),transparent_45%),linear-gradient(135deg,#FBF5EA,#F3E5D0)]"
      aria-label={label}
    >
      <div className="relative z-10 flex flex-col items-center gap-3 px-5 text-center text-burgundy/70">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/75 shadow-sm">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="m21 15-5-5L5 19" />
          </svg>
        </span>
        <span className="text-sm font-bold">{label}</span>
        <span className="text-xs text-burgundy/50">Photo placeholder — replace when ready</span>
      </div>
      <span aria-hidden="true" className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-burgundy/10" />
      <span aria-hidden="true" className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full border border-burgundy/10" />
    </div>
  )
}

export default function Branches() {
  return (
    <section id="contact" className="overflow-hidden bg-cream-milk px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Visit us in Bharuch</span>
          <h2 className="section-title mt-5">Find your Zaylan.</h2>
          <p className="mt-5 text-lg leading-relaxed text-burgundy/70">
            Drop by for your favourite desserts. Our City Centre location is ready to welcome you.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2">
          {branches.map((branch, i) => (
            <motion.article
              key={branch.id}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -70px 0px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="rounded-[2rem] border border-burgundy/[0.06] bg-white p-4 shadow-[0_24px_40px_-28px_rgba(74,16,19,0.35)] sm:p-5"
            >
              <BranchPhotoPlaceholder label={branch.photoNote} />

              <div className="px-2 pb-2 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="headline text-3xl text-burgundy sm:text-4xl">{branch.name}</h3>
                  <span className={`rounded-full px-3 py-1.5 text-[.68rem] font-extrabold uppercase tracking-[.12em] ${branch.mapUrl ? 'bg-pistachio-light text-burgundy' : 'bg-cream text-burgundy/65'}`}>
                    {branch.status}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-burgundy/70">
                  <span className="mt-0.5 text-burgundy"><PinIcon /></span>
                  <p>{branch.address}</p>
                </div>

                <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                  {branch.mapUrl ? (
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-burgundy w-full !px-4 !py-3 text-sm min-[420px]:w-auto"
                    >
                      <PinIcon /> Get directions
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => askAddress(branch.name)}
                      className="btn-burgundy w-full !px-4 !py-3 text-sm min-[420px]:w-auto"
                    >
                      Ask for details
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => askAddress(branch.name)}
                    className="btn-outline-branch w-full rounded-full border border-burgundy/20 px-4 py-3 text-sm font-bold text-burgundy transition hover:bg-cream min-[420px]:w-auto"
                  >
                    Contact branch
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-burgundy">
            <InstagramIcon /> Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
