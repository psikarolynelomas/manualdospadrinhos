import { Section } from '../Primitives'
import { Reveal } from '../Reveal'
import { Laurel } from '../Botanical'

export function Thanks() {
  return (
    <Section id="agradecimento" tone="alt" className="overflow-hidden">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Reveal>
          <Laurel className="mb-6 w-16 text-copper/70" />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="script text-[clamp(3.4rem,12vw,5rem)] text-cocoa">
            Obrigada!
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 font-body text-[1.15rem] leading-relaxed text-ink measure">
            Cada um de vocês foi escolhido porque é importante para nós. Vocês
            participaram de momentos felizes, tristes e de toda a construção de
            quem somos hoje.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-5 font-body text-[1.15rem] leading-relaxed text-ink measure">
            Em alguns meses subiremos ao altar — e vocês estarão lá, conosco,
            representando o amor da família que nos moldou. Esperamos que se
            divirtam no processo e aproveitem tudo o que está por vir.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="script mt-10 text-[clamp(2.4rem,8vw,3.4rem)] text-terracotta">
            Amamos vocês
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
