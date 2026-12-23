import { cpSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { readPieces } from './read-pieces.ts'

const CONTENT = path.resolve(import.meta.dirname, '../content/pieces')
const ID = 'cinzas-entrada-2'

let directory: string

function file(name: string): string {
  return path.join(directory, ID, name)
}

function patchPiece(patch: Record<string, unknown>) {
  const piece = JSON.parse(readFileSync(file('piece.json'), 'utf8'))

  writeFileSync(file('piece.json'), JSON.stringify({ ...piece, ...patch }))
}

beforeEach(() => {
  directory = mkdtempSync(path.join(tmpdir(), 'pieces-'))
  cpSync(path.join(CONTENT, ID), path.join(directory, ID), { recursive: true })
})

afterEach(() => {
  rmSync(directory, { recursive: true, force: true })
})

describe('readPieces', () => {
  it('reads the real catalog', () => {
    const piece = readPieces(CONTENT).find(({ id }) => id === ID)

    expect(piece?.title).toBe("Chegaram p'ra nós")
    expect(piece?.antiphon.pt).toMatch(/^\(c4\) <alt>A<\/alt>Che\(g\)/)
    expect(piece?.antiphon.la).toMatch(/^\(c4\) Ad\(g\)/)
  })

  it('reads a piece with one language only', () => {
    rmSync(file('antiphon.la.gabc'))

    expect(readPieces(directory)[0]?.antiphon.la).toBeUndefined()
  })

  it('names the piece when the id differs from the folder', () => {
    renameSync(path.join(directory, ID), path.join(directory, 'outra-peca'))

    expect(() => readPieces(directory)).toThrow(/outra-peca.*id/s)
  })

  it('names the field when piece.json is wrong', () => {
    patchPiece({ season: 'verao' })

    expect(() => readPieces(directory)).toThrow(/cinzas-entrada-2.*season/s)
  })

  it('names the file when the notation is wrong', () => {
    writeFileSync(file('antiphon.pt.gabc'), '(c4) Ten(xyz) (::)')

    expect(() => readPieces(directory)).toThrow(/cinzas-entrada-2\/antiphon\.pt\.gabc.*xyz/s)
  })

  it('fails when there is no antiphon', () => {
    rmSync(file('antiphon.la.gabc'))
    rmSync(file('antiphon.pt.gabc'))

    expect(() => readPieces(directory)).toThrow(/cinzas-entrada-2.*antiphon/s)
  })

  it('reports every broken piece at once', () => {
    patchPiece({ part: 'nada' })
    mkdirSync(path.join(directory, 'vazia'))

    expect(() => readPieces(directory)).toThrow(/cinzas-entrada-2.*vazia/s)
  })
})
