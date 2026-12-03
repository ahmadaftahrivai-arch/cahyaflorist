import { useRef, type KeyboardEvent } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Img } from "@/components/img"
import { PRODUCTS, type Product } from "@/data"
import { rupiah } from "@/lib/format"

/** slider horizontal native (scroll-snap) + tombol & panah keyboard + garis progres Motion */
export function Collection({ onPick }: { onPick: (p: Product) => void }) {
  const rail = useRef<HTMLDivElement>(null)
  const { scrollXProgress } = useScroll({ container: rail })
  const progress = useSpring(scrollXProgress, { stiffness: 200, damping: 30 })

  const step = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector<HTMLElement>("[data-card]")
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 20), behavior: "smooth" })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1) }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1) }
  }

  return (
    <section id="koleksi" aria-labelledby="koleksi-title" className="scroll-mt-16 pb-[clamp(72px,9vw,140px)]">
      <div className="gutter">
        <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6 pb-8">
          <h2 id="koleksi-title" className="font-heading text-[clamp(44px,6vw,92px)] leading-[0.95] tracking-[-0.02em]">Koleksi minggu ini</h2>
          <div className="flex flex-none gap-2">
            <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => step(-1)} aria-label="Sebelumnya"><ArrowLeft /></Button>
            <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => step(1)} aria-label="Berikutnya"><ArrowRight /></Button>
          </div>
        </div>
      </div>

      <div
        ref={rail}
        tabIndex={0}
        onKeyDown={onKey}
        aria-label="Daftar rangkaian, geser ke samping"
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 outline-none [scroll-padding-inline:max(5vw,16px)] [padding-inline:max(5vw,16px)] focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        {PRODUCTS.map((p, i) => (
          <motion.article
            key={p.id}
            data-card
            initial={{ y: 48 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 140, damping: 20, delay: Math.min(i, 4) * 0.06 }}
            className="w-[78vw] max-w-[440px] flex-none snap-start sm:w-[44vw] lg:w-[29vw]"
          >
            <button onClick={() => onPick(p)} className="group block w-full text-left outline-none" aria-label={`Pesan ${p.name}, ${rupiah(p.price)}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-muted ring-ring/50 group-focus-visible:ring-3">
                <Img name={p.id} widths={[640, 1000]} ratio={4 / 5} sizes="(min-width:1024px) 29vw, (min-width:640px) 44vw, 78vw" alt={p.alt} className="transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]" />
                <span className="absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-background px-4 py-2 text-[14px] font-medium text-foreground opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  Pesan <ArrowUpRight className="size-4" />
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-heading text-[28px] leading-none">{p.name}</h3>
                <span className="whitespace-nowrap tabular-nums text-[15px]">{rupiah(p.price)}</span>
              </div>
              <p className="mt-1.5 text-[15px] text-muted-foreground">{p.note}</p>
            </button>
          </motion.article>
        ))}
        <div aria-hidden className="w-px flex-none" />
      </div>

      <div className="gutter mt-8">
        <div className="mx-auto h-px max-w-[1400px] bg-border">
          <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-foreground" />
        </div>
      </div>
    </section>
  )
}
