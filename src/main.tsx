import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource/instrument-serif/400.css"
import "./index.css"
import App from "./App"

/** tema: ikuti data-theme pada <html> bila ada, selain itu preferensi sistem */
const root = document.documentElement
const mq = matchMedia("(prefers-color-scheme: dark)")
const applyTheme = () => {
  const t = root.dataset.theme
  root.classList.toggle("dark", t ? t === "dark" : mq.matches)
}
applyTheme()
mq.addEventListener("change", applyTheme)
new MutationObserver(applyTheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] })

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
