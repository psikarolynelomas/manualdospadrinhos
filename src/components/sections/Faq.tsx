import { duvidas } from '../../data/content'
import { Section, Eyebrow, Title } from '../Primitives'
import { Reveal, Stagger, StaggerItem } from '../Reveal'

export function Faq() {
  return (
    <Section id="duvidas" tone="alt">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <Reveal>
            <Eyebrow>Estamos aqui</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <Title className="mt-4">Dúvidas</Title>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {duvidas.map((d) => (
            <StaggerItem key={d.title}>
              <article className="flex h-full flex-col rounded-[1.5rem] border border-copper/20 bg-ivory/70 p-8 shadow-[var(--shadow-soft)]">
                <span className="mb-1 font-serif text-4xl text-copper/40">
                  &ldquo;
                </span>
                <h3 className="font-sans text-[0.72rem] uppercase tracking-[0.28em] text-terracotta">
                  {d.title}
                </h3>
                <p className="mt-3 font-body text-[1.05rem] leading-relaxed text-ink">
                  {d.text}
                  {d.sign && (
                    <span className="mt-2 block italic text-copper">
                      {d.sign}
                    </span>
                  )}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
