"use client"

import { useEffect, useState } from "react"

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>"
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Text that decodes from scrambled characters. Decorative: pair it with real text for screen readers. */
export function Decode({ text, delay = 0 }: { text: string; delay?: number }) {
  const [shown, setShown] = useState(text)

  useEffect(() => {
    if (reduced()) return
    const steps = 22
    let step = 0
    let timer = 0
    const tick = () => {
      step++
      const settled = Math.floor((step / steps) * text.length)
      setShown(
        [...text]
          .map((c, i) => (c === " " || i < settled ? c : glyphs[Math.floor(Math.random() * glyphs.length)]))
          .join(""),
      )
      if (step < steps) timer = window.setTimeout(tick, 45)
    }
    timer = window.setTimeout(tick, delay)
    return () => window.clearTimeout(timer)
  }, [text, delay])

  return <span aria-hidden>{shown}</span>
}

/** Fades and slides in every [data-reveal] element as it scrolls into view. */
export function RevealObserver() {
  useEffect(() => {
    if (reduced() || !("IntersectionObserver" in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in")
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    )
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el))
    document.documentElement.classList.add("reveal-ready")
    return () => io.disconnect()
  }, [])
  return null
}

/** Animated bars shown next to an open player. */
export function Equalizer() {
  return (
    <span aria-hidden className="eq flex h-4 items-end gap-[3px]">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

export function NowPlaying({ title }: { title: string }) {
  return (
    <p className="hud mt-3 flex items-center gap-3 text-neon">
      <Equalizer />
      Now playing
      <span className="truncate tracking-normal text-chalk/70 normal-case">{title}</span>
    </p>
  )
}
