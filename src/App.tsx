import { useState } from "react"
import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { OrderSheet } from "@/components/order-sheet"
import { Collection, Custom, Footer, Lilies, Marquee, MobileBar } from "@/components/sections"
import type { Product } from "@/data"

export default function App() {
  const [picked, setPicked] = useState<Product | null>(null)
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Collection onPick={setPicked} />
        <Lilies onPick={setPicked} />
        <Custom />
      </main>
      <Footer />
      <MobileBar hidden={!!picked} />
      <OrderSheet product={picked} onOpenChange={(o) => !o && setPicked(null)} />
    </>
  )
}
