"use client"

import Image from "next/image"
import { useEffect, useState, useSyncExternalStore } from "react"

export type Photo = { src: string; alt: string; position?: string }

const reducedQuery = "(prefers-reduced-motion: reduce)"
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(reducedQuery)
  m.addEventListener("change", cb)
  return () => m.removeEventListener("change", cb)
}
const pad = (n: number) => String(n).padStart(2, "0")

/** Crossfading photos. Moves on every 5 seconds; stops on hover, focus, the pause button or reduced motion. */
export function Slideshow({ photos, label }: { photos: Photo[]; label: string }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [holding, setHolding] = useState(false)
  const still = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  )
  const count = photos.length
  const running = count > 1 && !paused && !holding && !still

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), 5000)
    return () => window.clearTimeout(timer)
  }, [running, index, count])

  const go = (i: number) => setIndex((i + count) % count)
  const control = "flex h-11 w-11 items-center justify-center transition-colors hover:text-neon"

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHolding(false)
      }}
    >
      {photos.map((p, i) => (
        <div
          key={p.src}
          aria-hidden={i !== index}
          data-on={i === index || undefined}
          className={`slide absolute inset-0 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            style={p.position ? { objectPosition: p.position } : undefined}
          />
        </div>
      ))}
      <div aria-hidden className="scanlines pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night/85 to-transparent"
      />

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-1 px-3 pb-2 text-chalk">
          <span aria-hidden className="hud mr-2 pl-2 text-neon">
            {pad(index + 1)} / {pad(count)}
          </span>
          <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous photo">
            <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next photo">
            <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          {!still && (
            <button
              type="button"
              className={control}
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            >
              {paused ? (
                <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="currentColor">
                  <path d="M6 3.5v17l14-8.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="currentColor">
                  <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                </svg>
              )}
            </button>
          )}
          <ul className="ml-auto flex">
            {photos.map((p, i) => (
              <li key={p.src}>
                <button
                  type="button"
                  className="group flex h-11 w-9 items-center justify-center"
                  onClick={() => go(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === index || undefined}
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-500 ${i === index ? "w-6 bg-neon shadow-[0_0_10px_rgb(34_229_255/0.9)]" : "w-2.5 bg-chalk/50 group-hover:bg-chalk"}`}
                  />
                </button>
              </li>
            ))}
          </ul>
          <p className="sr-only" aria-live={running ? "off" : "polite"} aria-atomic>
            Photo {index + 1} of {count}: {photos[index].alt}
          </p>
        </div>
      )}
    </div>
  )
}
