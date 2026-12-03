import { useEffect, useMemo, useRef, useState } from "react"
import { animate } from "animejs"
import { Minus, Plus, X } from "lucide-react"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Img } from "@/components/img"
import { WaIcon } from "@/components/wa-icon"
import { SIZES, type Product } from "@/data"
import { useCutoff } from "@/hooks/use-cutoff"
import { rupiah, waLink } from "@/lib/format"

type Props = { product: Product | null; onOpenChange: (open: boolean) => void }

export function OrderSheet({ product, onOpenChange }: Props) {
  const { sameDay } = useCutoff()
  const [size, setSize] = useState<string>("standar")
  const [day, setDay] = useState<string>("hari-ini")
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState("")
  const totalRef = useRef<HTMLSpanElement>(null)
  const shown = useRef(0)

  // reset tiap ganti produk
  useEffect(() => {
    if (!product) return
    setSize("standar"); setQty(1); setNote(""); setDay(sameDay ? "hari-ini" : "besok"); shown.current = 0
  }, [product, sameDay])

  const sizeInfo = SIZES.find((s) => s.id === size) ?? SIZES[0]
  const total = product ? Math.round((product.price * sizeInfo.mul) / 5000) * 5000 * qty : 0

  // angka total bergulir (anime.js)
  useEffect(() => {
    const el = totalRef.current
    if (!el || !product) return
    const o = { v: shown.current }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = rupiah(total); shown.current = total; return }
    const a = animate(o, { v: total, duration: 500, ease: "outQuad", onUpdate: () => { el.textContent = rupiah(o.v) } })
    shown.current = total
    return () => { a.pause() }
  }, [total, product])

  const href = useMemo(() => {
    if (!product) return "#"
    const lines = [
      "Halo Cahya Florist, saya mau pesan:",
      `• ${product.name} (${sizeInfo.label}) × ${qty}`,
      `• Diantar: ${day === "hari-ini" ? "hari ini" : "besok"}`,
      `• Total ${rupiah(total)}`,
      note.trim() && `• Kartu ucapan: "${note.trim()}"`,
      "Alamat antar: ",
    ].filter(Boolean)
    return waLink(lines.join("\n"))
  }, [product, sizeInfo, qty, day, total, note])

  return (
    <Sheet open={!!product} onOpenChange={onOpenChange}>
      <SheetContent side="right" showCloseButton={false} className="gap-0 overflow-y-auto p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-[440px]">
        {product && (
          <>
            <SheetClose asChild>
              <Button variant="secondary" size="icon-lg" className="absolute top-[calc(16px+env(safe-area-inset-top,0px))] right-4 z-10 size-10 rounded-full bg-background/90 shadow-sm backdrop-blur" aria-label="Tutup"><X /></Button>
            </SheetClose>
            <div className="aspect-[4/3] w-full flex-none overflow-hidden bg-muted">
              <Img name={product.id} widths={[640, 1000]} ratio={4 / 5} sizes="440px" alt={product.alt} eager />
            </div>
            <SheetHeader className="px-6 pt-6 pb-2">
              <SheetTitle className="font-heading text-[40px] leading-none font-normal">{product.name}</SheetTitle>
              <SheetDescription className="text-[15px]">{product.note}</SheetDescription>
            </SheetHeader>

            <div className="flex flex-col gap-6 px-6 py-4">
              <Field label="Ukuran">
                <ToggleGroup type="single" variant="outline" spacing={2} value={size} onValueChange={(v) => v && setSize(v)} className="grid w-full grid-cols-3">
                  {SIZES.map((s) => <ToggleGroupItem key={s.id} value={s.id} className="h-11 w-full text-[15px] data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background">{s.label}</ToggleGroupItem>)}
                </ToggleGroup>
              </Field>
              <Field label="Diantar">
                <ToggleGroup type="single" variant="outline" spacing={2} value={day} onValueChange={(v) => v && setDay(v)} className="grid w-full grid-cols-2">
                  <ToggleGroupItem value="hari-ini" disabled={!sameDay} className="h-11 w-full text-[15px] data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background">Hari ini</ToggleGroupItem>
                  <ToggleGroupItem value="besok" className="h-11 w-full text-[15px] data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background">Besok</ToggleGroupItem>
                </ToggleGroup>
              </Field>
              <div className="flex items-center justify-between gap-4">
                <Label className="text-[15px] font-normal text-muted-foreground">Jumlah</Label>
                <div className="flex items-center gap-1">
                  <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi"><Minus /></Button>
                  <span className="w-10 text-center text-lg tabular-nums" aria-live="polite">{qty}</span>
                  <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Tambah"><Plus /></Button>
                </div>
              </div>
              <Field label="Kartu ucapan" htmlFor="kartu">
                <Textarea id="kartu" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Selamat ulang tahun, Ayu!" className="min-h-20 text-base" />
              </Field>
            </div>

            <div className="mt-auto px-6 pt-2 pb-[calc(24px+env(safe-area-inset-bottom,0px))]">
              <Separator />
              <div className="flex items-baseline justify-between py-5">
                <span className="text-muted-foreground">Total</span>
                <span ref={totalRef} className="font-heading text-[40px] leading-none tabular-nums" aria-live="polite">{rupiah(total)}</span>
              </div>
              <Button asChild size="lg" className="h-12 w-full rounded-full text-[15px]">
                <a href={href} target="_blank" rel="noopener"><WaIcon />Kirim pesanan via WhatsApp</a>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Label htmlFor={htmlFor} className="text-[15px] font-normal text-muted-foreground">{label}</Label>
      {children}
    </div>
  )
}
