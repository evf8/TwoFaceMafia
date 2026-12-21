import type { Metadata, Viewport } from "next"
import { Anton, Archivo, JetBrains_Mono } from "next/font/google"
import { Cursor, Scramble, Surprise } from "@/components/Fun"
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
  // Google Search Console ownership check (public, not a secret).
  verification: { google: "blsW3e7Leve_egB08FEDEEdNmLjOA6MHixFwlFDh-Nw" },
}

export const viewport: Viewport = { themeColor: "#05060a" }

// Runs before the page paints: restores masked mode and skips the intro after the first page of a visit.
const boot = `(function(){var d=document.documentElement;try{if(localStorage.getItem("tfm-face")==="masked")d.dataset.face="masked";if(sessionStorage.getItem("tfm-intro"))d.dataset.intro="done";else sessionStorage.setItem("tfm-intro","1")}catch(e){}function skip(){d.dataset.intro="done"}addEventListener("pointerdown",skip,{once:true});addEventListener("keydown",skip,{once:true})})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anton.variable} ${archivo.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="font-sans text-base leading-relaxed antialiased">
        <div aria-hidden className="intro">
          <div>
            <p className="hud text-neon">Decoding signal</p>
            <p className="mt-1 font-display text-5xl uppercase md:text-7xl">{site.name}</p>
            <span className="intro-bar" />
          </div>
        </div>
        {children}
        <Surprise />
        <Cursor />
        <Scramble />
      </body>
    </html>
  )
}
