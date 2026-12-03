import { forwardRef, useId } from "react"

/** lily tampak atas: enam kelopak runcing + benang sari. stroke-only bila `line` */
export const LilyMark = forwardRef<SVGSVGElement, { className?: string; line?: boolean; title?: string }>(function LilyMark({ className, line, title }, ref) {
  const petal = "M50 50 C 60 38 62 20 50 4 C 38 20 40 38 50 50 Z"
  const vein = "M50 46 L50 12"
  return (
    <svg ref={ref} viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g fill={line ? "none" : "currentColor"} stroke={line ? "currentColor" : "none"} strokeWidth={line ? 1.6 : 0} strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <g key={r} transform={`rotate(${r} 50 50)`}>
            <path className="lily-path" d={petal} />
            {line && <path className="lily-path" d={vein} />}
          </g>
        ))}
      </g>
      <g stroke={line ? "currentColor" : "var(--butter)"} strokeWidth={line ? 1.4 : 1.8} strokeLinecap="round" fill="none">
        {[15, 75, 135, 195, 255, 315].map((r) => (
          <path key={r} className="lily-path" d="M50 50 L50 32" transform={`rotate(${r} 50 50)`} />
        ))}
      </g>
      <g fill={line ? "currentColor" : "var(--butter)"}>
        {[15, 75, 135, 195, 255, 315].map((r) => (
          <circle key={r} className="lily-dot" cx="50" cy="31" r={line ? 1.6 : 2.4} transform={`rotate(${r} 50 50)`} />
        ))}
      </g>
    </svg>
  )
})

/** stiker bulat dengan teks melingkar */
export function Sticker({ text, className }: { text: string; className?: string }) {
  const id = useId().replace(/:/g, "")
  return (
    <div className={className}>
      <svg viewBox="0 0 120 120" className="sticker-spin size-full" aria-hidden>
        <defs><path id={`sc-${id}`} d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
        <circle cx="60" cy="60" r="58" fill="var(--butter)" />
        <text fontSize="11.5" fontWeight="800" letterSpacing="1.4" fill="oklch(0.31 0.1 355)">
          <textPath href={`#sc-${id}`}>{text}</textPath>
        </text>
      </svg>
      <LilyMark className="absolute inset-[30%] text-primary" />
    </div>
  )
}

export function Petal({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 40 60" className={className} style={style} aria-hidden>
      <path d="M20 58 C 34 44 38 22 20 2 C 2 22 6 44 20 58 Z" fill="currentColor" />
      <path d="M20 54 C 21 40 21 22 20 8" stroke="white" strokeOpacity=".45" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
