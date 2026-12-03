import { useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { Button } from "@/components/ui/button"
import { WaIcon } from "@/components/wa-icon"
import { waLink } from "@/lib/format"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "#koleksi", label: "Koleksi" },
  { href: "#pernikahan", label: "Pernikahan" },
  { href: "#antar", label: "Area antar" },
]

/** transparan di atas hero, jadi solid setelah hero lewat; sembunyi saat scroll turun */
export function Nav() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(v > window.innerHeight * 0.85)
    setHidden(v > window.innerHeight && v > prev + 4)
    if (v < prev - 4) setHidden(false)
  })
  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ type: "spring", stiffness: 400, damping: 40 }}
      className={cn(
        "gutter fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-colors duration-300",
        solid ? "border-b bg-background/85 text-foreground backdrop-blur-md" : "text-white"
      )}
    >
      <nav aria-label="Utama" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4">
        <a href="#" className="flex items-baseline gap-1.5">
          <span className="font-heading text-[28px] leading-none">Cahya</span>
          <span className={cn("text-[13px]", solid ? "text-muted-foreground" : "text-white/70")}>florist · Bali</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={cn("rounded-full px-4 py-2 text-[15px] transition-colors", solid ? "hover:bg-muted" : "text-white/85 hover:bg-white/10 hover:text-white")}>{l.label}</a>
          ))}
        </div>
        <Button asChild className="h-10 rounded-full px-4 text-[14px]">
          <a href={waLink("Halo Cahya Florist, saya mau tanya-tanya.")} target="_blank" rel="noopener"><WaIcon />Pesan</a>
        </Button>
      </nav>
    </motion.header>
  )
}
