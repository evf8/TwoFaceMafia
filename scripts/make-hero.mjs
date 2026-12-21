// Builds the matched pair of hero photos from the two originals in assets-src.
// Both come out the same size, with the gap between the two people in the centre,
// so the hero divider can swap one for the other. Run with: npm run images
import sharp from "sharp"

const COVERED = "assets-src/hero-covered.jpg" // 2048x1152
const REVEALED = "assets-src/hero-revealed.webp" // 689x1000

// Output size, and where the covered photo sits in it. The extra wall is mirrored from the photo.
const W = 2560
const H = 1700
const PHOTO = { left: 332, top: H - 1152, width: 1896, height: 1152 }
const STRIP = 320 // rows at the top of the photo with nobody in them

// Where the revealed photo sits.
const SCALE = 1.62
const LEFT = PHOTO.left + 414
const TOP = PHOTO.top + 40

const raw = await sharp(COVERED)
  .extract({ left: 0, top: 0, width: PHOTO.width, height: PHOTO.height })
  .raw()
  .toBuffer()

const mirror = (v, size) => {
  const m = ((v % (2 * size)) + 2 * size) % (2 * size)
  return m < size ? m : 2 * size - 1 - m
}
const paint = (row) => {
  const out = Buffer.alloc(W * H * 3)
  for (let y = 0; y < H; y++) {
    const sy = row(y - PHOTO.top)
    for (let x = 0; x < W; x++) {
      const s = (sy * PHOTO.width + mirror(x - PHOTO.left, PHOTO.width)) * 3
      raw.copy(out, (y * W + x) * 3, s, s + 3)
    }
  }
  return out
}
const covered = paint((y) => (y >= 0 ? y : mirror(y, STRIP)))
const wall = paint((y) => mirror(y, STRIP))

const w = Math.round(689 * SCALE)
const h = Math.round(1000 * SCALE)
const visible = Math.min(h, H - TOP)
const photo = await sharp(REVEALED)
  .removeAlpha()
  .resize(w, h, { kernel: "lanczos3" })
  .extract({ left: 0, top: 0, width: w, height: visible })
  .raw()
  .toBuffer()

const mean = (buf, stride, { left, top, width, height }) => {
  const sum = [0, 0, 0]
  for (let y = top; y < top + height; y++)
    for (let x = left; x < left + width; x++)
      for (let c = 0; c < 3; c++) sum[c] += buf[(y * stride + x) * 3 + c]
  return sum.map((v) => v / (width * height))
}
const from = mean(photo, w, { left: 20, top: Math.round(h * 0.2), width: 90, height: 300 })
const to = mean(wall, W, { left: LEFT, top: TOP + 200, width: 1000, height: 300 })

const lum = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b
const wallLum = lum(...from)
const ramp = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)))
const smooth = (t) => t * t * (3 - 2 * t)

const revealed = Buffer.from(wall)
for (let y = 0; y < visible; y++) {
  for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 3
    const o = ((y + TOP) * W + x + LEFT) * 3
    const [r, g, b] = [photo[i], photo[i + 1], photo[i + 2]]
    const l = lum(r, g, b)
    // Repaint only what is wall-coloured (greener than it is red). Skin and neutral clothes keep their colour.
    const isWall = smooth(ramp((g - r) / Math.max(l, 24), 0.04, 0.14))
    const shade = 0.95 * (l / wallLum) ** 1.15
    // Soft edges, so the photo melts into the wall around it.
    const a = smooth(ramp(x / w, 0, 0.055) * ramp(x / w, 1, 0.88) * ramp(y / h, 0.17, 0.235))
    for (let c = 0; c < 3; c++) {
      const v = photo[i + c] * 0.94 * (1 - isWall) + to[c] * shade * isWall
      revealed[o + c] = Math.min(255, v * a + wall[o + c] * (1 - a))
    }
  }
}

const image = (buf) => sharp(buf, { raw: { width: W, height: H, channels: 3 } })
const jpeg = { quality: 82, mozjpeg: true }

// Share image: covered on the left, revealed on the right.
const pair = Buffer.from(covered)
for (let y = 0; y < H; y++) revealed.copy(pair, (y * W + W / 2) * 3, (y * W + W / 2) * 3, (y + 1) * W * 3)

await Promise.all([
  image(covered).jpeg(jpeg).toFile("public/hero-covered.jpg"),
  image(revealed).jpeg(jpeg).toFile("public/hero-revealed.jpg"),
  // About section: the revealed photo as it was taken.
  sharp(REVEALED).jpeg(jpeg).toFile("public/about.jpg"),
  // About slideshow: the covered photo, cropped close around the two of them.
  sharp(COVERED).extract({ left: 330, top: 0, width: 1260, height: 1152 }).resize(1000).jpeg(jpeg).toFile("public/about-covered.jpg"),
  image(pair)
    .extract({ left: PHOTO.left, top: H - 995, width: PHOTO.width, height: 995 })
    .resize(1200, 630)
    .jpeg(jpeg)
    .toFile("src/app/opengraph-image.jpg"),
])
