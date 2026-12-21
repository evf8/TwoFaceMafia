"use client"

import Image from "next/image"
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react"

export type Photo = { src: string; alt: string; position?: string }

const SHOW_FOR = 8000
const SWIPE = 50 // pixels a finger must travel to change photo

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener("change", cb)
      return () => m.removeEventListener("change", cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Duo photos, 8 seconds each.
    - Mouse: photos crossfade; hovering the photo holds it, hovering a dot shows that photo.
    - Touch (phones, tablets): photos slide and follow the finger. Swiping right goes to the
      next photo, swiping left to the previous one.
    - Reduced motion: nothing moves on its own. */
export function Slideshow({ photos, label }: { photos: Photo[]; label: string }) {
  const [index, setIndex] = useState(0)
  const [holding, setHolding] = useState(false)
  const [drag, setDrag] = useState<number | null>(null)
  const start = useRef<{ x: number; y: number; horizontal: boolean | null } | null>(null)
  const still = useMedia("(prefers-reduced-motion: reduce)")
  const touch = useMedia("(hover: none)")
  const count = photos.length
  const running = count > 1 && !holding && !still && drag === null

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), SHOW_FOR)
    return () => window.clearTimeout(timer)
  }, [running, index, count])

  const go = (i: number) => setIndex(((i % count) + count) % count)

  // Where each photo sits relative to the one showing: 0 is on screen, 1 is the next photo
  // (waiting just off the left edge, so a swipe to the right pulls it in), -1 the previous.
  const offset = (i: number) => {
    let o = i - index
    if (o > count / 2) o -= count
    if (o <= -count / 2) o += count
    return o
  }

  const swipe = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse" || count < 2) return
      start.current = { x: e.clientX, y: e.clientY, horizontal: null }
    },
    onPointerMove: (e: React.PointerEvent) => {
      const s = start.current
      if (!s) return
      const dx = e.clientX - s.x
      const dy = e.clientY - s.y
      if (s.horizontal === null && Math.hypot(dx, dy) > 8) s.horizontal = Math.abs(dx) > Math.abs(dy)
      if (s.horizontal) setDrag(dx)
    },
    onPointerUp: () => {
      if (drag !== null && Math.abs(drag) > SWIPE) go(index + (drag > 0 ? 1 : -1))
      start.current = null
      setDrag(null)
    },
    onPointerCancel: () => {
      start.current = null
      setDrag(null)
    },
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="absolute inset-0 touch-pan-y overflow-hidden select-none"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHolding(false)
      }}
      {...swipe}
    >
      {photos.map((p, i) => {
        const o = offset(i)
        const on = i === index
        const slide: CSSProperties | undefined = touch
          ? {
              transform: `translateX(calc(${-o * 100}% + ${drag ?? 0}px))`,
              transition:
                drag !== null || Math.abs(o) > 1 ? "none" : "transform 450ms cubic-bezier(0.2, 0.7, 0.2, 1)",
            }
          : undefined
        return (
          <div
            key={p.src}
            aria-hidden={!on}
            data-on={on || undefined}
            style={slide}
            className={`slide absolute inset-0 ${touch ? "" : `transition-opacity duration-1000 ${on ? "opacity-100" : "opacity-0"}`}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              draggable={false}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              style={p.position ? { objectPosition: p.position } : undefined}
            />
          </div>
        )
      })}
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
                  onClick={() => go(i)}
                  onMouseEnter={() => go(i)}
                  aria-label={`Show photo ${i + 1} of ${count}`}
                  aria-current={i === index || undefined}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      i === index
                        ? "w-7 bg-neon shadow-[0_0_12px_rgb(var(--neon-rgb)/0.9)]"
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
