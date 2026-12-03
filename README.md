# Cahya Florist (pink · lily) — landing page

Vite + React + TypeScript, Tailwind v4, shadcn/ui (radix-nova), Motion (motion.dev) dan anime.js v4. Font: Fraunces (SOFT) + Nunito.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
```

- `src/components/hero.tsx` — kolase buket berbingkai lengkung, kelopak melayang 3 kedalaman; parallax scroll & kursor (Motion), intro + spring + stiker berputar (anime.js).
- `src/components/sections.tsx` — strip berjalan ikut kecepatan scroll, koleksi buket, "Kenalan sama lily" (gambar garis lily via anime.js svg drawable), buket custom, footer, bar WA ponsel.
- `src/components/order-sheet.tsx` — panel pesanan shadcn: ukuran, warna kertas, hari antar, jumlah, kartu ucapan → WhatsApp.
- `src/data.ts` — produk, lily, harga, nomor WA (contoh, ganti di sini).
- `public/img/` — foto WebP (Unsplash License); ganti dengan foto produk sendiri.
