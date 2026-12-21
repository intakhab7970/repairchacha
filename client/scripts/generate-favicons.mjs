import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const here = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(here, '../public')
const artwork = await readFile(path.join(publicDir, 'favicon.svg'))

async function png(size) {
  return sharp(artwork, { density: 192 })
    .resize(size, size, { fit: 'contain' })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer()
}

const variants = [
  [16, 'favicon-16x16.png'],
  [32, 'favicon-32x32.png'],
  [180, 'apple-touch-icon.png'],
  [192, 'favicon-192x192.png'],
  [512, 'favicon-512x512.png'],
]

for (const [size, filename] of variants) {
  await writeFile(path.join(publicDir, filename), await png(size))
}

const icoImages = await Promise.all([16, 32].map(png))
const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0) // Reserved
header.writeUInt16LE(1, 2) // ICO image type
header.writeUInt16LE(icoImages.length, 4)

let offset = header.length + icoImages.length * 16
const entries = icoImages.map((image, index) => {
  const size = [16, 32][index]
  const entry = Buffer.alloc(16)
  entry.writeUInt8(size === 256 ? 0 : size, 0)
  entry.writeUInt8(size === 256 ? 0 : size, 1)
  entry.writeUInt8(0, 2) // No palette
  entry.writeUInt8(0, 3) // Reserved
  entry.writeUInt16LE(1, 4) // Color planes
  entry.writeUInt16LE(32, 6) // Bits per pixel
  entry.writeUInt32LE(image.length, 8)
  entry.writeUInt32LE(offset, 12)
  offset += image.length
  return entry
})

await writeFile(path.join(publicDir, 'favicon.ico'), Buffer.concat([header, ...entries, ...icoImages]))
console.log('Generated RepairChacha favicon variants in client/public/.')
