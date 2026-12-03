export const WA_NUMBER = "6281234567890"
export const WA_DISPLAY = "+62 812-3456-7890"
export const CUTOFF_MIN = 14 * 60 // pesan sebelum 14.00 WITA untuk antar hari ini

export type Product = {
  id: string
  name: string
  note: string
  price: number
  alt: string
}

export const PRODUCTS: Product[] = [
  { id: "taman-ubud", name: "Taman Ubud", note: "Anthurium, mawar, anggrek, monstera", price: 650000, alt: "Rangkaian anthurium oranye, mawar merah, dan anggrek ungu dengan daun monstera" },
  { id: "tropis-canggu", name: "Tropis Canggu", note: "Heliconia, jahe merah, daun palem", price: 450000, alt: "Buket tropis heliconia dan jahe merah dengan daun palem, dipegang di depan dinding mint" },
  { id: "anggrek-bulan", name: "Anggrek Bulan", note: "Anggrek pink dan magenta", price: 550000, alt: "Anggrek bulan pink dan magenta bermekaran rapat" },
  { id: "senja-seminyak", name: "Senja Seminyak", note: "Mawar oranye, heliconia, palem", price: 850000, alt: "Rangkaian besar mawar oranye dan merah dengan heliconia dan daun palem" },
  { id: "cenderawasih", name: "Cenderawasih", note: "Bunga cenderawasih, daun pisang", price: 400000, alt: "Bunga cenderawasih oranye di antara daun hijau tua" },
  { id: "kebun-bedugul", name: "Kebun Bedugul", note: "Protea, mawar, waxflower", price: 600000, alt: "Rangkaian protea pink dan waxflower dalam vas merah" },
  { id: "anthurium", name: "Hati Merah", note: "Anthurium merah, tiga tangkai", price: 250000, alt: "Anthurium merah dengan putik kuning di latar gelap" },
]

export const SIZES = [
  { id: "standar", label: "Standar", mul: 1 },
  { id: "besar", label: "Besar", mul: 1.5 },
  { id: "mewah", label: "Mewah", mul: 2.2 },
] as const

export const AREAS: { name: string; eta: string }[] = [
  { name: "Ubud", eta: "± 1 jam" },
  { name: "Gianyar", eta: "± 1 jam" },
  { name: "Sanur", eta: "± 2 jam" },
  { name: "Denpasar", eta: "± 2 jam" },
  { name: "Canggu", eta: "± 2,5 jam" },
  { name: "Seminyak", eta: "± 2,5 jam" },
  { name: "Kuta", eta: "± 2,5 jam" },
  { name: "Jimbaran", eta: "± 3 jam" },
  { name: "Nusa Dua", eta: "± 3 jam" },
  { name: "Uluwatu", eta: "± 3 jam" },
]

export const CREDITS =
  "Kelsey Curtis, Jonathan Borba, Bryn Gibson, Reza Fahlevy, Corentin Largeron, Augustine Wong, Deepak Vishwakarma, Shelley Johnson, RP Concierge, Jamie Cooper, Evie Martinez, Thimo van Leeuwen, Janine Joles, Rafael Padeiro, Kate Branch, Volodymyr Lymariev"
