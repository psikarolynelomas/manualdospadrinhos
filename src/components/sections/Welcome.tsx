import { site } from '../../data/content'
import { Section } from '../Primitives'
import { Reveal } from '../Reveal'
import { Divider, Laurel } from '../Botanical'

export function Welcome() {
  return (
    <Section id="boas-vindas" className="overflow-hidden">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Reveal>
          <Laurel className="mx-auto mb-6 w-16 text-copper/70" />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="script text-[clamp(3.2rem,11vw,4.6rem)] text-cocoa">
            Olá,
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-4 font-body text-[1.28rem] leading-relaxed text-ink measure">
            Queridos padrinhos e madrinhas, ficamos muito felizes em ter vocês
            conosco nesta jornada. Ser escolhido é, para nós, um gesto de amor —
            e ter você ao nosso lado torna tudo mais bonito.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <Divider className="my-10" />
        </Reveal>

        {/* cartão de detalhes */}
        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-8 rounded-[2rem] border border-copper/25 bg-ivory-soft/60 px-10 py-8 shadow-[var(--shadow-soft)] sm:gap-12 sm:px-14">
            <div>
              <p className="font-sans text-[0.66rem] uppercase tracking-[0.3em] text-muted">
                Quando
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-cocoa">
                {site.date}
              </p>
            </div>
            <span className="hidden h-12 w-px bg-copper/25 sm:block" />
            <div>
              <p className="font-sans text-[0.66rem] uppercase tracking-[0.3em] text-muted">
                Onde
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-cocoa">
                {site.venue}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-8 font-body text-base italic text-muted measure">
            A localização completa estará disponível no site dos noivos, enviado
            junto com o convite de casamento.
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
