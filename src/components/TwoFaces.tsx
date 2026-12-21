"use client"

import Image from "next/image"
import { useState, type CSSProperties, type PointerEvent } from "react"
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

export function TwoFaces() {
  const [split, setSplit] = useState(50)

  // With a mouse, the laser line follows the pointer; touch and keyboard use the slider.
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const box = e.currentTarget.getBoundingClientRect()
    setSplit(Math.round(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100))))
  }

  return (
    <div className="absolute inset-0" style={{ "--split": `${split}%` } as CSSProperties} onPointerMove={follow}>
      <div className="hero-in absolute inset-0">
        <Image
          {...photo}
          src={covered}
          alt="Two Face Mafia against a blue-green wall, both covering their faces with their hands"
        />
        <div className="stage-revealed absolute inset-0">
          <Image
            {...photo}
            src={revealed}
            alt="The same two people leaning on the wall with their faces showing"
          />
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
