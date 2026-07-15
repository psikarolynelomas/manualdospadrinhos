import type { ReactNode } from 'react'
import { Section, Eyebrow, Title } from '../Primitives'
import { Reveal, Stagger, StaggerItem } from '../Reveal'

type Swatch = { name: string; color: string; light?: boolean }

function SwatchRow({ swatches }: { swatches: Swatch[] }) {
  return (
    <div className="flex items-end justify-center gap-6 sm:gap-8">
      {swatches.map((s) => (
        <div key={s.name} className="flex flex-col items-center gap-3">
          <span
            className="relative h-16 w-16 rounded-full sm:h-[4.6rem] sm:w-[4.6rem]"
            style={{
              background: s.color,
              boxShadow: 'var(--shadow-swatch)',
            }}
          >
            <span
              className={`absolute rounded-full ${s.light ? 'border border-copper/30' : ''}`}
              style={{ inset: 0 }}
            />
            <span
              className="absolute rounded-full border border-ink/15"
              style={{ inset: -6 }}
            />
          </span>
          <span className="font-sans text-[0.64rem] uppercase tracking-[0.24em] text-muted">
            {s.name}
          </span>
        </div>
      ))}
    </div>
  )
}

export function DressCode({
  id,
  tone = 'base',
  eyebrow,
  title,
  intro,
  items,
  swatches,
  swatchCaption,
  panelLabel,
  image,
  imageAlt,
  reverse = false,
}: {
  id: string
  tone?: 'base' | 'alt'
  eyebrow: string
  title: string
  intro: ReactNode
  items: ReactNode[]
  swatches: Swatch[]
  swatchCaption?: string
  panelLabel: string
  image: string
  imageAlt: string
  reverse?: boolean
}) {
  return (
    <Section id={id} tone={tone} className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* texto (vem primeiro: título e instruções antes das cores) */}
        <div className={reverse ? 'lg:order-2' : ''}>
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <Title className="mt-4">{title}</Title>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 font-body text-[1.15rem] leading-relaxed text-ink measure">
              {intro}
            </p>
          </Reveal>
          <Stagger className="mt-7 space-y-4">
            {items.map((it, i) => (
              <StaggerItem key={i}>
                <div className="flex items-start gap-3.5">
                  <span className="mt-[0.7em] h-1.5 w-1.5 flex-none rotate-45 bg-terracotta" />
                  <span className="font-body text-[1.15rem] text-ink">{it}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* painel visual em arco: referência da roupa + cartela de cores */}
        <Reveal className={reverse ? 'lg:order-1' : ''} y={30}>
          <figure className="relative mx-auto max-w-sm overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] border border-copper/30 bg-linen/40 shadow-[var(--shadow-soft)]">
            <img
              src={image}
              alt={imageAlt}
              className="aspect-[3/4] w-full object-cover object-top"
              loading="lazy"
            />
            <figcaption className="border-t border-copper/15 bg-ivory-soft/80 px-8 pb-9 pt-7">
              <p className="mb-6 text-center font-sans text-[0.62rem] uppercase tracking-[0.34em] text-terracotta">
                {panelLabel}
              </p>
              <SwatchRow swatches={swatches} />
              {swatchCaption && (
                <p className="mt-6 text-center font-body text-sm italic text-muted">
                  {swatchCaption}
                </p>
              )}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  )
}
