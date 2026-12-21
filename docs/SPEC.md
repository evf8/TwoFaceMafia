# TwoFaceMafia website: spec

Status: **approved by the owner on 21 December 2026** (spec, image downloads, names, photos and booking email).
Researched 21 December 2026, signed out of every service.

## 1. What the site is for

One fast page that makes a promoter, collaborator or listener get it in ten seconds: who Two Face Mafia are, what they sound like, and how to book them or buy a beat.

- Address: `twofacemafia.vercel.app`. It currently answers "deployment not found", so nobody has a site there. Vercel only confirms a name when the project is created.
- Stack: Next.js 16, TypeScript, Tailwind, the same as the other sites. No database, login, API keys or tracking.
- All content sits in one file, `src/content/site.ts`, so a new release or show is a few lines to add.

## 2. Design direction

**Idea: two faces, one wall.** Your YouTube banner shows you both covering your faces against a blue-green wall. Your Spotify "About" photo appears to be the same shoot, in the same clothes, with your faces showing. The hero puts one behind the other, and visitors drag a divider (or use arrow keys) to go from covered to revealed. That is the one big moment. Everything around it stays quiet.

- **Colour**, taken from the photo and your Lethal artwork:
  - wall teal `#0E7490`
  - deep teal `#06303B`
  - near-black `#071418`
  - chalk `#E8F1F0`
  - hoodie pink `#F0C9BC`, for buttons and the active state only
- **Type:** Anton for the oversized name and section titles, Archivo for everything else.
- **Logo:** your scratched wordmark, if you can send the file. Until then the name is set in Anton. I won't redraw your logo.
- **Motion:** the hero divider, artwork that shifts slightly on hover, and nothing that loops. Visitors who ask for reduced motion get a still page.
- **Phone:** the wall photo is cropped to keep both of you in frame, and the divider works by thumb.

What I took from the reference sites, as principles only:

| Site | What works there | What we do |
|---|---|---|
| martingarrix.com | Huge type, latest video and releases straight after the opening | Big name, music immediately after the hero |
| tiesto.com | Name, one new track, one "Listen" button | One main button in the hero |
| julianjordan.com | Tiny menu, one strong photo | Four menu items |
| dimitrivegasandlikemike.com | A duo act; artwork grid; each release links to the services | Artwork-led release list with links |
| wandwmusic.com | Its own display lettering, generous dark space | One display face used with confidence |

No code, images, wording or layouts are copied from them. Most of them open on black, and this one opens on your teal wall.

## 3. Sections

1. **Hero:** name, "Music producer and DJ duo from Goa, India", the two-face photo, a "Listen" button and a "Book us" link.
2. **Latest release:** *Dance Love Rage* with Gunashx (12 August 2022), artwork and player. It's the newest official release I could find.
3. **Music:** all releases in the table below, newest first, with links only to services where the track plays.
4. **Beats:** Galtiyan, Harami and Memories, with BPM, a player and an "Ask about this beat" email link. No checkout and no prices.
5. **Videos:** Identity, Lethal, the Table Fan remix, and the Shutdown teaser.
6. **About:** the bio below and the second photo.
7. **Shows:** left out at launch, because I found no upcoming or past dates. The section is ready and appears once you add a show.
8. **Booking and links:** email, Instagram, Facebook, YouTube, Spotify and SoundCloud.

Players load only when someone presses play. That keeps the page fast and avoids YouTube and Spotify cookies until then.

### Proposed bio

Written only from your own YouTube, Spotify, Instagram and Facebook text:

> Two Face Mafia is a producer and DJ duo from Porvorim, Goa: Edryl Venn Fernandes and Jurgen Xavier D'souza. They make melodic hip-hop, trap and atmospheric rap, and they've played their own music in Goa's nightclubs. Their releases include work with Shangxien, Abhizer, Noyzee, sanval1313 and Gunashx.

I left out "dominating the scene", "hit" and "elite" because nothing public backs them up. If you want bolder lines, send me facts such as clubs, festivals or support slots.

## 4. Content found

### Releases

| Release | With | Date | Plays on | Source |
|---|---|---|---|---|
| Dance Love Rage | Gunashx | 12 Aug 2022 | YouTube | YouTube release credits |
| Best Life | Gunashx | 28 Jan 2022 | YouTube | YouTube release credits |
| Fastest Rap In 4 Languages | sanval1313 | 13 Jul 2021 | Spotify, YouTube, Deezer | YouTube credits, Spotify, Deezer |
| Mavali Remix | sanval1313, Noyzee, Abhizer | 26 Mar 2021 | Spotify, YouTube, Deezer | YouTube credits, Spotify, Deezer |
| Goykarancho Dna | sanval1313 | 12 Mar 2021 | Spotify, YouTube | YouTube credits, Spotify |
| Quintessence | Abhizer, Passionate God | 29 Oct 2020 | Spotify, Apple Music | Apple Music, Spotify |
| Identity | Shangxien | 10 Aug 2020 (video) | YouTube | YouTube |
| Table Fan (Two Face Mafia Remix) | Skeletron, Cletus Dsouza | 1 Jun 2020 | YouTube, SoundCloud | SoundCloud, YouTube |
| Lethal | Abhizer, Shangxien | 12 Mar 2020 | YouTube, SoundCloud | YouTube, SoundCloud |

### Beats and videos (YouTube)

| Title | Date | Note |
|---|---|---|
| Galtiyan | 12 Sep 2023 | 132 BPM |
| Harami | 1 Sep 2023 | 140 BPM; its description calls it "No Mercy" |
| Memories | 24 Aug 2023 | 100 BPM |
| Shutdown (teaser, Short) | 30 Nov 2020 | Shangxien, produced by you, shot by DripHardGFX |
| Virus Melody Loop Kit Vol. 1 | 9 Apr 2020 | Left off the site: its download link is broken |

### Channels

| Channel | Result |
|---|---|
| YouTube | Read fully: bio, videos, release credits |
| Spotify | Read fully: short bio, releases, photo, booking email |
| SoundCloud | Read fully: 2 tracks, booking email |
| Instagram | Profile text only. Posts need a sign-in |
| Facebook | Intro, booking details and one 2020 post. The rest needs a sign-in |
| X/Twitter | Linked from YouTube, not checked, so not on the site |

Facts deliberately kept off the site: follower, listener and view counts; the "new world record" line on the *Fastest Rap* cover, which will still be visible in the artwork but not repeated as a claim; and the phone number on Facebook, unless you ask for it.

## 5. Problems found on your channels

- **Lethal, Identity, Worth It and Best Life can't be played on Spotify** in the check I ran. They're still listed in your "This Is Two Face Mafia" playlist. Your distributor can tell you whether they were taken down. The site uses YouTube for them.
- *Worth It* (with Shangxien) turned up nowhere else, so it isn't on the site.
- The Virus loop kit download address no longer opens securely.

## 6. What I need from you

1. **Confirm** this is your act, and that you and Jurgen are happy to be named and shown.
2. **Confirm you may use** the photos and the release artwork. Several covers belong to releases by Gunashx, sanval1313, Abhizer or Skeletron.
3. **Booking email:** may the site show djtwofacemafia@gmail.com? It's already public on your Spotify, SoundCloud and Facebook.
4. **Permission to download** the files in section 7.

Optional, any time: logo file, original photos, show dates, newer music, live photos, and which of you is which in the photos.

The Galtiyan, Harami and Memories thumbnails seem to use other people's pictures, so the site will use simple text covers for those beats instead.

## 7. Files to download

All are from your own public channel pages, about 1.7 MB in total. Best replaced later by your originals.

| Save as | Source | Size |
|---|---|---|
| hero-covered.jpg | YouTube banner (yt3.googleusercontent.com), 2048×1152 | 388 KB |
| hero-revealed.webp | Spotify About photo (i.scdn.co), 689×1000 | 214 KB |
| dance-love-rage.jpg | YouTube (i.ytimg.com) | 96 KB |
| best-life.jpg | YouTube (i.ytimg.com) | 110 KB |
| fastest-rap.jpg | Spotify (spotifycdn.com) | 138 KB |
| mavali-remix.jpg | Spotify (spotifycdn.com) | 170 KB |
| goykarancho-dna.jpg | Spotify (spotifycdn.com) | 122 KB |
| quintessence.jpg | Spotify (spotifycdn.com) | 121 KB |
| identity.jpg | Spotify (spotifycdn.com) | 46 KB |
| table-fan-remix.jpg | YouTube (i.ytimg.com) | 109 KB |
| lethal.jpg | YouTube (i.ytimg.com) | 163 KB |

The build also installs the usual npm packages (Next.js, React, Tailwind, TypeScript, ESLint) and the Anton and Archivo fonts from Google Fonts, which are then served from your own site.

The revealed photo is fairly small, so it will look soft on large screens until you send the original.

## 8. Done means

- Checked at phone and desktop sizes with no console errors
- Works by keyboard, readable contrast, reduced motion respected
- Every link and player opened and tested
- Production build passes
- Local commit only. Pushing to GitHub and deploying each wait for a separate yes
