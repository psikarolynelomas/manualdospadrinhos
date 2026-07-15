// Ilustrações botânicas em linha — minimalistas e elegantes.
// Todas herdam a cor via `currentColor`.

type SvgProps = React.SVGProps<SVGSVGElement>

/** Raminho horizontal com folhas — usado em divisores. */
export function Sprig({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4 14h112" />
      {[26, 44, 62, 80, 98].map((x, i) => (
        <g key={i} opacity={1 - i * 0.06}>
          <path d={`M${x} 14c6-7 14-9 22-8-3 6-11 10-22 8Z`} />
          <path d={`M${x} 14c-6-7-14-9-22-8 3 6 11 10 22 8Z`} opacity={0.55} />
        </g>
      ))}
    </svg>
  )
}

/** Divisor: raminho · losango · raminho espelhado. */
export function Divider({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-copper ${className ?? ''}`}
      aria-hidden="true"
    >
      <Sprig className="w-16 rotate-180 sm:w-24" />
      <span className="h-[6px] w-[6px] rotate-45 bg-terracotta" />
      <Sprig className="w-16 sm:w-24" />
    </div>
  )
}

/** Spray floral de canto — uma haste curva com folhas e uma florzinha. */
export function CornerSpray({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* haste principal */}
      <path d="M14 14C54 34 96 58 122 96c14 20 22 42 24 66" />
      {/* folhas ao longo da haste */}
      <path d="M42 30c12-2 22 3 28 13-11 3-22-2-28-13Z" />
      <path d="M70 52c12-3 23 1 30 11-11 4-23 0-30-11Z" />
      <path d="M96 78c11-4 22-1 30 8-10 5-23 3-30-8Z" />
      <path d="M118 110c9-6 20-6 29-1-8 7-20 8-29 1Z" />
      {/* folhas do outro lado */}
      <path d="M40 34C31 27 20 25 10 28c6 9 18 12 30 6Z" opacity={0.6} />
      <path d="M66 58C58 49 47 46 36 48c5 10 17 15 30 10Z" opacity={0.6} />
      {/* florzinha de cinco pétalas na ponta */}
      <g transform="translate(150 156)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-7"
            rx="3.4"
            ry="6.5"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="2.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

/** Coroa de louros aberta — para emoldurar títulos/monograma. */
export function Laurel({ className, ...props }: SvgProps) {
  const branch = (
    <>
      <path d="M60 6C40 20 28 44 26 74c0 18 5 34 14 48" />
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 20 + i * 14
        const scale = 1 - i * 0.05
        return (
          <path
            key={i}
            d={`M${44 - i * 1.5} ${y}c-12-4-20-1-26 7 8 6 20 5 26-7Z`}
            transform={`scale(${scale})`}
            style={{ transformOrigin: `${44 - i * 1.5}px ${y}px` }}
          />
        )
      })}
    </>
  )
  return (
    <svg
      viewBox="0 0 120 130"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g>{branch}</g>
      <g transform="translate(120 0) scale(-1 1)">{branch}</g>
    </svg>
  )
}

/** Contorno de arco (portal/altar) — assinatura elegante do casamento. */
export function Arch({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 300 460"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
      {...props}
    >
      <path d="M12 458V150a138 138 0 0 1 276 0v308" />
    </svg>
  )
}
