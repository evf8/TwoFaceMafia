import { useId, type ReactNode } from "react"

/* Simple one-colour marks for the platforms the site links to, drawn for this site.
   Each one draws in currentColor, so it follows the link's colour and hover state. */

function Masked({ shape, cut }: { shape: ReactNode; cut: ReactNode }) {
  const id = useId()
  return (
    <>
      <mask id={id}>
        <rect width="24" height="24" fill="white" />
        <g fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round">
          {cut}
        </g>
      </mask>
      <g mask={`url(#${id})`}>{shape}</g>
    </>
  )
}

const marks: Record<string, () => ReactNode> = {
  Spotify: () => (
    <Masked
      shape={<circle cx="12" cy="12" r="11" />}
      cut={
        <g fill="none" strokeWidth="1.9">
          <path d="M6.3 9.1c3.6-1.2 8.3-.9 11.6 1.1" />
          <path d="M7 12.3c3.1-.9 6.8-.6 9.5.9" />
          <path d="M7.7 15.4c2.5-.6 5.1-.4 7.3.8" />
        </g>
      }
    />
  ),
  YouTube: () => (
    <path
      fillRule="evenodd"
      d="M5.5 4.5h13A4.5 4.5 0 0 1 23 9v6a4.5 4.5 0 0 1-4.5 4.5h-13A4.5 4.5 0 0 1 1 15V9a4.5 4.5 0 0 1 4.5-4.5ZM9.8 8.6v6.8l5.9-3.4Z"
    />
  ),
  "Apple Music": () => (
    <Masked
      shape={<rect x="1" y="1" width="22" height="22" rx="5.5" />}
      cut={
        <>
          <circle cx="8.4" cy="16.6" r="2.1" strokeWidth="0" />
          <circle cx="15.6" cy="15" r="2.1" strokeWidth="0" />
          <path d="M10.4 16.6V7.9l7.2-1.7v8.8" fill="none" strokeWidth="1.6" />
        </>
      }
    />
  ),
  Deezer: () => (
    <g>
      {[1, 2, 3, 4, 5].map((h, col) =>
        Array.from({ length: h }, (_, row) => (
          <rect
            key={`${col}-${row}`}
            x={1 + col * 4.5}
            y={18.6 - row * 3.3}
            width="3.6"
            height="2.4"
            rx="0.4"
          />
        )),
      )}
    </g>
  ),
  SoundCloud: () => (
    <g>
      <path d="M11.4 17.8V8.7c2.9-1.4 7.1 0 7.9 3.3 2.1-.4 3.7 1 3.7 2.9 0 1.6-1.3 2.9-2.9 2.9Z" />
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M9.4 17.4V9.8M7.3 17.4v-6.2M5.2 17.4v-4.6M3.1 17.4v-3.4M1.2 17.2v-1.8" />
      </g>
    </g>
  ),
  Instagram: () => (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </g>
  ),
  Facebook: () => (
    <Masked
      shape={<circle cx="12" cy="12" r="11" />}
      cut={
        <g fill="none" strokeWidth="2.4" strokeLinecap="butt">
          <path d="M13.6 24V12.4c0-2.3 1-3.5 3.3-3.5" />
          <path d="M10.2 13.6h6.2" />
        </g>
      }
    />
  ),
}

export function BrandIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const mark = marks[name]
  if (!mark) return null
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      {mark()}
    </svg>
  )
}

/** A platform link shown as its logo, with the full name for screen readers and a tooltip. */
export function BrandLink({
  label,
  href,
  context,
  rel = "noopener noreferrer",
}: {
  label: string
  href: string
  context?: string
  rel?: string
}) {
  const known = label in marks
  return (
    <a href={href} target="_blank" rel={rel} title={label} className={known ? "brand-link" : "link"}>
      {known ? <BrandIcon name={label} /> : label}
      <span className="sr-only">
        {known ? label : ""}
        {context ? `: ${context}` : ""} (opens in a new tab)
      </span>
    </a>
  )
}
