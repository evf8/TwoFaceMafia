"use client"

import Image from "next/image"
import { createContext, useContext, useState, type ReactNode } from "react"
import type { Embed } from "@/content/site"
import { NowPlaying } from "./Effects"

// Only one player is open at a time, so two tracks never play over each other.
const Playing = createContext<{ id: string | null; play: (id: string | null) => void }>({
  id: null,
  play: () => {},
})

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [id, play] = useState<string | null>(null)
  return <Playing.Provider value={{ id, play }}>{children}</Playing.Provider>
}

export function usePlaying(id: string) {
  const ctx = useContext(Playing)
  return { open: ctx.id === id, play: () => ctx.play(id), close: () => ctx.play(null) }
}

export function PlayIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M6 3.5v17l14-8.5z" />
    </svg>
  )
}

export function EmbedFrame({ embed, title }: { embed: Embed; title: string }) {
  if (embed.kind === "spotify") {
    return (
      <iframe
        src={`https://open.spotify.com/embed/album/${embed.id}`}
        title={`${title} on Spotify`}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen"
        className="h-[152px] w-full border-0"
      />
    )
  }
  return (
    <iframe
      // The pressed button is gone, so keyboard focus moves into the player.
      ref={(el) => el?.focus({ preventScroll: true })}
      src={`https://www.youtube-nocookie.com/embed/${embed.id}?autoplay=1&playsinline=1&rel=0`}
      title={`${title} on YouTube`}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      className="aspect-video w-full border-0"
    />
  )
}

/** A 16:9 cover that turns into the player when pressed. */
export function VideoCard({
  id,
  youtube,
  title,
  art,
  fit = "contain",
  children,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  id: string
  youtube: string
  title: string
  art?: string
  fit?: "contain" | "cover"
  children?: ReactNode
  sizes?: string
}) {
  const { open, play } = usePlaying(id)
  if (open)
    return (
      <div>
        <EmbedFrame embed={{ kind: "youtube", id: youtube }} title={title} />
        <NowPlaying title={title} />
      </div>
    )
  return (
    <button
      type="button"
      onClick={play}
      aria-label={`Play ${title}`}
      className="tilt group relative block aspect-video w-full cursor-pointer overflow-hidden bg-deep text-left"
    >
      {art && (
        <Image
          src={art}
          alt=""
          fill
          sizes={sizes}
          className={`cover-art ${fit === "cover" ? "object-cover" : "object-contain"} group-hover:scale-[1.03]`}
        />
      )}
      {children}
      <span className="absolute bottom-0 left-0 flex h-14 w-14 items-center justify-center bg-neon text-night shadow-[0_0_20px_rgb(var(--neon-rgb)/0.5)] transition-colors group-hover:bg-chalk">
        <PlayIcon />
      </span>
    </button>
  )
}
