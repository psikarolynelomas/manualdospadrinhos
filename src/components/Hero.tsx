import { motion, useReducedMotion } from 'framer-motion'
import { assets } from '../data/content'
import { CornerSpray } from './Botanical'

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
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-20 pt-24 text-center"
    >
      {/* sprays florais nos cantos */}
      <CornerSpray className="pointer-events-none absolute left-0 top-0 w-32 text-copper/45 sm:w-44 lg:w-56" />
      <CornerSpray className="pointer-events-none absolute bottom-0 right-0 w-32 rotate-180 text-copper/45 sm:w-44 lg:w-56" />

      {/* conteúdo */}
      <motion.div
        className="relative flex max-w-xl flex-col items-center"
        variants={reduce ? undefined : container}
        initial={reduce ? false : 'hidden'}
        animate="show"
      >
        <motion.img
          variants={item}
          src={assets.logo}
          alt="Família Lomas Araújo — 18 de dezembro de 2026"
          className="logo-blend w-[clamp(240px,64vw,384px)]"
          width={384}
          height={384}
        />

        <motion.h1
          variants={item}
          className="-mt-2 font-serif text-[clamp(2.6rem,9.5vw,4.9rem)] font-light leading-[1.03] text-espresso"
        >
          Manual dos <span className="block italic text-cocoa">Padrinhos</span>
        </motion.h1>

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
