import { useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { Button } from "@/components/ui/button"
import { LilyMark } from "@/components/lily"
import { WaIcon } from "@/components/wa-icon"
import { waLink } from "@/lib/format"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "#buket", label: "Buket" },
  { href: "#lily", label: "Lily" },
  { href: "#kontak", label: "Kontak" },
]

/** kapsul mengambang; sembunyi saat scroll turun, muncul lagi saat naik */
export function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    if (v > 400 && v > prev + 4) setHidden(true)
    else if (v < prev - 4) setHidden(false)
  })
  return (
    <motion.header
      animate={{ y: hidden ? "-130%" : "0%" }}
      transition={{ type: "spring", stiffness: 400, damping: 36 }}
      className="gutter fixed inset-x-0 top-0 z-50 pt-[calc(12px+env(safe-area-inset-top,0px))]"
    >
      <nav aria-label="Utama" className={cn("mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 rounded-full pr-2 pl-5 transition-all duration-300", scrolled && "bg-card/85 shadow-[0_10px_30px_-14px_oklch(0.4_0.12_355/0.45)] backdrop-blur-md")}>
        <a href="#" className="flex items-center gap-2">
          <LilyMark className="size-7 text-primary" />
          <span className="font-heading text-[26px] leading-none">Cahya</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[15px] font-semibold transition-colors hover:bg-secondary">{l.label}</a>)}
        </div>
        <Button asChild className="h-10 rounded-full px-4 text-[14px] font-bold">
          <a href={waLink("Halo Cahya Florist, aku mau tanya-tanya.")} target="_blank" rel="noopener"><WaIcon />Pesan</a>
        </Button>
      </nav>
    </motion.header>
  )
}
