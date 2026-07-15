import { assets, site } from '../../data/content'
import { Sprig } from '../Botanical'

export function Footer() {
  return (
    <footer className="bg-espresso px-6 py-16 text-center text-ivory">
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <div className="mb-7 rounded-[1.5rem] bg-ivory/95 p-5 shadow-[var(--shadow-soft)]">
          <img
            src={assets.logo}
            alt="Família Lomas Araújo · 18 de dezembro de 2026"
            className="logo-blend w-40"
            loading="lazy"
          />
        </div>
        <Sprig className="mb-5 w-24 text-sand/50" />
        <p className="font-sans text-[0.66rem] uppercase tracking-[0.26em] text-ivory/55">
          {site.venue}
        </p>
      </div>
    </footer>
  )
}
