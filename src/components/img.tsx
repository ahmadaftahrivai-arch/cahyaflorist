import { cn } from "@/lib/utils"

type Props = {
  name: string
  widths: number[]
  ratio: number // lebar / tinggi
  sizes: string
  alt: string
  className?: string
  eager?: boolean
}

/** gambar responsif WebP dengan dimensi tetap (tanpa layout shift) */
export function Img({ name, widths, ratio, sizes, alt, className, eager }: Props) {
  const max = widths[widths.length - 1]
  return (
    <img
      src={`img/${name}-${widths[0]}.webp`}
      srcSet={widths.map((w) => `img/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={max}
      height={Math.round(max / ratio)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      className={cn("block h-full w-full object-cover", className)}
    />
  )
}
