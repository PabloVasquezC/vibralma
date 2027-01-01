import type { Metadata, Viewport } from "next"
import { Nunito, Tenor_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { esMuestra } from "@/lib/vibralma"
import "./globals.css"

const titulos = Tenor_Sans({ subsets: ["latin"], weight: "400", variable: "--f-titulos" })
const texto = Nunito({ subsets: ["latin"], variable: "--f-texto" })

export const metadata: Metadata = {
  title: "Vibralma, terapia de sonidos en Curicó",
  description:
    "Terapia de sonidos con gongs, cuencos y tambores ancestrales en Curicó. Próximas sesiones, talleres de bienestar para empresas y sesiones individuales.",
  icons: { icon: "/vibralma-logo-removed-bg.png", apple: "/vibralma-logo-removed-bg.png" },
  robots: esMuestra ? { index: false, follow: false } : undefined,
}

export const viewport: Viewport = { themeColor: "#ffffff" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${titulos.variable} ${texto.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
