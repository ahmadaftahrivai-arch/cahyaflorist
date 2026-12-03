import { useEffect, useRef } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react"
import { animate, splitText, stagger } from "animejs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Img } from "@/components/img"
import { WaIcon } from "@/components/wa-icon"
import { AREAS, CREDITS, WA_DISPLAY } from "@/data"
import { useCutoff } from "@/hooks/use-cutoff"
import { waLink } from "@/lib/format"

/** pernikahan: foto penuh dengan parallax di dalam bingkai */
export function Wedding() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"])
  return (
    <section id="pernikahan" ref={ref} aria-labelledby="wed-title" className="relative isolate flex min-h-[88svh] scroll-mt-16 items-end overflow-hidden bg-jungle text-white">
      <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0 -z-10">
        <Img name="wedding" widths={[1000, 1800]} ratio={16 / 9} sizes="100vw" alt="Kolam batu penuh bunga kamboja dan gumitir di taman resort Bali" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/35 to-black/10 md:bg-gradient-to-r md:from-black/75 md:via-black/30 md:to-transparent" />
      <div className="gutter w-full py-[clamp(48px,7vw,96px)]">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-xl">
            <h2 id="wed-title" className="font-heading text-[clamp(52px,8vw,128px)] leading-[0.9] tracking-[-0.025em]">Pernikahan &amp; villa</h2>
            <p className="mt-5 max-w-md text-lg text-white/85">Dekorasi bunga untuk upacara, resepsi, dan meja makan, di mana pun di Bali.</p>
            <Button asChild size="lg" className="mt-8 h-12 rounded-full bg-white px-6 text-[15px] text-black hover:bg-white/90">
              <a href={waLink("Halo Cahya Florist, saya mau konsultasi dekorasi pernikahan/event.")} target="_blank" rel="noopener">Konsultasi gratis</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/** studio + daftar area antar dengan perkiraan waktu */
export function Delivery() {
  const { label, sameDay } = useCutoff()
  return (
    <section id="antar" aria-labelledby="antar-title" className="gutter scroll-mt-16 py-[clamp(72px,10vw,150px)]">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-10">
        <figure className="md:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-muted">
            <Img name="studio" widths={[700, 1000]} ratio={4 / 5} sizes="(min-width:768px) 38vw, 100vw" alt="Tangan florist merangkai hortensia pink" />
          </div>
          <figcaption className="mt-3 text-[14px] text-muted-foreground">Studio kami di Jl. Raya Ubud</figcaption>
        </figure>
        <div className="md:col-span-6 md:col-start-7 md:pt-6">
          <h2 id="antar-title" className="font-heading text-[clamp(44px,5.6vw,84px)] leading-[0.95] tracking-[-0.02em]">Antar ke seluruh Bali</h2>
          <p className="mt-5 flex items-center gap-2.5 text-[15px]">
            <Badge variant={sameDay ? "default" : "secondary"} className="h-6 rounded-full px-2.5 text-[13px]">{sameDay ? "Hari ini" : "Besok"}</Badge>
            {label}
          </p>
          <ul className="mt-10 border-t">
            {AREAS.map((a, i) => (
              <motion.li
                key={a.name}
                initial={{ x: -16 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 200, damping: 24, delay: (i % 5) * 0.04 }}
                className="flex items-baseline justify-between border-b py-4"
              >
                <span className="font-heading text-[28px] leading-none">{a.name}</span>
                <span className="whitespace-nowrap text-[15px] tabular-nums text-muted-foreground">{a.eta}</span>
              </motion.li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] text-muted-foreground">Perkiraan waktu sejak bunga siap. Ongkir dihitung saat chat.</p>
        </div>
      </div>
    </section>
  )
}

/** penutup besar, judul dirangkai huruf demi huruf oleh anime.js saat terlihat */
export function Closing() {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  useEffect(() => {
    const el = ref.current
    if (!el || !inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const split = splitText(el, { words: { wrap: "clip" } })
    const a = animate(split.words, { y: ["100%", "0%"], duration: 1200, ease: "outExpo", delay: stagger(80) })
    return () => { a.revert(); split.revert() }
  }, [inView])
  return (
    <footer id="kontak" className="gutter bg-jungle pt-[clamp(80px,11vw,170px)] pb-[calc(32px+env(safe-area-inset-bottom,0px))] text-white">
      <div className="mx-auto max-w-[1400px]">
        <h2 ref={ref} className="font-heading text-[clamp(60px,11vw,190px)] leading-[0.88] tracking-[-0.03em]">Kirim cahaya hari ini.</h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button asChild size="lg" className="h-12 rounded-full px-6 text-[15px]">
            <a href={waLink("Halo Cahya Florist, saya mau pesan bunga.")} target="_blank" rel="noopener"><WaIcon />Pesan via WhatsApp</a>
          </Button>
          <span className="text-white/70">atau chat {WA_DISPLAY}</span>
        </div>
        <div className="mt-[clamp(64px,8vw,120px)] grid gap-8 border-t border-white/15 pt-8 text-[15px] text-white/75 sm:grid-cols-3">
          <div><p className="text-white">Studio</p><p className="mt-1">Jl. Raya Ubud No. 18, Gianyar, Bali</p></div>
          <div><p className="text-white">Jam buka</p><p className="mt-1">Setiap hari, 08.00–20.00 WITA</p></div>
          <div><p className="text-white">Kontak</p><p className="mt-1">WA {WA_DISPLAY} · @cahyaflorist</p></div>
        </div>
        <details className="mt-10 text-[13px] text-white/50">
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
  const show = useRef(false)
  useEffect(() => {
    const target = document.getElementById("hero-cta")
    const el = ref.current
    if (!target || !el) return
    const io = new IntersectionObserver(([e]) => {
      show.current = !e.isIntersecting && e.boundingClientRect.top < 0
      el.dataset.show = String(show.current && !hidden)
    })
    io.observe(target)
    el.dataset.show = String(show.current && !hidden)
    return () => io.disconnect()
  }, [hidden])
  return (
    <div ref={ref} data-show="false" className="fixed inset-x-0 bottom-0 z-40 translate-y-full border-t bg-background/90 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-transform duration-300 data-[show=true]:translate-y-0 sm:hidden">
      <Button asChild size="lg" className="h-12 w-full rounded-full text-[15px]">
        <a href={waLink("Halo Cahya Florist, saya mau pesan bunga.")} target="_blank" rel="noopener"><WaIcon />Pesan via WhatsApp</a>
      </Button>
    </div>
  )
}
