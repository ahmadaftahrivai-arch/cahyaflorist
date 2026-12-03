import { useEffect, useState } from "react"
import { CUTOFF_MIN } from "@/data"
import { minutesNow } from "@/lib/format"

/** sisa waktu sebelum batas antar hari ini (jam lokal pengunjung), diperbarui tiap 30 detik */
export function useCutoff() {
  const [now, setNow] = useState(() => minutesNow())
  useEffect(() => {
    const id = setInterval(() => setNow(minutesNow()), 30_000)
    return () => clearInterval(id)
  }, [])
  const left = CUTOFF_MIN - now
  const sameDay = left > 0
  const h = Math.floor(left / 60)
  const label = !sameDay
    ? "Pesan sekarang, diantar besok pagi"
    : left > 360
      ? "Pesan sebelum jam 14.00, sampai hari ini"
      : `${h ? `${h} jam ` : ""}${left % 60} menit lagi untuk antar hari ini`
  return { sameDay, label }
}
