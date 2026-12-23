import { writeFileSync } from 'node:fs'
import path from 'node:path'

import { readPieces } from './read-pieces.ts'

const root = path.resolve(import.meta.dirname, '..')
const pieces = readPieces(path.join(root, 'content/pieces'))

writeFileSync(path.join(root, 'src/catalog/catalog.generated.json'), JSON.stringify(pieces))
process.stdout.write(`Catalog: ${pieces.length} piece(s)\n`)
