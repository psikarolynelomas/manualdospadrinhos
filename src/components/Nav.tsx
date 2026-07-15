import { useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { nav, site } from '../data/content'

export function Nav() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setScrolled(v > 0.02)
  })

  return (
    <>
      {/* barra de progresso */}
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-sand to-terracotta"
        style={{ scaleX: progress }}
      />

      {/* top bar */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/80 shadow-[0_1px_0_rgba(92,58,40,0.14)] backdrop-blur-md'
            : ''
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#inicio"
            aria-label="Início"
            className={`font-serif text-xl font-medium tracking-[0.12em] text-cocoa transition-all duration-500 ${
              scrolled
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none -translate-y-1 opacity-0'
            }`}
          >
            {site.initials.left}
            <span className="text-copper"> · </span>
            {site.initials.right}
          </a>

          {/* links desktop */}
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-sans text-[0.68rem] uppercase tracking-[0.22em] text-muted transition-colors hover:text-terracotta"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* toggle mobile */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Abrir índice"
            className="flex items-center gap-3 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-cocoa transition-colors hover:text-terracotta md:hidden"
          >
            Índice
            <span className="flex w-5 flex-col gap-[4px]">
              <span className="h-px w-5 bg-current" />
              <span className="h-px w-3 self-end bg-current" />
            </span>
          </button>
        </div>
      </header>

      {/* overlay menu (mobile) */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory md:hidden"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar índice"
              className="absolute right-6 top-5 font-body text-3xl leading-none text-cocoa transition-transform hover:rotate-90"
            >
              &times;
            </button>
            <ol className="space-y-2 text-center">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="font-serif text-4xl text-cocoa transition-colors hover:text-terracotta"
                  >
                    <span className="mr-3 align-middle font-sans text-xs tracking-[0.25em] text-copper">
                      {item.num}
                    </span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ol>
            <p className="absolute bottom-8 font-sans text-[0.66rem] uppercase tracking-[0.28em] text-muted">
              {site.family} · {site.dateShort}
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
