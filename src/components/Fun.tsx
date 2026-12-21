"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"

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

/* ---------- Two-face switch: flips the whole site into "masked" mode ---------- */

const FACE_EVENT = "tfm-face"
const onFace = (cb: () => void) => {
  window.addEventListener(FACE_EVENT, cb)
  return () => window.removeEventListener(FACE_EVENT, cb)
}

export function FaceSwitch() {
  const masked = useSyncExternalStore(
    onFace,
    () => document.documentElement.dataset.face === "masked",
    () => false,
  )
  const flip = () => {
    const d = document.documentElement
    if (masked) delete d.dataset.face
    else d.dataset.face = "masked"
    try {
      localStorage.setItem("tfm-face", masked ? "open" : "masked")
    } catch {}
    delete d.dataset.flip
    void d.offsetWidth // restart the flash if it is still running
    d.dataset.flip = ""
    window.setTimeout(() => delete d.dataset.flip, 650)
    window.dispatchEvent(new Event(FACE_EVENT))
  }
  return (
    <button
      type="button"
      onClick={flip}
      aria-pressed={masked}
      aria-label="Masked mode"
      title={masked ? "Show the faces" : "Masked mode"}
      className="flex h-11 w-11 items-center justify-center transition-colors hover:text-neon"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={`h-6 w-6 transition-transform duration-500 ${masked ? "rotate-180 text-neon" : ""}`}
      >
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" />
      </svg>
    </button>
  )
}

/* ---------- Hidden surprise: type "mafia", or tap the footer name 5 times ---------- */

const SURPRISE_EVENT = "tfm-surprise"

export function Surprise() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    let typed = ""
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest?.("input, textarea, select, [contenteditable]")) return
      if (e.key.length !== 1) return
      typed = (typed + e.key.toLowerCase()).slice(-5)
      if (typed === "mafia") {
        typed = ""
        setOn(true)
      }
    }
    const show = () => setOn(true)
    window.addEventListener("keydown", key)
    window.addEventListener(SURPRISE_EVENT, show)
    return () => {
      window.removeEventListener("keydown", key)
      window.removeEventListener(SURPRISE_EVENT, show)
    }
  }, [])

  useEffect(() => {
    if (!on) return
    const id = window.setTimeout(() => setOn(false), 2600)
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOn(false)
    window.addEventListener("keydown", esc)
    return () => {
      window.clearTimeout(id)
      window.removeEventListener("keydown", esc)
    }
  }, [on])

  if (!on) return null
  return (
    <div
      role="presentation"
      onClick={() => setOn(false)}
      className="surprise fixed inset-0 z-[150] flex items-center justify-center overflow-hidden bg-night"
    >
      <div aria-hidden className="scanlines pointer-events-none absolute inset-0" />
      <p
        aria-hidden
        className="surprise-text relative text-center font-display text-[min(24vw,30svh)] leading-[0.92] uppercase"
      >
        Two
        <br />
        Face
        <br />
        Mafia
      </p>
    </div>
  )
}

export function SecretLogo({ name }: { name: string }) {
  const taps = useRef<number[]>([])
  return (
    <p
      className="font-display text-2xl uppercase select-none"
      onClick={() => {
        const now = Date.now()
        taps.current = [...taps.current.filter((t) => now - t < 2500), now]
        if (taps.current.length >= 5) {
          taps.current = []
          window.dispatchEvent(new Event(SURPRISE_EVENT))
        }
      }}
    >
      {name}
    </p>
  )
}

/* ---------- Custom cursor: a dot and a ring that splits in two over the hero ---------- */

const LINKY = "a, button, label, select, textarea, input:not([type=range]), [role=button]"

export function Cursor() {
  const enabled = useMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!enabled) return
    const d = document.documentElement
    d.dataset.cursor = ""
    d.dataset.cursorOut = ""
    let x = -100
    let y = -100
    let rx = x
    let ry = y
    let raf = 0

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      x = e.clientX
      y = e.clientY
      delete d.dataset.cursorOut
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      const t = e.target as Element | null
      if (ring.current && t?.closest) {
        ring.current.dataset.state = t.closest(LINKY) ? "link" : t.closest("[data-cursor=split]") ? "split" : ""
      }
    }
    const out = (e: PointerEvent) => {
      const to = e.relatedTarget as Element | null
      if (!to || to.tagName === "IFRAME") d.dataset.cursorOut = ""
    }
    const loop = () => {
      rx += (x - rx) * 0.2
      ry += (y - ry) * 0.2
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    document.addEventListener("pointermove", move)
    document.addEventListener("pointerout", out)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener("pointermove", move)
      document.removeEventListener("pointerout", out)
      delete d.dataset.cursor
      delete d.dataset.cursorOut
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} aria-hidden className="cursor-ring">
        <span />
        <span />
      </div>
      <div ref={dot} aria-hidden className="cursor-dot" />
    </>
  )
}

/* ---------- Scramble: menu links and section titles decode when hovered ---------- */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*"

export function Scramble() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const running = new WeakSet<Element>()
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const el = (e.target as Element | null)?.closest?.("[data-scramble], .title, header nav a")
      if (!el || running.has(el) || el.childNodes.length !== 1 || el.firstChild?.nodeType !== Node.TEXT_NODE) return
      const node = el.firstChild as Text
      const text = node.nodeValue ?? ""
      running.add(el)
      let frame = 0
      const id = window.setInterval(() => {
        frame++
        const settled = (frame / 10) * text.length
        node.nodeValue = [...text]
          .map((c, i) => {
            if (c === " " || i < settled) return c
            const r = GLYPHS[(Math.random() * GLYPHS.length) | 0]
            return c === c.toLowerCase() ? r.toLowerCase() : r
          })
          .join("")
        if (frame >= 10) {
          window.clearInterval(id)
          node.nodeValue = text
          running.delete(el)
        }
      }, 35)
    }
    document.addEventListener("pointerover", over)
    return () => document.removeEventListener("pointerover", over)
  }, [])
  return null
}
