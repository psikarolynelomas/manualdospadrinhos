import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/content'
import { Monogram } from './Monogram'
import { Arch, CornerSpray } from './Botanical'

const EASE = [0.22, 0.61, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.16, delayChildren: 0.15 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
  }

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-20 pt-28 text-center"
    >
      {/* sprays florais nos cantos */}
      <CornerSpray className="pointer-events-none absolute left-0 top-0 w-32 text-copper/45 sm:w-44 lg:w-56" />
      <CornerSpray className="pointer-events-none absolute bottom-0 right-0 w-32 rotate-180 text-copper/45 sm:w-44 lg:w-56" />

      {/* arco ao fundo */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
      >
        <Arch className="h-[68%] max-h-[520px] w-auto text-copper/30" />
      </motion.div>

      {/* conteúdo */}
      <motion.div
        className="relative flex max-w-xl flex-col items-center"
        variants={reduce ? undefined : container}
        initial={reduce ? false : 'hidden'}
        animate="show"
      >
        <motion.p variants={item} className="eyebrow mb-6">
          {site.family}
        </motion.p>

        <motion.div variants={item}>
          <Monogram size={110} className="mb-7" />
        </motion.div>

        <motion.h1
          variants={item}
          className="font-serif text-[clamp(2.6rem,9.5vw,4.9rem)] font-light leading-[1.03] text-espresso"
        >
          Manual dos{' '}
          <span className="block italic text-cocoa">Padrinhos</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 font-sans text-[0.82rem] font-light tracking-[0.5em] text-muted"
        >
          <span className="pl-[0.5em]">{site.dateShort.replace(/·/g, '·')}</span>
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 font-body text-lg italic leading-relaxed text-ink"
        >
          Um convite ao carinho, ao cuidado
          <br />e à celebração do nosso grande dia.
        </motion.p>

        <motion.a
          variants={item}
          href="#boas-vindas"
          aria-label="Começar a leitura"
          className="group mt-10 flex flex-col items-center gap-3 font-sans text-[0.66rem] uppercase tracking-[0.34em] text-muted transition-colors hover:text-terracotta"
        >
          começar
          <span className="cue-line relative h-11 w-px overflow-hidden bg-gradient-to-b from-copper to-transparent" />
        </motion.a>
      </motion.div>
    </section>
  )
}
