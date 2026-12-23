import { describe, expect, it } from 'vitest'

import { buildReaderPage } from './reader-page.ts'

describe('buildReaderPage', () => {
  const page = buildReaderPage()

  it('has no address outside the page, except XML names', () => {
    const addresses = page.match(/(?:https?:)?\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi) ?? []

    expect(addresses.filter((address) => !address.includes('www.w3.org'))).toEqual([])
  })

  it('blocks every request', () => {
    expect(page).toContain("default-src 'none'")
  })

  it('closes only its own script tags', () => {
    expect(page.match(/<script>/g)).toHaveLength(2)
    expect(page.match(/<\/script>/g)).toHaveLength(2)
  })

  it('carries its fonts', () => {
    expect(page.match(/src:url\(data:font\/woff2;base64,/g)).toHaveLength(4)
  })
})
