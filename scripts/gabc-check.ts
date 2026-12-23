import { createRequire } from 'node:module'

// * The package's main file is CommonJS that Node cannot read named exports from.
const { ChantContext, ChantScore, Gabc, Note } = createRequire(import.meta.url)(
  'exsurge-ts',
) as typeof import('exsurge-ts')

// ! exsurge never rejects a file: it drops the notes it cannot read and draws the rest, so a typo would reach
// ! the organ as a wrong melody. Every GABC file has to pass this check before it enters the catalog.

const CLEF = /^(?:c[1-5]|cb[1-5]|f[1-5])$/
const FINAL_BAR = /^::(?:[a-m]\+)?$/

const PITCH = /[@-]?[a-mA-M][0-2]?(?:[~<>=oOwWvVsS.+]|r[0-8]?|R|[xy#]|_[0-5]*|'[01]?)*/
const BAR = /::|:|;[1-8]?|,|`|'/
const SPACING = /\/\/|\/[0!]?|!|\s|[zZ][+-]?/
const GROUP = new RegExp(`^(?:${PITCH.source}|${BAR.source}|${SPACING.source})*$`)

const ALLOWED_TAGS = ['alt', 'b', 'i', 'c', 'sc', 'sp', 'e']

export function stripHeaders(source: string): string {
  const [headers = '', ...body] = source.split(/^%%$/m)

  return (body.length === 0 ? headers : body.join('%%')).trim()
}

function hasBalancedParentheses(gabc: string): boolean {
  let isOpen = false

  for (const character of gabc) {
    if (character === '(' || character === ')') {
      const opens = character === '('

      if (opens === isOpen) {
        return false
      }

      isOpen = opens
    }
  }

  return !isOpen
}

function findTagProblems(gabc: string): string[] {
  const problems: string[] = []
  const open: string[] = []

  for (const [tag, slash, name = ''] of gabc.matchAll(/<(\/?)([a-z]+)>/g)) {
    if (!ALLOWED_TAGS.includes(name)) {
      problems.push(`Tag not allowed: ${tag}`)
      continue
    }

    if (slash === '') {
      open.push(name)
      continue
    }

    if (open.pop() !== name) {
      problems.push(`Tag closed out of order: ${tag}`)
    }
  }

  return [...problems, ...open.map((name) => `Tag not closed: <${name}>`)]
}

function readGroups(gabc: string): string[] {
  return [...gabc.matchAll(/\(([^)]*)\)/g)].map(([, group = '']) => group.trim())
}

export function readWrittenMelody(source: string): string {
  const [, ...groups] = readGroups(stripHeaders(source))
  const notes = groups.join(' ').matchAll(/([a-m])(ss?s?|vv?v?)?(?![xy#+])/gi)

  return [...notes].map(([, pitch = '', repeats = '']) => pitch.toLowerCase().repeat(repeats.length || 1)).join('')
}

export function readDrawnMelody(source: string): string {
  const context = new ChantContext()
  const score = new ChantScore(context, Gabc.createMappingsFromSource(context, stripHeaders(source)), true)

  score.performLayout(context)

  return score.notes
    .filter((note) => note instanceof Note)
    .map(({ staffPosition }) => 'abcdefghijklm'[staffPosition + 2] ?? '?')
    .join('')
}

export function findGabcProblems(source: string): string[] {
  const gabc = stripHeaders(source)

  if (gabc === '') {
    return ['The file is empty']
  }

  if (!hasBalancedParentheses(gabc)) {
    return ['Unbalanced parentheses']
  }

  const groups = readGroups(gabc)
  const problems = findTagProblems(gabc)

  if (!CLEF.test(groups[0] ?? '') || !gabc.startsWith('(')) {
    problems.push('The file must start with a clef, such as (c4)')
  }

  if (!FINAL_BAR.test(groups.at(-1) ?? '') || !gabc.endsWith(')')) {
    problems.push('The final bar (::) is missing')
  }

  for (const group of groups.slice(1)) {
    if (!GROUP.test(group)) {
      problems.push(`Notes not recognized: (${group})`)
    }
  }

  const isMelodyIntact = problems.length > 0 || readWrittenMelody(source) === readDrawnMelody(source)

  if (!isMelodyIntact) {
    problems.push('The renderer reads a different melody from the one written')
  }

  return problems
}
