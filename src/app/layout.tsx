import type { Metadata, Viewport } from "next"
import { Anton, Archivo, JetBrains_Mono } from "next/font/google"
import { site } from "@/content/site"
import "./globals.css"

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" })
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" })
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" })

const description = `${site.tagline}. Listen to their releases, hear beats and get in touch to book.`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Producer and DJ duo, Goa`,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title: site.name, description, url: "/" },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#05060a" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${anton.variable} ${archivo.variable} ${mono.variable}`}>
      <body className="font-sans text-base leading-relaxed antialiased">{children}</body>
    </html>
  )
}
