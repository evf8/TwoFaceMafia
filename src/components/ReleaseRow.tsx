"use client"

import Image from "next/image"
import type { Release } from "@/content/site"
import { EmbedFrame, PlayIcon, usePlaying } from "./Player"

export function ReleaseRow({ release }: { release: Release }) {
  const { open, play, close } = usePlaying(`release-${release.slug}`)
  return (
    <li className="border-t border-chalk/20 py-5">
      <div className="grid grid-cols-[5.5rem_1fr] items-center gap-x-5 gap-y-1 md:grid-cols-[7rem_1fr_auto] md:gap-x-8">
        <button
          type="button"
          onClick={open ? close : play}
          aria-expanded={open}
          aria-label={`${open ? "Close player for" : "Play"} ${release.title}`}
          className="group relative row-span-2 aspect-square w-full cursor-pointer self-start overflow-hidden md:row-span-1"
        >
          <Image
            src={`/art/${release.slug}.jpg`}
            alt=""
            fill
            sizes="(min-width: 768px) 200px, 160px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-0 left-0 flex h-9 w-9 items-center justify-center bg-hoodie text-night">
            {open ? (
              <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" stroke="currentColor" strokeWidth="3">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            ) : (
              <PlayIcon className="h-4 w-4" />
            )}
          </span>
        </button>
        <div className="min-w-0">
          <h3 className="font-display text-2xl leading-tight uppercase md:text-4xl">{release.title}</h3>
          <p className="mt-1 text-chalk/80">
            {release.credit}, <time dateTime={release.date}>{release.date.slice(0, 4)}</time>
          </p>
        </div>
        <ul className="col-start-2 flex flex-wrap gap-x-5 md:col-start-3">
          {release.links.map((l) => (
            <li key={l.label}>
              <a className="link" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                <span className="sr-only">: {release.title} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {open && (
        <div className="mt-5 max-w-3xl md:ml-36">
          <EmbedFrame embed={release.embed} title={release.title} />
        </div>
      )}
    </li>
  )
}
