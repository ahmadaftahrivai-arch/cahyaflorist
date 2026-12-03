import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"
import { Img } from "@/components/img"

const TEXT = "Bunga tropis dari kebun di Bedugul dan Tabanan, dirangkai di Ubud selagi cahaya pagi masih lembut."
const FACTS = ["Dipetik pagi", "Dirangkai tangan", "Antar sebelum senja"]

/** kalimat pembuka yang menyala kata demi kata saat di-scroll, foto bayangan palem dengan parallax */
export function Statement() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] })
  const { scrollYProgress: q } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const imgY = useTransform(q, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"])
  const smallY = useTransform(q, [0, 1], reduce ? [0, 0] : [80, -80])
  const words = TEXT.split(" ")

  return (
    <section ref={ref} className="gutter py-[clamp(72px,10vw,160px)]">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="font-heading text-[clamp(34px,4.4vw,64px)] leading-[1.04] tracking-[-0.015em]">
            {words.map((w, i) => (
              <Word key={i} p={p} range={[i / words.length, (i + 1) / words.length]} still={reduce}>{w}</Word>
            ))}
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t pt-6 text-[15px] text-muted-foreground">
            {FACTS.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
        <div className="relative md:col-span-5 md:col-start-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-muted">
            <motion.div style={{ y: imgY }} className="absolute -inset-y-[10%] inset-x-0">
              <Img name="shadow" widths={[700, 1100]} ratio={4 / 5} sizes="(min-width:768px) 38vw, 100vw" alt="Bayangan daun palem di dinding putih saat pagi" />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-[oklch(0.86_0.09_70)] mix-blend-multiply" />
          </div>
          <motion.div style={{ y: smallY }} className="absolute -bottom-10 -left-6 w-[42%] overflow-hidden rounded-[4px] border-[6px] border-background shadow-xl md:-left-16">
            <div className="aspect-square"><Img name="kamboja" widths={[600]} ratio={1} sizes="18vw" alt="Bunga kamboja putih kuning di atas daun" /></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Word({ p, range, still, children }: { p: MotionValue<number>; range: [number, number]; still: boolean; children: string }) {
  const opacity = useTransform(p, range, still ? [1, 1] : [0.28, 1])
  return <><motion.span style={{ opacity }}>{children}</motion.span>{" "}</>
}
