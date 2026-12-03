import { useEffect, useState } from "react"
import { CUTOFF_MIN } from "@/data"
import { minutesInBali } from "@/lib/format"

/** sisa waktu sebelum batas antar hari ini (WITA), diperbarui tiap 30 detik */
export function useCutoff() {
  const [now, setNow] = useState(() => minutesInBali())
  useEffect(() => {
    const id = setInterval(() => setNow(minutesInBali()), 30_000)
    return () => clearInterval(id)
  }, [])
  const left = CUTOFF_MIN - now
  const sameDay = left > 0
  const h = Math.floor(left / 60)
  const label = !sameDay
    ? "Pesan sekarang, diantar besok pagi"
    : left > 360
      ? "Pesan sebelum 14.00 WITA, sampai hari ini"
      : `${h ? `${h} jam ` : ""}${left % 60} menit lagi untuk antar hari ini`
  return { sameDay, label }
}
