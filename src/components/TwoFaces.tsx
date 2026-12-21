"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import covered from "../../public/hero-covered.jpg"
import revealed from "../../public/hero-revealed.jpg"

const photo = {
  fill: true,
  quality: 85,
  preload: true,
  placeholder: "blur",
  sizes: "(max-aspect-ratio: 3/2) 151vh, 100vw",
  className: "object-cover object-bottom",
} as const

const clamp = (n: number) => Math.max(-1, Math.min(1, n)).toFixed(3)

export function TwoFaces() {
  const [split, setSplit] = useState(50)
  const root = useRef<HTMLDivElement>(null)

  // --px / --py (-1 to 1) go on the hero box, so the photos and the name drift in depth.
  const tilt = (px: number, py: number) => {
    const host = root.current?.parentElement
    host?.style.setProperty("--px", clamp(px))
    host?.style.setProperty("--py", clamp(py))
  }

  // Phones that report their tilt without asking (iPhones need a permission prompt, so they're skipped).
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return
    if (typeof DeviceOrientationEvent === "undefined" || "requestPermission" in DeviceOrientationEvent) return
    let raf = 0
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      const g = e.gamma
      const b = e.beta
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const host = root.current?.parentElement
        host?.style.setProperty("--px", clamp(g / 25))
        host?.style.setProperty("--py", clamp((b - 50) / 25))
      })
    }
    window.addEventListener("deviceorientation", onTilt)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("deviceorientation", onTilt)
    }
  }, [])

  // With a mouse, the laser line follows the pointer; touch and keyboard use the slider.
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const box = e.currentTarget.getBoundingClientRect()
    const fx = (e.clientX - box.left) / box.width
    const fy = (e.clientY - box.top) / box.height
    setSplit(Math.round(Math.min(100, Math.max(0, fx * 100))))
    tilt(fx * 2 - 1, fy * 2 - 1)
  }

  return (
    <div
      ref={root}
      className="absolute inset-0"
      style={{ "--split": `${split}%` } as CSSProperties}
      onPointerMove={follow}
      onPointerLeave={() => tilt(0, 0)}
    >
      <div className="hero-in absolute inset-0">
        <div className="parallax parallax-a absolute inset-0">
          <Image
            {...photo}
            src={covered}
            alt="Two Face Mafia against a blue-green wall, both covering their faces with their hands"
          />
        </div>
        <div className="stage-revealed absolute inset-0">
          <div className="parallax parallax-b absolute inset-0">
            <Image
              {...photo}
              src={revealed}
              alt="The same two people leaning on the wall with their faces showing"
            />
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(5_6_10/0.9)_0%,rgb(5_6_10/0.62)_38%,rgb(5_6_10/0.35)_58%,rgb(5_6_10/0.92)_100%)]"
      />
      <div aria-hidden className="scanlines pointer-events-none absolute inset-0" />
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Slide between covered and revealed faces"
        aria-valuetext={`${100 - split}% revealed`}
        className="stage-range absolute inset-0 z-10 m-0 h-full w-full"
      />
      <div aria-hidden className="stage-line pointer-events-none absolute inset-y-0 z-20 -ml-px w-0.5 bg-neon">
        <span className="stage-grip absolute top-[52%] left-1/2 sm:top-[62%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-neon text-night">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </div>
  )
}
