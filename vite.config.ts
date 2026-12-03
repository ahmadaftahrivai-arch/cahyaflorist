import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: { motion: ["motion/react"], anime: ["animejs"], radix: ["radix-ui"] },
      },
    },
  },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
})
