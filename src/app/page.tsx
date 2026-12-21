import type { CSSProperties } from "react"
import { BeatPad } from "@/components/BeatPad"
import { BrandLink } from "@/components/Brand"
import { Decode, RevealObserver } from "@/components/Effects"
import { FaceSwitch, SecretLogo } from "@/components/Fun"
import { PlayerProvider, PlayIcon, VideoCard } from "@/components/Player"
import { ReleaseRow } from "@/components/ReleaseRow"
import { Slideshow } from "@/components/Slideshow"
import { TwoFaces } from "@/components/TwoFaces"
import { aboutPhotos, beats, channels, releases, shows, site, videos } from "@/content/site"

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})
const longDate = (iso: string) => dateFormat.format(new Date(iso))
const pad = (n: number) => String(n).padStart(2, "0")

const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

const [latest, ...catalogue] = releases

const menu = [
  { label: "Music", href: "#music" },
  { label: "Beats", href: "#beats" },
  ...(shows.length ? [{ label: "Shows", href: "#shows" }] : []),
  { label: "About", href: "#about" },
  { label: "Book", href: "#book" },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: site.name,
  url: site.url,
  description: site.bio.join(" "),
  foundingLocation: "Porvorim, Goa, India",
  member: ["Edryl Venn Fernandes", "Jurgen Xavier D'souza"].map((name) => ({
    "@type": "Person",
    name,
  })),
  sameAs: channels.map((c) => c.href),
}

const stagger = (i: number) => ({ "--i": i }) as CSSProperties

/** Release names scrolling past. Decorative: the same titles are listed below. */
function Ticker() {
  const half = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {releases.map((r, i) => (
        <span key={r.slug} className="flex items-center gap-10">
          <span className={i % 2 ? "text-outline" : "text-neon"}>{r.title}</span>
          <span className="text-2xl text-chalk/30">✦</span>
        </span>
      ))}
    </div>
  )
  return (
    <div
      aria-hidden
      className="ticker overflow-hidden border-y border-neon/20 bg-night/70 py-5 backdrop-blur-sm"
    >
      <div className="ticker-track flex w-max font-display text-5xl whitespace-nowrap uppercase md:text-7xl">
        {half}
        {half}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <PlayerProvider>
      <div aria-hidden className="aurora">
        <span />
      </div>
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="sr-only z-50 bg-neon px-4 py-3 font-bold text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="absolute inset-x-0 top-0 z-30">
        <nav
          aria-label="Main"
          className="shell flex items-center justify-center gap-4 sm:justify-end sm:gap-7"
        >
          <ul className="flex gap-6 py-3 font-semibold sm:gap-9">
            {menu.map((m) => (
              <li key={m.href}>
                <a
                  href={m.href}
                  className="flex min-h-11 items-center underline-offset-8 transition-colors hover:text-neon hover:underline"
                >
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
          <FaceSwitch />
        </nav>
      </header>

      <main id="main">
        <section aria-label="Introduction">
          <div data-cursor="split" className="relative h-svh min-h-[36rem] overflow-hidden bg-wall">
            <TwoFaces />
            <div className="parallax parallax-t pointer-events-none absolute inset-x-0 top-[4.25rem] z-10">
              <h1 className="glitch text-center font-display text-[25vw] leading-[1.02] uppercase sm:text-[min(15vw,32svh)] sm:whitespace-nowrap">
                <span className="sr-only">Two Face Mafia</span>
                <Decode text="TWO FACE" />{" "}
                <span className="block sm:inline">
                  <Decode text="MAFIA" delay={180} />
                </span>
              </h1>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
              <div className="shell flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between md:pb-12">
                <div className="[text-shadow:0_2px_16px_rgb(0_0_0/0.8)]">
                  <p className="hud text-neon/80">Producer / DJ duo</p>
                  <p className="mt-1 max-w-md text-xl leading-snug font-semibold text-balance">
                    {site.tagline}
                  </p>
                </div>
                <div className="pointer-events-auto flex flex-wrap items-center gap-x-7 gap-y-2">
                  <a href="#latest" className="button">
                    <PlayIcon className="h-4 w-4" /> Listen
                  </a>
                  <a href="#book" className="link font-semibold [text-shadow:0_2px_12px_rgb(0_0_0/0.9)]">
                    Book us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Ticker />

        <section id="latest" aria-labelledby="latest-title" className="py-20 md:py-28">
          <div className="shell grid items-center gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
            <div data-reveal>
              <VideoCard
                id="latest"
                youtube={latest.embed.id}
                title={latest.title}
                art={`/art/${latest.slug}.jpg`}
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>
            <div data-reveal style={stagger(2)}>
              <p className="kicker">Latest release</p>
              <h2 id="latest-title" className="title mt-2">
                {latest.title}
              </h2>
              <p className="mt-4 text-lg">
                {latest.credit}, released <time dateTime={latest.date}>{longDate(latest.date)}</time>
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="hud text-chalk/60">Listen on</span>
                <ul className="flex gap-1">
                  {latest.links.map((l) => (
                    <li key={l.label}>
                      <BrandLink label={l.label} href={l.href} context={latest.title} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="music" aria-labelledby="music-title" className="pb-20 md:pb-28">
          <div className="shell">
            <p className="kicker">Catalogue · {pad(catalogue.length)} tracks</p>
            <h2 id="music-title" data-reveal="title" className="title mt-2 mb-8">
              Music
            </h2>
            <ul className="border-b border-chalk/15">
              {catalogue.map((r, i) => (
                <ReleaseRow key={r.slug} release={r} index={i} total={catalogue.length} />
              ))}
            </ul>
          </div>
        </section>

        <section id="beats" aria-labelledby="beats-title" className="bg-deep/55 py-20 md:py-28">
          <div className="shell">
            <div className="grid gap-4 md:grid-cols-2 md:items-end">
              <div>
                <p className="kicker">Instrumentals · {pad(beats.length)}</p>
                <h2 id="beats-title" data-reveal="title" className="title mt-2">
                  Beats
                </h2>
              </div>
              <p className="max-w-lg text-lg">
                Free for non-profit use. For anything else, email us about a lease.
              </p>
            </div>
            <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
              {beats.map((b, i) => (
                <li key={b.title} data-reveal style={stagger(i)}>
                  <VideoCard id={`beat-${b.title}`} youtube={b.youtube} title={b.title}>
                    <span
                      aria-hidden
                      style={{ "--beat": `${60 / b.bpm}s` } as CSSProperties}
                      className="beat-glow absolute inset-0 bg-wall transition-colors group-hover:bg-night"
                    />
                    <span aria-hidden className="hud absolute top-4 left-4 text-neon/70">
                      {pad(i + 1)} / beat
                    </span>
                    <span aria-hidden className="absolute top-3 right-4 text-right text-chalk">
                      <span
                        style={{ "--beat": `${60 / b.bpm}s` } as CSSProperties}
                        className="beat-pulse block font-display text-[7rem] leading-[1.1] md:text-[8vw] xl:text-[7.5rem]"
                      >
                        {b.bpm}
                      </span>
                      <span className="hud block text-neon">BPM</span>
                    </span>
                  </VideoCard>
                  <h3 className="mt-4 font-display text-3xl uppercase">{b.title}</h3>
                  <p>
                    {b.style}, {b.bpm} BPM
                  </p>
                  <a className="link font-semibold" href={mailto(`Beat enquiry: ${b.title}`)}>
                    Ask about this beat
                    <span className="sr-only">: {b.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <BeatPad tempos={beats.map(({ title, bpm }) => ({ title, bpm }))} />
          </div>
        </section>

        <section id="videos" aria-labelledby="videos-title" className="py-20 md:py-28">
          <div className="shell">
            <p className="kicker">Visuals · {pad(videos.length)}</p>
            <h2 id="videos-title" data-reveal="title" className="title mt-2 mb-10">
              Videos
            </h2>
            <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
              {videos.map((v, i) => (
                <li key={v.youtube} data-reveal style={stagger(i % 2)}>
                  <VideoCard
                    id={`video-${v.youtube}`}
                    youtube={v.youtube}
                    title={v.title}
                    art={v.art}
                    fit={v.fit}
                  >
                    {!v.art && (
                      <span
                        aria-hidden
                        className="flicker absolute inset-0 flex items-center justify-center bg-deep font-display text-[13vw] uppercase transition-colors group-hover:bg-wall md:text-[6.5vw] xl:text-8xl"
                      >
                        {v.title.split(" ")[0]}
                      </span>
                    )}
                  </VideoCard>
                  <h3 className="mt-3 text-xl font-bold">{v.title}</h3>
                  <p className="text-chalk/75">{v.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {shows.length > 0 && (
          <section id="shows" aria-labelledby="shows-title" className="pb-20 md:pb-28">
            <div className="shell">
              <p className="kicker">Live</p>
              <h2 id="shows-title" data-reveal="title" className="title mt-2 mb-8">
                Shows
              </h2>
              <ul className="border-b border-chalk/15">
                {shows.map((s) => (
                  <li
                    key={s.date + s.venue}
                    className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-chalk/15 py-5"
                  >
                    <time dateTime={s.date} className="hud w-48 text-neon">
                      {longDate(s.date)}
                    </time>
                    <p className="grow">
                      <span className="block font-display text-2xl uppercase">{s.venue}</span>
                      {s.city}
                    </p>
                    {s.tickets && (
                      <a className="button" href={s.tickets} target="_blank" rel="noopener noreferrer">
                        Tickets
                        <span className="sr-only"> for {s.venue} (opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="about" aria-labelledby="about-title" className="grid bg-deep/55 md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[46rem]">
            <Slideshow photos={aboutPhotos} label="Photos of Two Face Mafia" />
          </div>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,5rem)] py-16">
            <p className="kicker">Porvorim, Goa</p>
            <h2 id="about-title" data-reveal="title" className="title mt-2">
              About
            </h2>
            <div data-reveal className="mt-7 max-w-[34rem] space-y-5 text-lg">
              {site.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="book" aria-labelledby="book-title" className="py-20 md:py-28">
          <div className="shell">
            <p className="kicker">Contact</p>
            <h2 id="book-title" data-reveal="title" className="title mt-2">
              Book us
            </h2>
            <p className="mt-5 max-w-lg text-lg">For DJ sets, production work or a beat, send us an email.</p>
            <a
              href={mailto("Booking enquiry")}
              className="mt-6 inline-block py-3 text-[clamp(1.15rem,4.6vw,3.5rem)] leading-tight font-bold text-neon underline decoration-2 underline-offset-8 transition-[text-shadow] hover:decoration-4 hover:[text-shadow:0_0_24px_rgb(var(--neon-rgb)/0.7)]"
            >
              {site.email}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-neon/20 py-10">
        <div className="shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <SecretLogo name={site.name} />
          <ul className="-mx-3 flex flex-wrap gap-x-2">
            {channels.map((c) => (
              <li key={c.label}>
                <BrandLink label={c.label} href={c.href} rel="me noopener noreferrer" />
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </PlayerProvider>
  )
}
