import { writeFileSync } from 'node:fs'
import path from 'node:path'

import { buildReaderPage } from './reader-page.ts'

const page = buildReaderPage()

writeFileSync(
  path.resolve(import.meta.dirname, '../src/reader/page.generated.ts'),
  `export const READER_PAGE = ${JSON.stringify(page)}\n`,
)
process.stdout.write(`Reader page: ${Math.round(page.length / 1024)} KB\n`)
