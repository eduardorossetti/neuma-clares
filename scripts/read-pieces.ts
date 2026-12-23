import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { type ChantLanguage, type Piece, PieceFileSchema, PieceSchema } from '../src/catalog/schema.ts'
import { findGabcProblems, stripHeaders } from './gabc-check.ts'

import type { z } from 'zod'

class PieceError extends Error {}

function describeIssues(error: z.ZodError): string {
  return error.issues.map(({ path: field, message }) => `${field.join('.')}: ${message}`).join('; ')
}

function readAntiphon(directory: string, id: string, language: ChantLanguage): string | undefined {
  const name = `antiphon.${language}.gabc`
  const file = path.join(directory, id, name)

  if (!existsSync(file)) {
    return undefined
  }

  const source = readFileSync(file, 'utf8')
  const problems = findGabcProblems(source)

  if (problems.length > 0) {
    throw new PieceError(`${id}/${name}: ${problems.join('; ')}`)
  }

  return stripHeaders(source)
}

function readPieceFile(directory: string, id: string): unknown {
  const file = path.join(directory, id, 'piece.json')

  if (!existsSync(file)) {
    throw new PieceError(`${id}: piece.json is missing`)
  }

  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    throw new PieceError(`${id}/piece.json: not valid JSON`)
  }
}

function readPiece(directory: string, id: string): Piece {
  const pieceFile = PieceFileSchema.safeParse(readPieceFile(directory, id))

  if (!pieceFile.success) {
    throw new PieceError(`${id}/piece.json: ${describeIssues(pieceFile.error)}`)
  }

  if (pieceFile.data.id !== id) {
    throw new PieceError(`${id}/piece.json: id "${pieceFile.data.id}" differs from the folder name`)
  }

  const antiphon = { pt: readAntiphon(directory, id, 'pt'), la: readAntiphon(directory, id, 'la') }
  const piece = PieceSchema.safeParse({ ...pieceFile.data, antiphon })

  if (!piece.success) {
    throw new PieceError(`${id}: ${describeIssues(piece.error)}`)
  }

  return piece.data
}

export function readPieces(directory: string): Piece[] {
  const pieces: Piece[] = []
  const problems: string[] = []

  const ids = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => name)
    .sort()

  for (const id of ids) {
    try {
      pieces.push(readPiece(directory, id))
    } catch (error) {
      if (!(error instanceof PieceError)) {
        throw error
      }

      problems.push(error.message)
    }
  }

  if (problems.length > 0) {
    throw new Error(`The catalog has problems:\n- ${problems.join('\n- ')}`)
  }

  return pieces
}
