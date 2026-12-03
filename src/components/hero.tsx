import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { animate, createSpring, createTimeline, splitText, stagger, utils } from "animejs"
import { Button } from "@/components/ui/button"
import { Img } from "@/components/img"
import { Petal, Sticker } from "@/components/lily"
import { WaIcon } from "@/components/wa-icon"
import { useCutoff } from "@/hooks/use-cutoff"
import { waLink } from "@/lib/format"
import { cn } from "@/lib/utils"

/* kelopak melayang: posisi tetap (seeded) supaya render server/klien sama */
const PETALS = (() => {
  let s = 7
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  const tones = ["text-primary/70", "text-[oklch(0.82_0.1_355)]", "text-white", "text-[oklch(0.75_0.15_355)]"]
  return Array.from({ length: 16 }, (_, i) => ({
    left: r() * 96, top: r() * 92, size: 14 + r() * 26, rot: r() * 360, tone: tones[i % tones.length], depth: i % 3,
  }))
})()

/**
 * Hero pink: kolase buket berbingkai lengkung + kelopak melayang di 3 kedalaman.
 * Motion: parallax scroll per lapis dan ikut kursor. anime.js: judul muncul per kata,
 * foto "memantul" masuk dengan spring, kelopak mengambang, stiker berputar.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const { label, sameDay } = useCutoff()

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const k = reduce ? 0 : 1
  const y = (to: number) => useTransform(p, [0, 1], [0, to * k]) // eslint-disable-line react-hooks/rules-of-hooks
  const titleY = y(120)
  const titleO = useTransform(p, [0, 0.7], [1, reduce ? 1 : 0.2])
  const yLily = y(-120), yMain = y(-210), yStar = y(-330), ySmall = y(-430), ySticker = y(-280)
  const yPetal = [y(-140), y(-300), y(-520)]

  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 16 }), sy = useSpring(my, { stiffness: 70, damping: 16 })
  useEffect(() => {
    const el = ref.current
    if (!el || reduce || !matchMedia("(pointer: fine)").matches) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
      my.set(((e.clientY - r.top) / r.height) * 2 - 1)
    }
    const leave = () => { mx.set(0); my.set(0) }
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerleave", leave)
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) }
  }, [reduce, mx, my])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduce) { el.dataset.intro = "done"; return }
    const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s))
    const split = splitText(el.querySelector<HTMLElement>(".hero-title")!, { words: { wrap: "clip" } })
    utils.set(split.words, { y: "110%" })
    q(".intro-pop").forEach((e, i) => utils.set(e, { opacity: 0, scale: 0.6, rotate: [-14, 10, -8, 12, 18][i % 5] }))
    utils.set(q(".intro-fade"), { opacity: 0 })
    utils.set(q(".petal"), { opacity: 0 })
    el.dataset.intro = "done"
    const bounce = createSpring({ stiffness: 110, damping: 11 })
    const tl = createTimeline()
      .add(split.words, { y: ["110%", "0%"], duration: 1100, ease: "outExpo", delay: stagger(70) }, 100)
      .add(q(".intro-pop"), { opacity: { to: 1, duration: 250 }, scale: [0.6, 1], rotate: 0, ease: bounce, delay: stagger(110) }, 350)
      .add(q(".intro-fade"), { opacity: [0, 1], y: [14, 0], duration: 800, ease: "outQuart", delay: stagger(80) }, 700)
      .add(q(".petal"), { opacity: [0, 1], duration: 900, delay: stagger(40) }, 600)
    const floats = q(".petal").map((pt, i) =>
      animate(pt, { y: [0, ((i * 37) % 30) - 15], x: [0, ((i * 23) % 16) - 8], rotate: [0, ((i * 53) % 50) - 25], duration: 2600 + ((i * 311) % 1800), ease: "inOutSine", alternate: true, loop: true })
    )
    const spin = animate(q(".sticker-spin"), { rotate: 360, duration: 16000, ease: "linear", loop: true })
    return () => { tl.revert(); floats.forEach((f) => f.revert()); spin.revert(); split.revert() }
  }, [reduce])

  return (
    <section ref={ref} data-intro="pending" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-blush pt-24 pb-14 lg:min-h-[100svh] lg:pt-28">
      <div aria-hidden className="absolute -top-40 -left-32 -z-10 size-[560px] rounded-full bg-card/70 blur-2xl" />
      <div aria-hidden className="absolute -right-40 bottom-[-180px] -z-10 size-[620px] rounded-full bg-primary/25 blur-2xl" />

      {[0, 1, 2].map((d) => (
        <motion.div key={d} style={{ y: yPetal[d] }} aria-hidden className={cn("pointer-events-none absolute inset-0", d === 2 ? "z-0 lg:z-30" : "z-0")}>
          <Layer x={sx} y={sy} depth={10 + d * 14} className="absolute inset-0">
            {PETALS.filter((pt) => pt.depth === d).map((pt, i) => (
              <Petal key={i} className={cn("petal absolute", pt.tone, pt.top < 62 && pt.left < 80 && "max-lg:hidden")} style={{ left: `${pt.left}%`, top: `${pt.top}%`, width: pt.size, rotate: `${pt.rot}deg` } as CSSProperties} />
            ))}
          </Layer>
        </motion.div>
      ))}

      <div className="gutter relative z-10">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-6">
          <motion.div style={{ y: titleY, opacity: titleO }} className="relative z-20">
            <h1 id="hero-title" className="hero-title font-heading text-[clamp(50px,6.6vw,104px)] leading-[0.95] tracking-[-0.025em]">
              Buket manis untuk orang tersayang.
            </h1>
            <p className="intro-fade mt-6 max-w-md text-lg text-muted-foreground md:text-xl">Lily, mawar, dan baby's breath dirangkai pagi ini, diantar hari ini juga.</p>
            <div id="hero-cta" className="intro-fade mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="btn-pop h-14 rounded-full px-7 text-base font-bold">
                <a href={waLink("Halo Cahya Florist, aku mau pesan buket.")} target="_blank" rel="noopener"><WaIcon className="size-5" />Pesan via WhatsApp</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 rounded-full border-2 border-foreground/15 bg-card px-6 text-base font-bold hover:bg-card">
                <a href="#buket">Lihat buket</a>
              </Button>
            </div>
            <p className="intro-fade mt-5 flex items-center gap-2 text-[15px] text-muted-foreground">
              <span className={cn("size-2 rounded-full", sameDay ? "bg-leaf shadow-[0_0_0_4px_color-mix(in_oklch,var(--leaf)_25%,transparent)]" : "bg-butter")} />
              {label}
            </p>
          </motion.div>

          {/* kolase */}
          <div className="relative mx-auto aspect-[1/1.08] w-full max-w-[640px] lg:aspect-auto lg:h-[min(76vh,680px)]">
            <Piece y={yLily} x={sx} my={sy} depth={16} className="left-0 top-[9%] z-10 w-[42%]">
              <div className="intro-pop arch aspect-[3/4] -rotate-[5deg] overflow-hidden border-[7px] border-card bg-card shadow-[0_24px_50px_-24px_oklch(0.4_0.12_355/0.55)]">
                <Img name="hero-lily" widths={[600, 900]} ratio={3 / 4} sizes="(min-width:1024px) 22vw, 42vw" alt="Lily stargazer pink dalam vas putih" eager />
              </div>
            </Piece>
            <Piece y={yMain} x={sx} my={sy} depth={24} className="left-[27%] top-0 z-20 w-[54%]">
              <div className="intro-pop arch aspect-[3/4] overflow-hidden border-[8px] border-card bg-card shadow-[0_30px_60px_-24px_oklch(0.4_0.12_355/0.6)]">
                <Img name="hero-main" widths={[700, 1100]} ratio={3 / 4} sizes="(min-width:1024px) 28vw, 54vw" alt="Buket mawar pink dan baby's breath ungu dibungkus kertas pink" eager />
              </div>
            </Piece>
            <Piece y={ySticker} x={sx} my={sy} depth={36} className="right-[3%] top-[-2%] z-40 w-[23%]">
              <Sticker text="dirangkai hari ini ✿ diantar hari ini ✿ " className="intro-pop relative aspect-square drop-shadow-[0_8px_16px_oklch(0.4_0.12_355/0.3)]" />
            </Piece>
            <Piece y={yStar} x={sx} my={sy} depth={32} className="right-0 top-[55%] z-30 w-[34%]">
              <div className="intro-pop aspect-square overflow-hidden rounded-full border-[7px] border-card bg-card shadow-[0_24px_50px_-20px_oklch(0.4_0.12_355/0.55)]">
                <Img name="hero-star" widths={[500, 800]} ratio={1} sizes="(min-width:1024px) 18vw, 34vw" alt="Close-up lily stargazer pink bertotol" eager />
              </div>
            </Piece>
            <Piece y={ySmall} x={sx} my={sy} depth={44} className="bottom-[2%] left-[7%] z-30 w-[30%]">
              <div className="intro-pop aspect-[4/5] rotate-[-8deg] overflow-hidden rounded-[22px] border-[7px] border-card bg-card shadow-[0_24px_50px_-20px_oklch(0.4_0.12_355/0.55)]">
                <Img name="hero-small" widths={[500]} ratio={4 / 5} sizes="(min-width:1024px) 16vw, 30vw" alt="Buket baby's breath pink berpita satin" eager />
              </div>
            </Piece>
          </div>
        </div>
      </div>
    </section>
  )
}

function Layer({ x, y, depth, className, children }: { x: MotionValue<number>; y: MotionValue<number>; depth: number; className?: string; children: ReactNode }) {
  const tx = useTransform(x, (v) => v * depth)
  const ty = useTransform(y, (v) => v * depth * 0.6)
  return <motion.div style={{ x: tx, y: ty }} className={className}>{children}</motion.div>
}

function Piece({ y, x, my, depth, className, children }: { y: MotionValue<number>; x: MotionValue<number>; my: MotionValue<number>; depth: number; className?: string; children: ReactNode }) {
  return (
    <motion.div style={{ y }} className={cn("absolute", className)}>
      <Layer x={x} y={my} depth={depth}>{children}</Layer>
    </motion.div>
  )
}
