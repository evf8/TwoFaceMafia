"use client"

import Image from "next/image"
import { useEffect, useState, useSyncExternalStore } from "react"

export type Photo = { src: string; alt: string; position?: string }

const SHOW_FOR = 8000
const reducedQuery = "(prefers-reduced-motion: reduce)"
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(reducedQuery)
  m.addEventListener("change", cb)
  return () => m.removeEventListener("change", cb)
}

/** Crossfading photos, 8 seconds each. It holds while the pointer or keyboard focus is on it,
    and stays still for visitors who have turned motion off. The dots jump to a photo. */
export function Slideshow({ photos, label }: { photos: Photo[]; label: string }) {
  const [index, setIndex] = useState(0)
  const [holding, setHolding] = useState(false)
  const still = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  )
  const count = photos.length
  const running = count > 1 && !holding && !still

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), SHOW_FOR)
    return () => window.clearTimeout(timer)
  }, [running, index, count])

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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-night/80 to-transparent"
      />

      {count > 1 && (
        <>
          <ul className="absolute inset-x-0 bottom-2 flex justify-center">
            {photos.map((p, i) => (
              <li key={p.src}>
                <button
                  type="button"
                  className="group flex h-11 w-10 items-center justify-center"
                  onClick={() => setIndex(i)}
                  aria-label={`Show photo ${i + 1} of ${count}`}
                  aria-current={i === index || undefined}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      i === index
                        ? "w-7 bg-neon shadow-[0_0_12px_rgb(34_229_255/0.9)]"
                        : "w-2.5 bg-chalk/55 group-hover:bg-chalk"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
          <p className="sr-only" aria-live={running ? "off" : "polite"} aria-atomic>
            Photo {index + 1} of {count}: {photos[index].alt}
          </p>
        </>
      )}
    </div>
  )
}
