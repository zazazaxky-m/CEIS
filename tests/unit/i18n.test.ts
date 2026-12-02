import { describe, expect, it } from 'vitest'

import en from '../../messages/en.json'
import id from '../../messages/id.json'
import { routing } from '../../src/i18n/routing'

type Tree = { [key: string]: unknown }

function keyPaths(obj: Tree, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) => {
    const path = prefix ? `${prefix}.${k}` : k
    return v && typeof v === 'object' && !Array.isArray(v) ? keyPaths(v as Tree, path) : [path]
  })
}

describe('messages', () => {
  it('id and en have exactly the same keys', () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(id).sort())
  })

  it('has no empty strings', () => {
    for (const [name, messages] of Object.entries({ id, en })) {
      const empty = keyPaths(messages).filter((p) => {
        const value = p.split('.').reduce<unknown>((o, k) => (o as Tree)[k], messages)
        return typeof value === 'string' && value.trim() === ''
      })
      expect(empty, `empty strings in ${name}.json`).toEqual([])
    }
  })
})

describe('routing', () => {
  it('every localized pathname defines all locales', () => {
    for (const [internal, external] of Object.entries(routing.pathnames)) {
      if (typeof external === 'string') continue
      for (const locale of routing.locales) {
        expect(external, `${internal} is missing "${locale}"`).toHaveProperty(locale)
      }
    }
  })

  it('localized paths keep the same dynamic segments as the internal path', () => {
    const segments = (p: string) => (p.match(/\[[^\]]+\]/g) ?? []).sort()
    for (const [internal, external] of Object.entries(routing.pathnames)) {
      const variants = typeof external === 'string' ? [external] : Object.values(external)
      for (const v of variants) expect(segments(v), `${internal} -> ${v}`).toEqual(segments(internal))
    }
  })

  it('public paths are unique within each locale', () => {
    for (const locale of routing.locales) {
      const paths = Object.values(routing.pathnames).map((e) => (typeof e === 'string' ? e : e[locale]))
      expect(new Set(paths).size, `duplicate path for ${locale}`).toBe(paths.length)
    }
  })
})
