import { WA_NUMBER } from "@/data"

export const rupiah = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID")
export const waLink = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`

/** menit sejak tengah malam, waktu Bali (WITA) */
export function minutesInBali(d = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Makassar", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(d)
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0)
  return get("hour") * 60 + get("minute")
}
