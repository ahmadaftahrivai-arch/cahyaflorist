export const WA_NUMBER = "6281234567890"
export const WA_DISPLAY = "0812-3456-7890"
export const CUTOFF_MIN = 14 * 60 // pesan sebelum 14.00 untuk antar hari ini

export type Product = { id: string; name: string; note: string; price: number; alt: string; tag?: string; w?: number[]; r?: number }

export const PRODUCTS: Product[] = [
  { id: "lily-taman", name: "Lily Taman", note: "Lily stargazer, snapdragon, hortensia", price: 425000, alt: "Rangkaian lily stargazer pink dengan snapdragon dan hortensia putih", tag: "Lily" },
  { id: "pink-garden", name: "Pink Garden", note: "Mawar pink, baby's breath, kertas putih", price: 350000, alt: "Buket mawar pink dan bunga kecil dibungkus kertas putih" },
  { id: "mawar-pipi", name: "Mawar Pipi", note: "Mawar pink, waxflower, eucalyptus", price: 295000, alt: "Buket mawar pink lembut dengan eucalyptus" },
  { id: "lily-pink", name: "Lily Pink", note: "Lily asiatic pink, lima tangkai", price: 300000, alt: "Lily asiatic pink muda bermekaran", tag: "Lily" },
  { id: "pastel-manis", name: "Pastel Manis", note: "Mawar peach, krisan, kertas mauve", price: 320000, alt: "Buket mawar peach dan bunga putih dibungkus kertas mauve" },
  { id: "kebun-lisianthus", name: "Kebun Lisianthus", note: "Lisianthus dan alstroemeria", price: 275000, alt: "Buket lisianthus putih dan alstroemeria pink" },
  { id: "gerbera-ceria", name: "Gerbera Ceria", note: "Gerbera pink, krisan putih", price: 250000, alt: "Gerbera pink pucat dan krisan putih dalam kertas pink" },
  { id: "renda-cantik", name: "Renda Cantik", note: "Mawar, anyelir, lisianthus", price: 380000, alt: "Buket mawar, anyelir, dan lisianthus pastel di atas renda" },
]

export type Lily = Product & { meaning: string }
export const LILIES: Lily[] = [
  { id: "stargazer", name: "Stargazer", note: "Lily oriental pink bertotol", meaning: "Buat bilang: kamu luar biasa.", price: 350000, alt: "Lily stargazer pink bertotol merah tua", w: [600], r: 1 },
  { id: "casablanca", name: "Casablanca", note: "Lily putih besar, wangi lembut", meaning: "Tulus dan tenang, untuk syukur atau duka.", price: 375000, alt: "Lily putih Casablanca di latar gelap", w: [600], r: 1 },
  { id: "asiatic", name: "Asiatic pink", note: "Lily pink cerah, tanpa wangi", meaning: "Ceria dan penuh sayang, aman untuk kamar.", price: 275000, alt: "Lily asiatic pink dan putih bermekaran", w: [600], r: 1 },
]

export const SIZES = [
  { id: "mini", label: "Mini", mul: 0.7 },
  { id: "sedang", label: "Sedang", mul: 1 },
  { id: "jumbo", label: "Jumbo", mul: 1.6 },
] as const

export const WRAPS = [
  { id: "pink", label: "Pink", swatch: "#f7b6cc" },
  { id: "putih", label: "Putih", swatch: "#f5f1ee" },
  { id: "lilac", label: "Lilac", swatch: "#cdb8e8" },
  { id: "kraft", label: "Kraft", swatch: "#d6b48c" },
] as const

export const CREDITS =
  "Amelia Cui, Bundo Kim, Bianca Cecil, Martti Salmi, jessie daniella, Paula Brustur, shche_ team, Diana Shchurova, Hong Nguyen, Townsend Walton, Olga Shashkina, Pedro Vit, Donna McL, Duong Ngan"
