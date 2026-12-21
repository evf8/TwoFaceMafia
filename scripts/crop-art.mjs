// YouTube artwork comes as a square with bars either side. Keep just the square.
// Run with: node scripts/crop-art.mjs
import sharp from "sharp"

const names = ["dance-love-rage", "best-life", "lethal", "table-fan-remix"]

await Promise.all(
  names.map((name) =>
    sharp(`assets-src/art/${name}.jpg`)
      .extract({ left: 280, top: 0, width: 720, height: 720 })
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(`public/art/${name}.jpg`),
  ),
)
