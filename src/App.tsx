import { useState } from "react"
import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { Statement } from "@/components/statement"
import { Collection } from "@/components/collection"
import { OrderSheet } from "@/components/order-sheet"
import { Closing, Delivery, MobileBar, Wedding } from "@/components/sections"
import type { Product } from "@/data"

export default function App() {
  const [picked, setPicked] = useState<Product | null>(null)
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Collection onPick={setPicked} />
        <Wedding />
        <Delivery />
      </main>
      <Closing />
      <MobileBar hidden={!!picked} />
      <OrderSheet product={picked} onOpenChange={(o) => !o && setPicked(null)} />
    </>
  )
}
