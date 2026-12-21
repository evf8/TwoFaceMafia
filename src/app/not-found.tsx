import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Page not found | Two Face Mafia" }

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div aria-hidden className="aurora">
        <span />
      </div>
      <div aria-hidden className="scanlines pointer-events-none absolute inset-0" />
      <p className="hud relative text-neon">Error 404 // signal lost</p>
      <h1 className="glitch relative mt-4 font-display text-[clamp(4rem,18vw,13rem)] leading-none uppercase">
        Wrong face
      </h1>
      <p className="relative mt-6 max-w-md text-lg">
        This page doesn&apos;t exist. Maybe it&apos;s hiding behind its hands.
      </p>
      <Link href="/" className="button relative mt-8">
        Back home
      </Link>
    </main>
  )
}
