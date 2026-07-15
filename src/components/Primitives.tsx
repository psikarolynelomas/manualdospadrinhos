import type { ReactNode } from 'react'

/** Seção com ritmo vertical e âncora consistentes. */
export function Section({
  id,
  children,
  className,
  tone = 'base',
}: {
  id: string
  children: ReactNode
  className?: string
  tone?: 'base' | 'alt' | 'dark'
}) {
  const bg =
    tone === 'alt'
      ? 'bg-cream/45'
      : tone === 'dark'
        ? 'bg-espresso text-ivory'
        : ''
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:py-28 ${bg} ${className ?? ''}`}
    >
      {children}
    </section>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>
}

export function Title({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      className={`font-serif text-[clamp(2.1rem,5vw,3.2rem)] leading-[1.12] text-espresso ${className ?? ''}`}
    >
      {children}
    </h2>
  )
}
