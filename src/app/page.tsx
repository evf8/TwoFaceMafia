import Image from "next/image"
import { PlayerProvider, PlayIcon, VideoCard } from "@/components/Player"
import { ReleaseRow } from "@/components/ReleaseRow"
import { TwoFaces } from "@/components/TwoFaces"
import { beats, channels, releases, shows, site, videos } from "@/content/site"

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})
const longDate = (iso: string) => dateFormat.format(new Date(iso))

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
  member: ["Edryl Venn Fernandes", "Jurgen Xavier D'souza"].map((name) => ({ "@type": "Person", name })),
  sameAs: channels.map((c) => c.href),
}

export default function Home() {
  return (
    <PlayerProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only z-50 bg-hoodie px-4 py-3 font-bold text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="absolute inset-x-0 top-0 z-30">
        <nav aria-label="Main" className="shell flex justify-center sm:justify-end">
          <ul className="flex gap-7 py-3 font-semibold sm:gap-9">
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href} className="flex min-h-11 items-center underline-offset-8 hover:underline">
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        <section aria-label="Introduction">
          <div className="relative h-[calc(100svh-10rem)] max-h-[72rem] min-h-[30rem] overflow-hidden bg-wall">
            <TwoFaces />
            <h1 className="pointer-events-none absolute inset-x-0 top-[4.25rem] z-10 text-center font-display text-[25vw] leading-[1.02] uppercase sm:text-[min(15vw,32svh)] sm:whitespace-nowrap">
              Two Face <span className="block sm:inline">Mafia</span>
            </h1>
          </div>
          <div className="bg-deep">
            <div className="shell flex min-h-40 flex-col justify-center gap-4 py-6 md:flex-row md:items-center md:justify-between">
              <p className="max-w-md text-xl leading-snug font-semibold text-balance">{site.tagline}</p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                <a href="#latest" className="button">
                  <PlayIcon className="h-4 w-4" /> Listen
                </a>
                <a href="#book" className="link font-semibold">
                  Book us
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="latest" aria-labelledby="latest-title" className="py-20 md:py-28">
          <div className="shell grid items-center gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
            <VideoCard
              id="latest"
              youtube={latest.embed.id}
              title={latest.title}
              art={`/art/${latest.slug}.jpg`}
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
            <div>
              <p className="font-semibold text-hoodie">Latest release</p>
              <h2 id="latest-title" className="title mt-2">
                {latest.title}
              </h2>
              <p className="mt-4 text-lg">
                {latest.credit}, released <time dateTime={latest.date}>{longDate(latest.date)}</time>
              </p>
              <a
                className="link mt-3 font-semibold"
                href={latest.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open on {latest.links[0].label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>

        <section id="music" aria-labelledby="music-title" className="pb-20 md:pb-28">
          <div className="shell">
            <h2 id="music-title" className="title mb-8">
              Music
            </h2>
            <ul className="border-b border-chalk/20">
              {catalogue.map((r) => (
                <ReleaseRow key={r.slug} release={r} />
              ))}
            </ul>
          </div>
        </section>

        <section id="beats" aria-labelledby="beats-title" className="bg-deep py-20 md:py-28">
          <div className="shell">
            <div className="grid gap-4 md:grid-cols-2 md:items-end">
              <h2 id="beats-title" className="title">
                Beats
              </h2>
              <p className="max-w-lg text-lg">
                Free for non-profit use. For anything else, email us about a lease.
              </p>
            </div>
            <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
              {beats.map((b) => (
                <li key={b.title}>
                  <VideoCard id={`beat-${b.title}`} youtube={b.youtube} title={b.title}>
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-wall transition-colors group-hover:bg-night"
                    />
                    <span aria-hidden className="absolute top-3 right-4 text-right text-chalk">
                      <span className="block font-display text-[7rem] leading-[1.1] md:text-[8vw] xl:text-[7.5rem]">
                        {b.bpm}
                      </span>
                      <span className="block font-semibold">BPM</span>
                    </span>
                  </VideoCard>
                  <h3 className="mt-4 font-display text-3xl uppercase">{b.title}</h3>
                  <p>
                    {b.style}, {b.bpm} BPM
                  </p>
                  <a className="link font-semibold" href={mailto(`Beat enquiry: ${b.title}`)}>
                    Ask about this beat<span className="sr-only">: {b.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="videos" aria-labelledby="videos-title" className="py-20 md:py-28">
          <div className="shell">
            <h2 id="videos-title" className="title mb-10">
              Videos
            </h2>
            <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
              {videos.map((v) => (
                <li key={v.youtube}>
                  <VideoCard id={`video-${v.youtube}`} youtube={v.youtube} title={v.title} art={v.art} fit={v.fit}>
                    {!v.art && (
                      <span
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center bg-deep font-display text-[13vw] uppercase transition-colors group-hover:bg-wall md:text-[6.5vw] xl:text-8xl"
                      >
                        {v.title.split(" ")[0]}
                      </span>
                    )}
                  </VideoCard>
                  <h3 className="mt-3 text-xl font-bold">{v.title}</h3>
                  <p className="text-chalk/80">{v.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {shows.length > 0 && (
          <section id="shows" aria-labelledby="shows-title" className="pb-20 md:pb-28">
            <div className="shell">
              <h2 id="shows-title" className="title mb-8">
                Shows
              </h2>
              <ul className="border-b border-chalk/20">
                {shows.map((s) => (
                  <li
                    key={s.date + s.venue}
                    className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-chalk/20 py-5"
                  >
                    <time dateTime={s.date} className="w-48 font-semibold">
                      {longDate(s.date)}
                    </time>
                    <p className="grow">
                      <span className="block font-display text-2xl uppercase">{s.venue}</span>
                      {s.city}
                    </p>
                    {s.tickets && (
                      <a className="button" href={s.tickets} target="_blank" rel="noopener noreferrer">
                        Tickets<span className="sr-only"> for {s.venue} (opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="about" aria-labelledby="about-title" className="grid bg-deep md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[46rem]">
            <Image
              src="/about.jpg"
              alt="Two Face Mafia leaning against a green wall"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,5rem)] py-16">
            <h2 id="about-title" className="title">
              About
            </h2>
            <div className="mt-7 max-w-[34rem] space-y-5 text-lg">
              {site.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="book" aria-labelledby="book-title" className="py-20 md:py-28">
          <div className="shell">
            <h2 id="book-title" className="title">
              Book us
            </h2>
            <p className="mt-5 max-w-lg text-lg">For DJ sets, production work or a beat, send us an email.</p>
            <a
              href={mailto("Booking enquiry")}
              className="mt-6 inline-block py-3 text-[clamp(1.15rem,4.6vw,3.5rem)] leading-tight font-bold text-hoodie underline decoration-2 underline-offset-8 hover:decoration-4"
            >
              {site.email}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-chalk/10 py-10">
        <div className="shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-2xl uppercase">{site.name}</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {channels.map((c) => (
              <li key={c.label}>
                <a className="link" href={c.href} target="_blank" rel="me noopener noreferrer">
                  {c.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </PlayerProvider>
  )
}
