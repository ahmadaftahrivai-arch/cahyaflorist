import { useEffect, useRef } from "react"
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react"
import { animate, stagger, svg } from "animejs"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Img } from "@/components/img"
import { LilyMark, Sticker } from "@/components/lily"
import { WaIcon } from "@/components/wa-icon"
import { CREDITS, LILIES, PRODUCTS, WA_DISPLAY, WRAPS, type Product } from "@/data"
import { rupiah, rupiahShort, waLink } from "@/lib/format"

const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min }

/** strip berjalan; kecepatan & arah ikut kecepatan scroll (Motion useVelocity) */
export function Marquee() {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(vel, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(-1)
  useAnimationFrame((_, delta) => {
    if (reduce) return
    const f = factor.get()
    if (f < 0) dir.current = 1
    else if (f > 0) dir.current = -1
    let move = dir.current * 2.2 * (delta / 1000)
    move += move * Math.abs(f)
    base.set(base.get() + move)
  })
  const items = ["Lily stargazer", "Mawar pink", "Baby's breath", "Kartu ucapan gratis", "Pita satin", "Antar hari ini"]
  const row = (
    <div className="flex flex-none items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-6 pr-6 font-heading text-[clamp(28px,3.4vw,46px)] whitespace-nowrap">
          {t}<LilyMark className="size-7 text-butter md:size-9" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="overflow-hidden py-8 -my-8">
      <div aria-label="Lily stargazer, mawar pink, baby's breath, kartu ucapan gratis, pita satin, antar hari ini" className="-mx-4 -rotate-[1.5deg] overflow-hidden bg-primary py-4 text-primary-foreground shadow-[0_10px_30px_-12px_oklch(0.5_0.2_0/0.5)]">
        <motion.div aria-hidden style={{ x }} className="flex w-max">{row}{row}</motion.div>
      </div>
    </div>
  )
}

/** koleksi buket: kartu lengkung, stiker harga, goyang lucu saat disorot */
export function Collection({ onPick }: { onPick: (p: Product) => void }) {
  return (
    <section id="buket" aria-labelledby="buket-title" className="gutter scroll-mt-20 py-[clamp(72px,9vw,140px)]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="buket-title" className="font-heading text-[clamp(44px,5.6vw,84px)] leading-[0.95] tracking-[-0.02em]">Buket favorit</h2>
          <p className="max-w-xs text-muted-foreground">Semua buket bisa ganti warna kertas dan ukuran.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ y: 50 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 120, damping: 16, delay: (i % 4) * 0.07 }}
              className="lg:[&:nth-child(4n+2)]:mt-14 lg:[&:nth-child(4n+4)]:mt-14"
            >
              <motion.button
                whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                onClick={() => onPick(p)}
                className="group block w-full rounded-[32px] text-left outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                aria-label={`Pesan ${p.name}, ${rupiah(p.price)}`}
              >
                <div className="relative">
                  <div className="arch aspect-[4/5] overflow-hidden bg-secondary">
                    <Img name={p.id} widths={[600, 900]} ratio={4 / 5} sizes="(min-width:1024px) 23vw, 46vw" alt={p.alt} className="transition-transform duration-700 ease-out group-hover:scale-[1.07]" />
                  </div>
                  <span className="absolute -top-2 -right-1 grid size-16 rotate-12 place-items-center rounded-full bg-butter text-[15px] font-extrabold text-[oklch(0.31_0.1_355)] shadow-[0_6px_14px_-6px_oklch(0.4_0.12_355/0.5)] transition-transform duration-300 group-hover:rotate-[-8deg] sm:size-[72px] sm:text-base">
                    {rupiahShort(p.price)}
                  </span>
                  {p.tag && <Badge className="absolute bottom-3 left-3 h-7 rounded-full px-3 text-[13px] font-bold">{p.tag}</Badge>}
                </div>
                <div className="mt-4 flex items-start justify-between gap-3 px-1">
                  <div className="min-w-0">
                    <h3 className="font-heading text-[22px] leading-tight sm:text-[26px]">{p.name}</h3>
                    <p className="mt-1 text-[14px] leading-snug text-muted-foreground sm:text-[15px]">{p.note}</p>
                  </div>
                  <span className="mt-1 grid size-10 flex-none place-items-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:rotate-90"><Plus className="size-5" /></span>
                </div>
              </motion.button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** "kenalan sama lily": gambar garis lily tergambar sendiri (anime.js svg drawable) */
export function Lilies({ onPick }: { onPick: (p: Product) => void }) {
  const sec = useRef<HTMLElement>(null)
  const mark = useRef<SVGSVGElement>(null)
  const inView = useInView(mark, { once: true, amount: 0.6 })
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start end", "end start"] })
  const yA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  const yB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [130, -130])
  useEffect(() => {
    const el = mark.current
    if (!el || !inView || reduce) return
    const paths = svg.createDrawable(Array.from(el.querySelectorAll<SVGGeometryElement>(".lily-path")))
    const a = animate(paths, { draw: ["0 0", "0 1"], duration: 1600, ease: "inOutQuad", delay: stagger(45) })
    const b = animate(el.querySelectorAll(".lily-dot"), { scale: [0, 1], duration: 700, ease: "outBack", delay: stagger(60, { start: 1200 }) })
    return () => { a.revert(); b.revert() }
  }, [inView, reduce])
  return (
    <section id="lily" ref={sec} aria-labelledby="lily-title" className="relative scroll-mt-20 bg-secondary py-[clamp(80px,10vw,150px)]">
      <Wave className="absolute inset-x-0 top-0 -translate-y-[99%] text-secondary" />
      <div className="gutter">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex items-end gap-5">
              <LilyMark ref={mark} line className="size-24 flex-none text-primary md:size-32" title="Gambar garis bunga lily" />
              <h2 id="lily-title" className="font-heading text-[clamp(44px,5.6vw,84px)] leading-[0.95] tracking-[-0.02em]">Kenalan sama lily</h2>
            </div>
            <p className="max-w-sm text-muted-foreground md:text-right">Bunga andalan kami. Tiap jenis punya cerita sendiri.</p>
          </div>
          <div className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-8">
            {LILIES.map((l, i) => (
              <motion.div key={l.id} style={{ y: i === 1 ? yB : yA }} className="flex flex-col items-center text-center">
                <div className="aspect-square w-full max-w-[340px] overflow-hidden rounded-full border-[8px] border-card bg-card shadow-[0_24px_50px_-24px_oklch(0.4_0.12_355/0.5)]">
                  <Img name={l.id} widths={[600]} ratio={1} sizes="(min-width:640px) 30vw, 80vw" alt={l.alt} className="transition-transform duration-700 hover:scale-105" />
                </div>
                <h3 className="mt-6 font-heading text-[34px] leading-none">{l.name}</h3>
                <p className="mt-2 max-w-[26ch] text-[16px] text-muted-foreground">{l.meaning}</p>
                <Button variant="outline" onClick={() => onPick(l)} className="mt-5 h-11 rounded-full border-2 border-foreground/15 bg-card px-5 text-[15px] font-bold hover:bg-card">
                  Pesan · mulai {rupiahShort(l.price)}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Wave className="absolute inset-x-0 bottom-0 translate-y-[99%] rotate-180 text-secondary" />
    </section>
  )
}

function Wave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className={`h-[clamp(24px,4vw,60px)] w-full ${className ?? ""}`} aria-hidden>
      <path d="M0 60 C 240 0 480 0 720 30 C 960 60 1200 60 1440 10 L1440 60 Z" fill="currentColor" />
    </svg>
  )
}

/** buket custom */
export function Custom() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"])
  return (
    <section ref={ref} aria-labelledby="custom-title" className="gutter pt-[clamp(110px,12vw,180px)] pb-[clamp(72px,9vw,130px)]">
      <div className="mx-auto grid max-w-[1320px] overflow-hidden rounded-[40px] bg-primary text-primary-foreground md:grid-cols-2">
        <div className="flex flex-col justify-center gap-6 p-8 sm:p-12 lg:p-16">
          <h2 id="custom-title" className="font-heading text-[clamp(44px,5vw,76px)] leading-[0.95] tracking-[-0.02em]">Mau buket custom?</h2>
          <p className="max-w-md text-lg opacity-90">Pilih bunga, warna kertas, sampai pitanya. Kirim foto inspirasimu, kami rangkai.</p>
          <ul className="flex flex-wrap gap-3" aria-label="Pilihan warna kertas">
            {WRAPS.map((w) => (
              <li key={w.id} className="flex items-center gap-2 rounded-full bg-white/15 py-1.5 pr-3.5 pl-1.5 text-[15px] font-semibold">
                <span className="size-6 rounded-full border-2 border-white/70" style={{ background: w.swatch }} />{w.label}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="btn-pop mt-2 h-14 w-fit rounded-full bg-white px-7 text-base font-bold text-[oklch(0.31_0.1_355)] hover:bg-white">
            <a href={waLink("Halo Cahya Florist, aku mau pesan buket custom. Ini inspirasinya:")} target="_blank" rel="noopener"><WaIcon className="size-5" />Ceritain buket impianmu</a>
          </Button>
        </div>
        <div className="relative min-h-[320px] overflow-hidden md:min-h-[520px]">
          <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
            <Img name="custom" widths={[800, 1300]} ratio={4 / 3} sizes="(min-width:768px) 50vw, 100vw" alt="Buket mawar pink dan baby's breath ungu dibungkus kertas pink" />
          </motion.div>
          <Sticker text="kartu ucapan gratis ✿ pita custom ✿ " className="absolute top-6 left-6 size-28 md:size-32" />
        </div>
      </div>
    </section>
  )
}

/** penutup + footer */
export function Footer() {
  return (
    <footer id="kontak" className="gutter overflow-hidden bg-blush pt-[clamp(72px,9vw,130px)] pb-[calc(32px+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-heading text-[clamp(44px,5.6vw,84px)] leading-[0.95] tracking-[-0.02em]">Kirim pelukan<br />lewat bunga.</h2>
          <Button asChild size="lg" className="btn-pop h-14 rounded-full px-7 text-base font-bold">
            <a href={waLink("Halo Cahya Florist, aku mau pesan buket.")} target="_blank" rel="noopener"><WaIcon className="size-5" />Chat {WA_DISPLAY}</a>
          </Button>
        </div>
        <p aria-hidden className="mt-14 mb-6 flex items-center pb-[0.2em] font-heading text-[clamp(110px,24vw,380px)] leading-[0.8] tracking-[-0.04em] text-primary select-none">
          Cahya<LilyMark className="ml-[0.06em] size-[0.42em] text-primary" />
        </p>
        <div className="mt-10 grid gap-6 border-t border-foreground/10 pt-8 text-[15px] text-muted-foreground sm:grid-cols-3">
          <div><p className="font-bold text-foreground">Toko</p><p className="mt-1">Jl. Melati No. 8</p></div>
          <div><p className="font-bold text-foreground">Jam buka</p><p className="mt-1">Setiap hari, 08.00–20.00</p></div>
          <div><p className="font-bold text-foreground">Kontak</p><p className="mt-1">WA {WA_DISPLAY} · @cahya.florist</p></div>
        </div>
        <details className="mt-8 text-[13px] text-muted-foreground">
          <summary className="cursor-pointer">Alamat, nomor, dan harga di halaman ini contoh · Foto: Unsplash</summary>
          <p className="mt-2 max-w-2xl">{CREDITS}</p>
        </details>
      </div>
    </footer>
  )
}

/** bar WhatsApp di ponsel, muncul setelah tombol hero lewat */
export function MobileBar({ hidden }: { hidden: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const target = document.getElementById("hero-cta")
    const el = ref.current
    if (!target || !el) return
    let past = false
    const io = new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; el.dataset.show = String(past && !hidden) })
    io.observe(target)
    el.dataset.show = String(past && !hidden)
    return () => io.disconnect()
  }, [hidden])
  return (
    <div ref={ref} data-show="false" className="fixed inset-x-0 bottom-0 z-40 translate-y-[120%] px-4 pb-[calc(12px+env(safe-area-inset-bottom,0px))] transition-transform duration-300 data-[show=true]:translate-y-0 sm:hidden">
      <Button asChild size="lg" className="btn-pop h-14 w-full rounded-full text-base font-bold">
        <a href={waLink("Halo Cahya Florist, aku mau pesan buket.")} target="_blank" rel="noopener"><WaIcon className="size-5" />Pesan via WhatsApp</a>
      </Button>
    </div>
  )
}
