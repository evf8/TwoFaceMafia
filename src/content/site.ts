// Everything the site says lives here. Sources for each fact are in docs/SPEC.md.

export const site = {
  name: "Two Face Mafia",
  url: "https://twofacemafia.vercel.app",
  tagline: "Music producer and DJ duo from Goa, India",
  email: "djtwofacemafia@gmail.com",
  bio: [
    "Two Face Mafia is a producer and DJ duo from Porvorim, Goa: Edryl Venn Fernandes and Jurgen Xavier D'souza.",
    "They make melodic hip-hop, trap and atmospheric rap, and they've played their own music in Goa's nightclubs. Their releases include work with Shangxien, Abhizer, Noyzee, sanval1313 and Gunashx.",
  ],
}

// About slideshow, in order. Add more by saving a photo in public/ and listing it here.
export const aboutPhotos = [
// The two Spotify photos are from the gallery on the duo's Spotify artist page.
  { src: "/about.jpg", alt: "Two Face Mafia leaning against a green wall" },
  { src: "/about-rocks.jpg", alt: "Two Face Mafia crouching on red rocks by the sea" },
  {
    src: "/about-covered.jpg",
    alt: "Two Face Mafia covering their faces with their hands against a blue-green wall",
  },
  {
    src: "/about-mono.jpg",
    alt: "Two Face Mafia standing on a rock, photographed from below in black and white",
  },
]

export const channels = [
  { label: "Spotify", href: "https://open.spotify.com/artist/4lUrmWJDcOEKn6NCMCLfuP" },
  { label: "YouTube", href: "https://www.youtube.com/@TwoFaceMafia" },
  { label: "SoundCloud", href: "https://soundcloud.com/twofacemafia" },
  { label: "Instagram", href: "https://www.instagram.com/twofacemafia/" },
  { label: "Facebook", href: "https://www.facebook.com/twofacemafia/" },
]

export type Embed = { kind: "youtube" | "spotify"; id: string }

export type Release = {
  slug: string
  title: string
  credit: string
  date: string // YYYY-MM-DD
  embed: Embed
  links: { label: string; href: string }[]
}

const yt = (id: string) => ({ label: "YouTube", href: `https://www.youtube.com/watch?v=${id}` })
const spotify = (id: string) => ({ label: "Spotify", href: `https://open.spotify.com/album/${id}` })
const deezer = (id: string) => ({ label: "Deezer", href: `https://www.deezer.com/track/${id}` })
const soundcloud = (path: string) => ({
  label: "SoundCloud",
  href: `https://soundcloud.com/twofacemafia/${path}`,
})
const video = (id: string): Embed => ({ kind: "youtube", id })

// Newest first. The first one is the "latest release" at the top of the page.
// Artwork is public/art/<slug>.jpg.
export const releases: Release[] = [
  {
    slug: "dance-love-rage",
    title: "Dance Love Rage",
    credit: "with Gunashx",
    date: "2022-08-12",
    embed: video("jMXUqNVZeIM"),
    links: [yt("jMXUqNVZeIM")],
  },
  {
    slug: "best-life",
    title: "Best Life",
    credit: "with Gunashx",
    date: "2022-01-28",
    embed: video("P72oLBH0teQ"),
    links: [yt("P72oLBH0teQ")],
  },
  {
    slug: "fastest-rap",
    title: "Fastest Rap In 4 Languages",
    credit: "with sanval1313",
    date: "2021-07-13",
    embed: video("RK4GuNyav4k"),
    links: [spotify("0sDk9SzWInotxAQ4kYzfRX"), yt("RK4GuNyav4k"), deezer("1431488732")],
  },
  {
    slug: "mavali-remix",
    title: "Mavali Remix",
    credit: "with sanval1313, Noyzee and Abhizer",
    date: "2021-03-26",
    embed: video("9Mjt9uYmsKw"),
    links: [spotify("7rMoHPqGm34pJ0rA9XOwrZ"), yt("9Mjt9uYmsKw"), deezer("1287084252")],
  },
  {
    slug: "goykarancho-dna",
    title: "Goykarancho Dna",
    credit: "with sanval1313",
    date: "2021-03-12",
    embed: video("AlC0_HNbI0U"),
    links: [spotify("0GvlPFOsAaMj7s5fsaHhmv"), yt("AlC0_HNbI0U")],
  },
  {
    slug: "quintessence",
    title: "Quintessence",
    credit: "with Abhizer and Passionate God",
    date: "2020-10-29",
    embed: { kind: "spotify", id: "0fEtyPirAEzxaPkEVVsz2f" },
    links: [
      spotify("0fEtyPirAEzxaPkEVVsz2f"),
      {
        label: "Apple Music",
        href: "https://music.apple.com/in/album/quintessence-feat-passionate-god-two-face-mafia/1540179331?i=1540179332",
      },
    ],
  },
  {
    slug: "identity",
    title: "Identity",
    credit: "featuring Shangxien",
    date: "2020-08-10",
    embed: video("pkarN-6vYjs"),
    links: [yt("pkarN-6vYjs")],
  },
  {
    slug: "table-fan-remix",
    title: "Table Fan (Two Face Mafia Remix)",
    credit: "original by Skeletron and Cletus Dsouza",
    date: "2020-06-01",
    embed: video("AZ_jrIshSRI"),
    links: [yt("AZ_jrIshSRI"), soundcloud("skeletron-cletus-dsouza-table-fan-remix")],
  },
  {
    slug: "lethal",
    title: "Lethal",
    credit: "featuring Abhizer and Shangxien",
    date: "2020-03-12",
    embed: video("QLiKRC1DqHk"),
    links: [yt("QLiKRC1DqHk"), soundcloud("lethal-ft-abhizer-shangxien")],
  },
]

export const beats = [
  { title: "Galtiyan", style: "Hip-hop, emo rap", bpm: 132, youtube: "_iv92HdzxGk" },
  { title: "Harami", style: "Indian drill", bpm: 140, youtube: "icu1m92st84" },
  { title: "Memories", style: "Sad, emotional hip-hop", bpm: 100, youtube: "3bHbLNEQpxE" },
]

export const videos: { title: string; detail: string; youtube: string; art?: string; fit?: "cover" }[] = [
  {
    title: "Identity",
    detail: "Featuring Shangxien",
    youtube: "pkarN-6vYjs",
    art: "/art/identity.jpg",
    fit: "cover",
  },
  {
    title: "Lethal",
    detail: "Featuring Abhizer and Shangxien",
    youtube: "QLiKRC1DqHk",
    art: "/art/lethal.jpg",
    fit: "cover",
  },
  {
    title: "Table Fan remix",
    detail: "Original by Skeletron and Cletus Dsouza",
    youtube: "AZ_jrIshSRI",
    art: "/art/table-fan-remix.jpg",
  },
  {
    title: "Shutdown teaser",
    detail: "Shangxien, produced by Two Face Mafia. Shot by DripHardGFX",
    youtube: "Fym308HE9gc",
  },
]

export type Show = { date: string; venue: string; city: string; tickets?: string }

// The Shows section and its menu link appear once there is at least one show here, for example:
// { date: "2027-02-14", venue: "Venue name", city: "Panjim, Goa", tickets: "https://..." }
export const shows: Show[] = []
