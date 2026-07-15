import { site } from '../../data/content'
import { Monogram } from '../Monogram'
import { Sprig } from '../Botanical'

export function Footer() {
  return (
    <footer className="bg-espresso px-6 py-16 text-center text-ivory">
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <Monogram size={64} tone="light" className="mb-6" />
        <Sprig className="mb-6 w-28 text-sand/50" />
        <p className="font-serif text-2xl tracking-[0.04em] text-[#f3ead9]">
          {site.family}
        </p>
        <p className="mt-3 font-sans text-[0.66rem] uppercase tracking-[0.26em] text-ivory/55">
          {site.dateShort} &nbsp;·&nbsp; {site.venue}
        </p>
      </div>
    </footer>
  )
}
