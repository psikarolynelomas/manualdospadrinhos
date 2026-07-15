import { site } from '../../data/content'
import { Section, Eyebrow, Title } from '../Primitives'
import { Reveal } from '../Reveal'

function TimeCard({
  time,
  label,
}: {
  time: string
  label: string
}) {
  const [h, m] = time.split('h')
  return (
    <div className="flex flex-col items-center text-center">
      <p className="font-serif text-5xl font-medium text-cocoa sm:text-6xl">
        {h}
        <span className="text-2xl text-copper">h</span>
        {m}
      </p>
      <span className="my-4 h-2.5 w-2.5 rotate-45 border border-terracotta bg-ivory" />
      <p className="font-body text-lg text-ink">{label}</p>
    </div>
  )
}

export function Schedule() {
  return (
    <Section id="horario">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <Eyebrow>O grande dia</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <Title className="mx-auto mt-4 max-w-xl">
            Um pedido sobre o horário
          </Title>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 font-body text-[1.15rem] leading-relaxed text-ink measure">
            Por favor, não se atrase! Pedimos que chegue com, no mínimo,{' '}
            <strong className="font-medium text-cocoa">
              30 minutos de antecedência
            </strong>{' '}
            — assim aproveitamos cada instante com tranquilidade.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-0">
            <TimeCard time={site.arrivalTime} label="Chegada dos padrinhos" />

            {/* conector */}
            <div className="flex items-center lg:mx-12">
              <span className="hidden h-px w-24 bg-gradient-to-r from-copper/20 via-copper/60 to-copper/20 lg:block" />
              <span className="h-16 w-px bg-gradient-to-b from-copper/20 via-copper/60 to-copper/20 lg:hidden" />
            </div>

            <TimeCard time={site.ceremonyTime} label="Início da cerimônia" />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
