import { WA_NUMBER } from "@/data"

export const rupiah = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID")
export const waLink = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
export const minutesNow = (d = new Date()) => d.getHours() * 60 + d.getMinutes()
export const rupiahShort = (n: number) => `${Math.round(n / 1000)}rb`
