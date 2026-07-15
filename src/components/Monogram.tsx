import { site } from '../data/content'

/** Monograma KV dentro de um círculo duplo. */
export function Monogram({
  size = 132,
  className,
  tone = 'default',
}: {
  size?: number
  className?: string
  tone?: 'default' | 'light'
}) {
  const ring = tone === 'light' ? 'border-sand/50' : 'border-copper'
  const inner = tone === 'light' ? 'border-sand/25' : 'border-ink/15'
  const k = tone === 'light' ? 'text-ivory' : 'text-cocoa'
  const v = tone === 'light' ? 'text-sand' : 'text-terracotta'
  return (
    <div
      className={`relative flex items-center justify-center rounded-full border ${ring} ${className ?? ''}`}
      style={{ width: size, height: size }}
      aria-label={`Monograma ${site.initials.left} ${site.initials.right}`}
    >
      <span
        className={`absolute rounded-full border ${inner}`}
        style={{ inset: 6 }}
      />
      <span
        className="flex items-baseline font-serif font-medium leading-none"
        style={{ fontSize: size * 0.42 }}
      >
        <span className={k} style={{ marginRight: '-0.1em' }}>
          {site.initials.left}
        </span>
        <span className={v} style={{ marginTop: '0.14em' }}>
          {site.initials.right}
        </span>
      </span>
    </div>
  )
}
