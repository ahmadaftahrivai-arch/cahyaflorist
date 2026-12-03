import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { animate, createTimeline, splitText, stagger, utils } from "animejs"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Img } from "@/components/img"
import { WaIcon } from "@/components/wa-icon"
import { useCutoff } from "@/hooks/use-cutoff"
import { waLink } from "@/lib/format"
import { cn } from "@/lib/utils"

/**
 * Hero berlapis: latar monstera → foto kamboja → wordmark "Cahya" → buket utama → heliconia.
 * Tiap lapis punya kedalaman sendiri: ikut scroll (Motion useScroll) dan ikut kursor (spring).
 * Intro dimainkan sekali oleh anime.js (split huruf + tirai foto).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const { label, sameDay } = useCutoff()

  // --- scroll parallax (Motion)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const k = reduce ? 0 : 1
  const bgY = useTransform(p, [0, 1], ["0%", `${18 * k}%`])
  const bgScale = useTransform(p, [0, 1], [1, 1 + 0.08 * k])
  const wordY = useTransform(p, [0, 1], [0, 140 * k])
  const wordOpacity = useTransform(p, [0, 0.8], [1, reduce ? 1 : 0.15])
  const yB = useTransform(p, [0, 1], [0, -240 * k])
  const yA = useTransform(p, [0, 1], [0, -380 * k])
  const yC = useTransform(p, [0, 1], [0, -560 * k])
  const uiOpacity = useTransform(p, [0, 0.35], [1, reduce ? 1 : 0])

  // --- pointer parallax (Motion spring), hanya untuk mouse/trackpad
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 })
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

  // --- intro (anime.js)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const done = () => { el.dataset.intro = "done" }
    if (reduce) return done()
    const failsafe = window.setTimeout(done, 3000)
    const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s))
    const word = el.querySelector<HTMLElement>(".wordmark-text")!
    const split = splitText(word, { chars: { wrap: "clip" } })
    utils.set(split.chars, { y: "105%" })
    utils.set(q(".intro-bg"), { opacity: 0 })
    utils.set(q(".intro-frame"), { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 })
    utils.set(q(".intro-ui"), { opacity: 0 })
    done()
    const cue = el.querySelector<HTMLElement>(".cue-dot")
    const tl = createTimeline({ defaults: { ease: "outExpo" } })
      .add(q(".intro-bg"), { opacity: [0, 1], scale: [1.18, 1], duration: 2400, ease: "outQuart" }, 0)
      .add(split.chars, { y: ["105%", "0%"], duration: 1500, delay: stagger(75) }, 200)
      .add(q(".intro-frame"), { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"], opacity: { from: 0, to: 1, duration: 250 }, duration: 1400, ease: "inOutQuart", delay: stagger(160) }, 450)
      .add(q(".intro-frame img"), { scale: [1.4, 1], duration: 2000, ease: "outQuart", delay: stagger(160) }, 450)
      .add(q(".intro-ui"), { opacity: [0, 1], y: [18, 0], duration: 1000, ease: "outQuart", delay: stagger(90) }, 1250)
    const loop = cue ? animate(cue, { y: [0, 30], opacity: [1, 0], duration: 1700, ease: "inOutSine", loop: true }) : null
    window.clearTimeout(failsafe)
    return () => { tl.revert(); loop?.revert(); split.revert() }
  }, [reduce])

  return (
    <section ref={ref} data-intro="pending" aria-label="Cahya Florist" className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-jungle text-white">
      {/* lapis 0: latar */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute -inset-[6%] -z-10">
        <Layer x={sx} y={sy} depth={-10} className="absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet="img/hero-bg-m-900.webp" />
            <img src="img/hero-bg-2400.webp" srcSet="img/hero-bg-1400.webp 1400w, img/hero-bg-2400.webp 2400w" sizes="112vw" width={2400} height={1500} alt="" fetchPriority="high" decoding="async" className="intro-bg h-full w-full object-cover" />
          </picture>
        </Layer>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_45%,transparent_30%,rgb(0_0_0/0.55))]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/10 to-black/70" />

      {/* lapis 1: kamboja, di belakang wordmark */}
      <Frame y={yB} x={sx} my={sy} depth={14} className="left-[5%] top-[17%] w-[30vw] md:left-[9%] md:top-[15%] md:w-[15vw] md:max-w-[240px]">
        <Img name="frame-b" widths={[600]} ratio={3 / 4} sizes="(min-width:768px) 15vw, 30vw" alt="Bunga kamboja pink dan kuning di antara daun" eager />
      </Frame>

      {/* lapis 2: wordmark */}
      <motion.div style={{ y: wordY, opacity: wordOpacity }} className="pointer-events-none absolute inset-x-0 top-[24%] z-10 md:top-[50%] md:-translate-y-1/2">
        <Layer x={sx} y={sy} depth={8}>
          <h1 className="wordmark text-center font-heading text-[31vw] leading-[0.82] tracking-[-0.045em] md:text-[min(27vw,440px)]">
            <span className="wordmark-text">Cahya</span>
            <span className="sr-only"> Florist, toko bunga di Ubud, Bali</span>
          </h1>
        </Layer>
      </motion.div>

      {/* lapis 3: buket utama, di depan wordmark */}
      <Frame y={yA} x={sx} my={sy} depth={26} className="left-[22%] top-[36%] z-20 w-[56vw] md:left-[61%] md:top-[14%] md:w-[20vw] md:max-w-[340px]">
        <Img name="frame-a" widths={[700, 1100]} ratio={3 / 4} sizes="(min-width:768px) 22vw, 56vw" alt="Buket tropis heliconia merah dan jahe merah di samping kolam" eager />
      </Frame>

      {/* lapis 4: heliconia, paling depan */}
      <Frame y={yC} x={sx} my={sy} depth={40} className="right-[5%] top-[49%] z-30 w-[27vw] md:left-[16%] md:right-auto md:top-[61%] md:w-[11vw] md:max-w-[190px]">
        <Img name="frame-c" widths={[600]} ratio={3 / 4} sizes="(min-width:768px) 11vw, 27vw" alt="Heliconia kuning dan merah di antara daun pisang" eager />
      </Frame>

      {/* UI bawah */}
      <motion.div style={{ opacity: uiOpacity }} className="gutter absolute inset-x-0 bottom-0 z-40 pb-[calc(28px+env(safe-area-inset-bottom,0px))]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="intro-ui max-w-sm">
            <p className="text-lg leading-snug text-white/90 md:text-xl">Bunga tropis dirangkai di Ubud, diantar ke seluruh Bali.</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/75">
              <span className={cn("size-2 rounded-full", sameDay ? "bg-emerald-400 shadow-[0_0_0_4px_rgb(52_211_153/0.25)]" : "bg-amber-300")} />
              {label}
            </p>
          </div>
          <div id="hero-cta" className="intro-ui flex flex-wrap items-center gap-2">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-[15px]">
              <a href={waLink("Halo Cahya Florist, saya mau pesan bunga.")} target="_blank" rel="noopener"><WaIcon />Pesan via WhatsApp</a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="h-12 rounded-full px-5 text-[15px] text-white hover:bg-white/10 hover:text-white">
              <a href="#koleksi">Lihat koleksi</a>
            </Button>
          </div>
        </div>
      </motion.div>

      <div aria-hidden className="intro-ui absolute bottom-7 left-1/2 z-40 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 lg:flex">
        <span className="relative block h-10 w-px overflow-hidden bg-white/20"><span className="cue-dot absolute left-0 top-0 block h-3 w-px bg-white" /></span>
        <ArrowDown className="size-3.5" />
      </div>
    </section>
  )
}

function Layer({ x, y, depth, className, children }: { x: MotionValue<number>; y: MotionValue<number>; depth: number; className?: string; children: ReactNode }) {
  const tx = useTransform(x, (v) => v * depth)
  const ty = useTransform(y, (v) => v * depth * 0.6)
  return <motion.div style={{ x: tx, y: ty }} className={className}>{children}</motion.div>
}

function Frame({ y, x, my, depth, className, caption, children }: { y: MotionValue<number>; x: MotionValue<number>; my: MotionValue<number>; depth: number; className?: string; caption?: string; children: ReactNode }) {
  return (
    <motion.div style={{ y }} className={cn("absolute", className)}>
      <Layer x={x} y={my} depth={depth}>
        <figure>
          <div className="intro-frame aspect-[3/4] overflow-hidden rounded-[4px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">{children}</div>
          {caption && <figcaption className="intro-ui mt-2.5 hidden text-[13px] text-white/70 md:block">{caption}</figcaption>}
        </figure>
      </Layer>
    </motion.div>
  )
}
