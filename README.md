# Cahya Florist — landing page

Vite + React + TypeScript, Tailwind v4, shadcn/ui (radix-nova), Motion (motion.dev) dan anime.js v4.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
```

- `src/components/hero.tsx` — hero berlapis: intro anime.js (splitText + tirai foto), parallax scroll & kursor dengan Motion.
- `src/components/statement.tsx` — kalimat yang menyala per kata saat scroll, foto parallax.
- `src/components/collection.tsx` — slider scroll-snap + progres Motion.
- `src/components/order-sheet.tsx` — panel pesanan (shadcn Sheet, ToggleGroup, Textarea), total bergulir anime.js, kirim ke WhatsApp.
- `src/components/sections.tsx` — pernikahan, area antar, penutup, bar WA ponsel.
- `src/data.ts` — produk, harga, area, nomor WA (semua masih contoh, ganti di sini).
- `public/img/` — foto WebP (Unsplash License); ganti dengan foto produk sendiri.
