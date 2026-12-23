import { describe, expect, it } from 'vitest'

import { findGabcProblems, readDrawnMelody, readWrittenMelody } from './gabc-check.ts'

describe('findGabcProblems', () => {
  it.each([
    ['notes and chords', "(c4) <alt>A</alt>Che(g)<alt>G</alt>ga(gh)ram(h>) p'ra(g) *(,) di(g)as(g) (::)"],
    ['episema, mora and custos', '(c4) tén(hi>__)ti(gf..)æ,(f) (;) al(g)mas.(g) (::g+)'],
    ['reciting notes and markup', '(c4) <b>ga</b>(hr1)(gr)ram.(g) <c><sp>V/</sp>.</c>() <i>Sal</i>(g)vai(h) (::)'],
    ['flat, quilisma and inclinata', '(f3) A(ixhi) men(gwhGFE) (::)'],
  ])('accepts %s', (_name, gabc) => {
    expect(findGabcProblems(gabc)).toEqual([])
  })

  it.each([
    ['an unclosed group', '(c4) Ten(f', /parentheses/i],
    ['a stray parenthesis', '(c4) Ten)f(de(g) (::)', /parentheses/i],
    ['an unknown note', '(c4) Ten(xyz) (::)', /xyz/],
    ['a missing clef', 'Ten(f)de(g) (::)', /clef/i],
    ['a missing final bar', '(c4) Ten(f)de(g)', /final bar/i],
    ['LaTeX from the source', '(c4) r{<v>\\itie{a a}</v>}(f) (::)', /<v>/],
    ['old neumes from the source', '(c4) Ad(g|ta) (::)', /g\|ta/],
    ['an unclosed tag', '(c4) <b>de(g) (::)', /<b>/],
    ['an empty file', '', /empty/i],
  ])('rejects %s', (_name, gabc, problem) => {
    expect(findGabcProblems(gabc).join('\n')).toMatch(problem)
  })
})

describe('melody', () => {
  const gabc = '(c4) Ten(f)ga(gh)ram(h>) ti(gf..)x(hr1)(gr) A(ixhi) o(gss) (;) mas.(g) (::g+)'

  it('reads the written notes, without accidentals and custos', () => {
    expect(readWrittenMelody(gabc)).toBe('fghhgfhghiggg')
  })

  it('matches the notes the renderer draws', () => {
    expect(readDrawnMelody(gabc)).toBe(readWrittenMelody(gabc))
  })
})
