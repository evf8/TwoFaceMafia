"use client"

import { useEffect, useRef, useState } from "react"
import { PlayIcon } from "@/components/Player"

type Tempo = { title: string; bpm: number }

const STEPS = 16
const voices = ["Kick", "Snare", "Hat", "Clap"] as const
type Voice = (typeof voices)[number]

const starter: Record<Voice, number[]> = {
  Kick: [0, 7, 10],
  Snare: [8],
  Hat: [0, 2, 4, 6, 8, 10, 12, 13, 14],
  Clap: [8],
}
const blank: Record<Voice, number[]> = { Kick: [], Snare: [], Hat: [], Clap: [] }
const toGrid = (p: Record<Voice, number[]>) =>
  voices.map((v) => Array.from({ length: STEPS }, (_, i) => p[v].includes(i)))

let noiseBuffer: AudioBuffer | null = null
function noise(ctx: AudioContext) {
  if (!noiseBuffer || noiseBuffer.sampleRate !== ctx.sampleRate) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  return noiseBuffer
}

function noiseHit(ctx: AudioContext, out: AudioNode, t: number, filter: BiquadFilterType, freq: number) {
  const src = ctx.createBufferSource()
  src.buffer = noise(ctx)
  const f = ctx.createBiquadFilter()
  f.type = filter
  f.frequency.value = freq
  const g = ctx.createGain()
  src.connect(f).connect(g).connect(out)
  src.start(t)
  src.stop(t + 0.3)
  return g.gain
}

/** Every sound is made here in the browser: no audio files. */
function hit(ctx: AudioContext, out: AudioNode, voice: Voice, t: number) {
  if (voice === "Kick") {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.setValueAtTime(150, t)
    o.frequency.exponentialRampToValueAtTime(42, t + 0.18)
    g.gain.setValueAtTime(1, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
    o.connect(g).connect(out)
    o.start(t)
    o.stop(t + 0.5)
  } else if (voice === "Snare") {
    const gain = noiseHit(ctx, out, t, "highpass", 1200)
    gain.setValueAtTime(0.6, t)
    gain.exponentialRampToValueAtTime(0.001, t + 0.2)
    const o = ctx.createOscillator()
    o.type = "triangle"
    o.frequency.value = 190
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.5, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.1)
    o.connect(g).connect(out)
    o.start(t)
    o.stop(t + 0.1)
  } else if (voice === "Hat") {
    const gain = noiseHit(ctx, out, t, "highpass", 7500)
    gain.setValueAtTime(0.3, t)
    gain.exponentialRampToValueAtTime(0.001, t + 0.05)
  } else {
    const gain = noiseHit(ctx, out, t, "bandpass", 1500)
    gain.setValueAtTime(0, t)
    for (let k = 0; k < 3; k++) {
      gain.setValueAtTime(0.8, t + k * 0.012)
      gain.exponentialRampToValueAtTime(0.1, t + k * 0.012 + 0.01)
    }
    gain.setValueAtTime(0.8, t + 0.036)
    gain.exponentialRampToValueAtTime(0.001, t + 0.22)
  }
}

export function BeatPad({ tempos }: { tempos: Tempo[] }) {
  const [grid, setGrid] = useState(() => toGrid(starter))
  const [tempo, setTempo] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(-1)
  const audio = useRef<{ ctx: AudioContext; out: GainNode } | null>(null)
  const gridRef = useRef(grid)
  const bpmRef = useRef(tempos[0]?.bpm ?? 120)

  useEffect(() => {
    gridRef.current = grid
  }, [grid])
  useEffect(() => {
    bpmRef.current = tempos[tempo]?.bpm ?? 120
  }, [tempo, tempos])

  useEffect(() => {
    const a = audio.current
    if (!playing || !a) return
    const { ctx, out } = a
    let live = true
    let next = ctx.currentTime + 0.05
    let s = 0
    const tick = () => {
      while (next < ctx.currentTime + 0.12) {
        const at = next
        const idx = s
        gridRef.current.forEach((row, v) => row[idx] && hit(ctx, out, voices[v], at))
        window.setTimeout(() => live && setStep(idx), Math.max(0, (at - ctx.currentTime) * 1000))
        next += 60 / bpmRef.current / 4
        s = (s + 1) % STEPS
      }
    }
    tick()
    const id = window.setInterval(tick, 25)
    const hidden = () => document.hidden && setPlaying(false)
    document.addEventListener("visibilitychange", hidden)
    return () => {
      live = false
      window.clearInterval(id)
      document.removeEventListener("visibilitychange", hidden)
    }
  }, [playing])

  const toggle = () => {
    if (!audio.current) {
      const ctx = new AudioContext()
      const out = ctx.createGain()
      out.gain.value = 0.7
      out.connect(ctx.destination)
      audio.current = { ctx, out }
    }
    void audio.current.ctx.resume()
    setPlaying((p) => !p)
  }

  const flip = (v: number, s: number) =>
    setGrid((g) => g.map((row, ri) => (ri === v ? row.map((on, si) => (si === s ? !on : on)) : row)))

  const now = playing ? step : -1
  const small = "hud min-h-11 border border-chalk/25 px-4 transition-colors hover:border-neon hover:text-neon"

  return (
    <div data-reveal className="mt-16 border border-neon/25 bg-night/60 p-5 backdrop-blur-sm md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="kicker">Beat pad</p>
          <h3 className="mt-1 font-display text-4xl uppercase">Make a loop</h3>
          <p className="mt-2 max-w-md text-chalk/80">
            Tap the pads, pick the tempo of one of our beats and press play. The sounds are made in your
            browser.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="button" onClick={toggle} aria-pressed={playing}>
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="currentColor">
                <rect x="5" y="5" width="14" height="14" />
              </svg>
            ) : (
              <PlayIcon className="h-4 w-4" />
            )}
            {playing ? "Stop" : "Play"}
          </button>
          <button type="button" className={small} onClick={() => setGrid(toGrid(blank))}>
            Clear
          </button>
          <button type="button" className={small} onClick={() => setGrid(toGrid(starter))}>
            Reset
          </button>
        </div>
      </div>

      <div role="group" aria-label="Tempo" className="mt-6 flex flex-wrap items-center gap-2">
        <span className="hud mr-1 text-chalk/60">Tempo</span>
        {tempos.map((t, i) => (
          <button
            key={t.title}
            type="button"
            aria-pressed={i === tempo}
            onClick={() => setTempo(i)}
            className={`hud min-h-11 border px-3 transition-colors ${
              i === tempo ? "border-neon bg-neon/15 text-neon" : "border-chalk/20 hover:border-chalk/60"
            }`}
          >
            {t.title} · {t.bpm}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {voices.map((v, vi) => (
          <div key={v} role="group" aria-label={v} className="grid gap-2 md:grid-cols-[4.5rem_1fr] md:items-center">
            <span className="hud text-neon">{v}</span>
            <div className="grid grid-cols-8 gap-1.5 md:grid-cols-16">
              {grid[vi].map((on, si) => (
                <button
                  key={si}
                  type="button"
                  aria-pressed={on}
                  aria-label={`${v}, step ${si + 1}`}
                  onClick={() => flip(vi, si)}
                  className={`h-10 rounded-sm border transition-colors ${
                    on
                      ? "border-neon bg-neon shadow-[0_0_14px_rgb(var(--neon-rgb)/0.6)]"
                      : si % 4 === 0
                        ? "border-chalk/30 bg-chalk/10 hover:bg-chalk/25"
                        : "border-chalk/15 bg-chalk/5 hover:bg-chalk/20"
                  } ${si === now ? "ring-2 ring-chalk brightness-150" : ""}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
